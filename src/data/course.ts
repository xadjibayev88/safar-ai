// Kurs mazmuni: Fransuz tili (A1 → C2) — o'zbek tilida so'zlashuvchilar uchun.
// Birinchi 6 bo'lim qo'lda yozilgan (A1), qolganlari course-ext.ts da.
import { targetLang } from '../langs';
import { loadedCourse } from './course-load.ts';
// Har bir dars: yangi so'zlar + shu so'zlardan tuzilgan gaplar.
// `alt` — qabul qilinadigan muqobil tarjimalar.

export interface Word {
  fr: string;
  uz: string;
  emoji?: string;
  alt?: string[];
}

export interface Sentence {
  fr: string;
  uz: string;
  frAlt?: string[];
  uzAlt?: string[];
}

export interface Lesson {
  id: string;
  title: string;
  words: Word[];
  sentences: Sentence[];
}

export type Cefr = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export const CEFR: Cefr[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export interface Unit {
  id: string;
  /** CEFR darajasi (standart: A1). */
  level?: Cefr;
  title: string;
  description: string;
  color: string;
  guide: { title: string; text: string; examples?: [string, string][] }[];
  lessons: Lesson[];
}


/** Joriy til kursi. Faqat shu til yuklanadi (main.tsx ilovadan oldin loadCourse() ni chaqiradi);
 * til almashtirilganda ilova qayta yuklanadi. */
export const COURSE: Unit[] = loadedCourse(targetLang());

export const ALL_LESSONS: Lesson[] = COURSE.flatMap((u) => u.lessons);

export function findLesson(id: string): { unit: Unit; lesson: Lesson; index: number } | null {
  for (const unit of COURSE) {
    const index = unit.lessons.findIndex((l) => l.id === id);
    if (index >= 0) return { unit, lesson: unit.lessons[index], index };
  }
  return null;
}
