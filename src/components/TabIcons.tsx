// Pastki menyu ikonkalari — chiziqli, rang `currentColor` dan; faol holatda ichi yengil to'ldiriladi.
import type { ReactNode } from 'react';

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

const T = (on: boolean) => ({ fill: on ? 'currentColor' : 'none', fillOpacity: on ? 0.16 : 0 });

// Safar «D · Yumshoq»: oddiy chiziqli ikonkalar; faol bo'limda ichi och rangga to'ladi.
const ICONS: Record<string, (on: boolean) => ReactNode> = {
  // Darslar — ochiq kitob
  learn: (on) => (
    <>
      <path d="M12 6.5C10.2 5 7.6 4.4 4 4.6v13.2c3.6-.2 6.2.4 8 1.9 1.8-1.5 4.4-2.1 8-1.9V4.6c-3.6-.2-6.2.4-8 1.9z" {...S} {...T(on)} />
      <path d="M12 6.5v13.2" {...S} />
    </>
  ),
  // AI ustoz — suhbat pufakchasi
  tutor: (on) => (
    <>
      <path d="M20.5 11.6a8.2 8.2 0 01-11.9 7.3L4 20l1.1-4.2a8.2 8.2 0 1115.4-4.2z" {...S} {...T(on)} />
      <path d="M8.6 11.8h.01M12 11.8h.01M15.4 11.8h.01" {...S} strokeWidth={2.6} />
    </>
  ),
  // Mashq — nishon
  practice: (on) => (
    <>
      <circle cx="12" cy="12" r="8.4" {...S} {...T(on)} />
      <circle cx="12" cy="12" r="4.4" {...S} />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </>
  ),
  // Turnir — kubok
  leagues: (on) => (
    <>
      <path d="M7.4 4h9.2v5.4a4.6 4.6 0 01-9.2 0z" {...S} {...T(on)} />
      <path d="M7.4 6H4.2c0 3 1.4 4.6 3.6 4.8M16.6 6h3.2c0 3-1.4 4.6-3.6 4.8M12 14v3.4M8.4 20.2h7.2M9.4 20.2c0-1.6 1.1-2.8 2.6-2.8s2.6 1.2 2.6 2.8" {...S} />
    </>
  ),
  // Do'kon — sumka
  shop: (on) => (
    <>
      <path d="M5.2 8h13.6l-1 12H6.2z" {...S} {...T(on)} />
      <path d="M9 10.4V7a3 3 0 016 0v3.4" {...S} />
    </>
  ),
  // Profil — odam
  profile: (on) => (
    <>
      <circle cx="12" cy="8.6" r="3.8" {...S} {...T(on)} />
      <path d="M4.8 20.4c.8-3.6 3.6-5.6 7.2-5.6s6.4 2 7.2 5.6" {...S} />
    </>
  ),
};

export function TabIcon({ id, on }: { id: string; on: boolean }) {
  return (
    <svg className={`tab-ico ti-${id}`} viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
      {ICONS[id]?.(on)}
    </svg>
  );
}
