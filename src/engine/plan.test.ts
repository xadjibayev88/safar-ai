import { describe, expect, it } from 'vitest';
import { daysLeft, levelFromOnboarding, todayPlan, type Plan } from './plan';
import { initialState } from './game';
import { ALL_LESSONS } from '../data/course';

const base: Plan = { country: 'Germaniya', date: null, job: 'Payvandchi', level: 'zero', minutes: 20 };
const now = new Date(2026, 11, 12, 9, 0);

describe('shaxsiy reja', () => {
  it("ketishgacha kunlarni hisoblaydi, sana o'tgan bo'lsa 0", () => {
    expect(daysLeft({ ...base, date: '2027-03-12' }, now)).toBe(90);
    expect(daysLeft({ ...base, date: '2026-12-01' }, now)).toBe(0);
    expect(daysLeft(base, now)).toBeNull();
  });

  it("kunlik darslar vaqtga qarab, sana yaqin bo'lsa ko'proq, lekin 4 tadan oshmaydi", () => {
    const s = initialState(now.getTime());
    expect(todayPlan(base, s, now).lessons).toBe(2);
    expect(todayPlan({ ...base, minutes: 10 }, s, now).lessons).toBe(1);
    const soon = todayPlan({ ...base, date: '2026-12-15' }, s, now);
    expect(soon.lessons).toBe(4);
    expect(soon.tight).toBe(ALL_LESSONS.length / 3 > 4);
    expect(soon.remaining).toBe(ALL_LESSONS.length);
  });

  it("bugun o'tilgan darslarni sanaydi", () => {
    const s = initialState(now.getTime());
    const t = todayPlan(base, { ...s, daily: { ...s.daily, lessons: 3 } }, now);
    expect(t.lessonsDone).toBe(3);
  });

  it('onboarding darajasini reja darajasiga aylantiradi', () => {
    expect(levelFromOnboarding('zero')).toBe('zero');
    expect(levelFromOnboarding('words')).toBe('A1');
    expect(levelFromOnboarding('basic')).toBe('A2');
    expect(levelFromOnboarding('fluent')).toBe('B1');
  });
});
