// Shriftlar ilovaning o'zidan beriladi (GDPR: foydalanuvchi IP'si Google'ga ketmaydi).
// Uslublar: eski joylashuv pastki qatlamda (ui/eski.css), ustida «Aurora Shisha» (ui/*.css).
import './ui/eski.css';
import './ui/tokens.css';
import './ui/base.css';
import './ui/glass.css';
import './ui/controls.css';
import './ui/shell.css';
import './ui/screens.css';
import './ui/scenes.css';
import './ui/ilova.css';
import './ui/pin.css';
import { installPress } from './engine/press';
import { initTheme } from './engine/theme';
import { initPerf } from './engine/perf';
import { targetLang } from './langs';
import { loadCourse } from './data/course-load';
import { initMotionPref } from './engine/reduce-motion';

installPress();

initMotionPref();

initTheme();
// Har til o'z rang palitrasini oladi (theme-safar.css, html[data-lang]).
document.documentElement.dataset.lang = targetLang();

// Qurilma darajasi: lite (blur va og'ir soyalar yo'q), weak (3D o'rniga rasm, faqat xiralashish).
initPerf();

// Faqat joriy til kursi yuklanadi, keyin ilova (boot.tsx) — boshqa 5 tilning darslari yuklanmaydi.
// Muhim: avval kurs, keyin ilova. course.ts COURSE ni modul yuklanganda bir marta oladi — ilova kursdan oldin
// yuklansa ro'yxat bo'sh qolardi (egasi 2026-12-19: «darajalar yo'qoldi»).
void loadCourse(targetLang())
  .catch(() => loadCourse('de'))
  .catch(() => [])
  .then(() => import('./boot'))
  .then((m) => m.boot());

declare const __BUILD__: string;

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    // Versiya sw.js manzilida — har build'da yangi service worker o'rnatiladi va eski kesh o'chadi.
    navigator.serviceWorker.register(`./sw.js?v=${__BUILD__}`).catch(() => undefined);
  });
  // Eslatma: yangi service worker boshqaruvni olganda sahifani QAYTA YUKLAMAYMIZ — sahifa (index.html) har doim
  // tarmoqdan yangi olinadi, ya'ni allaqachon yangi versiyada. Avval bu yerdagi reload birinchi kirishda va har
  // deploydan keyin ilovani ikki marta ochardi (PIN ekrani ikki marta chiqardi).
}

// Yangi versiya chiqdimi? Ochilganda, ekranga qaytganda va har 5 daqiqada tekshiriladi.
if (import.meta.env.PROD) {
  let checking = false;
  const check = async () => {
    if (checking || document.visibilityState !== 'visible') return;
    checking = true;
    try {
      const r = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
      const v = (await r.json()) as { build?: string };
      if (v.build && v.build !== __BUILD__) {
        // Dars yoki suhbat o'rtasida bo'lmasa — darhol yangilaymiz.
        // PIN ekrani ochiq bo'lsa ham kutamiz — aks holda qulf ekrani ikki marta chiqadi.
        const busy = document.querySelector('.call, .tk, .session, .vault, .modal-back:not(.bye)');
        if (!busy) {
          const reg = await navigator.serviceWorker?.getRegistration();
          await reg?.update().catch(() => undefined);
          location.reload();
        }
      }
    } catch {
      /* internet yo'q — keyinroq */
    } finally {
      checking = false;
    }
  };
  window.addEventListener('load', () => setTimeout(check, 1500));
  document.addEventListener('visibilitychange', check);
  setInterval(check, 5 * 60_000);
}
