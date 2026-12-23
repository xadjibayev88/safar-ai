// Tepadagi bayroq bosilganda ochiladigan til menyusi: boshlangan tillar (progressi bilan) va yangi til qo'shish.
// Har tilning progressi alohida saqlanadi (safar.state.<til>.v1), shuning uchun almashtirganda hech narsa yo'qolmaydi.
// Yangi tilga o'tilganda o'sha til uchun tanishuv savollari (Onboarding) odatdagidek boshlanadi.
import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { TARGETS, TARGET_ORDER, setTargetLang, targetLang, type TargetLang } from '../langs';
import { haptic } from '../engine/tg-app';
import { Ic } from './Icons';

interface Started { code: TargetLang; xp: number; streak: number }

function startedLangs(): Started[] {
  const out: Started[] = [];
  for (const code of TARGET_ORDER) {
    try {
      const raw = localStorage.getItem(`safar.state.${code}.v1`);
      if (!raw) continue;
      const s = JSON.parse(raw) as { onboarded?: boolean; xp?: number; streak?: number };
      if (s.onboarded || code === targetLang()) out.push({ code, xp: Number(s.xp) || 0, streak: Number(s.streak) || 0 });
    } catch {
      /* buzilgan yozuv — o'tkazib yuboramiz */
    }
  }
  if (!out.some((s) => s.code === targetLang())) out.unshift({ code: targetLang(), xp: 0, streak: 0 });
  return out;
}

export function LangMenu({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const cur = targetLang();
  const started = startedLangs();
  const fresh = TARGET_ORDER.filter((c) => TARGETS[c].ready && !started.some((s) => s.code === c));

  useEffect(() => {
    const away = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) onClose(); };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const t = setTimeout(() => document.addEventListener('pointerdown', away), 0);
    document.addEventListener('keydown', esc);
    // Menyu ochiqligida orqadagi sahifa aylanmaydi (aks holda ikkalasi birga siljib, qotib qoladi).
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => { clearTimeout(t); document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); html.style.overflow = prev; };
  }, [onClose]);

  const pick = (code: TargetLang) => {
    if (code === cur) return onClose();
    haptic('select');
    // Yangi tildan «Orqaga» bosilsa, shu tilga qaytamiz.
    try { sessionStorage.setItem('safar.prevTarget', cur); } catch { /* e'tiborsiz */ }
    setTargetLang(code);
  };

  // Portal: tepa panel ichida qolsa, qorong'i parda faqat panelni bo'yab qo'yardi.
  return createPortal(
    <div className="lm-scrim" role="presentation">
      <div className="lm-panel" ref={ref} role="dialog" aria-label="Tilni tanlash">
        <p className="lm-title">Mening tillarim</p>
        <div className="lm-grid">
          {started.map((s) => (
            <button key={s.code} type="button" className={`lm-lang ${s.code === cur ? 'on' : ''}`} onClick={() => pick(s.code)}>
              <span className="lm-flag" data-no-i18n>{TARGETS[s.code].flag}</span>
              <b>{TARGETS[s.code].name}</b>
              <small>{s.streak ? `${s.xp} ball · ${s.streak} kun` : `${s.xp} ball`}</small>
              {s.code === cur && <span className="lm-tick"><Ic name="check" size={14} /></span>}
            </button>
          ))}
        </div>
        {fresh.length > 0 && (
          <>
            <p className="lm-title">Yangi til qo'shish</p>
            <div className="lm-grid">
              {fresh.map((code) => (
                <button key={code} type="button" className="lm-lang lm-new" onClick={() => pick(code)}>
                  <span className="lm-flag" data-no-i18n>{TARGETS[code].flag}</span>
                  <b>{TARGETS[code].name}</b>
                  <small data-no-i18n>{TARGETS[code].native}</small>
                </button>
              ))}
            </div>
          </>
        )}
        <p className="lm-note">Har bir tilning darslari va ballari alohida saqlanadi — almashtirganda yo'qolmaydi.</p>
      </div>
    </div>,
    document.body,
  );
}
