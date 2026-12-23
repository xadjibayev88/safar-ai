// «Zarur iboralar» — shifokor, favqulodda holat, ish haqi, ijara va bank iboralari, favqulodda raqamlar va hujjatlar.
// Asosiy paketda: ilova bir marta ochilgach internetsiz ham ishlaydi.
import { useState } from 'react';
import { DOC_TIPS, DOCUMENTS, EMERGENCY, ESSENTIALS, type EssentialTopic } from '../data/essentials';
import { COUNTRIES, loadPlan } from '../engine/plan';
import { speak } from '../engine/audio';
import { currentLang } from '../i18n';
import { targetLang, targetMeta, type TargetLang } from '../langs';
import { Ic } from '../components/Icons';

/** Ma'nosi ilova tilida: ibora shu tilda ham bor bo'lsa — o'sha matn, aks holda o'zbekchasi. */
function meaning(t: EssentialTopic, i: number): string {
  const ui = currentLang();
  return (ui !== targetLang() && t.lines[ui as TargetLang]?.[i]?.[0]) || t.uz[i];
}

export function Phrases() {
  const lang = targetLang();
  const [topic, setTopic] = useState<EssentialTopic['id'] | 'docs'>('doctor');
  const t = ESSENTIALS.find((x) => x.id === topic);
  const planCountry = loadPlan()?.country;
  const countries = COUNTRIES[lang].filter((c) => EMERGENCY[c]);
  const ordered = planCountry && EMERGENCY[planCountry] ? [planCountry, ...countries.filter((c) => c !== planCountry)] : countries;
  return (
    <div className="page phrases ui-stagger">
      <h1 className="page-title">Zarur iboralar</h1>
      <p className="muted ph-note">
        <Ic name="shield" size={16} /> Internetsiz ham ochiladi. Iborani bosing, ovoz chiqarib o'qib beriladi.
      </p>
      <div className="plan-chips ph-topics" role="tablist" aria-label="Mavzular">
        {ESSENTIALS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={topic === x.id} className={`plan-chip ${topic === x.id ? 'on' : ''}`} onClick={() => setTopic(x.id)}>
            {x.title}
          </button>
        ))}
        <button type="button" role="tab" aria-selected={topic === 'docs'} className={`plan-chip ${topic === 'docs' ? 'on' : ''}`} onClick={() => setTopic('docs')}>
          Hujjatlar
        </button>
      </div>

      {t && (
        <ul className="ph-list" key={topic}>
          {t.lines[lang].map(([text, romaji], i) => (
            <li key={text} style={{ ['--i' as string]: i }}>
              <button type="button" className="ph-row" onClick={() => speak(text, 0.85)} aria-label={`${text} — tinglash`}>
                <span className="ph-text">
                  <b lang={targetMeta().locale}>{text}</b>
                  {romaji && <small className="ph-romaji">{romaji}</small>}
                  <small>{meaning(t, i)}</small>
                </span>
                <Ic name="speaker" size={20} />
              </button>
            </li>
          ))}
        </ul>
      )}

      {topic === 'emergency' && ordered.length > 0 && (
        <section className="ph-card">
          <h2>Favqulodda raqamlar</h2>
          {ordered.map((c) => (
            <div key={c} className="ph-sos">
              <b>{c}</b>
              <span>
                {EMERGENCY[c].map(([num, what]) => (
                  <a key={num} href={`tel:${num}`} className="ph-num">
                    <strong>{num}</strong> <small>{what}</small>
                  </a>
                ))}
              </span>
            </div>
          ))}
        </section>
      )}

      {topic === 'docs' && (
        <>
          <section className="ph-card">
            <h2>Doim yoningizda bo'lsin</h2>
            <ul className="ph-docs">
              {DOCUMENTS.map((d) => (
                <li key={d.title}>
                  <Ic name="check" size={18} />
                  <span>
                    <b>{d.title}</b>
                    <small>{d.text}</small>
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section className="ph-card">
            <h2>Muhim maslahatlar</h2>
            <ul className="ph-tips">
              {DOC_TIPS.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="muted ph-small">Bu umumiy maslahatlar. Viza va ruxsatnoma qoidalari davlatga qarab farq qiladi — rasmiy manbalardan tekshiring.</p>
          </section>
        </>
      )}
    </div>
  );
}
