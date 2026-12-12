// Shaxsiy reja: qaysi davlatga, qachon, qaysi ishga ketadi va hozirgi darajasi.
// Shundan kunlik reja (nechta dars, so'z takrori, gaplashish) va «ketishingizga X kun» hisoblanadi.
// Reja har til uchun alohida qurilmada saqlanadi (til — yo'nalish: nemis → Germaniya va h.k.).
import { ALL_LESSONS } from '../data/course';
import { targetLang, type TargetLang } from '../langs';
import type { GameState } from './game';
import { addDays, dayKey, daysBetween } from './time';

export type PlanLevel = 'zero' | 'A1' | 'A2' | 'B1';

export interface Plan {
  country: string;
  /** Ketish sanasi (YYYY-MM-DD) yoki null — hali aniq emas. */
  date: string | null;
  job: string;
  level: PlanLevel;
  /** Kuniga necha daqiqa ajratadi. */
  minutes: number;
}

export const COUNTRIES: Record<TargetLang, string[]> = {
  de: ['Germaniya', 'Avstriya', 'Shveytsariya'],
  en: ['Buyuk Britaniya', 'Irlandiya'],
  fr: ['Fransiya', 'Belgiya', 'Kanada (Kvebek)'],
  ru: ['Rossiya', "Qozog'iston"],
  ja: ['Yaponiya'],
  pl: ['Polsha'],
};

export const JOBS = [
  'Qurilish',
  'Payvandchi',
  'Haydovchi',
  'Oshxona',
  'Omborxona',
  "Qishloq xo'jaligi",
  'Parvarish (qariyalar, bemorlar)',
  'Mehmonxona',
  'Zavod',
  'IT',
  'Boshqa',
];

export const PLAN_LEVELS: { id: PlanLevel; label: string }[] = [
  { id: 'zero', label: 'Umuman bilmayman' },
  { id: 'A1', label: "Bir oz bilaman (A1)" },
  { id: 'A2', label: 'Oddiy gaplasha olaman (A2)' },
  { id: 'B1', label: 'Erkin gaplashaman (B1)' },
];

export const PLAN_MINUTES = [10, 20, 30];

/** Onboarding'dagi daraja javobidan reja darajasi. */
export function levelFromOnboarding(id: string | null): PlanLevel {
  if (id === 'basic') return 'A2';
  if (id === 'talk' || id === 'fluent') return 'B1';
  if (id === 'words') return 'A1';
  return 'zero';
}

const key = (lang: TargetLang) => `safar.plan.${lang}.v1`;

function valid(p: unknown): p is Plan {
  if (!p || typeof p !== 'object') return false;
  const o = p as Record<string, unknown>;
  return (
    typeof o.country === 'string' &&
    (o.date === null || (typeof o.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.date))) &&
    typeof o.job === 'string' &&
    PLAN_LEVELS.some((l) => l.id === o.level) &&
    typeof o.minutes === 'number'
  );
}

export function loadPlan(lang: TargetLang = targetLang()): Plan | null {
  try {
    const raw = localStorage.getItem(key(lang));
    const p: unknown = raw ? JSON.parse(raw) : null;
    return valid(p) ? p : null;
  } catch {
    return null;
  }
}

export function savePlan(p: Plan, lang: TargetLang = targetLang()): void {
  try {
    localStorage.setItem(key(lang), JSON.stringify(p));
  } catch {
    /* saqlab bo'lmadi */
  }
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('safar:plan'));
}

/** Ketishga necha kun qoldi (bugun ketsa — 0). Sana yo'q bo'lsa — null. */
export function daysLeft(p: Plan, now = new Date()): number | null {
  if (!p.date) return null;
  return Math.max(0, daysBetween(dayKey(now), p.date));
}

/** «3 oy» kabi tezkor tanlov uchun sana. */
export function dateIn(months: number, now = new Date()): string {
  return addDays(dayKey(now), Math.round(months * 30.4));
}

export interface TodayPlan {
  /** Bugun o'tiladigan darslar soni va o'tilgani. */
  lessons: number;
  lessonsDone: number;
  /** Takrorlanadigan so'zlar. */
  words: number;
  /** Gaplashish daqiqalari (ish suhbati mashqi). */
  talk: number;
  /** Kursda qolgan darslar. */
  remaining: number;
  /** Sana yaqin: kuniga 4 tadan ko'p dars kerak bo'ladi. */
  tight: boolean;
}

const MAX_LESSONS_PER_DAY = 4;

export function todayPlan(p: Plan, s: GameState, now = new Date()): TodayPlan {
  const remaining = ALL_LESSONS.filter((l) => !s.lessonsDone[l.id]).length;
  const byTime = Math.max(1, Math.round(p.minutes / 10));
  const days = daysLeft(p, now);
  const need = days === null ? 0 : Math.ceil(remaining / Math.max(1, days));
  const lessons = Math.min(MAX_LESSONS_PER_DAY, Math.max(byTime, need), Math.max(remaining, 1));
  const today = dayKey(now);
  return {
    lessons,
    lessonsDone: s.daily?.day === today ? s.daily.lessons : 0,
    words: p.minutes >= 20 ? 15 : 10,
    talk: p.minutes >= 30 ? 10 : 5,
    remaining,
    tight: need > MAX_LESSONS_PER_DAY,
  };
}
