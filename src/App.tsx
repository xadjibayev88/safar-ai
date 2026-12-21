import { SafeMount } from './components/pal/SafeMount';
import { PalWatcher } from './components/pal/PalWatcher';
import { motionAllowed } from './engine/motion';
import { Intro } from './components/Intro';
import { WelcomeBack } from './components/WelcomeBack';
import { LangMenu } from './components/LangMenu';
import { BoltIcon } from './components/TopBarIcons';
import { Ic } from './components/Icons';
import { pausePlanes } from './components/plane3d/pause';
import { lazy, memo, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { grantSuperFreeze, msToNextHeart, streakActiveToday } from './engine/game';
import { dayKey } from './engine/time';
import { StreakPop } from './components/fx2/StreakPop';
import { useStore } from './state/store';
import { useAccount } from './state/account';
import { Learn } from './screens/Learn';
import { Practice } from './screens/Practice';
import { Onboarding } from './screens/Onboarding';
import { TargetPicker } from './components/TargetPicker';
import { PlanPill } from './components/PlanCard';
// Zarur iboralar asosiy paketda — internetsiz ham ochilishi uchun (lazy emas).
import { Phrases } from './screens/Phrases';
const Helper = lazy(() => import('./screens/Helper').then((m) => ({ default: m.Helper })));
const Dict = lazy(() => import('./screens/Dict').then((m) => ({ default: m.Dict })));
import { targetChosen, targetMeta } from './langs';
import type { SessionConfig } from './screens/Session';
import { WeekStrip } from './components/WeekStrip';
import { Mascot } from './components/Mascot';
import { TabIcon } from './components/TabIcons';
import { RewardedButton } from './components/RewardedButton';
import { AiConsentDialog } from './components/AiConsentDialog';
import { CountUp } from './components/CountUp';
import { TearDay } from './components/TearDay';
import { TabBar, type TabItem } from './components/TabBar';
import { PullToRefresh } from './components/PullToRefresh';
import { SafarAssistant } from './components/SafarAssistant';
// Og'ir sahifalar alohida yuklanadi (birinchi ochilish tezroq), bo'sh paytda oldindan olib qo'yiladi.
const loaders = {
  Tutor: () => import('./screens/Tutor').then((m) => ({ default: m.Tutor })),
  Profile: () => import('./screens/Profile').then((m) => ({ default: m.Profile })),
  About: () => import('./screens/About').then((m) => ({ default: m.About })),
  Admin: () => import('./screens/Admin').then((m) => ({ default: m.Admin })),
  Session: () => import('./screens/Session').then((m) => ({ default: m.Session })),
  Leagues: () => import('./screens/Leagues').then((m) => ({ default: m.Leagues })),
};
const Tutor = lazy(loaders.Tutor);
const Profile = lazy(loaders.Profile);
const SuperOnly = lazy(() => import('./screens/Super').then((m) => ({ default: m.SuperPage })));
const About = lazy(loaders.About);
const Admin = lazy(loaders.Admin);
const Session = lazy(loaders.Session);
const Leagues = lazy(loaders.Leagues);
if (typeof window !== 'undefined') {
  const idle = (window as Window & { requestIdleCallback?: (f: () => void) => void }).requestIdleCallback ?? ((f: () => void) => setTimeout(f, 1500));
  idle(() => Object.values(loaders).forEach((l) => void l().catch(() => undefined)));
}

/** Ekran kengligi sharti (o'ng/chap panellar faqat kompyuterda chiziladi). */
function useMedia(q: string): boolean {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia(q);
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia(q).matches,
    () => false,
  );
}

const Loading = () => <div className="page-loading" aria-busy="true" />;

/** Sahifa ichi: faqat id/onStart o'zgarsa chiziladi (ko'rsatish/yashirish uni qayta chizmaydi). */
/** Pastki menyuda yo'q sahifalar (TOPIK, Lug'at, Ilova haqida, Admin) uchun tepada «Orqaga» — qaysi bo'limga qaytadi. */
const BACK_TO: Partial<Record<Tab, Tab>> = { about: 'profile', admin: 'profile', phrases: 'practice', help: 'practice', dict: 'practice' };
const BACK_LABEL: Partial<Record<Tab, string>> = { practice: "So'zlar", profile: 'Profil' };

const PaneBody = memo(function PaneBody({ id, onStart, onManageAiConsent }: { id: Tab; onStart: (c: SessionConfig) => void; onManageAiConsent: () => void }) {
  const backTo = BACK_TO[id];
  return (
    <Suspense fallback={<Loading />}>
      {backTo && (
        <button
          type="button"
          className="page-back"
          onClick={() => {
            stopSpeaking();
            location.hash = `#/${backTo}`;
          }}
        >
          <span aria-hidden="true">←</span> {BACK_LABEL[backTo] ?? 'Orqaga'}
        </button>
      )}
      {id === 'learn' && <Learn onStart={onStart} />}
      {id === 'tutor' && <Tutor />}
      {id === 'practice' && <Practice onStart={onStart} />}
      {id === 'leagues' && <Leagues />}
      {id === 'profile' && <Profile onManageAiConsent={onManageAiConsent} />}
      {id === 'shop' && <SuperOnly />}
      {id === 'about' && <About />}
      {id === 'phrases' && <Phrases />}
      {id === 'help' && <Helper />}
      {id === 'dict' && <Dict />}
      {id === 'admin' && <Admin />}
    </Suspense>
  );
});

/** Sahifa qatlami: ko'rinmaydiganlari yashiriladi (o'chirilmaydi) — qaytib o'tish bir zumda. */
/**
 * Tab almashganda: yangi sahifaning ekranda ko'rinib turgan bloklari (Turnir'dagi ro'yxat ↔ kartalar
 * almashinuvidagidek) kichrayib-siljigan holatdan o'z joyiga prujinadek «oqib» tushadi, navbatma-navbat.
 * Faqat ko'rinayotgan ≤ 10 ta blok, faqat transform/opacity — sekin telefonlarda ham qotmaydi.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function morphPaneIn(): (() => void) | undefined {
  if (!motionAllowed() || document.documentElement.classList.contains('lite')) return;
  const pane = document.querySelector<HTMLElement>('.content > .tab-pane:not([hidden])');
  const root = pane?.firstElementChild as HTMLElement | null;
  if (!pane || !root) return;
  const vh = window.innerHeight;
  let blocks = Array.from(root.children) as HTMLElement[];
  // Bitta katta o'ram bo'lsa — uning ichidagi bloklar.
  if (blocks.length === 1) blocks = Array.from(blocks[0].children) as HTMLElement[];
  const shown: HTMLElement[] = [];
  for (const el of blocks) {
    const r = el.getBoundingClientRect();
    if (el.matches('[data-no-morph], .modal-back')) continue;
    if (r.height === 0 || r.bottom < 0) continue;
    if (r.top > vh) break;
    shown.push(el);
    if (shown.length >= 5) break;
  }
  shown.forEach((el, i) => {
    el.style.setProperty('--mi', String(i));
    el.classList.add('pane-morph');
  });
  const t = window.setTimeout(() => shown.forEach((el) => el.classList.remove('pane-morph')), 900);
  return () => {
    clearTimeout(t);
    shown.forEach((el) => el.classList.remove('pane-morph'));
  };
}

const Pane = memo(function Pane({ id, on, dir, onStart, onManageAiConsent }: { id: Tab; on: boolean; dir: 'fwd' | 'back'; onStart: (c: SessionConfig) => void; onManageAiConsent: () => void }) {
  return (
    <div className={`tab-pane page-${dir}`} data-tab={id} hidden={!on} aria-hidden={!on}>
      <PaneBody id={id} onStart={onStart} onManageAiConsent={onManageAiConsent} />
    </div>
  );
}, (a, b) => a.on === b.on && a.id === b.id && (!b.on || a.dir === b.dir) && a.onStart === b.onStart && a.onManageAiConsent === b.onManageAiConsent);

import { initAds, loadAdsense, maybeInterstitial, setImmersive } from './engine/ads';
import { stopSpeaking } from './engine/audio';


type Tab = 'learn' | 'tutor' | 'practice' | 'leagues' | 'profile' | 'shop' | 'about' | 'admin' | 'phrases' | 'help' | 'dict';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'learn', label: 'Darslar', icon: '📘' },
  { id: 'practice', label: "So'zlar", icon: '🗂️' },
  { id: 'tutor', label: 'Gaplashish', icon: '💬' },
  { id: 'leagues', label: 'Turnir', icon: '🏆' },
  { id: 'profile', label: 'Profil', icon: '👤' },
];

const TAB_ITEMS: readonly TabItem<Tab>[] = TABS.map((t) => ({ id: t.id, label: t.label, icon: (on: boolean) => <TabIcon id={t.id} on={on} /> }));

function readTab(): Tab {
  const h = location.hash.replace('#/', '').split('?')[0] as Tab;
  // Telegram'dan «Brauzerda ochish» (o'rnatish uchun) — to'g'ri Profil sahifasiga.
  if (!h && /[?&]install=1/.test(location.search)) return 'profile';
  return TABS.some((t) => t.id === h) || h === 'about' || h === 'admin' || h === 'shop' || h === 'phrases' || h === 'help' || h === 'dict' ? h : 'learn';
}

// Maskot har sahifada qanday kayfiyatda va nima deydi (kunda bir marta).
const PAL_PAGES = {
  learn: { mood: 'happy', say: 'Bugun qaysi darsni o‘tamiz? Men kuzatib turaman!' },
  practice: { mood: 'think', say: 'Takrorlash — eng yaxshi xotira mashqi.' },
  leagues: { mood: 'cheer', say: 'Bu hafta reytingda ko‘tarilamiz!' },
  
  profile: { mood: 'proud', say: 'Natijalaringiz bilan faxrlanaman!' },
  tutor: { mood: 'listen' },
} as const;

export function App() {
  const { state } = useStore();
  const { premium, sync } = useAccount();
  const [tab, setTab] = useState<Tab>(readTab);
  // Bir marta ochilgan sahifalar xotirada qoladi (qayta chizilmaydi) — qaytib o'tish bir zumda.
  const [visited, setVisited] = useState<Tab[]>(() => [readTab()]);
  const scrolls = useRef<Partial<Record<Tab, number>>>({});
  useEffect(() => setVisited((v) => (v.includes(tab) ? v : [...v, tab])), [tab]);
  // Asosiy bo'limlar foydalanuvchi bo'sh turganda birma-bir oldindan chizib qo'yiladi (yashirin) —
  // keyin pastki menyudan o'tish faqat ko'rsatish bo'ladi, qotmaydi (ayniqsa Android ilovada).
  useEffect(() => {
    const order: Tab[] = ['practice', 'tutor', 'leagues', 'profile', 'learn'];
    const idle = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 200));
    let i = 0;
    let timer = 0;
    const step = () => {
      const next = order[i++];
      if (!next) return;
      idle(() => {
        setVisited((v) => (v.includes(next) ? v : [...v, next]));
        timer = window.setTimeout(step, 700);
      }, { timeout: 3000 });
    };
    timer = window.setTimeout(step, 2500);
    return () => clearTimeout(timer);
  }, []);
  // Har sahifaning o'z joyiga qaytish (yangi sahifa — tepadan).
  const firstPane = useRef(true);
  useLayoutEffect(() => {
    window.scrollTo(0, scrolls.current[tab] ?? 0);
    if (firstPane.current) {
      firstPane.current = false;
      return;
    }
    // Bloklarning alohida «oqishi» o'chirildi: endi butun sahifa bir tekis suriladi (theme-safar.css → pane-slide).
  }, [tab]);
  const [session, setSession] = useState<SessionConfig | null>(null);
  const [blocked, setBlocked] = useState(false);
  const [aiConsentOpen, setAiConsentOpen] = useState(false);
  const [aiConsentNeeded, setAiConsentNeeded] = useState(false);
  useEffect(() => {
    const on = () => {
      setAiConsentNeeded(true);
      setAiConsentOpen(true);
    };
    window.addEventListener('ai-consent-needed', on);
    return () => window.removeEventListener('ai-consent-needed', on);
  }, []);
  const openAiConsent = useCallback(() => setAiConsentOpen(true), []);

  useEffect(() => {
    const on = () => setTab(readTab());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  // Boshqa sahifaga o'tilganda o'qilayotgan ovoz (tinglash, lug'at, dialog) to'xtaydi.
  useEffect(() => stopSpeaking(), [tab]);
  // Dars/mashq ochiq bo'lsa, telefonning «orqaga» tugmasi ilovadan chiqarmaydi — darsni yopadi.
  const sessionOpen = useRef(false);
  useEffect(() => {
    const on = () => {
      if (!sessionOpen.current) return;
      sessionOpen.current = false;
      stopSpeaking();
      setSession(null);
    };
    window.addEventListener('popstate', on);
    return () => window.removeEventListener('popstate', on);
  }, []);

  // Reklama: obuna holatiga qarab yoqiladi/o'chiriladi; dars paytida banner yashiriladi.
  useEffect(() => {
    void initAds(premium);
    if (!premium) loadAdsense();
  }, [premium]);
  useEffect(() => setImmersive(!!session), [session]);
  const { update } = useStore();
  useEffect(() => {
    if (premium && state.onboarded) update((s) => grantSuperFreeze(s));
  }, [premium, state.onboarded, update]);

  const wide = useMedia('(min-width: 1180px)');
  const [dir, setDir] = useState<'fwd' | 'back'>('fwd');
  // GSAP ScrollTrigger + Lenis: har sahifa ochilganda kartalar navbat bilan chiqadi, sarlavha parallaksi va h.k.
  // Aylantirish effektlari (gsap + lenis) faqat sichqonchali qurilmada va kerak bo'lganda yuklanadi — telefonda umuman yuklanmaydi.
  useEffect(() => {
    if (!window.matchMedia?.('(pointer: fine)').matches) return;
    let off: (() => void) | undefined;
    let dead = false;
    void import('./engine/scroll-fx').then((m) => {
      if (!dead) off = m.pageFxSoon();
    });
    return () => {
      dead = true;
      off?.();
    };
  }, [tab]);
  const go = (t: Tab) => {
    if (t === tab) {
      // Darslar xaritasi pastdan tepaga — qayta bosilganda tepaga emas, joriy darsga qaytamiz.
      if (t === 'learn') window.dispatchEvent(new Event('learn:focus'));
      else window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    scrolls.current[tab] = window.scrollY;
    pausePlanes(450);
    const from = TABS.findIndex((x) => x.id === tab);
    const to = TABS.findIndex((x) => x.id === t);
    const d = to >= from ? 'fwd' : 'back';
    history.replaceState(null, '', `#/${t}`);
    const apply = () => {
      setDir(d);
      setVisited((v) => (v.includes(t) ? v : [...v, t]));
      setTab(t);
    };
    // View Transitions butun sahifani rasmga olardi — uzun Darslar sahifasida telefon qotardi.
    // Endi faqat yengil CSS (opacity + kichik siljish, GPU'da) — theme-safar.css → pane-in.
    apply();
  };

  const startRef = useRef<(c: SessionConfig) => void>(() => {});
  const stableStart = useCallback((c: SessionConfig) => startRef.current(c), []);
  const start = (c: SessionConfig) => {
    if (c.kind !== 'practice' && state.hearts <= 0 && !state.unlimitedHearts && !premium) {
      setBlocked(true);
      return;
    }
    stopSpeaking();
    if (!sessionOpen.current) {
      sessionOpen.current = true;
      history.pushState({ session: 1 }, '', location.href);
    }
    setSession(c);
  };
  startRef.current = start;

  // Tanishuvda «A2/B1/B2» tanlangan bo'lsa — darhol o'sha darajaga qisqa test (o'tsa, oldingi darslar ochiladi).
  useEffect(() => {
    if (!state.onboarded) return;
    let lvl: string | null = null;
    try {
      lvl = localStorage.getItem('voila.pendingJump');
      if (lvl) localStorage.removeItem('voila.pendingJump');
    } catch {
      /* e'tiborsiz */
    }
    if (lvl === 'A2' || lvl === 'B1' || lvl === 'B2') setSession({ kind: 'jump', level: lvl });
  }, [state.onboarded]);

  if (!state.onboarded && !targetChosen()) return <><TargetPicker /><Intro app="safar" variant="safar" color="#2F7BFF" name="Safar" desc="Chet elda ish va hayot uchun tilni o‘rgatadigan yordamchingiz. Qisqa darslar, gapirish mashqi va kerakli iboralar." lines={["Salom!", "Qaysi davlatga ketyapsiz?", "Ish suhbatiga birga tayyorlanamiz", "Kuniga 5 daqiqa yetadi"]} note="Yordamchi doim pastki burchakda turadi" /></>;
  if (!state.onboarded) return <><Onboarding /><Intro app="safar" variant="safar" color="#2F7BFF" name="Safar" desc="Chet elda ish va hayot uchun tilni o‘rgatadigan yordamchingiz. Qisqa darslar, gapirish mashqi va kerakli iboralar." lines={["Salom!", "Qaysi davlatga ketyapsiz?", "Ish suhbatiga birga tayyorlanamiz", "Kuniga 5 daqiqa yetadi"]} note="Yordamchi doim pastki burchakda turadi" /></>;
  if (session)
    return (
      <Suspense fallback={<Loading />}>
      <Session
        config={session}
        onExit={(completed?: boolean) => {
          stopSpeaking();
          setSession(null);
          if (sessionOpen.current) {
            sessionOpen.current = false;
            if ((history.state as { session?: number } | null)?.session) history.back();
          }
          if (completed) void maybeInterstitial();
        }}
      />
      </Suspense>
    );

  return (
    <div className={`shell ${tab === 'tutor' ? 'tutor-mode' : ''}`}>
      <nav className="sidebar">
        <div className="logo">
          <Mascot size={38} mood="happy" className="logo-cat" /> Safar AI
        </div>
        {TABS.map((t) => (
          <button key={t.id} type="button" className={`nav-item ${tab === t.id ? 'active' : ''}`} onClick={() => go(t.id)}>
            <span className="nav-icon"><TabIcon id={t.id} on={tab === t.id} /></span>
            <span>{t.label}</span>
          </button>
        ))}
        <button type="button" className={`nav-item ${tab === 'about' ? 'active' : ''}`} onClick={() => go('about')}>
          <span className="nav-icon"><Ic name="info" size={22} /></span>
          <span>Biz haqimizda</span>
        </button>
      </nav>

      <div className="main">
        <TopBar onProfile={() => go('profile')} />
        <div className="content">
            {visited.map((id) => (
              <Pane key={id} id={id} on={id === tab} dir={dir} onStart={stableStart} onManageAiConsent={openAiConsent} />
            ))}
        </div>
      </div>

      {wide && (
        <aside className="rightbar">
          <SidePanels onGo={go} />
        </aside>
      )}

      <TabBar
        tabs={TAB_ITEMS}
        active={tab === 'phrases' || tab === 'help' || tab === 'dict' ? 'practice' : tab}
        onSelect={go}
      />
      <PullToRefresh onRefresh={sync} disabled={tab === 'tutor' || !!blocked || aiConsentOpen} />
      <SafeMount><PalWatcher
        kind="pilot"
        app="safar"
        hidden={!!blocked}
        pages={PAL_PAGES}
        watch={() => {
          const h = new Date().getHours();
          if (h >= 19 && state.streak > 0 && !streakActiveToday(state)) return { text: `Bugun hali dars qilmadingiz. ${state.streak} kunlik seriya uzilmasin!`, mood: 'nervous' };
          if (h >= 9 && h < 19 && !streakActiveToday(state)) return { text: 'Bugungi 5 daqiqalik darsni boshlaymizmi?', mood: 'curious' };
          if (state.hearts === 0) return { text: 'Yuraklar tugadi. Takrorlash mashqi bilan qayta to‘ldiramiz!', mood: 'think' };
          return null;
        }}
      /></SafeMount>
      <SafeMount><WelcomeBack app="safar" variant="safar" hidden={!!blocked} lost={state.lostStreak} muted={!state.settings.sound} /></SafeMount>
      <SafeMount><SafarAssistant hidden={tab === 'tutor' || blocked || aiConsentOpen} /></SafeMount>

      {blocked && (
        <div className="modal-back" onClick={() => setBlocked(false)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div className="big-emoji">💔</div>
            <h3>Baliqchalar tugadi</h3>
            <p className="muted">Keyingi baliqcha {Math.ceil((msToNextHeart(state) ?? 0) / 60000)} daqiqada tayyor bo'ladi. Mashq qilib baliqcha ishlab oling yoki do'kondan to'ldiring.</p>
            <RewardedButton compact onGranted={() => setBlocked(false)} />
            <button type="button" className="btn btn-primary btn-lg" onClick={() => { setBlocked(false); setSession({ kind: 'practice', mode: 'smart' }); }}>
              Mashq qilish (+1 🐟)
            </button>
          </div>
        </div>
      )}
      <AiConsentDialog open={aiConsentOpen} preselectAll={aiConsentNeeded} onClose={() => (setAiConsentOpen(false), setAiConsentNeeded(false))} />
    </div>
  );
}

/** Shrink header: sahifa pastga surilganda yuqori panel ixchamlashadi. */
function useScrolledPast(px: number): boolean {
  const [past, setPast] = useState(() => typeof window !== 'undefined' && window.scrollY > px);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      // Gisterezis: chegarada (px atrofida) panel ixcham ↔ oddiy bo'lib qaltiramasin.
      raf = requestAnimationFrame(() => setPast((was) => (was ? window.scrollY > px * 0.55 : window.scrollY > px * 1.45)));
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
    };
  }, [px]);
  return past;
}

function TopBar({ onProfile }: { onProfile: () => void }) {
  const { state } = useStore();
  const active = streakActiveToday(state);
  const compact = useScrolledPast(28);
  const glass = false; // Safar «D · Yumshoq»: tekis panel, shishasiz
  const [langOpen, setLangOpen] = useState(false);
  void onProfile;
  useEffect(() => {
    const open = () => setLangOpen(true);
    window.addEventListener('safar:lang-menu', open);
    return () => window.removeEventListener('safar:lang-menu', open);
  }, []);
  return (
    <header className={`topbar ${compact ? 'compact' : ''} ${glass ? 'lg-on' : ''}`}>
      {langOpen && <LangMenu onClose={() => setLangOpen(false)} />}
      <button type="button" className={`stat flag target-chip ${langOpen ? 'open' : ''}`} title={targetMeta().name} aria-label={`${targetMeta().name} — tilni almashtirish`} aria-expanded={langOpen} onClick={() => setLangOpen((v) => !v)}>
        <span aria-hidden="true">{targetMeta().flag}</span> <b>{targetMeta().code.toUpperCase()}</b>
      </button>
      <span className="topbar-spacer" />
      <img className="tb-logo" src="./brand/logo-128.png" alt="Safar AI" width="34" height="34" />
      <PlanPill />
      {state.xpBoostUntil > Date.now() && (
        <span className="stat boost" title="Ikki barobar XP faol">
          <BoltIcon /> <b>2x</b>
        </span>
      )}
      <StreakPop className={`stat streak ${active ? 'on' : ''}`}>
        <span className={`ico-anim ico-flame ${active ? 'on' : ''}`}><StreakFlame on={active} /></span> <b><TearDay value={state.streak}><CountUp value={state.streak} /></TearDay></b>
      </StreakPop>
    </header>
  );
}

function SidePanels({ onGo }: { onGo: (t: Tab) => void }) {
  const { state } = useStore();
  const todayXp = state.xpByDay[dayKey()] ?? 0;
  const p = Math.min(1, todayXp / state.dailyGoal);
  return (
    <>
      <TopBar onProfile={() => onGo('profile')} />
      <div className="panel">
        <div className="panel-h">
          <b>Kunlik maqsad</b>
          <span className="muted">
            {todayXp}/{state.dailyGoal} XP
          </span>
        </div>
        <div className="goal-row">
          <span className="panel-big"><Ic name={p >= 1 ? 'medal' : 'bolt'} size={34} /></span>
          <div className="progress small">
            <div className="progress-fill gold" style={{ width: `${Math.max(4, p * 100)}%` }} />
          </div>
        </div>
      </div>
      <div className="panel">
        <div className="panel-h">
          <b>Kunlik seriya</b>
          <span className="muted"><Ic name="shield" size={16} /> {state.streakFreezes}</span>
        </div>
        <WeekStrip />
      </div>
      <div className="panel tip">
        <Mascot mood="happy" size={64} />
        <p>
          <b>Maslahat:</b> so'zning ustiga bosing — tarjimasi va talaffuzi chiqadi.
        </p>
      </div>
    </>
  );
}

/** Seriya olovchasi: bugun dars qilingan bo'lsa — yonib, qimirlab turadi (Duolingo uslubida). */
function StreakFlame({ on }: { on: boolean }) {
  return (
    <svg className={`streak-flame ${on ? 'lit' : ''}`} viewBox="0 0 24 28" width="22" height="26" aria-hidden="true">
      <path className="sf-outer" d="M12 1.5c1.2 4.2 6.8 6.6 6.8 13.6A6.8 6.8 0 0 1 12 26a6.8 6.8 0 0 1-6.8-6.9c0-3.4 1.7-5.2 3-6.6.3 2 1.3 3.1 2.3 3.4C9.6 11 10.4 5.6 12 1.5z" />
      <path className="sf-inner" d="M12 12.5c.8 2.4 3.6 3.8 3.6 7.2A3.6 3.6 0 0 1 12 23.4a3.6 3.6 0 0 1-3.6-3.7c0-2.3 1.4-3.2 2.1-4.6.4 1 .9 1.5 1.5 1.6-.4-1.6-.4-2.9 0-4.2z" />
      {on && (
        <g className="sf-sparks">
          <circle className="s1" cx="9" cy="8" r="1" />
          <circle className="s2" cx="15" cy="6" r=".8" />
          <circle className="s3" cx="12" cy="3" r=".7" />
        </g>
      )}
    </svg>
  );
}
