import { describe, expect, it } from 'vitest';
import { JOB_FIELDS } from './jobs-vocab';
import { COUNTRY_GUIDES, EXAMS, GUIDE_TITLES } from './migrant-guide';
import { COUNTRIES } from '../engine/plan';

const LANGS = ['de', 'en', 'fr', 'ru', 'ja', 'pl'] as const;

describe('kasb lug\'atlari', () => {
  it('has 5 fields with matching word counts in every language', () => {
    expect(JOB_FIELDS.map((f) => f.id)).toEqual(['build', 'care', 'kitchen', 'drive', 'store']);
    for (const f of JOB_FIELDS) {
      for (const l of LANGS) expect(f.words[l].length, `${f.id}/${l}`).toBe(f.uz.length);
      expect(f.words.ja.every(([, romaji]) => !!romaji)).toBe(true);
    }
  });
});

describe('migrant yo\'riqnomasi', () => {
  it('covers every planned country with all four steps', () => {
    for (const l of LANGS) {
      for (const c of COUNTRIES[l]) {
        const g = COUNTRY_GUIDES[c];
        expect(g, c).toBeDefined();
        for (const id of Object.keys(GUIDE_TITLES)) expect(g[id as keyof typeof g].length, `${c}/${id}`).toBeGreaterThan(30);
      }
    }
  });

  it('lists at least one exam per language', () => {
    for (const l of LANGS) expect(EXAMS[l].length).toBeGreaterThan(0);
  });
});
