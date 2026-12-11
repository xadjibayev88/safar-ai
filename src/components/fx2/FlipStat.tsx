import { useState, type ReactNode } from 'react';

// Profil statistikasi kartasi: bosilganda ag'dariladi va qisqa maslahat ko'rsatadi.
export function FlipStat({ ico, val, label, tip }: { ico: ReactNode; val: number; label: string; tip: string }) {
  const [back, setBack] = useState(false);
  return (
    <button type="button" className={`pf-stat flip-stat ${back ? 'is-flipped' : ''}`} onClick={() => setBack((b) => !b)} aria-label={`${label}: ${val}. ${back ? '' : tip}`}>
      <span className="fs-face fs-front">
        <span className="pf-stat-ico">{ico}</span>
        <b>{val}</b>
        <small>{label}</small>
      </span>
      <span className="fs-face fs-back">
        <small>{tip}</small>
      </span>
    </button>
  );
}
