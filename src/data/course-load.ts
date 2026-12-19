// Kurslar til bo'yicha alohida yuklanadi: foydalanuvchi faqat o'z tilining darslarini yuklab oladi
// (avval 6 tilning hammasi asosiy paketda edi — ilova sekin ochilardi).
import type { Unit } from './course.ts';
import { byLevel } from './course-build.ts';
import type { TargetLang } from '../langs';

const a1 = (u: Unit): Unit => ({ ...u, level: u.level ?? 'A1' });

const LOADERS: Record<TargetLang, () => Promise<Unit[]>> = {
  fr: async () => {
    const [b, e] = await Promise.all([import('./course-fr-base.ts'), import('./course-ext.ts')]);
    return [...b.FR_BASE.map(a1), ...e.COURSE_EXT];
  },
  de: async () => {
    const [a, b, c, d] = await Promise.all([import('./course-de.ts'), import('./course-de-ext.ts'), import('./course-de-b.ts'), import('./course-de-c.ts')]);
    return byLevel([...a.DE_COURSE.map(a1), ...b.DE_COURSE_EXT, ...c.DE_COURSE_B, ...d.DE_COURSE_C]);
  },
  en: async () => {
    const [a, b, c] = await Promise.all([import('./course-en.ts'), import('./course-en-b.ts'), import('./course-en-c.ts')]);
    return byLevel([...a.EN_COURSE, ...b.EN_COURSE_B, ...c.EN_COURSE_C]);
  },
  ru: async () => {
    const [a, b, c] = await Promise.all([import('./course-ru.ts'), import('./course-ru-b.ts'), import('./course-ru-c.ts')]);
    return byLevel([...a.RU_COURSE, ...b.RU_COURSE_B, ...c.RU_COURSE_C]);
  },
  pl: async () => {
    const [a, b, c] = await Promise.all([import('./course-pl.ts'), import('./course-pl-b.ts'), import('./course-pl-c.ts')]);
    return byLevel([...a.PL_COURSE, ...b.PL_COURSE_B, ...c.PL_COURSE_C]);
  },
  ja: async () => {
    const [a, b, c] = await Promise.all([import('./course-ja.ts'), import('./course-ja-b.ts'), import('./course-ja-c.ts')]);
    return byLevel([...a.JA_COURSE, ...b.JA_COURSE_B, ...c.JA_COURSE_C]);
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
