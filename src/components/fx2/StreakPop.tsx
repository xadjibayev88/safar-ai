import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useStore } from '../../state/store';

// Yuqori paneldagi seriya tugmasi: bosilganda oxirgi 7 kun va bugungi maqsad ko'rinadigan kichik oyna.
const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const NAMES = ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'];

export function StreakPop({ className, children }: { className: string; children: ReactNode }) {
  const { state } = useStore();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', off);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', off);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    const xp = state.xpByDay[key(d)] ?? 0;
    return { name: NAMES[d.getDay()], xp, today: i === 6 };
  });
  const todayXp = days[6].xp;
  const p = Math.min(1, todayXp / Math.max(1, state.dailyGoal));
  return (
    <div className="spop-wrap" ref={ref}>
      <button type="button" className={className} aria-expanded={open} aria-haspopup="dialog" title="Kunlik seriya" onClick={() => setOpen((o) => !o)}>
        {children}
      </button>
      {open && (
        <div className="spop" role="dialog" aria-label="Seriya va bugungi maqsad">
          <div className="spop-top">
            <b>{state.streak} kun ketma-ket</b>
            <small>{p >= 1 ? 'Bugungi maqsad bajarildi!' : `Bugun yana ${Math.max(0, state.dailyGoal - todayXp)} ball qoldi`}</small>
          </div>
          <div className="spop-days">
            {days.map((d, i) => (
              <span key={i} className={`spop-day ${d.xp > 0 ? 'on' : ''} ${d.today ? 'today' : ''}`} style={{ ['--i' as string]: i }}>
                <i aria-hidden="true">{d.xp > 0 ? '✓' : ''}</i>
                <small>{d.name}</small>
              </span>
            ))}
          </div>
          <div className="spop-goal" aria-label={`Bugun ${todayXp} / ${state.dailyGoal}`}>
            <span style={{ width: `${Math.max(4, p * 100)}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}
