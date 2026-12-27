// Ustoz xarakterlari va rol o'yinlari (ovozli va matnli suhbat uchun umumiy).
import type { IconName } from '../components/Icons';

import { rolePhrases, say } from './role-phrases';
import { targetMeta } from '../langs';

export type CharacterId = 'classic' | 'strict' | 'examiner';
export type RoleId = 'free' | 'interview' | 'cafe' | 'meet' | 'shop' | 'hotel' | 'exam' | 'grammar' | 'mistakes' | 'custom';
export type ExplainLang = 'uz' | 'ru' | 'en' | 'kk' | 'ky' | 'tg' | 'tr' | 'zh' | 'hi' | 'ko' | 'ja' | 'id';

export interface Character {
  id: CharacterId;
  name: string;
  tagline: string;
  description: string;
  /** «Ovozini eshitish» namunasi (o'zbekcha, maqsad tildagi ibora bilan). */
  sample: () => string;
  icon: IconName;
}

/** Uchta jiddiy xarakter (egasi 2026-12-12): migrantlar va investor uchun — do'stona, talabchan, imtihonchi. */
export const CHARACTERS: Character[] = [
  {
    id: 'classic',
    name: "Do'stona Ustoz",
    tagline: 'Sabrli va tushunarli',
    description: "Sekin va aniq gapiradi, har xatoni muloyim tuzatadi. Boshlovchilar uchun eng yaxshi tanlov.",
    sample: () => `Keling, bugun ish joyida kerak bo'ladigan iboralarni mashq qilamiz. Birinchisi — [fr]${rolePhrases().hello.t}[/fr]`,
    icon: 'heart',
  },
  {
    id: 'strict',
    name: 'Talabchan Ustoz',
    tagline: 'Natija uchun ishlaydi',
    description: "Bo'sh maqtov yo'q: javobni to'liq gap bilan talab qiladi va xatoni to'g'ri aytmaguningizcha qaytaradi.",
    sample: () => "Yetarli emas. Qaytadan — bu safar to'liq gap bilan.",
    icon: 'target',
  },
  {
    id: 'examiner',
    name: 'Imtihonchi',
    tagline: 'Imtihon va suhbatga tayyorlaydi',
    description: "Rasmiy ohangda savol beradi, har javobni baholaydi va qaysi darajaga (A1, A2…) mosligini aytadi.",
    sample: () => `Imtihonni boshlaymiz. Birinchi savol: [fr]${rolePhrases().examQ.t}[/fr]`,
    icon: 'medal',
  },
];

/** Eski saqlangan xarakterlar (kind, witty, adult) — Do'stona Ustozga o'tadi. */
export function characterOf(id: unknown): CharacterId {
  return CHARACTERS.some((c) => c.id === id) ? (id as CharacterId) : 'classic';
}

export interface Role {
  id: RoleId;
  title: string;
  icon: IconName;
  /** Matnli chatdagi birinchi xabar. */
  greet: (name: string) => string;
  /** Ovozli suhbatdagi birinchi gap (qisqa). */
  voiceGreet: (name: string) => string;
  suggestions: string[];
  micLang: 'uz-UZ' | 'fr-FR';
}

const R = rolePhrases();
/** «nemis tili» — salomlashuv matnlari uchun. */
const LN = targetMeta().name.toLowerCase();

export const ROLES: Role[] = [
  {
    id: 'free',
    title: 'Erkin suhbat',
    icon: 'chat',
    greet: (n) =>
      `${n ? `${n}, ` : ''}${say(R.hello)} Men Ustoz — sizning ${LN} ustozingizman. Xohlagan narsangizni so'rang: so'zlar, grammatika, ishga kirish suhbati, hujjatlar, kundalik hayot... Bugun nimadan boshlaymiz?`,
    voiceGreet: (n) => `[[do:wave]] [fr]${R.hello.t}[/fr] ${n ? `${n}, ` : ''}men Ustoz. Bugun nima haqida gaplashamiz?`,
    suggestions: ['Bu tilda qanday salomlashadi?', "Menga 3 ta foydali ibora o'rgat", 'Ishga kirish suhbatiga tayyorla'],
    micLang: 'uz-UZ',
  },
  {
    id: 'interview',
    title: 'Ish suhbati',
    icon: 'mic',
    greet: () =>
      `Ish suhbati mashqi. Men — ${R.city}dagi kompaniyaning kadrlar bo'limi xodimiman. 5 ta savol beraman, siz ${LN}da javob berasiz. Oxirida 10 ballik baho va xatolaringiz ro'yxatini olasiz. Birinchi savol: ${say(R.interviewQ)}`,
    voiceGreet: () => `[[shape:card]] Ish suhbatini boshlaymiz. [fr]${R.interviewQ.t}[/fr]`,
    suggestions: [...R.interviewSay, 'Savolni tushunmadim', 'Baho ber'],
    micLang: 'fr-FR',
  },
  {
    id: 'cafe',
    title: `${R.city} kafesi`,
    icon: 'cup',
    greet: () =>
      `${say(R.cafeWelcome)} Men bugun ofitsiantman. Buyurtmani ${LN}da bering — qo'rqmang, xato qilsangiz birga tuzatamiz. ${say(R.cafeAsk)}`,
    voiceGreet: () => `[[do:wave]] [fr]${R.cafeWelcome.t}[/fr] Kafega xush kelibsiz. [fr]${R.cafeAsk.t}[/fr]`,
    suggestions: [...R.cafeSay, 'Qanday javob beraman?'],
    micLang: 'fr-FR',
  },
  {
    id: 'meet',
    title: 'Tanishuv',
    icon: 'user',
    greet: () =>
      `${say(R.meet)} Tasavvur qiling, ${R.city}dagi parkda tanishdik. ${targetMeta().name}da javob berishga harakat qiling — bilmasangiz o'zbekcha ayting, birga tuzamiz.`,
    voiceGreet: () => `[[do:wave]] [fr]${R.meet.t}[/fr] Ismingizni ${LN}da ayting!`,
    suggestions: [...R.meetSay, "Qanday tanishtiraman o'zimni?"],
    micLang: 'fr-FR',
  },
  {
    id: 'shop',
    title: "Kiyim do'koni",
    icon: 'bag',
    greet: () => `${say(R.shop)} Men sotuvchiman. Nima qidiryapsiz — ko'ylakmi, shimmi, ish uchun issiq kurtkami? Narxini ham ${LN}da so'rab ko'ring.`,
    voiceGreet: () => `[[shape:card]] [fr]${R.shop.t}[/fr] Nima qidiryapsiz?`,
    suggestions: [...R.shopSay, "Narxini qanday so'rayman?"],
    micLang: 'fr-FR',
  },
  {
    id: 'hotel',
    title: 'Mehmonxona',
    icon: 'key',
    greet: () => `${say(R.hotel)} ${R.city2} shahridagi mehmonxonaga xush kelibsiz. Ro'yxatdan o'tamiz!`,
    voiceGreet: () => `[fr]${R.hotel.t}[/fr] ${R.hotel.uz.split(' — ').pop()}`,
    suggestions: [...R.hotelSay, 'Qanday javob beraman?'],
    micLang: 'fr-FR',
  },
  {
    id: 'exam',
    title: `${R.exam} mashqi`,
    icon: 'medal',
    greet: () => `Og'zaki imtihon mashqi (${R.exam})! Men savol beraman, siz ${LN}da javob berasiz, keyin qisqa baho olasiz. Birinchi savol: ${say(R.examQ)}`,
    voiceGreet: () => `[[shape:slab]] Imtihon mashqi. Birinchi savol: [fr]${R.examQ.t}[/fr]`,
    suggestions: [...R.examSay, 'Savolni tushunmadim'],
    micLang: 'fr-FR',
  },
  {
    id: 'grammar',
    title: 'Grammatika',
    icon: 'book',
    greet: () => `Grammatika — ${LN}ning eng nozik qismi, lekin birga yechamiz 🧶 Savolingizni bering: ${R.grammarTopics} — hammasini oddiy misollar bilan tushuntiraman.`,
    voiceGreet: () => `[[shape:book]] Grammatika vaqti! Qaysi mavzu qiynayapti?`,
    suggestions: [...R.grammarAsk],
    micLang: 'uz-UZ',
  },
  {
    id: 'mistakes',
    title: 'Xatolarim',
    icon: 'target',
    greet: () => `Darslardagi xatolaringizni ko'rib chiqamiz. Xato — bu o'rganishning eng mazali qismi. Tayyormisiz?`,
    voiceGreet: () => `[[shape:pencil]] Xatolaringizni birga ko'rib chiqamiz. Tayyormisiz?`,
    suggestions: ['Ha, xatolarimni tushuntir', "Eng ko'p qaysi xatoni qilyapman?"],
    micLang: 'uz-UZ',
  },
  {
    id: 'custom',
    title: "O'z rolim",
    icon: 'pencil',
    greet: () => `Siz yozgan rolda gaplashamiz. Boshladik!`,
    voiceGreet: () => `Siz yozgan rolda gaplashamiz. Boshladik!`,
    suggestions: ['Boshladik!'],
    micLang: 'uz-UZ',
  },
];

export const EXPLAIN_LANGS: { id: ExplainLang; label: string; mic: string }[] = [
  { id: 'uz', label: "O'zbekcha", mic: 'uz-UZ' },
  { id: 'ru', label: 'Русский', mic: 'ru-RU' },
  { id: 'en', label: 'English', mic: 'en-US' },
  { id: 'kk', label: 'Қазақша', mic: 'kk-KZ' },
  { id: 'ky', label: 'Кыргызча', mic: 'ky-KG' },
  { id: 'tg', label: 'Тоҷикӣ', mic: 'tg-TJ' },
  { id: 'tr', label: 'Türkçe', mic: 'tr-TR' },
  { id: 'zh', label: '中文', mic: 'zh-CN' },
  { id: 'hi', label: 'हिन्दी', mic: 'hi-IN' },
  { id: 'ko', label: '한국어', mic: 'ko-KR' },
  { id: 'ja', label: '日本語', mic: 'ja-JP' },
  { id: 'id', label: 'Bahasa Indonesia', mic: 'id-ID' },
];

export const CUSTOM_ROLE_MIN = 20;
export const CUSTOM_ROLE_MAX = 600;
