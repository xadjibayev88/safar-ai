import { describe, expect, it } from 'vitest';
import { charData, strokesOf } from './kana';

const HIRA = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';

describe('Kana chiziqlari (KanjiVG)', () => {
  it('46 ta hiragana va 46 ta katakana to\'liq', () => {
    for (const c of HIRA) {
      expect(strokesOf(c), c).toBeTruthy();
      expect(strokesOf(String.fromCharCode(c.charCodeAt(0) + 0x60)), c).toBeTruthy();
    }
  });
  it("chiziqlar soni to'g'ri", () => {
    for (const [c, n] of Object.entries({ あ: 3, い: 2, き: 4, の: 1, ほ: 4, ん: 1, ア: 2, ホ: 4, ン: 2, が: 5, ー: 1 })) expect(strokesOf(c)!.length, c).toBe(n);
  });
  it("yozish ma'lumoti butun, begona belgi — null", () => {
    const d = charData('あ')!;
    expect(d.strokes).toHaveLength(d.medians.length);
    expect(d.strokes.every((s) => /^M [-\d. L]+Z( M [-\d. L]+Z)?$/.test(s))).toBe(true);
    expect(charData('水')).toBeNull();
  });
});
