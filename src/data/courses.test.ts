import { describe, expect, it } from 'vitest';
import type { Unit } from './course';
import { DE_COURSE } from './course-de';
import { DE_COURSE_EXT } from './course-de-ext';
import { EN_COURSE } from './course-en';
import { RU_COURSE } from './course-ru';
import { PL_COURSE } from './course-pl';
import { JA_COURSE } from './course-ja';
import { DE_COURSE_B } from './course-de-b';
import { EN_COURSE_B } from './course-en-b';
import { RU_COURSE_B } from './course-ru-b';
import { PL_COURSE_B } from './course-pl-b';
import { JA_COURSE_B } from './course-ja-b';
import { DE_COURSE_C } from './course-de-c';
import { EN_COURSE_C } from './course-en-c';
import { RU_COURSE_C } from './course-ru-c';
import { PL_COURSE_C } from './course-pl-c';
import { JA_COURSE_C } from './course-ja-c';
import { byLevel } from './course-build';
import { TARGETS, type TargetLang } from '../langs';
import { tokenize } from '../engine/text';
import { hasKana, toRomaji } from '../engine/romaji';

const COURSES: [TargetLang, Unit[]][] = [
  ['de', byLevel([...DE_COURSE, ...DE_COURSE_EXT, ...DE_COURSE_B, ...DE_COURSE_C])],
  ['en', byLevel([...EN_COURSE, ...EN_COURSE_B, ...EN_COURSE_C])],
  ['ru', byLevel([...RU_COURSE, ...RU_COURSE_B, ...RU_COURSE_C])],
  ['pl', byLevel([...PL_COURSE, ...PL_COURSE_B, ...PL_COURSE_C])],
  ['ja', byLevel([...JA_COURSE, ...JA_COURSE_B, ...JA_COURSE_C])],
];

describe.each(COURSES)('%s kursi (Safar AI)', (lang, course) => {
  it("31 ta mavzu, daraja bo'yicha tartibda: A1 8, A2 5, B1 5, B2 5, C1 4, C2 4", () => {
    expect(new Set(course.map((u) => u.id))).toEqual(new Set(Array.from({ length: 31 }, (_, i) => `u${i + 1}`)));
    const order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const idx = course.map((u) => order.indexOf(u.level ?? 'A1'));
    expect(idx).toEqual([...idx].sort((a, b) => a - b));
    const count = (lv: string) => course.filter((u) => (u.level ?? 'A1') === lv).length;
    expect(order.map(count)).toEqual([8, 5, 5, 5, 4, 4]);
  });

  it("har dars to'liq: noyob id, kamida 6 so'z va 4 gap, qo'llanma bor", () => {
    const ids = course.flatMap((u) => u.lessons.map((l) => l.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const u of course) {
      expect(u.guide.length).toBeGreaterThan(0);
      expect(u.lessons.length).toBeGreaterThanOrEqual(2);
      for (const l of u.lessons) {
        expect(l.title.trim()).toBeTruthy();
        expect(l.words.length).toBeGreaterThanOrEqual(6);
        expect(l.sentences.length).toBeGreaterThanOrEqual(4);
        for (const w of [...l.words, ...l.sentences]) expect(w.fr.trim() && w.uz.trim()).toBeTruthy();
        for (const s of l.sentences) expect(tokenize(s.fr).length).toBeGreaterThan(0);
      }
    }
  });

  it("bir darsdagi so'zlar takrorlanmaydi (juftlash mashqi uchun)", () => {
    for (const u of course)
      for (const l of u.lessons) {
        expect(new Set(l.words.map((w) => w.fr)).size, `${l.id} fr`).toBe(l.words.length);
        expect(new Set(l.words.map((w) => w.uz)).size, `${l.id} uz`).toBe(l.words.length);
      }
  });

  it('tanlash ekranida tayyor deb belgilangan', () => {
    expect(TARGETS[lang].ready).toBe(true);
  });
});

describe('yapon kursi: romaji', () => {
  it("har bir kana matn to'liq lotinchaga o'giriladi", () => {
    for (const u of [...JA_COURSE, ...JA_COURSE_B, ...JA_COURSE_C])
      for (const l of u.lessons)
        for (const t of [...l.words.map((w) => w.fr), ...l.sentences.map((s) => s.fr)]) {
          if (!hasKana(t)) continue;
          expect(hasKana(toRomaji(t)), t).toBe(false);
        }
  });
  it("yuklamalar va qo'shaloq undoshlar to'g'ri o'qiladi", () => {
    expect(toRomaji('わたし は アジズ です。')).toBe('watashi wa ajizu desu.');
    expect(toRomaji('こんにちは。')).toBe('konnichiwa.');
    expect(toRomaji('きって を ください。')).toBe('kitte o kudasai.');
    expect(toRomaji('しょほうせん')).toBe('shohousen');
    expect(toRomaji('ヘルメット')).toBe('herumetto');
    expect(toRomaji('はい、おねがいします。')).toBe('hai, onegaishimasu.');
  });
});

describe('nemis tili meta', () => {
  it('nemis lokali va maxsus harflar', () => {
    expect(TARGETS.de.locale).toBe('de-DE');
    expect(TARGETS.de.chars).toContain('ß');
  });
});

describe('yapon tili: javobni tekshirish', () => {
  it('kana yoki romaji bilan yozilgan javob qabul qilinadi', async () => {
    const { checkAnswer } = await import('../engine/text');
    const acc = ['わたし は アジズ です。'];
    expect(checkAnswer('watashi wa ajizu desu', acc).verdict).toBe('correct');
    expect(checkAnswer('わたしはアジズです', acc).verdict).not.toBe('wrong');
    expect(checkAnswer('anata wa ajizu desu', acc).verdict).toBe('wrong');
  });
});
