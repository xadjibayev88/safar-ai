// Shaxsiy reja: darslar ekranidagi karta, tepadagi «X kun» belgisi va reja tuzish oynasi.
import { useEffect, useState } from 'react';
import { targetLang, targetMeta } from '../langs';
import { COUNTRIES, JOBS, PLAN_LEVELS, PLAN_MINUTES, dateIn, daysLeft, loadPlan, savePlan, todayPlan, type Plan } from '../engine/plan';
import { loadPrefs, savePrefs } from '../engine/voice/prefs';
import { dayKey } from '../engine/time';
import { useStore } from '../state/store';
import { CountUp } from './CountUp';
import { Ic } from './Icons';

const CHEVRON = <svg className="trip-go" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5.5l6.5 6.5L9 18.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" /></svg>;

/** Joriy til rejasi; boshqa joyda saqlansa yangilanadi. */
export function usePlan(): Plan | null {
  const [plan, setPlan] = useState<Plan | null>(() => loadPlan());
  useEffect(() => {
    const on = () => setPlan(loadPlan());
    window.addEventListener('safar:plan', on);
    return () => window.removeEventListener('safar:plan', on);
  }, []);
  return plan;
}

export function emptyPlan(): Plan {
  return { country: COUNTRIES[targetLang()][0], date: null, job: '', level: 'zero', minutes: 20 };
}

const QUICK_MONTHS: { m: number; label: string }[] = [
  { m: 1, label: '1 oy' },
  { m: 3, label: '3 oy' },
  { m: 6, label: '6 oy' },
  { m: 12, label: '1 yil' },
];

/** Davlat, sana, kasb, daraja va kunlik vaqt — onboarding va tahrirlashda bir xil. */
export function PlanFields({ plan, onChange, showLevel = true }: { plan: Plan; onChange: (p: Plan) => void; showLevel?: boolean }) {
  const set = (p: Partial<Plan>) => onChange({ ...plan, ...p });
  const countries = [...COUNTRIES[targetLang()], 'Boshqa davlat'];
  const customJob = plan.job !== '' && !JOBS.includes(plan.job);
  return (
    <div className="plan-fields">
      <div className="plan-q">
        <b>Qaysi davlatga?</b>
        <div className="plan-chips">
          {countries.map((c) => (
            <button key={c} type="button" className={`plan-chip ${plan.country === c ? 'on' : ''}`} onClick={() => set({ country: c })} aria-pressed={plan.country === c}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className="plan-q">
        <b>Qachon ketasiz?</b>
        <div className="plan-chips">
          {QUICK_MONTHS.map((q) => (
            <button key={q.m} type="button" className="plan-chip" onClick={() => set({ date: dateIn(q.m) })}>
              {q.label}
            </button>
          ))}
          <button type="button" className={`plan-chip ${plan.date === null ? 'on' : ''}`} onClick={() => set({ date: null })} aria-pressed={plan.date === null}>
            Hali aniq emas
          </button>
        </div>
        <input
          className="text-input plan-date"
          type="date"
          aria-label="Ketish sanasi"
          min={dayKey()}
          value={plan.date ?? ''}
          onChange={(e) => set({ date: e.target.value || null })}
        />
      </div>
      <div className="plan-q">
        <b>Qaysi ishda ishlaysiz?</b>
        <div className="plan-chips">
          {JOBS.map((j) => (
            <button
              key={j}
              type="button"
              className={`plan-chip ${plan.job === j || (j === 'Boshqa' && customJob) ? 'on' : ''}`}
              onClick={() => set({ job: j })}
              aria-pressed={plan.job === j}
            >
              {j}
            </button>
          ))}
        </div>
        {(plan.job === 'Boshqa' || customJob) && (
          <input
            className="text-input"
            maxLength={40}
            placeholder="Kasbingiz (masalan: elektrik)"
            value={plan.job === 'Boshqa' ? '' : plan.job}
            onChange={(e) => set({ job: e.target.value.trim() ? e.target.value : 'Boshqa' })}
          />
        )}
      </div>
      {showLevel && (
        <div className="plan-q">
          <b>{targetMeta().name}ni qanchalik bilasiz?</b>
          <div className="plan-chips">
            {PLAN_LEVELS.map((l) => (
              <button key={l.id} type="button" className={`plan-chip ${plan.level === l.id ? 'on' : ''}`} onClick={() => set({ level: l.id })} aria-pressed={plan.level === l.id}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="plan-q">
        <b>Kuniga qancha vaqt ajratasiz?</b>
        <div className="plan-chips">
          {PLAN_MINUTES.map((m) => (
            <button key={m} type="button" className={`plan-chip ${plan.minutes === m ? 'on' : ''}`} onClick={() => set({ minutes: m })} aria-pressed={plan.minutes === m}>
              {m} daqiqa
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PlanSheet({ onClose }: { onClose: () => void }) {
  const [plan, setPlan] = useState<Plan>(() => loadPlan() ?? emptyPlan());
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="sheet plan-sheet" role="dialog" aria-label="Shaxsiy reja" onClick={(e) => e.stopPropagation()}>
        <h3>Shaxsiy reja</h3>
        <p className="muted">Javoblaringizga qarab kunlik reja tuzamiz. Ma'lumot faqat shu qurilmada saqlanadi.</p>
        <PlanFields plan={plan} onChange={setPlan} />
        <button
          type="button"
          className="btn btn-primary btn-lg"
          disabled={!plan.job}
          onClick={() => {
            savePlan(plan);
            onClose();
          }}
        >
          Saqlash
        </button>
        <button type="button" className="btn btn-text" onClick={onClose}>
          Bekor qilish
        </button>
      </div>
    </div>
  );
}

function openInterview() {
  savePrefs({ ...loadPrefs(), role: 'interview' });
  location.hash = '#/tutor';
}

/** Darslar ekranining pastidagi karta: hisoblagich va bugungi reja. */
export function PlanCard() {
  const plan = usePlan();
  const { state } = useStore();
  const [edit, setEdit] = useState(false);
  if (!plan) {
    return (
      <section className="trip-card empty">
        <span className="trip-ic" aria-hidden="true"><Ic name="compass" size={24} /></span>
        <div>
          <b>Shaxsiy rejangizni tuzing</b>
          <p className="muted">Qayerga, qachon va qaysi ishga ketishingizni ayting — kunlik reja va ketishingizgacha kunlarni hisoblab beramiz.</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setEdit(true)}>
          Reja tuzish
        </button>
        {edit && <PlanSheet onClose={() => setEdit(false)} />}
      </section>
    );
  }
  const days = daysLeft(plan);
  const t = todayPlan(plan, state);
  const lessonsOk = t.lessonsDone >= t.lessons;
  return (
    <section className="trip-card">
      <header className="trip-head">
        <span>
          <small>Mening rejam</small>
          <b>{plan.country}</b>
          {plan.job && plan.job !== 'Boshqa' && <small>{plan.job}</small>}
        </span>
        <button type="button" className="icon-btn" aria-label="Tahrirlash" onClick={() => setEdit(true)}>
          <Ic name="pencil" size={20} />
        </button>
      </header>
      <div className={`trip-count ${days === null ? 'none' : ''}`}>
        {days === null ? (
          <p>Ketish sanasi hali aniq emas. Sanani kiritsangiz, ketishingizgacha necha kun qolganini ko'rsatamiz.</p>
        ) : (
          <>
            <b className="trip-days"><CountUp value={days} /></b>
            <span>{days === 0 ? 'Bugun ketasiz — omad!' : 'kun qoldi — ketishingizga'}</span>
            <Ic name="calendar" size={26} className="trip-cal" />
          </>
        )}
      </div>
      <ul className="trip-today" aria-label="Bugungi reja">
        <li className={lessonsOk ? 'ok' : ''}>
          <span className="trip-row">
            <span className="trip-ic"><Ic name={lessonsOk ? 'check' : 'book'} size={20} /></span>
            <span className="trip-t">
              <b>{`${t.lessons} ta dars`}</b>
              <span className="trip-bar"><i style={{ transform: `scaleX(${Math.min(1, t.lessonsDone / t.lessons)})` }} /></span>
            </span>
            <small>{`${Math.min(t.lessonsDone, t.lessons)} / ${t.lessons}`}</small>
          </span>
        </li>
        <li>
          <a className="trip-row" href="#/practice">
            <span className="trip-ic"><Ic name="refresh" size={20} /></span>
            <span className="trip-t"><b>{`${t.words} ta so'zni takrorlash`}</b></span>
            {CHEVRON}
          </a>
        </li>
        <li>
          <button type="button" className="trip-row" onClick={openInterview}>
            <span className="trip-ic"><Ic name="mic" size={20} /></span>
            <span className="trip-t"><b>{`${t.talk} daqiqa ish suhbati mashqi`}</b></span>
            {CHEVRON}
          </button>
        </li>
      </ul>
      {t.tight && <p className="trip-warn">Sana yaqin: hamma darsga ulgurish uchun kuniga ko'proq vaqt ajrating.</p>}
      {edit && <PlanSheet onClose={() => setEdit(false)} />}
    </section>
  );
}

/** Tepadagi panel uchun: «87 kun» — bosilsa reja oynasi ochiladi. */
export function PlanPill() {
  const plan = usePlan();
  const [edit, setEdit] = useState(false);
  const days = plan ? daysLeft(plan) : null;
  if (days === null) return null;
  return (
    <>
      <button type="button" className="stat plan-pill" title="Ketishingizgacha qolgan kunlar" aria-label={`Ketishingizga ${days} kun qoldi`} onClick={() => setEdit(true)}>
        <Ic name="calendar" size={16} /> <b>{days} kun</b>
      </button>
      {edit && <PlanSheet onClose={() => setEdit(false)} />}
    </>
  );
}
