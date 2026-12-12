import { describe, expect, it } from 'vitest';
import { dayWord, makeQuiz, searchWords, tashkent, wordPool } from './tg-learn.ts';

describe('bot o\'qish moduli', () => {
  it('har til uchun 50 ta so\'z bor', () => {
    for (const l of ['de', 'en', 'fr', 'ru', 'ja', 'pl'] as const) expect(wordPool(l)).toHaveLength(50);
  });
  it('viktorina 4 xil variant va to\'g\'ri javobni beradi', () => {
    for (let i = 0; i < 50; i++) {
      const q = makeQuiz('de');
      expect(new Set(q.options).size).toBe(4);
      expect(q.correct).toBeGreaterThanOrEqual(0);
      expect(q.question.length).toBeLessThanOrEqual(300);
      expect(q.options.every((o) => o.length <= 100)).toBe(true);
    }
  });
  it('kun so\'zi bir kun ichida o\'zgarmaydi', () => {
    expect(dayWord('ja', '2026-12-12')).toEqual(dayWord('ja', '2026-12-12'));
  });
  it('qidiruv o\'zbekcha va chet tildagi so\'zni topadi', () => {
    expect(searchWords('Helm').some((w) => w.lang === 'de')).toBe(true);
    expect(searchWords("bolg'a").length).toBeGreaterThanOrEqual(6);
    expect(searchWords('a')).toEqual([]);
  });
  it('Toshkent vaqti UTC+5', () => {
    expect(tashkent(Date.UTC(2026, 11, 12, 20, 0))).toEqual({ day: '2026-12-13', hour: 1 });
  });
});
