// «Migrant markazi»: hujjat yordamchisi, ish e'loni tekshiruvi, til imtihonlari, mamlakat yo'riqnomasi va kasb lug'atlari.
// AI qismlari /api/tutor orqali (letter, jobcheck, exam stsenariylari); qolgani internetsiz ishlaydi.
import { useRef, useState } from 'react';
import { useStore } from '../state/store';
import { askTutor, learnerContext, TutorError, type HelperScenario, type TutorImage } from '../engine/tutor';
import { COUNTRIES, loadPlan } from '../engine/plan';
import { speak } from '../engine/audio';
import { targetLang, targetMeta } from '../langs';
import { Ic } from '../components/Icons';
import { RichText } from './Tutor';
import { JOB_FIELDS, type JobField } from '../data/jobs-vocab';
import { COUNTRY_GUIDES, EXAMS, GUIDE_TITLES, JOB_RED_FLAGS, type GuideStep } from '../data/migrant-guide';

type Section = 'letter' | 'jobcheck' | 'exam' | 'country' | 'words';

const SECTIONS: readonly { id: Section; title: string; icon: string }[] = [
  { id: 'letter', title: 'Hujjat', icon: '📄' },
  { id: 'jobcheck', title: "Ish e'loni", icon: '🔍' },
  { id: 'exam', title: 'Imtihon', icon: '🎓' },
  { id: 'country', title: 'Mamlakat', icon: '🏠' },
  { id: 'words', title: "Kasb so'zlari", icon: '🧰' },
];

export function Helper() {
  const [section, setSection] = useState<Section>('letter');
  return (
    <div className="page helper">
      <h1 className="page-title">Migrant markazi</h1>
      <p className="muted ph-note">
        <Ic name="shield" size={16} /> Chet elda ishlash va yashash uchun yordamchilar.
      </p>
      <div className="plan-chips ph-topics" role="tablist" aria-label="Bo'limlar">
        {SECTIONS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={section === x.id} className={`plan-chip ${section === x.id ? 'on' : ''}`} onClick={() => setSection(x.id)}>
            {x.icon} {x.title}
          </button>
        ))}
      </div>
      {section === 'letter' && (
        <AiDesk
          key="letter"
          scenario="letter"
          intro="Kelgan rasmiy xat, hujjat yoki SMS'ni suratga oling yoki matnini qo'ying. AI uni o'zbekchaga tarjima qilib, nima qilish kerakligini va muddatini aytadi."
          placeholder="Xat matnini shu yerga qo'ying…"
          photo
        />
      )}
      {section === 'jobcheck' && (
        <>
          <AiDesk
            key="jobcheck"
            scenario="jobcheck"
            intro="Ish e'loni yoki shartnomani yuboring — AI firibgarlik belgilarini qidiradi va ish beruvchiga qanday savol berishni aytadi."
            placeholder="E'lon yoki shartnoma matni…"
            photo
          />
          <RedFlags />
        </>
      )}
      {section === 'exam' && <Exams />}
      {section === 'country' && <CountryGuide />}
      {section === 'words' && <JobWords />}
    </div>
  );
}

interface Turn {
  role: 'user' | 'tutor';
  text: string;
  photo?: boolean;
  error?: boolean;
}

/** Rasmni 1600 px gacha kichraytirib JPEG qiladi, shunda so'rov kichik bo'ladi. */
async function shrinkPhoto(file: File): Promise<TutorImage> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('bad image'));
      el.src = url;
    });
    const scale = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height);
    for (const q of [0.82, 0.68, 0.55]) {
      const data = canvas.toDataURL('image/jpeg', q).split(',')[1] ?? '';
      if (data.length < 800_000) return { mime: 'image/jpeg', data };
    }
    throw new Error('too big');
  } finally {
    URL.revokeObjectURL(url);
  }
}

function AiDesk({ scenario, intro, placeholder, photo = false, starter }: { scenario: HelperScenario; intro: string; placeholder: string; photo?: boolean; starter?: string }) {
  const { state } = useStore();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [text, setText] = useState('');
  const [image, setImage] = useState<{ img: TutorImage; preview: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const pick = async (file: File | undefined) => {
    if (!file) return;
    setNote('');
    try {
      const img = await shrinkPhoto(file);
      setImage({ img, preview: `data:${img.mime};base64,${img.data}` });
    } catch {
      setNote("Rasmni ochib bo'lmadi. Boshqa surat tanlang.");
    }
  };

  const send = async (override?: string) => {
    const message = (override ?? text).trim();
    if (busy || (!message && !image)) return;
    const history = turns.filter((t) => !t.error).map((t) => ({ role: t.role, text: t.text })).slice(-10);
    const sentImage = image?.img;
    setTurns((t) => [...t, { role: 'user', text: message || '📷 Surat yuborildi', photo: !!sentImage }, { role: 'tutor', text: '' }]);
    setText('');
    setImage(null);
    setBusy(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const country = loadPlan()?.country;
    const prefix = country && scenario !== 'exam' ? `(Men ${country}dagi vaziyat haqida so'rayapman.)\n` : '';
    try {
      await askTutor(
        { scenario, message: `${prefix}${message}`.trim(), history, context: learnerContext(state), ...(sentImage ? { image: sentImage } : {}) },
        (d) => setTurns((t) => t.map((x, i) => (i === t.length - 1 ? { ...x, text: x.text + d } : x))),
        ctrl.signal,
      );
    } catch (e) {
      if ((e as Error).name === 'AbortError') return;
      const msg = e instanceof TutorError ? e.message : 'Kutilmagan xato yuz berdi.';
      setTurns((t) => t.map((x, i) => (i === t.length - 1 ? { ...x, text: msg, error: true } : x)));
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  };

  return (
    <section className="ph-card hp-desk">
      <p className="hp-intro">{intro}</p>
      {starter && turns.length === 0 && (
        <button type="button" className="btn btn-primary hp-starter" onClick={() => void send(starter)} disabled={busy}>
          Mashqni boshlash
        </button>
      )}
      {turns.length > 0 && (
        <div className="hp-thread" aria-live="polite">
          {turns.map((t, i) => (
            <div key={i} className={`hp-msg ${t.role} ${t.error ? 'err' : ''}`}>
              {t.role === 'tutor' ? (t.text ? <RichText text={t.text} streaming={busy && i === turns.length - 1} /> : <span className="hp-typing">Tahlil qilinmoqda…</span>) : t.text}
            </div>
          ))}
        </div>
      )}
      {image && (
        <div className="hp-photo">
          <img src={image.preview} alt="Tanlangan surat" />
          <button type="button" className="hp-photo-x" onClick={() => setImage(null)} aria-label="Suratni olib tashlash">
            <Ic name="close" size={16} />
          </button>
        </div>
      )}
      {note && <p className="hp-note">{note}</p>}
      <textarea
        className="hp-input"
        value={text}
        maxLength={4000}
        rows={turns.length ? 2 : 5}
        placeholder={turns.length ? 'Savolingizni yozing…' : placeholder}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="hp-actions">
        {photo && (
          <>
            <input ref={fileRef} type="file" accept="image/*" capture="environment" hidden onChange={(e) => { void pick(e.target.files?.[0]); e.target.value = ''; }} />
            <button type="button" className="btn btn-ghost" onClick={() => fileRef.current?.click()} disabled={busy}>
              📷 Suratga olish
            </button>
          </>
        )}
        {busy ? (
          <button type="button" className="btn btn-ghost" onClick={() => abortRef.current?.abort()}>
            To'xtatish
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={() => void send()} disabled={!text.trim() && !image}>
            Yuborish
          </button>
        )}
      </div>
      <p className="hp-legal">Ma'lumot yordam uchun beriladi, yuridik maslahat emas. Shaxsiy raqamlaringizni (pasport, bank kartasi) yashirib suratga oling.</p>
    </section>
  );
}

function RedFlags() {
  return (
    <section className="ph-card">
      <h2>7 ta xavf belgisi</h2>
      <ul className="ph-docs">
        {JOB_RED_FLAGS.map((f) => (
          <li key={f.title}>
            <Ic name="warning" size={18} />
            <span>
              <b>{f.title}</b>
              <small>{f.text}</small>
            </span>
          </li>
        ))}
      </ul>
      <p className="hp-legal">Shubha bo'lsa, ishni faqat O'zbekiston Migratsiya agentligi yoki litsenziyali agentliklar orqali qidiring.</p>
    </section>
  );
}

function Exams() {
  const exams = EXAMS[targetLang()];
  const [practice, setPractice] = useState<string | null>(null);
  return (
    <>
      {exams.map((x) => (
        <section key={x.name} className="ph-card hp-exam">
          <h2>{x.name}</h2>
          <p className="hp-level">{x.levels}</p>
          <p>{x.forWhat}</p>
          <p className="muted">
            <b>Bo'limlar:</b> {x.parts}
          </p>
          <div className="hp-actions">
            <a className="btn btn-ghost" href={`https://${x.site}`} target="_blank" rel="noreferrer">
              {x.site}
            </a>
            <button type="button" className="btn btn-primary" onClick={() => setPractice(practice === x.practice ? null : x.practice)}>
              {practice === x.practice ? 'Yopish' : 'Ustoz bilan mashq'}
            </button>
          </div>
          {practice === x.practice && (
            <AiDesk
              key={x.practice}
              scenario="exam"
              intro={`AI ustoz ${x.name} formatida topshiriq beradi va javobingizni baholaydi.`}
              placeholder="Javobingizni yozing…"
              starter={`Men ${x.practice} imtihoniga tayyorlanyapman. Menga shu imtihon formatidagi bitta qisqa mashq topshirig'ini bering, javobimni kutib turing.`}
            />
          )}
        </section>
      ))}
      <p className="hp-legal">Talablar va narxlar o'zgarib turadi — ro'yxatdan o'tishdan oldin rasmiy saytdan tekshiring.</p>
    </>
  );
}

function CountryGuide() {
  const list = COUNTRIES[targetLang()].filter((c) => COUNTRY_GUIDES[c]);
  const planned = loadPlan()?.country;
  const [country, setCountry] = useState(planned && COUNTRY_GUIDES[planned] ? planned : list[0]);
  const guide = country ? COUNTRY_GUIDES[country] : undefined;
  if (!guide) return null;
  return (
    <>
      {list.length > 1 && (
        <div className="plan-chips ph-topics" role="tablist" aria-label="Mamlakatlar">
          {list.map((c) => (
            <button key={c} type="button" role="tab" aria-selected={country === c} className={`plan-chip ${country === c ? 'on' : ''}`} onClick={() => setCountry(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
      <ol className="hp-steps">
        {(Object.keys(GUIDE_TITLES) as GuideStep['id'][]).map((id) => (
          <li key={id} className="ph-card">
            <h2>
              <span aria-hidden="true">{GUIDE_TITLES[id].icon}</span> {GUIDE_TITLES[id].title}
            </h2>
            <p>{guide[id]}</p>
          </li>
        ))}
      </ol>
      <p className="hp-legal">Qoidalar o'zgarib turadi. Muhim qadamdan oldin mamlakatning rasmiy saytidan yoki idorasidan tekshiring.</p>
    </>
  );
}

function JobWords() {
  const lang = targetLang();
  const [field, setField] = useState<JobField['id']>('build');
  const f = JOB_FIELDS.find((x) => x.id === field)!;
  return (
    <>
      <div className="plan-chips ph-topics" role="tablist" aria-label="Kasblar">
        {JOB_FIELDS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={field === x.id} className={`plan-chip ${field === x.id ? 'on' : ''}`} onClick={() => setField(x.id)}>
            {x.icon} {x.title}
          </button>
        ))}
      </div>
      <ul className="ph-list">
        {f.words[lang].map(([word, romaji], i) => (
          <li key={word}>
            <button type="button" className="ph-row" onClick={() => speak(word, 0.85)} aria-label={`${word} — tinglash`}>
              <span className="ph-text">
                <b lang={targetMeta().locale}>{word}</b>
                {romaji && <small className="ph-romaji">{romaji}</small>}
                <small>{f.uz[i]}</small>
              </span>
              <Ic name="speaker" size={20} />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
