import { currentLang, LANG_EVENT, LANGUAGES, type Lang } from '../i18n';
import { ReviewForm } from '../components/SocialProof';
import { LevelMap } from '../components/LevelMap';
import { setTargetLang, targetMeta, TARGET_ORDER, TARGETS } from '../langs';
import { addHomeWithResult, shareApp, canInstallPwa, installPwa, openInBrowser } from '../engine/tg-app';
import { inTelegram } from '../engine/telegram';
import { themePref, setThemePref, type ThemePref } from '../engine/theme';
import { Ic } from '../components/Icons';
import { HoldButton } from '../components/Micro';
import { chooseLanguage } from '../i18n/choose';
import { DrawLine } from '../components/StripeFx';
import { Folder } from '../components/Folder';
import { useEffect, useState } from 'react';
import { addDays, dayKey } from '../engine/time';
import { useStore } from '../state/store';
import { WeekStrip } from '../components/WeekStrip';
import { AccountCard } from '../components/AccountCard';
import { Avatar, AvatarPicker } from '../components/Avatar';
import { FlipStat } from '../components/fx2/FlipStat';
import { useAccount } from '../state/account';
import { MotionSetting } from '../components/MotionSetting';

export function Profile({ onManageAiConsent }: { onManageAiConsent: () => void }) {
  const { state, update, reset } = useStore();
  const [name, setName] = useState(state.name);
  const [picking, setPicking] = useState(false);
  const [accOpen, setAccOpen] = useState(false);
  const { me, premium } = useAccount();
  const words = Object.keys(state.words).length;
  const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
  const c = new Date(state.createdAt);
  // Sana ilova tilida: o'zbekcha — qo'lda, boshqalar — brauzer Intl formati.
  const since = currentLang() === 'uz' ? `${c.getFullYear()}-yil ${MONTHS[c.getMonth()]}` : new Intl.DateTimeFormat(currentLang(), { year: 'numeric', month: 'long' }).format(c);
  const sinceLabel = `${since} dan beri`;

  // So'nggi 14 kun XP grafigi
  const today = dayKey();
  const days = Array.from({ length: 14 }, (_, i) => addDays(today, i - 13));
  const max = Math.max(state.dailyGoal, ...days.map((d) => state.xpByDay[d] ?? 0));
  const weekXp = state.league.weeklyXp; // dushanbadan beri (turnir haftasi bilan bir xil)

  return (
    <div className="page">
      {/* Profil kartasi: avatar, ism, chiplar; pastida ixcham hisob qatori */}
      <section
        className={`pf-hero ${accOpen ? 'acc-open' : ''}`}
        onClick={(e) => {
          // Avatar, ism maydoni va tugmalar o'z ishini qiladi; kartaning qolgan joyi hisob qatorini ochadi/yopadi.
          if ((e.target as HTMLElement).closest('button, input, a, .acc-line')) return;
          setAccOpen((v) => !v);
        }}
      >
        <div className="pf-top">
          <button type="button" className="avatar-big pf-avatar" onClick={() => setPicking(true)} aria-label="Avatarni o'zgartirish">
            <Avatar value={state.avatar} size={76} />
            <span className="avatar-edit">✎</span>
          </button>
          <div className="pf-id">
            <input className="name-input" value={name} placeholder="Ismingiz" onChange={(e) => setName(e.target.value)} onBlur={() => update((s) => ({ ...s, name: name.trim() }))} />
            <p className="muted">{`${sinceLabel} · ${targetMeta().name}`}</p>
            <div className="pf-chips">
              {premium && <span className="pf-chip super"><Ic name="crown" size={14} /> SUPER</span>}
              <span className="pf-chip"><Ic name="star" size={14} /> {`${state.xp} XP`}</span>
            </div>
          </div>
        </div>
        <div className="pf-acc" aria-hidden={!accOpen}>
          <div className="pf-acc-inner">
            <AccountCard onManageAiConsent={onManageAiConsent} />
          </div>
        </div>
        <button type="button" className="pf-acc-toggle" aria-expanded={accOpen} aria-label="Hisob ma'lumotlari" onClick={() => setAccOpen((v) => !v)}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
        </button>
      </section>

      {picking && <AvatarPicker value={state.avatar} googlePhoto={me.user?.avatar} onPick={(v) => update((s) => ({ ...s, avatar: v }))} onClose={() => setPicking(false)} />}

      {me.admin && (
        <a className="btn btn-ghost admin-link" href="#/admin">
          🧾 Admin: to'lov cheklari
        </a>
      )}

      <h2 className="section-title">Statistika</h2>
      <div className="pf-stats">
        {[
          [<Ic name="flame" size={22} />, state.streak, 'Kunlik seriya', 'Har kuni kamida bitta dars qiling — seriya uzilmaydi.'],
          [<Ic name="star" size={22} />, state.xp, 'Jami ball', "Har to'g'ri javob va tugatilgan dars ball beradi."],
          [<Ic name="book" size={22} />, words, "O'rganilgan so'z", "«So'zlar» bo'limida takrorlab, xotirada mustahkamlang."],
        ].map(([ico, val, label, tip]) => (
          <FlipStat key={String(label)} ico={ico} val={val as number} label={String(label)} tip={String(tip)} />
        ))}
      </div>

      <h2 className="section-title">Shu hafta</h2>
      <LevelMap onPractice={() => { location.hash = '#/practice'; }} />
      <section className="pf-week">
        <div className="pf-week-head">
          <span>
            <b>{weekXp}</b> XP
            <small>bu hafta</small>
          </span>
          <span className="pf-goal"><Ic name="target" size={14} /> {`Kunlik maqsad: ${state.dailyGoal} XP`}</span>
        </div>
        <WeekStrip />
      <div className="xp-chart" aria-label="So'nggi 14 kunlik XP">
        <div className="xp-bars">
          {days.map((d) => {
            const v = state.xpByDay[d] ?? 0;
            return (
              <div key={d} className="xp-col" title={`${d}: ${v} XP`}>
                <div className={`xp-bar ${v >= state.dailyGoal ? 'goal' : ''}`} style={{ height: `${(v / max) * 100}%` }} />
              </div>
            );
          })}
          <DrawLine values={days.map((d) => state.xpByDay[d] ?? 0)} max={max} />
          <div className="xp-goal" style={{ bottom: `${(state.dailyGoal / max) * 100}%` }}>
            <span>{`maqsad ${state.dailyGoal}`}</span>
          </div>
        </div>
        <div className="xp-labels">
          {days.map((d) => (
            <small key={d}>{Number(d.slice(8))}</small>
          ))}
        </div>
      </div>
      </section>


      <h2 className="section-title">Sozlamalar</h2>
      <div className="settings">
        <TargetSetting />
      <LanguageSetting />
        <ThemeSetting />
        <MotionSetting />
      </div>
      <TelegramExtras />
      <h2 className="section-title">Fikringiz</h2>
      <div className="panel rv-profile">
        <ReviewForm />
      </div>
      <a className="btn btn-ghost btn-lg about-link" href="#/about">
        <Ic name="info" size={18} /> Biz haqimizda · ijtimoiy tarmoqlar · ulashish
      </a>
      <p className="legal-links">
        <a href="./privacy.html" target="_blank" rel="noreferrer">Maxfiylik siyosati</a> · <a href="./terms.html" target="_blank" rel="noreferrer">Foydalanish shartlari</a>
      </p>
      <div className="reset-zone">
        <HoldButton holdingLabel="O'chirilmoqda — qo'yib yubormang…" ms={1600} onDone={reset}>
          Progressni o'chirish — bosib turing
        </HoldButton>
        <small className="muted">Ball, seriya, so'zlar va yutuqlar qaytarib bo'lmaydigan tarzda o'chadi.</small>
      </div>
    </div>
  );
}

/** O'rganilayotgan til (Safar AI). Tanlansa ilova shu til kursiga o'tadi; har tilning progressi alohida saqlanadi. */
function TargetSetting() {
  const cur = targetMeta();
  return (
    <Folder className="setting-folder lang-folder" icon={<Ic name="compass" size={22} />} title="O'rganilayotgan til" summary={<span data-no-i18n>{cur.flag} {cur.name}</span>}>
      {TARGET_ORDER.map((code) => {
        const t = TARGETS[code];
        const on = code === cur.code;
        return (
          <button key={code} type="button" role="radio" aria-checked={on} disabled={!t.ready} className={`lang-chip ${on ? 'on' : ''}`} onClick={() => !on && t.ready && setTargetLang(code)} data-no-i18n>
            <span className="lang-flag">{t.flag}</span>
            <b>{t.name}</b>
            {on ? <span className="lang-tick">✓</span> : !t.ready && <small style={{ opacity: 0.6, marginLeft: 'auto' }}>tez kunda</small>}
          </button>
        );
      })}
    </Folder>
  );
}

/** Ilova (interfeys) tili — 12 til. Tanlansa sahifa darhol shu tilga o'tadi. */
function LanguageSetting() {
  const [lang, setL] = useState<Lang>(() => currentLang());
  useEffect(() => {
    const on = (e: Event) => setL((e as CustomEvent<Lang>).detail);
    window.addEventListener(LANG_EVENT, on);
    return () => window.removeEventListener(LANG_EVENT, on);
  }, []);
  const cur = LANGUAGES.find((l) => l.id === lang) ?? LANGUAGES[0];
  return (
    <Folder className="setting-folder lang-folder" icon={<Ic name="globe" size={22} />} title="Ilova tili" summary={<span data-no-i18n>{cur.flag} {cur.name}</span>}>
      {LANGUAGES.map((l) => (
        <button key={l.id} type="button" role="radio" aria-checked={lang === l.id} className={`lang-chip ${lang === l.id ? 'on' : ''}`} onClick={() => void chooseLanguage(l.id)} data-no-i18n>
          <span className="lang-flag">{l.flag}</span>
          <b>{l.name}</b>
          {lang === l.id && <span className="lang-tick">✓</span>}
        </button>
      ))}
    </Folder>
  );
}

/** Faqat Telegram ichida: do'stga ulashish va bosh ekranga qo'shish. */
function TelegramExtras() {
  const [pwa, setPwa] = useState(canInstallPwa());
  useEffect(() => {
    const on = () => setPwa(canInstallPwa());
    window.addEventListener('safar:installable', on);
    return () => window.removeEventListener('safar:installable', on);
  }, []);
  const tgApp = inTelegram();
  const [homeHelp, setHomeHelp] = useState<null | 'waiting' | 'help' | 'added'>(null);
  // Telegram'dan «Brauzerda ochish» bilan kelganda (?install=1) — o'rnatish yo'riqnomasi ko'rsatiladi.
  const wantInstall = !tgApp && /[?&]install=1/.test(location.search);
  if (!tgApp && !pwa && !wantInstall) return null;
  const home = () => {
    if (tgApp) {
      setHomeHelp('waiting');
      void addHomeWithResult().then((r) => setHomeHelp(r === 'unknown' ? 'help' : 'added'));
    } else void installPwa().then(() => setPwa(false));
  };
  return (
    <div className="tg-extras">
      {tgApp && (
        <button type="button" className="btn btn-ghost btn-lg" onClick={() => shareApp('')}>
          <Ic name="heart" size={18} /> Do'stga ulashish
        </button>
      )}
      {(tgApp || pwa) && (
        <button type="button" className={`btn btn-lg ${wantInstall ? 'btn-primary' : 'btn-ghost'}`} onClick={home}>
          <Ic name="compass" size={18} /> Ilovani bosh ekranga qo'shish
        </button>
      )}
      {wantInstall && !pwa && (
        <div className="home-help">
          <b>Ilovani telefonga o'rnatish</b>
          <p>Android (Chrome): yuqoridagi <b>⋮</b> menyu → <b>«Ilovani o'rnatish»</b> yoki <b>«Bosh ekranga qo'shish»</b>.</p>
          <p>iPhone (Safari): pastdagi <b>Ulashish</b> tugmasi → <b>«Bosh ekranga»</b>.</p>
        </div>
      )}
      {homeHelp === 'added' && <p className="home-help ok">Tayyor — Safar AI bosh ekraningizda.</p>}
      {homeHelp === 'help' && (
        <div className="home-help">
          <b>Belgi paydo bo'lmadimi?</b>
          <p>Ko'p Android telefonlarda (Realme, Oppo, OnePlus, Xiaomi, Vivo) Telegram'ga bosh ekranga belgi qo'yish ruxsati o'chiq bo'ladi:</p>
          <ol>
            <li>Telefon <b>Sozlamalar</b> → <b>Ilovalar</b> → <b>Telegram</b></li>
            <li><b>Ruxsatlar</b> (yoki «Boshqa ruxsatlar») → <b>Ish stoli yorliqlari</b> / «Home screen shortcuts» → <b>Ruxsat berish</b></li>
            <li>Telegram'ga qaytib, tugmani yana bosing</li>
          </ol>
          <p>Yoki ilovani brauzerda ochib, «Ilovani o'rnatish» orqali qo'shing:</p>
          <button type="button" className="btn btn-primary" onClick={openInBrowser}>
            <Ic name="globe" size={18} /> Brauzerda ochish
          </button>
        </div>
      )}
    </div>
  );
}

function ThemeSetting() {
  const [pref, setPref] = useState<ThemePref>(themePref());
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme !== 'light');
  const apply = (p: ThemePref) => {
    // Mavzu almashganda ranglar keskin emas, yumshoq o'tadi.
    const html = document.documentElement;
    html.classList.add('theme-anim');
    setPref(p);
    setThemePref(p);
    setDark(html.dataset.theme !== 'light');
    window.setTimeout(() => html.classList.remove('theme-anim'), 700);
  };
  return (
    <div className="setting theme-setting">
      <span>
        <Ic name="palette" size={18} /> Ko'rinish
        <br />
        <small className="muted">{pref === 'auto' ? 'Avto — telefon sozlamasiga qarab' : dark ? 'Tungi rejim' : 'Kunduzgi rejim'}</small>
      </span>
      <div className="seg theme-seg" role="radiogroup" aria-label="Ko'rinish">
        {([['light', 'Kunduzgi'], ['dark', 'Tungi'], ['auto', 'Avto']] as const).map(([id, label]) => (
          <button key={id} type="button" role="radio" aria-checked={pref === id} className={pref === id ? 'on' : ''} onClick={() => apply(id)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
