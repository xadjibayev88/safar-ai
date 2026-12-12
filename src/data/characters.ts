// Ustoz xarakterlari va rol o'yinlari (ovozli va matnli suhbat uchun umumiy).

import { rolePhrases, say } from './role-phrases';
import { targetMeta } from '../langs';

export type CharacterId = 'classic' | 'strict' | 'kind' | 'witty' | 'adult';
export type RoleId = 'free' | 'cafe' | 'meet' | 'shop' | 'hotel' | 'exam' | 'grammar' | 'mistakes' | 'custom';
export type ExplainLang = 'uz' | 'ru' | 'en' | 'kk' | 'ky' | 'tg' | 'tr' | 'zh' | 'hi' | 'ko' | 'ja' | 'id';

export interface Character {
  id: CharacterId;
  name: string;
  tagline: string;
  description: string;
  sample: string;
  color: string;
  icon: string;
  consent?: boolean;
  /** Faqat 18 yoshdan kattalar uchun (yoshni tasdiqlash kerak). */
  adult?: boolean;
}

export const CHARACTERS: Character[] = [
  {
    id: 'classic',
    name: 'Klassik Ustoz',
    tagline: 'Muvozanatli ustoz',
    description: "Do'stona, aniq va sabrli. Kundalik mashq uchun eng yaxshi tanlov.",
    sample: "Keling, bugun kafeda buyurtma berishni mashq qilamiz. Birinchi so'z — «Bonjour»!",
    color: '#2B3A9B',
    icon: '🐱',
  },
  {
    id: 'strict',
    name: 'Professor Ustoz',
    tagline: 'Talabchan murabbiy',
    description: "Bo'sh maqtov yo'q. Har bir javobni to'liq gap bilan talab qiladi.",
    sample: 'Yetarli emas. Qaytadan — bu safar to\'liq gap bilan.',
    color: '#B42335',
    icon: '🎩',
    consent: true,
  },
  {
    id: 'kind',
    name: 'Romantik Ustoz',
    tagline: 'Sevgi va iliqlik bilan',
    description: "«Jonim, asalim, farishtam» — har bir so'zingizni sevgi bilan qadrlaydi, yurakchalar va o'pichlar bilan o'rgatadi.",
    sample: "Voy, asalim, zo'r aytding! Mon cœur, yana bir marta ayt-chi — ovozingga to'yib bo'lmaydi 💕",
    color: '#E11D74',
    icon: '💘',
  },
  {
    id: 'witty',
    name: 'Hazilkash Ustoz',
    tagline: 'Hozirjavob va kinoyali',
    description: 'Aqlli hazillar bilan sizni hushyor tutadi. Zerikish taqiqlangan.',
    sample: "Voy, zo'r gap! Endi buni fransuzcha ayting — o'zbekchasini o'zim ham bilaman.",
    color: '#C2410C',
    icon: '😏',
  },
  {
    id: 'adult',
    name: 'Bezori Ustoz 18+',
    tagline: 'Faqat kattalar uchun',
    description: "Tili achchiq, uyalmas mushuk: so'kinadi, qovuradi, ko'cha jargoni va kattalar mavzularini o'rgatadi.",
    sample: "Putain ! Yana «je suis» o'rniga «je es» deding-a? Eshak ham bunaqa qilmaydi. Qani, qaytadan!",
    color: '#7F1D1D',
    icon: '😼',
    consent: true,
    adult: true,
  },
];

export interface Role {
  id: RoleId;
  title: string;
  icon: string;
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
    icon: '💬',
    greet: (n) =>
      `${n ? `${n}, ` : ''}${say(R.hello)} Men Ustoz — sizning ${LN} ustozingizman. Xohlagan narsangizni so'rang: so'zlar, grammatika, ishga kirish suhbati, hujjatlar, kundalik hayot... Bugun nimadan boshlaymiz?`,
    voiceGreet: (n) => `[[do:wave]] [fr]${R.hello.t}[/fr] ${n ? `${n}, ` : ''}men Ustoz. Bugun nima haqida gaplashamiz?`,
    suggestions: [`${R.people} qanday salomlashadi?`, "Menga 3 ta foydali ibora o'rgat", 'Ishga kirish suhbatiga tayyorla'],
    micLang: 'uz-UZ',
  },
  {
    id: 'cafe',
    title: `${R.city} kafesi`,
    icon: '☕',
    greet: () =>
      `${say(R.cafeWelcome)} Men bugun ofitsiantman. Buyurtmani ${LN}da bering — qo'rqmang, xato qilsangiz birga tuzatamiz. ${say(R.cafeAsk)}`,
    voiceGreet: () => `[[do:wave]] [fr]${R.cafeWelcome.t}[/fr] Kafega xush kelibsiz. [fr]${R.cafeAsk.t}[/fr]`,
    suggestions: [...R.cafeSay, 'Qanday javob beraman?'],
    micLang: 'fr-FR',
  },
  {
    id: 'meet',
    title: 'Tanishuv',
    icon: '🤝',
    greet: () =>
      `${say(R.meet)} Tasavvur qiling, ${R.city}dagi parkda tanishdik. ${targetMeta().name}da javob berishga harakat qiling — bilmasangiz o'zbekcha ayting, birga tuzamiz.`,
    voiceGreet: () => `[[do:wave]] [fr]${R.meet.t}[/fr] Ismingizni ${LN}da ayting!`,
    suggestions: [...R.meetSay, "Qanday tanishtiraman o'zimni?"],
    micLang: 'fr-FR',
  },
  {
    id: 'shop',
    title: "Kiyim do'koni",
    icon: '🛍️',
    greet: () => `${say(R.shop)} Men sotuvchiman. Nima qidiryapsiz — ko'ylakmi, shimmi, ish uchun issiq kurtkami? Narxini ham ${LN}da so'rab ko'ring.`,
    voiceGreet: () => `[[shape:card]] [fr]${R.shop.t}[/fr] Nima qidiryapsiz?`,
    suggestions: [...R.shopSay, "Narxini qanday so'rayman?"],
    micLang: 'fr-FR',
  },
  {
    id: 'hotel',
    title: 'Mehmonxona',
    icon: '🏨',
    greet: () => `${say(R.hotel)} ${R.city2} shahridagi mehmonxonaga xush kelibsiz. Ro'yxatdan o'tamiz!`,
    voiceGreet: () => `[fr]${R.hotel.t}[/fr] ${R.hotel.uz.split(' — ').pop()}`,
    suggestions: [...R.hotelSay, 'Qanday javob beraman?'],
    micLang: 'fr-FR',
  },
  {
    id: 'exam',
    title: `${R.exam} mashqi`,
    icon: '🎓',
    greet: () => `Og'zaki imtihon mashqi (${R.exam})! Men savol beraman, siz ${LN}da javob berasiz, keyin qisqa baho olasiz. Birinchi savol: ${say(R.examQ)}`,
    voiceGreet: () => `[[shape:slab]] Imtihon mashqi. Birinchi savol: [fr]${R.examQ.t}[/fr]`,
    suggestions: [...R.examSay, 'Savolni tushunmadim'],
    micLang: 'fr-FR',
  },
  {
    id: 'grammar',
    title: 'Grammatika',
    icon: '📐',
    greet: () => `Grammatika — ${LN}ning eng nozik qismi, lekin birga yechamiz 🧶 Savolingizni bering: ${R.grammarTopics} — hammasini oddiy misollar bilan tushuntiraman.`,
    voiceGreet: () => `[[shape:book]] Grammatika vaqti! Qaysi mavzu qiynayapti?`,
    suggestions: [...R.grammarAsk],
    micLang: 'uz-UZ',
  },
  {
    id: 'mistakes',
    title: 'Xatolarim',
    icon: '🩹',
    greet: () => `Darslardagi xatolaringizni ko'rib chiqamiz. Xato — bu o'rganishning eng mazali qismi. Tayyormisiz?`,
    voiceGreet: () => `[[shape:pencil]] Xatolaringizni birga ko'rib chiqamiz. Tayyormisiz?`,
    suggestions: ['Ha, xatolarimni tushuntir', "Eng ko'p qaysi xatoni qilyapman?"],
    micLang: 'uz-UZ',
  },
  {
    id: 'custom',
    title: "O'z rolim",
    icon: '✍️',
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
