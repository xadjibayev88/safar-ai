import { Item3D, type Item3DName } from '../components/Item3D';
import { currentLang, LANGUAGES, type Lang } from '../i18n';
import { TARGETS, setTargetLang, targetAcc, targetLang, targetMeta, type TargetLang } from '../langs';
import { chooseLanguage } from '../i18n/choose';
import { useEffect, useState } from 'react';
import { tgBack } from '../engine/tg-app';
import { useStore } from '../state/store';
import { Sky } from '../components/Sky';
import { Mascot } from '../components/Mascot';
import { speak } from '../engine/audio';
import { AuthScreen } from './Auth';
import { useAccount } from '../state/account';
import { Ic } from '../components/Icons';
import type { Cefr } from '../data/course';
import { PlanFields, emptyPlan } from '../components/PlanCard';
import { levelFromOnboarding, savePlan, type Plan } from '../engine/plan';

/** Ilova haqida qisqa tanishtiruv kartalari. */
const C = 'var(--c-main)';
const FEATURES: { icon: Item3DName; title: string; text: string; c1: string; c2: string }[] = [
  { icon: 'compass', title: 'Darslar', text: "Ish, hujjatlar, shifokor, uy-joy va transport — chet elda kerak bo'ladigan mavzular.", c1: C, c2: C },
  { icon: 'chat', title: 'AI ustoz', text: "Ovozli va matnli suhbat, ish suhbati mashqi va xatolar tahlili.", c1: C, c2: C },
  { icon: 'calendar', title: 'Shaxsiy reja', text: "Ketishingizgacha necha kun qolganini va bugun nima qilishni ko'rsatadi.", c1: C, c2: C },
  { icon: 'shield', title: 'Zarur iboralar', text: "Shifokor, ish haqi, ijara va bank iboralari — internetsiz ham ochiladi.", c1: C, c2: C },
];

/** Daraja so'rovi: A1 dan yuqorisi tanlansa — tanishtiruvdan keyin o'sha darajaga qisqa test (o'tsa — oldingi darslar ochiladi). */
const LEVELS: { id: string; title: string; sub: string; bars: number; jump: Cefr | null }[] = [
  { id: 'zero', title: 'Umuman bilmayman', sub: "Noldan boshlayman", bars: 0, jump: null },
  { id: 'words', title: "Bir necha so'z bilaman", sub: targetMeta().sample, bars: 1, jump: null },
  { id: 'basic', title: 'Oddiy gaplar tuzaman', sub: "O'zim haqimda gapira olaman — A2", bars: 2, jump: 'A2' },
  { id: 'talk', title: 'Suhbatlasha olaman', sub: 'Kundalik mavzularda — B1', bars: 3, jump: 'B1' },
  { id: 'fluent', title: 'Erkin gapiraman', sub: 'Murakkab mavzular — B2', bars: 4, jump: 'B2' },
];
const PENDING_JUMP = 'voila.pendingJump';

const GOALS = [
  { xp: 10, label: 'Yengil', time: '5 daqiqa / kun', minutes: 10 },
  { xp: 20, label: "O'rtacha", time: '10 daqiqa / kun', minutes: 10 },
  { xp: 30, label: 'Jiddiy', time: '15 daqiqa / kun', minutes: 20 },
  { xp: 50, label: 'Shiddatli', time: '20+ daqiqa / kun', minutes: 30 },
];


/** Birinchi ekrandagi til tanlash (ixcham). */
function LangPick() {
  const [lang, setL] = useState<Lang>(() => currentLang());
  return (
    <label className="onboard-lang" data-no-i18n>
      <Ic name="globe" size={18} />
      <select
        aria-label="Language"
        value={lang}
        onChange={(e) => {
          const l = e.target.value as Lang;
          setL(l);
          void chooseLanguage(l);
        }}
      >
        {LANGUAGES.map((l) => (
          <option key={l.id} value={l.id}>
            {l.flag} {l.name}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Onboarding() {
  const { update } = useStore();
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState(20);
  const [plan, setPlan] = useState<Plan>(() => emptyPlan());
  const [level, setLevel] = useState<string | null>(null);
  const LAST = 5;
  const [name, setName] = useState('');

  const { me } = useAccount();
  // Til menyusidan yangi tilga o'tilgan bo'lsa — birinchi ekranda oldingi tilga qaytish mumkin (majburiy emas).
  const prevLang = (() => {
    try {
      const p = sessionStorage.getItem('safar.prevTarget');
      return p && p !== targetLang() && p in TARGETS ? (p as TargetLang) : null;
    } catch { return null; }
  })();
  const backToPrev = () => {
    if (!prevLang) return;
    try { sessionStorage.removeItem('safar.prevTarget'); } catch { /* e'tiborsiz */ }
    setTargetLang(prevLang);
  };
  // Telegram'ning o'z «Orqaga» tugmasi ham: 0-qadamda — oldingi tilga, keyingi qadamlarda — bir qadam orqaga.
  useEffect(() => {
    if (step > 0) return tgBack(() => setStep((s) => Math.max(0, s - 1)));
    if (prevLang) return tgBack(backToPrev);
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, prevLang]);
  const [auth, setAuth] = useState<null | 'login' | 'register'>(null);
  const finish = () => {
    const jump = LEVELS.find((l) => l.id === level)?.jump;
    try {
      if (jump) localStorage.setItem(PENDING_JUMP, jump);
    } catch {
      /* e'tiborsiz */
    }
    if (plan.job) savePlan({ ...plan, level: levelFromOnboarding(level), minutes: GOALS.find((g) => g.xp === goal)?.minutes ?? 20 });
    update((s) => ({ ...s, onboarded: true, dailyGoal: goal, name: name.trim() || me.user?.name || s.name }));
  };

  if (auth) {
    return (
      <div className="onboard">
        <div className="onboard-top">
          <button type="button" className="icon-btn" onClick={() => setAuth(null)} aria-label="Orqaga">
            <Ic name="back" size={20} />
          </button>
        </div>
        <AuthScreen
          backdrop
          initial={auth}
          onDone={() => {
            // Serverdagi progress yuklansa, ilova o'zi asosiy ekranga o'tadi; yangi hisob bo'lsa — onboarding davom etadi.
            setAuth(null);
            if (step === LAST) finish();
            else if (step === 0) setStep(1);
          }}
          onSkip={step === LAST ? finish : () => setAuth(null)}
        />
      </div>
    );
  }

  return (
    <div className="onboard">
      {step === 0 && prevLang && (
        <div className="onboard-top">
          <button type="button" className="icon-btn" onClick={backToPrev} aria-label="Oldingi tilga qaytish">
            ←
          </button>
          <span className="onboard-prev">{TARGETS[prevLang].flag} {TARGETS[prevLang].name}ga qaytish</span>
        </div>
      )}
      {step > 0 && (
        <div className="onboard-top">
          <button type="button" className="icon-btn" onClick={() => setStep(step - 1)} aria-label="Orqaga">
            <Ic name="back" size={20} />
          </button>
          <div className="progress">
            <div className="progress-fill" style={{ width: `${(step / LAST) * 100}%` }} />
          </div>
        </div>
      )}

      {step === 0 && (
        <div className="onboard-hero">
          <Sky />
          <LangPick />
          <Mascot emotion="greeting" size={260} />
          <h1 className="brand">Safar AI</h1>
          <p className="lead">{targetMeta().name} — chet elda ishlash va yashash uchun, o'zbek tilida</p>
          <button type="button" className="btn btn-primary btn-lg" onClick={() => { speak(targetMeta().welcome); setStep(1); }}>
            Boshlash
          </button>
          {!me.user && (
            <button type="button" className="btn btn-ghost btn-lg" onClick={() => setAuth('login')}>
              Menda hisob bor
            </button>
          )}
        </div>
      )}

      {step === 1 && (
        <div className="onboard-step ob-intro">
          <div className="say">
            <Mascot emotion="explaining" size={120} />
            <div className="bubble">Safar AI da sizni nimalar kutmoqda</div>
          </div>
          <div className="ob-features">
            {FEATURES.map((f, i) => (
              <div key={f.title} className="ob-feature" style={{ ['--c1' as string]: f.c1, ['--c2' as string]: f.c2, ['--i' as string]: i }}>
                <span className="ob-f-ico">
                  <Item3D name={f.icon} size={52} />
                </span>
                <span>
                  <b>{f.title}</b>
                  <small>{f.text}</small>
                </span>
              </div>
            ))}
          </div>
          <button type="button" className="btn btn-success btn-lg" onClick={() => setStep(2)}>
            Ajoyib, davom etamiz
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="onboard-step">
          <div className="say">
            <Mascot emotion="curious" size={120} />
            <div className="bubble">{targetMeta().name}ni qanchalik bilasiz?</div>
          </div>
          <div className="options ob-levels">
            {LEVELS.map((l) => (
              <button key={l.id} type="button" className={`option row ob-level ${level === l.id ? 'selected' : ''}`} onClick={() => setLevel(l.id)}>
                <span className="ob-bars" aria-hidden="true">
                  {[0, 1, 2, 3].map((k) => (
                    <i key={k} className={k < l.bars ? 'on' : ''} />
                  ))}
                </span>
                <span className="ob-level-text">
                  <b>{l.title}</b>
                  <span className="muted">{l.sub}</span>
                </span>
              </button>
            ))}
          </div>
          {LEVELS.find((l) => l.id === level)?.jump && (
            <p className="ob-note">
              <Ic name="bolt" size={16} /> {`Tanishuvdan so'ng ${LEVELS.find((l) => l.id === level)!.jump} darajasiga qisqa test — o'tsangiz, oldingi darslar ochiladi.`}
            </p>
          )}
          <button type="button" className="btn btn-success btn-lg" disabled={!level} onClick={() => setStep(4)}>
            Davom etish
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="onboard-step">
          <div className="say">
            <Mascot emotion="thinking" size={120} />
            <div className="bubble">Qayerga, qachon va qaysi ishga ketasiz? Shunga qarab {targetAcc()} o'rganish rejasini tuzamiz.</div>
          </div>
          <PlanFields plan={plan} onChange={setPlan} showLevel={false} />
          <button type="button" className="btn btn-success btn-lg" disabled={!plan.job} onClick={() => setStep(3)}>
            Davom etish
          </button>
          <button type="button" className="btn btn-text" onClick={() => { setPlan(emptyPlan()); setStep(3); }}>
            Keyinroq
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="onboard-step">
          <div className="say">
            <Mascot emotion="motivating" size={120} />
            <div className="bubble">Kunlik maqsadingizni tanlang</div>
          </div>
          <div className="options">
            {GOALS.map((g) => (
              <button key={g.xp} type="button" className={`option row ${goal === g.xp ? 'selected' : ''}`} onClick={() => setGoal(g.xp)}>
                <b>{g.label}</b>
                <span className="muted">{g.time}</span>
              </button>
            ))}
          </div>
          <button type="button" className="btn btn-success btn-lg" onClick={() => setStep(5)}>
            Davom etish
          </button>
        </div>
      )}

      {step === 5 && (
        <div className="onboard-step">
          <div className="say">
            <Mascot emotion="listening" size={120} />
            <div className="bubble">Ismingiz nima?</div>
          </div>
          <input className="text-input" autoFocus value={name} maxLength={24} placeholder="Ismingiz" onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && name.trim() && (me.user ? finish() : setAuth('register'))} />
          <button type="button" className="btn btn-primary btn-lg" disabled={!name.trim()} onClick={() => (me.user ? finish() : setAuth('register'))}>
            Davom etish
          </button>
        </div>
      )}
    </div>
  );
}
