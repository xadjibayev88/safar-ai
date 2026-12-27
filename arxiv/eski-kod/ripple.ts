import { motionAllowed } from './motion';

// Bosilgan joydan tarqaladigan yumshoq to'lqin (ripple) — tugma, javob, karta va menyuda.
const SEL = '.btn, .choice, .option, .pr-main, .pr-tile, .word-row, .lunit-btn, .bottombar .tab, .wod-btn, .seg button, .lang-chip, .pf-stat, .setting-row, .match-card';

export function installRipple(): void {
  if (typeof document === 'undefined') return;
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!motionAllowed()) return;
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(SEL);
      if (!el || (el as HTMLButtonElement).disabled) return;
      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 2;
      const dot = document.createElement('span');
      dot.className = 'rpl';
      dot.style.width = dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - r.left - size / 2}px`;
      dot.style.top = `${e.clientY - r.top - size / 2}px`;
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      el.classList.add('rpl-host');
      el.appendChild(dot);
      dot.addEventListener('animationend', () => dot.remove(), { once: true });
      window.setTimeout(() => dot.remove(), 900);
    },
    { passive: true },
  );
}
