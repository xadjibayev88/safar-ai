import { describe, expect, it } from 'vitest';
import { courseWords, foreign } from '../../engine/voice/foreign';
import type { TargetLang } from '../../langs';
import { saidWords, sizeOf } from './Said';

const marked = (lang: TargetLang, t: string) => { const w = t.split(' '); return foreign(w, lang).map((on, i) => (on ? w[i] : '')).filter(Boolean).join(' '); };

describe('Ustozning gapi', () => {
  it("belgilangan so'zlar ajraladi, texnik belgilar ko'rinmaydi", () => {
    const w = saidWords('Salom! [fr]Guten Tag[/fr] deb ayting [[ans:fr]]');
    expect(w.map((x) => x.w).join(' ')).toBe('Salom! Guten Tag deb ayting');
    expect(w.filter((x) => x.fr).map((x) => x.w).join(' ')).toBe('Guten Tag');
  });
  it('jonli rejimda belgisiz kelgan gap har kurs tilida topiladi', () => {
    expect(marked('de', 'Endi «Ich komme aus der Ukraine» emas, «Ich komme aus Usbekistan» deb ayting.')).toContain('«Ich komme aus');
    expect(marked('en', 'Endi «I would like to work here» deb ayting.')).toBe('«I would like to work here»');
    expect(marked('fr', "Endi «Je voudrais un café, s'il vous plaît» deb ayting.")).toBe("«Je voudrais un café, s'il vous plaît»");
    expect(marked('ru', "«Меня зовут Азиз» — ismim Aziz degani.")).toBe('«Меня зовут Азиз»');
    expect(marked('ja', 'Ertalab «おはようございます» deyiladi.')).toBe('«おはようございます»');
    expect(marked('pl', 'Endi «Nazywam się Aziz» deb ayting.')).toBe('«Nazywam się');
  });
  it("o'zbekcha so'zlar bo'yalmaydi", () => {
    for (const lang of ['de', 'en', 'fr', 'ru', 'ja', 'pl'] as const) {
      expect(marked(lang, "Men sizga yordam beraman. Un va et bozorda bor, on kilo un oling. Ma'no, ta'til, o'zbek, g'oya.")).toBe('');
      expect(marked(lang, "Juda yaxshi! Endi bu gapni to'liq qaytaring, u oson. Ish haqida so'rang.")).toBe('');
    }
  });
  it("kursdagi so'zlar ham rangga kiradi, o'zbekchada ham bor so'z kirmaydi", () => {
    const known = courseWords([{ lessons: [{ words: [{ fr: 'der Kaffee', uz: 'qahva' }, { fr: 'das Hotel', uz: 'hotel' }], sentences: [] }] }]);
    expect([known.has('kaffee'), known.has('hotel')]).toEqual([true, false]);
  });
  it('uzun javob kichrayadi', () => { expect([sizeOf(40), sizeOf(160), sizeOf(400)]).toEqual(['', 'mid', 'long']); });
});
