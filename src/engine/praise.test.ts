import { describe, expect, it } from 'vitest';
import { praiseWord } from './praise';

describe('maskot maqtovi', () => {
  it('navbat bilan almashadi, xatosiz dars uchun boshqa so\'zlar', () => {
    const done = [0, 1, 2].map((n) => praiseWord(false, n, 'de'));
    const perfect = [0, 1, 2].map((n) => praiseWord(true, n, 'de'));
    expect(new Set([...done, ...perfect]).size).toBe(6);
    expect(praiseWord(false, 3, 'de')).toBe(done[0]);
    expect(praiseWord(false, -1, 'de')).toBe(done[0]);
  });
  it('har til uchun maqtov bor va o\'sha tilda', () => {
    const script = { de: /^[A-Za-zäöüß !]+$/, en: /^[A-Za-z !]+$/, fr: /^[A-Za-zé !]+$/, ru: /^[А-Яа-я !]+$/, ja: /[ぁ-んァ-ン一-龥]/, pl: /^[A-Za-zŚśćż !]+$/ } as const;
    for (const [lang, re] of Object.entries(script)) for (const p of [true, false]) for (let i = 0; i < 3; i++) expect(praiseWord(p, i, lang as 'de')).toMatch(re);
  });
});
