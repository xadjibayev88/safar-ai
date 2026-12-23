// Shu ilovaning maskoti: Safar (samolyot). Model, kamera (rasm bilan bir xil burchak), kesim va gaplar.
import { targetMeta } from '../langs';
import modelUrl from './models/safar.glb?url';

export const WHO = {
  name: 'Safar',
  modelUrl,
  camera: { pos: [-1.927, -0.3848, 3.4916], at: [0.0552, -0.048, 0.0269], fov: 35.19 },
  /** Yuz kesimi: [x, y, tomon] — to'liq kadr ulushida. */
  bust: [0.36, 0.21, 0.52],
  /** Rasmda ko'rinmagan orqa tomon ko'rsatilmaydi: burilish chegarasi (radian). */
  yaw: [-0.25, 0.7],
  ground: false,
} as const;

export const SAY = {
  hello: `${targetMeta().hello} Bugun nimani o‘rganamiz?`,
  back: 'Qaytganingizdan xursandman!',
  login: 'Xush kelibsiz! Natijalaringiz joyida.',
  bye: 'Ko‘rishguncha! Men shu yerdaman.',
  lesson: 'Barakalla! Dars tugadi.',
  perfect: 'Mukammal! Birorta ham xato yo‘q.',
  practice: 'Zo‘r mashq bo‘ldi!',
  achievement: 'Yangi yutuq ochildi!',
  level: 'Yangi darajaga chiqdingiz!',
  goal: 'Bugungi maqsad bajarildi!',
  offline: 'Internet uzildi. Ochilgan darslar ishlayveradi.',
  online: 'Internet qaytdi, davom etamiz.',
  premium: 'Rahmat! Endi cheklov yo‘q.',
} as const;
