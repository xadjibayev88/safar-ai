// Shaxsiy reja: darslar ekranidagi karta, tepadagi «X kun» belgisi va reja tuzish oynasi.
import { useEffect, useState } from 'react';
import { targetLang, targetMeta } from '../langs';
import { COUNTRIES, JOBS, PLAN_LEVELS, PLAN_MINUTES, dateIn, daysLeft, loadPlan, savePlan, todayPlan, type Plan } from '../engine/plan';
import { loadPrefs, savePrefs } from '../engine/voice/prefs';
import { dayKey } from '../engine/time';
import { useStore } from '../state/store';
import { Ic } from './Icons';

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
      <section className="plan-card empty">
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
    <section className="plan-card">
      <header className="plan-head">
        <span>
          <small>Mening rejam</small>
          <b>
            {plan.country}
            {plan.job && plan.job !== 'Boshqa' ? ` · ${plan.job}` : ''}
          </b>
        </span>
        <button type="button" className="plan-edit" onClick={() => setEdit(true)}>
          Tahrirlash
        </button>
      </header>
      <div className="plan-count">
        {days === null ? (
          <p className="muted">Ketish sanasi hali aniq emas. Sanani kiritsangiz, ketishingizgacha necha kun qolganini ko'rsatamiz.</p>
        ) : (
          <>
            <b className="plan-days">{days}</b>
            <span>{days === 0 ? 'Bugun ketasiz — omad!' : 'kun qoldi — ketishingizga'}</span>
          </>
        )}
      </div>
      <ul className="plan-today" aria-label="Bugungi reja">
        <li className={lessonsOk ? 'ok' : ''}>
          <Ic name={lessonsOk ? 'check' : 'book'} size={18} />
          <span>{`${t.lessons} ta dars`}</span>
          <small>{`${Math.min(t.lessonsDone, t.lessons)} / ${t.lessons}`}</small>
        </li>
        <li>
          <Ic name="refresh" size={18} />
          <a href="#/practice">{`${t.words} ta so'zni takrorlash`}</a>
        </li>
        <li>
          <Ic name="mic" size={18} />
          <button type="button" className="plan-link" onClick={openInterview}>
            {`${t.talk} daqiqa ish suhbati mashqi`}
          </button>
        </li>
      </ul>
      {t.tight && <p className="plan-warn">Sana yaqin: hamma darsga ulgurish uchun kuniga ko'proq vaqt ajrating.</p>}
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
