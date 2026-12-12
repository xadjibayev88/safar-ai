// Aylantirish harakatlari: GSAP ScrollTrigger (kartalar navbat bilan chiqishi, sarlavha parallaksi, raqamlar sanalishi)
// va Lenis (kompyuterda sichqoncha g'ildiragi bilan silliq aylantirish).
// Telefon va Telegram'da aylantirish tabiiy qoladi (Lenis faqat sichqonchada) — barmoq ostida qotish bo'lmaydi.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motionAllowed } from './motion';

gsap.registerPlugin(ScrollTrigger);

let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;

/** Faqat sichqonchali qurilmada va harakat ruxsat etilganda. */
async function startLenis(): Promise<void> {
  if (lenis || !motionAllowed() || !window.matchMedia?.('(pointer: fine)').matches) return;
  const { default: Lenis } = await import('lenis');
  const l = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false, prevent: (n: HTMLElement) => !!n.closest?.('.lm-panel, .modal, .sheet, [data-lenis-prevent]') });
  l.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => l.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis = l;
}

const CARDS = '.ph-entry, .hp-card, .pf-stat, .lunit-card, .wod, .card, .scard, .pcard, .st-card, .panel, .word-row, .setting, .section-title, .lb-row';

let ctx: gsap.Context | null = null;
const seen = new WeakSet<HTMLElement>();
const touch = () => !window.matchMedia?.('(pointer: fine)').matches;

/** Aktiv sahifa paydo bo'lishini kutib (kech yuklanadigan ekranlar), effektlarni qo'yadi. */
export function pageFxSoon(): () => void {
  let n = 0;
  let id = 0;
  const tryIt = () => {
    const root = document.querySelector<HTMLElement>('.tab-pane:not([hidden])');
    if (root?.querySelector('.page, .learn, .path')) return pageFx(root);
    if (++n < 12) id = window.setTimeout(tryIt, 120);
  };
  id = window.setTimeout(tryIt, 30);
  return () => clearTimeout(id);
}

/** Sahifa (tab) almashganda chaqiriladi: eski triggerlar tozalanadi, yangi sahifaga effektlar qo'yiladi. */
export function pageFx(root: HTMLElement | null): void {
  ctx?.revert();
  ctx = null;
  // Telefonda (barmoq) GSAP/ScrollTrigger umuman ishlamaydi: har tab almashganda refresh() uzun sahifani
  // qayta o'lchab qotirardi va pastdagi kartalarni yashirib qo'yardi (egasi 2026-12-12: «eng tez ilova»).
  if (!root || !motionAllowed() || touch()) return;
  // Kirish harakati har tabda faqat birinchi ochilishda (har almashtirishda qayta yashirib-chiqarish telefonni qotirardi).
  const first = !seen.has(root);
  seen.add(root);
  void startLenis();
  ctx = gsap.context(() => {
    // Kartalar: ekranga kirganda pastdan yengil ko'tarilib, navbat bilan chiqadi.
    // Ekrandan yuqorida qolganlar (orqaga qaytilganda) tegilmaydi — faqat ko'rinayotgan va pastdagilari.
    const items = gsap.utils.toArray<HTMLElement>(root.querySelectorAll(CARDS)).filter((el) => !el.closest('.session, .modal-back, .lm-scrim') && el.getBoundingClientRect().bottom > 0);
    if (first) gsap.set(items, { autoAlpha: 0, y: 22 });
    if (first) ScrollTrigger.batch(items, {
      start: 'top 94%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.06, overwrite: true, clearProps: 'transform,opacity,visibility' }),
    });

    // Sarlavha: aylantirganda sekinroq siljiydi va xiralashadi (chuqurlik hissi).
    if (!touch()) root.querySelectorAll<HTMLElement>('.page-title').forEach((t) => {
      gsap.to(t, { yPercent: 40, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: t, start: 'top 12%', end: 'bottom -40%', scrub: true } });
    });

    // Statistika raqamlari: ko'ringanda 0 dan sanab chiqadi.
    if (first) root.querySelectorAll<HTMLElement>('.pf-stat b, .pf-stat strong, .stat-num').forEach((el) => {
      // React'ning o'z matn tuguni o'zgartiriladi (almashtirilmaydi) — keyingi yangilanishlar buzilmaydi.
      const node = el.childNodes.length === 1 && el.firstChild?.nodeType === Node.TEXT_NODE ? (el.firstChild as Text) : null;
      const txt = (node?.nodeValue ?? '').trim();
      if (!node || !/^\d{1,6}$/.test(txt)) return;
      const to = Number(txt);
      if (!to) return;
      const obj = { v: 0 };
      gsap.to(obj, { v: to, duration: 1.1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 95%', once: true }, onUpdate: () => { node.nodeValue = String(Math.round(obj.v)); }, onComplete: () => { node.nodeValue = txt; } });
    });

    // Darslar xaritasi: tugunlar ko'ringanda «pop» bilan kattalashadi.
    if (first) gsap.utils.toArray<HTMLElement>(root.querySelectorAll('.lnode-btn')).forEach((n) => {
      gsap.from(n, { scale: 0.6, autoAlpha: 0, duration: 0.45, ease: 'back.out(2)', scrollTrigger: { trigger: n, start: 'top 98%', once: true } });
    });
  }, root);
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

/** Globus kabi sahnalar uchun: element ekrandan o'tish ulushi (0..1) o'zgarganda chaqiriladi. */
export function scrubProgress(el: HTMLElement, cb: (p: number) => void): () => void {
  const st = ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: (s) => cb(s.progress) });
  return () => st.kill();
}
