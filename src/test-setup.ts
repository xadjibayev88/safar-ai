// Testlar uchun: course.ts o'qilishidan oldin joriy til kursi yuklanadi (ilovada buni main.tsx qiladi).
import { loadCourse } from './data/course-load';
import { targetLang } from './langs';

await loadCourse(targetLang());
