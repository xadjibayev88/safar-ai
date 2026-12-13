// Kurslar til bo'yicha alohida yuklanadi: foydalanuvchi faqat o'z tilining darslarini yuklab oladi
// (avval 6 tilning hammasi asosiy paketda edi — ilova sekin ochilardi).
import type { Unit } from './course.ts';
import type { TargetLang } from '../langs';

const a1 = (u: Unit): Unit => ({ ...u, level: u.level ?? 'A1' });

const LOADERS: Record<TargetLang, () => Promise<Unit[]>> = {
  fr: async () => {
    const [b, e] = await Promise.all([import('./course-fr-base.ts'), import('./course-ext.ts')]);
    return [...b.FR_BASE.map(a1), ...e.COURSE_EXT];
  },
  de: async () => {
    const [a, b, c] = await Promise.all([import('./course-de.ts'), import('./course-de-ext.ts'), import('./course-de-b.ts')]);
    return [...a.DE_COURSE.map(a1), ...b.DE_COURSE_EXT, ...c.DE_COURSE_B];
  },
  en: async () => {
    const [a, b] = await Promise.all([import('./course-en.ts'), import('./course-en-b.ts')]);
    return [...a.EN_COURSE, ...b.EN_COURSE_B];
  },
  ru: async () => {
    const [a, b] = await Promise.all([import('./course-ru.ts'), import('./course-ru-b.ts')]);
    return [...a.RU_COURSE, ...b.RU_COURSE_B];
  },
  pl: async () => {
    const [a, b] = await Promise.all([import('./course-pl.ts'), import('./course-pl-b.ts')]);
    return [...a.PL_COURSE, ...b.PL_COURSE_B];
  },
  ja: async () => {
    const [a, b] = await Promise.all([import('./course-ja.ts'), import('./course-ja-b.ts')]);
    return [...a.JA_COURSE, ...b.JA_COURSE_B];
  },
};

const loaded: Partial<Record<TargetLang, Unit[]>> = {};

/** Til kursini yuklaydi (bir marta). Ilova chizilishidan oldin chaqiriladi. */
export async function loadCourse(lang: TargetLang): Promise<Unit[]> {
  if (!loaded[lang]) loaded[lang] = await (LOADERS[lang] ?? LOADERS.de)();
  return loaded[lang]!;
}

/** Yuklangan kurs (loadCourse tugagandan keyin). */
export function loadedCourse(lang: TargetLang): Unit[] {
  return loaded[lang] ?? loaded.de ?? [];
}
