// Kurslarni ixcham yozish uchun yordamchi: har til bir xil 13 mavzuni o'z so'z va gaplari bilan to'ldiradi.
// Mavzular chet elda ishlash va yashashga yo'naltirilgan (A1: 1–8, A2: 9–13, B1: 14–16, B2: 17–19, C1: 20–21, C2: 22–23).
import type { Cefr, Sentence, Unit, Word } from './course.ts';

/** So'z: [maqsad tildagi so'z, o'zbekcha, emoji?, boshqa to'g'ri tarjimalar?] */
export type W = [fr: string, uz: string, emoji?: string, alt?: string[]];
/** Gap: [maqsad tildagi gap, o'zbekcha, boshqa o'zbekcha tarjimalar?, boshqa maqsad tildagi variantlar?] */
export type S = [fr: string, uz: string, uzAlt?: string[], frAlt?: string[]];
/** Qo'llanma: [sarlavha, tushuntirish, misollar?] */
export type G = [title: string, text: string, examples?: [string, string][]];

export interface UnitData {
  guide: G[];
  lessons: [W[], S[]][];
}

interface Topic {
  id: string;
  level: Cefr;
  title: string;
  description: string;
  color: string;
  lessons: [string, string];
}

export const TOPICS: Topic[] = [
  { id: 'u1', level: 'A1', title: 'Salomlashish', description: 'Salom bering va xayrlashing', color: '#818CF8', lessons: ['Salom!', 'Xayrli kun'] },
  { id: 'u2', level: 'A1', title: "O'zim haqimda", description: 'Ismingiz, qayerdansiz va qayerda yashaysiz', color: '#34D399', lessons: ['Tanishuv', 'Qayerdansiz?'] },
  { id: 'u3', level: 'A1', title: 'Raqamlar va vaqt', description: 'Sanash, soat va ish kunlari', color: '#FBBF24', lessons: ['Raqamlar', 'Soat va kunlar'] },
  { id: 'u4', level: 'A1', title: 'Ish joyida', description: 'Hamkasblar, vazifalar va xavfsizlik', color: '#F472B6', lessons: ['Kasbim', 'Diqqat!'] },
  { id: 'u5', level: 'A1', title: 'Idora va hujjatlar', description: "Pasport, viza, ro'yxatdan o'tish va uchrashuv vaqti", color: '#60A5FA', lessons: ['Hujjatlar', 'Uchrashuv vaqti'] },
  { id: 'u6', level: 'A1', title: 'Shifokorda', description: "Qayeringiz og'riyapti — tushuntirib bering", color: '#F87171', lessons: ["Og'riq", 'Dorixona'] },
  { id: 'u7', level: 'A1', title: 'Uy-joy', description: 'Xona, kvartira va uydagi nosozliklar', color: '#A78BFA', lessons: ['Mening uyim', 'Uyda nosozlik'] },
  { id: 'u8', level: 'A1', title: 'Transport', description: "Avtobus, poyezd, chipta va yo'l so'rash", color: '#2DD4BF', lessons: ['Chipta', "Yo'l so'rash"] },
  { id: 'u9', level: 'A2', title: 'Ishga kirish', description: "Ish e'loni, suhbat va shartnoma", color: '#FB923C', lessons: ['Ish qidiraman', 'Shartnoma'] },
  { id: 'u10', level: 'A2', title: 'Bank va pul', description: "Bank hisobi, karta, pul jo'natish va soliq raqami", color: '#38BDF8', lessons: ['Bankda', "Pul jo'natish"] },
  { id: 'u11', level: 'A2', title: "Sog'liq", description: "Shifokorga yozilish, sug'urta va favqulodda holat", color: '#FB7185', lessons: ['Qabulga yozilish', 'Shoshilinch yordam'] },
  { id: 'u12', level: 'A2', title: "Ijara va qo'shnilar", description: "Ijara, garov puli va qo'shnilar bilan muloqot", color: '#C084FC', lessons: ['Ijara', "Qo'shnilar"] },
  { id: 'u13', level: 'A2', title: 'Shaharda', description: "Do'kon, pochta va kundalik ishlar", color: '#4ADE80', lessons: ["Do'konda", 'Pochtada'] },
  { id: 'u14', level: 'B1', title: 'Ishda muloqot', description: 'Majlis, vazifalar va muammoni tushuntirish', color: '#818CF8', lessons: ['Majlisda', 'Muammoni tushuntirish'] },
  { id: 'u15', level: 'B1', title: 'Mehnat huquqlari', description: "Ish vaqti, ta'til, kasallik va ishdan bo'shatish", color: '#34D399', lessons: ["Ish vaqti va ta'til", 'Kasallik va jarohat'] },
  { id: 'u16', level: 'B1', title: 'Oila va maktab', description: "Oilani olib kelish, bog'cha va maktab", color: '#FBBF24', lessons: ['Oila', 'Maktabda'] },
  { id: 'u17', level: 'B2', title: 'Malaka va karyera', description: "Diplomni tan oldirish, kurslar va o'sish", color: '#F472B6', lessons: ['Diplom', 'Karyera'] },
  { id: 'u18', level: 'B2', title: 'Rasmiy xatlar', description: 'Ariza, shikoyat va rasmiy yozishmalar', color: '#60A5FA', lessons: ['Ariza yozish', 'Shikoyat'] },
  { id: 'u19', level: 'B2', title: 'Yangiliklar va jamiyat', description: 'Yangiliklarni tushunish va fikr bildirish', color: '#F87171', lessons: ['Yangiliklar', 'Fikr bildirish'] },
  { id: 'u20', level: 'C1', title: 'Muzokaralar', description: "Maosh va shartnoma shartlari bo'yicha kelishish", color: '#A78BFA', lessons: ['Maosh muzokarasi', 'Kelishuv shartlari'] },
  { id: 'u21', level: 'C1', title: 'Huquq va idoralar', description: 'Doimiy yashash, fuqarolik va huquqiy yordam', color: '#2DD4BF', lessons: ['Doimiy yashash', 'Huquqiy yordam'] },
  { id: 'u22', level: 'C2', title: 'Nozik til', description: 'Iboralar, kinoya va madaniy nozikliklar', color: '#FB923C', lessons: ['Iboralar', 'Kinoya va ohang'] },
  { id: 'u23', level: 'C2', title: 'Notiqlik', description: 'Taqdimot, nutq va bahs', color: '#38BDF8', lessons: ['Taqdimot', 'Bahs'] },
  // Qo'shimcha yuqori daraja mavzulari (egasi 2026-12-19: «kurslarni C2 gacha yetkaz»). Yo'lda o'z darajasi ichida turadi.
  { id: 'u24', level: 'B1', title: 'Telefon va onlayn xizmatlar', description: "Qo'ng'iroq, xabar va onlayn ariza", color: '#22D3EE', lessons: ['Telefonda', 'Onlayn ariza'] },
  { id: 'u25', level: 'B1', title: 'Hamkasblar bilan', description: 'Tanaffusdagi suhbat, rejalar va taklif', color: '#A3E635', lessons: ['Tanaffusda', 'Rejalar'] },
  { id: 'u26', level: 'B2', title: 'Xavfsizlik va qoidalar', description: "Ko'rsatma, xavf va hodisa haqida xabar", color: '#F97316', lessons: ["Ko'rsatma", 'Hodisa hisoboti'] },
  { id: 'u27', level: 'B2', title: 'Soliq va ijtimoiy yordam', description: "Soliq qaytarish, nafaqa va pensiya badali", color: '#14B8A6', lessons: ['Soliq', 'Nafaqa'] },
  { id: 'u28', level: 'C1', title: 'Yuqori darajadagi suhbat', description: "O'zingizni taqdim etish va qiyin savollar", color: '#8B5CF6', lessons: ["O'zimni taqdim etish", 'Qiyin savollar'] },
  { id: 'u29', level: 'C1', title: 'Hisobot va yozishma', description: 'Hisobot, rasmiy xat va qisqa xulosa', color: '#0EA5E9', lessons: ['Hisobot', 'Rasmiy xat'] },
  { id: 'u30', level: 'C2', title: 'Madaniyat va odob', description: "Urf-odat, odob qoidalari va nozik vaziyatlar", color: '#EC4899', lessons: ['Urf-odatlar', 'Nozik vaziyatlar'] },
  { id: 'u31', level: 'C2', title: 'Murakkab muhokama', description: 'Dalil keltirish, e’tiroz va xulosa', color: '#6366F1', lessons: ['Dalillar', 'Xulosa'] },
];

const word = ([fr, uz, emoji, alt]: W): Word => ({ fr, uz, ...(emoji ? { emoji } : {}), ...(alt?.length ? { alt } : {}) });
const sentence = ([fr, uz, uzAlt, frAlt]: S): Sentence => ({
  fr,
  uz,
  ...(uzAlt?.length ? { uzAlt } : {}),
  ...(frAlt?.length ? { frAlt } : {}),
});

/** `start` — TOPICS dagi birinchi mavzu tartibi (masalan, nemis kursi 7-mavzudan davom etadi). */
export function buildCourse(data: UnitData[], start = 0): Unit[] {
  return data.map((d, i) => {
    const t = TOPICS[start + i];
    return {
      id: t.id,
      level: t.level,
      title: t.title,
      description: t.description,
      color: t.color,
      guide: d.guide.map(([title, text, examples]) => ({ title, text, ...(examples ? { examples } : {}) })),
      lessons: d.lessons.map(([ws, ss], j) => ({ id: `${t.id}l${j + 1}`, title: t.lessons[j], words: ws.map(word), sentences: ss.map(sentence) })),
    };
  });
}

const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
/** Bo'limlarni daraja bo'yicha tartiblaydi (bir daraja ichida tartib saqlanadi). */
export function byLevel(units: Unit[]): Unit[] {
  return units
    .map((u, i) => ({ u, i }))
    .sort((a, b) => LEVEL_ORDER.indexOf(a.u.level ?? 'A1') - LEVEL_ORDER.indexOf(b.u.level ?? 'A1') || a.i - b.i)
    .map((x) => x.u);
}
