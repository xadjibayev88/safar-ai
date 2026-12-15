// Telegram Mini App imkoniyatlari: ranglar, «Orqaga» tugmasi, tebranish (haptic), yopishni tasdiqlash,
// to'liq balandlik, xavfsiz hudud chekkalari, bosh ekranga qo'shish va bot havolasidan bo'lim ochish.
// Oddiy brauzerda hech narsa qilmaydi.
import { inTelegram } from './telegram';

type Haptic = {
  impactOccurred?: (s: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
  notificationOccurred?: (t: 'success' | 'error' | 'warning') => void;
  selectionChanged?: () => void;
};
type Inset = { top?: number; bottom?: number; left?: number; right?: number };
export type TgFull = {
  version?: string;
  platform?: string;
  colorScheme?: 'light' | 'dark';
  initDataUnsafe?: { start_param?: string };
  safeAreaInset?: Inset;
  contentSafeAreaInset?: Inset;
  ready?: () => void;
  expand?: () => void;
  isVersionAtLeast?: (v: string) => boolean;
  setHeaderColor?: (c: string) => void;
  setBackgroundColor?: (c: string) => void;
  setBottomBarColor?: (c: string) => void;
  disableVerticalSwipes?: () => void;
  enableClosingConfirmation?: () => void;
  disableClosingConfirmation?: () => void;
  addToHomeScreen?: () => void;
  checkHomeScreenStatus?: (cb: (s: string) => void) => void;
  openTelegramLink?: (url: string) => void;
  shareMessage?: (id: string, cb?: (ok: boolean) => void) => void;
  switchInlineQuery?: (q: string, types?: string[]) => void;
  onEvent?: (e: string, cb: () => void) => void;
  offEvent?: (e: string, cb: () => void) => void;
  openLink?: (url: string, o?: { try_instant_view?: boolean }) => void;
  BackButton?: { show?: () => void; hide?: () => void; onClick?: (cb: () => void) => void };
  HapticFeedback?: Haptic;
};

export function tg(): TgFull | null {
  return ((window as unknown as { Telegram?: { WebApp?: TgFull } }).Telegram?.WebApp) ?? null;
}
const atLeast = (v: string) => !!tg()?.isVersionAtLeast?.(v);

/** Tebranish: oddiy bosish, to'g'ri/xato javob. Telegram tashqarisida — telefonning vibratsiyasi (bo'lsa). */
export function haptic(kind: 'tap' | 'success' | 'error' | 'select' = 'tap'): void {
  const h = tg()?.HapticFeedback;
  if (h && atLeast('6.1')) {
    if (kind === 'tap') h.impactOccurred?.('light');
    else if (kind === 'select') h.selectionChanged?.();
    else h.notificationOccurred?.(kind);
  }
}

/** Dars davomida yopishdan oldin «Chiqasizmi?» deb so'raydi. */
export function guardClose(on: boolean): void {
  const t = tg();
  if (!t || !atLeast('6.2')) return;
  if (on) t.enableClosingConfirmation?.();
  else t.disableClosingConfirmation?.();
}

/** Do'stga ulashish: Telegram ichida inline rejim orqali chat tanlash oynasi ochiladi. */
export function shareApp(text = ''): boolean {
  const t = tg();
  if (t?.switchInlineQuery && atLeast('6.7')) { t.switchInlineQuery(text, ['users', 'groups', 'channels']); return true; }
  return false;
}

/** Telegram «Orqaga» tugmasini vaqtincha shu funksiyaga bog'laydi (qaytaradi: tozalash). */
export function tgBack(cb: () => void): () => void {
  const b = tg()?.BackButton as (TgFull['BackButton'] & { offClick?: (cb: () => void) => void }) | undefined;
  if (!b || !atLeast('6.1')) return () => undefined;
  b.onClick?.(cb);
  b.show?.();
  return () => { b.offClick?.(cb); b.hide?.(); };
}

/** Bosh ekranga qo'shish (Telegram 8.0+). */
export function canAddHome(): boolean { return !!tg()?.addToHomeScreen && atLeast('8.0'); }
export function addHome(): void {
  if (canAddHome()) { try { tg()!.addToHomeScreen!(); return; } catch { /* to'g'ridan-to'g'ri yo'l */ } }
  // Telegram skripti versiyani aniqlay olmasa ham — buyruq Telegram'ga to'g'ridan-to'g'ri yuboriladi.
  const w = window as unknown as { TelegramWebviewProxy?: { postEvent: (t: string, d: string) => void } };
  if (w.TelegramWebviewProxy?.postEvent) w.TelegramWebviewProxy.postEvent('web_app_add_to_home_screen', '');
  else if (window.parent !== window) window.parent.postMessage(JSON.stringify({ eventType: 'web_app_add_to_home_screen', eventData: '' }), '*');
}

/**
 * Bosh ekranga qo'shish va natijani kutish. Telegram muvaffaqiyatda «homeScreenAdded» yuboradi; Android'da
 * Telegram'ga «ish stoli yorliqlari» ruxsati berilmagan bo'lsa, u jim qoladi — 5 s ichida xabar kelmasa 'unknown'.
 */
export function addHomeWithResult(): Promise<'added' | 'already' | 'unknown'> {
  const t = tg();
  return new Promise((resolve) => {
    let done = false;
    const finish = (r: 'added' | 'already' | 'unknown') => {
      if (done) return;
      done = true;
      t?.offEvent?.('homeScreenAdded', onAdded);
      resolve(r);
    };
    const onAdded = () => finish('added');
    t?.onEvent?.('homeScreenAdded', onAdded);
    if (canAddHome() && t?.checkHomeScreenStatus) {
      try {
        t.checkHomeScreenStatus((st) => {
          if (st === 'added') finish('already');
        });
      } catch { /* e'tiborsiz */ }
    }
    addHome();
    window.setTimeout(() => finish('unknown'), 5000);
  });
}

/** Ilovani tashqi brauzerda ochish (u yerdan «Ilovani o'rnatish» — PWA). */
export function openInBrowser(): void {
  const url = `${location.origin}${location.pathname}?install=1`;
  const t = tg();
  if (t?.openLink && atLeast('6.4')) t.openLink(url);
  else window.open(url, '_blank');
}

// Brauzerda (Telegram'dan tashqarida): «Ilovani o'rnatish» oynasi (PWA).
type InstallEvent = Event & { prompt: () => Promise<void> };
let deferredInstall: InstallEvent | null = null;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstall = e as InstallEvent;
    window.dispatchEvent(new Event('safar:installable'));
  });
}
export function canInstallPwa(): boolean { return !!deferredInstall; }
export async function installPwa(): Promise<boolean> {
  if (!deferredInstall) return false;
  const e = deferredInstall;
  deferredInstall = null;
  await e.prompt();
  return true;
}

const TOP_TABS = new Set(['', 'learn', 'practice', 'tutor', 'profile']);
const OPENABLE = new Set(['learn', 'practice', 'tutor', 'profile', 'help', 'phrases', 'dict', 'super']);

function paint(): void {
  const t = tg();
  if (!t) return;
  const bg = getComputedStyle(document.documentElement).backgroundColor || getComputedStyle(document.body).backgroundColor;
  const hex = toHex(bg);
  if (!hex) return;
  if (atLeast('6.1')) { t.setHeaderColor?.(hex); t.setBackgroundColor?.(hex); }
  if (atLeast('7.10')) t.setBottomBarColor?.(hex);
}
function toHex(c: string): string | null {
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c);
  if (!m) return /^#[0-9a-f]{6}$/i.test(c) ? c : null;
  return '#' + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('');
}

function insets(): void {
  const t = tg();
  if (!t) return;
  const s = t.safeAreaInset ?? {};
  const c = t.contentSafeAreaInset ?? {};
  const st = document.documentElement.style;
  st.setProperty('--tg-top', `${(s.top ?? 0) + (c.top ?? 0)}px`);
  st.setProperty('--tg-bottom', `${(s.bottom ?? 0) + (c.bottom ?? 0)}px`);
}

function backButton(): void {
  const t = tg();
  const b = t?.BackButton;
  if (!b || !atLeast('6.1')) return;
  b.onClick?.(() => history.length > 1 ? history.back() : (location.hash = '#/learn'));
  const sync = () => {
    const page = location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
    if (TOP_TABS.has(page) || page.startsWith('tgWebApp')) b.hide?.(); else b.show?.();
  };
  window.addEventListener('hashchange', sync);
  sync();
}

/** Bot tugmasi yoki t.me/bot?startapp=help havolasidan kelgan bo'limni ochadi. */
function openStart(): void {
  const t = tg();
  const fromQuery = new URLSearchParams(location.search).get('tab') ?? '';
  const param = (t?.initDataUnsafe?.start_param ?? fromQuery).toLowerCase();
  if (OPENABLE.has(param)) location.hash = `#/${param}`;
}

let done = false;
export function installTelegramApp(): void {
  if (done || !inTelegram()) return;
  const boot = () => {
    const t = tg();
    if (!t?.ready) return false;
    done = true;
    document.documentElement.classList.add('in-tg');
    t.ready();
    t.expand?.();
    if (atLeast('7.7')) t.disableVerticalSwipes?.();
    paint(); insets(); backButton(); openStart();
    t.onEvent?.('safeAreaChanged', insets);
    t.onEvent?.('contentSafeAreaChanged', insets);
    t.onEvent?.('themeChanged', paint);
    new MutationObserver(() => setTimeout(paint, 50)).observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang', 'data-theme'] });
    // Tugma, tab va javob variantlari bosilganda yengil tebranish.
    document.addEventListener('click', (e) => {
      const el = (e.target as Element | null)?.closest?.('button, a.btn, .tab, [role="button"]');
      if (el) haptic('tap');
    }, { passive: true, capture: true });
    return true;
  };
  if (!boot()) {
    let n = 0;
    const id = window.setInterval(() => (boot() || ++n > 40) && clearInterval(id), 250);
  }
}
