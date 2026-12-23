// Haftalik faollik chizig'i (olov — o'qilgan kun). Natija ekranidan ajratildi: gsap va 3D asosiy paketga tushmasin.
import { Ic } from './Icons';
import { currentLang, dateLang } from '../i18n';
import { dayKey, addDays, WEEKDAYS_SHORT, parseDay } from '../engine/time';
import { useStore } from '../state/store';

function weekdayLabels(): string[] {
  const lang = currentLang();
  if (lang === 'uz') return WEEKDAYS_SHORT;
  const f = new Intl.DateTimeFormat(dateLang(), { weekday: 'short' });
  // 2024-01-01 — dushanba
  return Array.from({ length: 7 }, (_, i) => f.format(new Date(2024, 0, 1 + i)).replace(/\.$/, '').slice(0, 3));
}

export function WeekStrip() {
  const { state } = useStore();
  const today = dayKey();
  const dow = (parseDay(today).getDay() + 6) % 7;
  const monday = addDays(today, -dow);
  return (
    <div className="week-strip">
      {weekdayLabels().map((d, i) => {
        const k = addDays(monday, i);
        const active = (state.xpByDay[k] ?? 0) > 0;
        const frozen = state.frozenDays.includes(k);
        return (
          <div key={d} className={`wd ${k === today ? 'today' : k > today ? 'next' : ''}`}>
            <span>{d}</span>
            <div className={`wd-dot ${active ? 'on' : frozen ? 'frozen' : ''}`}>{active ? <Ic name="flame" size={18} /> : frozen ? <Ic name="shield" size={16} /> : <em>{parseDay(k).getDate()}</em>}</div>
          </div>
        );
      })}
    </div>
  );
}
