import { describe, expect, it } from 'vitest';
import { EMERGENCY, ESSENTIALS } from './essentials';
import { COUNTRIES } from '../engine/plan';
import { TARGET_ORDER } from '../langs';

describe('Zarur iboralar', () => {
  it("har mavzuda har til uchun o'zbekcha ma'nolar bilan bir xil sondagi ibora bor", () => {
    for (const t of ESSENTIALS) {
      for (const lang of TARGET_ORDER) {
        const lines = t.lines[lang];
        expect(lines.length, `${t.id}.${lang}`).toBe(t.uz.length);
        for (const [text, romaji] of lines) {
          expect(text.trim(), `${t.id}.${lang}`).not.toBe('');
          if (lang === 'ja') expect(romaji, `${t.id}.ja ${text}`).toBeTruthy();
          else expect(romaji, `${t.id}.${lang}`).toBeUndefined();
        }
      }
    }
  });
  it('rejadagi har bir davlat uchun favqulodda raqamlar bor', () => {
    for (const lang of TARGET_ORDER) for (const c of COUNTRIES[lang]) expect(EMERGENCY[c]?.length, c).toBeGreaterThan(0);
  });
});
