// Safar AI: o'rganiladigan til (maqsad til) bo'yicha server ma'lumotlari — ustoz promptlari, rol o'yinlari,
// nutqni tanish va tarjima shu yerdan oladi. Mijoz ro'yxati: src/langs/index.ts (kodlar bir xil bo'lishi shart).
// Belgilash tegi tarixiy sabab bilan barcha tillar uchun [fr]...[/fr] (mijoz shu teg bo'yicha ajratadi).

import type { SpeechLanguageCode } from './ai-provider.ts';

export const TARGETS = ['de', 'en', 'fr', 'ru', 'ja', 'pl'] as const;
export type Target = (typeof TARGETS)[number];

/** So'rovda til ko'rsatilmasa — ilovadagi standart til (nemis). */
export const DEFAULT_TARGET: Target = 'de';

export interface TargetInfo {
  /** «nemis tili» */
  readonly name: string;
  /** «nemis tilini» (tushum kelishigi) */
  readonly acc: string;
  /** «nemischa» */
  readonly adv: string;
  /** BCP-47: nutqni tanish va ovoz uchun. */
  readonly locale: Exclude<SpeechLanguageCode, 'uz-UZ'>;
  /** Nutqni matnga aylantirishda qaysi yozuv/imlo bilan yoziladi. */
  readonly script: string;
  /** Rol o'yinlari uchun asosiy va ikkinchi shahar (o'zbekcha yozilishi). */
  readonly city: string;
  readonly city2: string;
  /** Migrantlar topshiradigan til imtihoni. */
  readonly exam: string;
  /** Imlo va grammatikada alohida tekshiriladigan narsalar. */
  readonly spelling: string;
  /** To'g'ri yozilgan namuna gap. */
  readonly example: string;
  /** Nutqni tanishda: noto'g'ri talaffuz → to'g'ri imlo misoli. */
  readonly sttFix: string;
  /** Nutqni tanishda: tuzatilmaydigan grammatik xato misoli. */
  readonly sttKeep: string;
  /** Lug'at kartasidagi so'z shakli (artikl bilan va h.k.). */
  readonly wordForm: string;
}

export const TARGET_INFO: Readonly<Record<Target, TargetInfo>> = {
  de: {
    name: 'nemis tili', acc: 'nemis tilini', adv: 'nemischa', locale: 'de-DE', script: "nemis imlosida (ä, ö, ü, ß bilan, otlar bosh harf bilan)", city: 'Berlin', city2: 'Myunxen',
    exam: 'Goethe-Zertifikat yoki telc (A1–B1)',
    spelling: "otlar bosh harf bilan yoziladi; ä, ö, ü va ß to'g'ri; artikl (der/die/das) va kelishik to'g'ri",
    example: 'Ich komme aus Usbekistan.',
    sttFix: '«ix xayse» → «ich heiße»', sttKeep: '«ich bin 25 Jahr»',
    wordForm: 'otlar artikli bilan (der/die/das)',
  },
  en: {
    name: 'ingliz tili', acc: 'ingliz tilini', adv: 'inglizcha', locale: 'en-GB', script: 'ingliz imlosida', city: 'London', city2: 'Manchester',
    exam: 'IELTS Life Skills (A1/B1) yoki IELTS',
    spelling: "britaniya imlosi (colour, centre); artikl (a/an/the) va zamonlar to'g'ri",
    example: "I'm from Uzbekistan.",
    sttFix: '«ay em from» → «I am from»', sttKeep: '«I have 25 years»',
    wordForm: "fe'llar «to» siz, otlar artiklsiz",
  },
  fr: {
    name: 'fransuz tili', acc: 'fransuz tilini', adv: 'fransuzcha', locale: 'fr-FR', script: "fransuz imlosida (urg'u belgilari bilan)", city: 'Parij', city2: 'Lion',
    exam: 'DELF (A1–B2)',
    spelling: "urg'u belgilari (é, è, ê, à, ç) va artikl/rod to'g'ri",
    example: "Je viens d'Ouzbékistan.",
    sttFix: "«jö mapel» → «je m'appelle»", sttKeep: '«je suis 25 an»',
    wordForm: 'otlar artikli bilan (le/la/l\')',
  },
  ru: {
    name: 'rus tili', acc: 'rus tilini', adv: 'ruscha', locale: 'ru-RU', script: 'kirill yozuvida, rus imlosida', city: 'Moskva', city2: 'Sankt-Peterburg',
    exam: "migrantlar uchun kompleks imtihon (rus tili, tarix, huquq asoslari)",
    spelling: "kirill yozuvida; kelishik, rod va fe'l shakllari to'g'ri",
    example: 'Я из Узбекистана.',
    sttFix: '«ya iz Uzbekistana» → «я из Узбекистана»', sttKeep: '«я 25 год»',
    wordForm: "otlar bosh kelishikda, fe'llar noaniq shaklda",
  },
  ja: {
    name: 'yapon tili', acc: 'yapon tilini', adv: 'yaponcha', locale: 'ja-JP', script: 'yapon yozuvida (kanji va kana), romaji emas', city: 'Tokio', city2: 'Osaka',
    exam: 'JLPT (N5–N4) yoki JFT-Basic',
    spelling: "hiragana, katakana va oddiy kanji; har bir yaponcha gapdan keyin qavs ichida lotincha o'qilishi (romaji); muloyim desu/masu shakli",
    example: 'ウズベキスタンから来ました。(Uzubekisutan kara kimashita.)',
    sttFix: '«arigato» → «ありがとう»', sttKeep: '«わたし 25 さい»',
    wordForm: "yaponcha yozuvda, yonida qavs ichida romaji",
  },
  pl: {
    name: 'polyak tili', acc: 'polyak tilini', adv: 'polyakcha', locale: 'pl-PL', script: 'polyak imlosida (ą, ć, ę, ł, ń, ó, ś, ź, ż bilan)', city: 'Varshava', city2: 'Krakov',
    exam: 'polyak tili davlat sertifikati (B1)',
    spelling: "diakritik harflar (ą, ć, ę, ł, ń, ó, ś, ź, ż); kelishik va rod to'g'ri",
    example: 'Jestem z Uzbekistanu.',
    sttFix: '«djenkuye» → «dziękuję»', sttKeep: '«jestem 25 lat»',
    wordForm: "otlar bosh kelishikda, fe'llar noaniq shaklda",
  },
};

export function parseTarget(v: unknown): Target {
  return TARGETS.includes(v as Target) ? (v as Target) : DEFAULT_TARGET;
}

export function targetInfo(t: Target): TargetInfo {
  return TARGET_INFO[t];
}

/** 'de-DE' → nemis tili ma'lumoti; o'zbek yoki noma'lum kod — null. */
export function targetForLocale(locale: string | undefined): TargetInfo | null {
  const l = (locale ?? '').toLowerCase();
  return TARGETS.map((t) => TARGET_INFO[t]).find((i) => i.locale.toLowerCase() === l) ?? null;
}

/** «Nemis tili» — gap boshida. */
export const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
