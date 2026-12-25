// Bosh sahifaning yuqori qismi: Safar, bugungi dars, kunlik maqsad va tez yo'llar.
import { COURSE } from '../data/course';
import { isLessonUnlocked } from '../engine/game';
import { dayKey } from '../engine/time';
import { useStore } from '../state/store';
import { Mascot3D } from '../mascot3d';
import { WeekStrip } from './WeekStrip';
import type { SessionConfig } from '../screens/Session';
import { Ic, type IconName } from './Icons';
import { Sky } from './Sky';
import { openSearch } from './openSearch';

const MORNING = 5, DAY = 12, EVENING = 18, NIGHT = 23;
function greeting(hour: number): string {
  if (hour >= MORNING && hour < DAY) return 'Xayrli tong';
  if (hour >= DAY && hour < EVENING) return 'Xayrli kun';
  return hour >= EVENING && hour < NIGHT ? 'Xayrli kech' : 'Tungi dars';
}

const QUICK: readonly { icon: IconName; label: string; run: () => void }[] = [
  { icon: 'mic', label: 'Gapirish', run: () => { location.hash = '#/tutor'; } },
  { icon: 'brain', label: 'Takrorlash', run: () => { location.hash = '#/practice'; } },
  { icon: 'letters', label: "Lug'at", run: () => { location.hash = '#/dict'; } },
  { icon: 'search', label: 'Qidiruv', run: openSearch },
];

function nextLesson(done: Record<string, number>, unlocked: (id: string) => boolean) {
  for (const [i, u] of COURSE.entries()) {
    const lesson = u.lessons.find((l) => !done[l.id] && unlocked(l.id));
    if (lesson) return { line: i + 1, unit: u, lesson };
  }
  return null;
}

/** Bo'lim rangi: osmonning uch rangi navbat bilan (tokens.css). */
export const routeTone = (i: number): string => `var(--route-${(i % 3) + 1})`;

function Ticket({ small, title, onClick }: { small: string; title: string; onClick: () => void }) {
  return (
    <button type="button" className="tkt" onClick={onClick}>
      <span className="tkt-main"><small>{small}</small><b>{title}</b></span>
      <span className="tkt-stub"><Ic name="play" size={22} /></span>
    </button>
  );
}

export function HomeHero({ onStart, onLocate }: { onStart: (c: SessionConfig) => void; onLocate: () => void }) {
  const { state } = useStore();
  const next = nextLesson(state.lessonsDone, (id) => isLessonUnlocked(state, id));
  const today = state.xpByDay[dayKey()] ?? 0;
  const share = Math.min(1, today / state.dailyGoal);
  const name = state.name.trim();
  return (
    <>
      <section className="hero" data-mascot-hero aria-label="Bugungi dars">
        <Sky />
        <h1>{greeting(new Date().getHours())}{name && <>,<br />{name}</>}</h1>
        {next && (
          <button type="button" className="hero-where" onClick={onLocate} style={{ ['--unit' as string]: routeTone(next.line - 1) }}>
            <span className="ml-num">{next.line}</span> {next.unit.title}
          </button>
        )}
        <Mascot3D emotion="auto" size={264} interactive talks="top" className="hero-vivi" />
        {next ? (
          <Ticket small={state.lessonsCompleted ? 'Davom etish' : 'Birinchi dars'} title={next.lesson.title} onClick={() => onStart({ kind: 'lesson', lessonId: next.lesson.id })} />
        ) : (
          <Ticket small="Kurs tugagan" title="Takrorlash mashqi" onClick={() => onStart({ kind: 'practice', mode: 'smart' })} />
        )}
      </section>
      <section className="today">
        <div className="today-goal">
          <b>{share >= 1 ? 'Bugungi maqsad bajarildi' : 'Bugungi maqsad'}</b>
          <span>{today} / {state.dailyGoal} XP</span>
          <div className="bar" role="progressbar" aria-label="Kunlik maqsad" aria-valuenow={Math.round(share * 100)} aria-valuemin={0} aria-valuemax={100}><i style={{ transform: `scaleX(${share})` }} /></div>
        </div>
        <WeekStrip />
      </section>
      <nav className="quick" aria-label="Tez yo'llar">
        {QUICK.map((q) => (
          <button key={q.label} type="button" onClick={q.run}><span><Ic name={q.icon} size={24} /></span>{q.label}</button>
        ))}
      </nav>
    </>
  );
}
