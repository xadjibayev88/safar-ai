// Safar AI: Ustoz rollaridagi (kafe, tanishuv, do'kon, mehmonxona, imtihon) maqsad tildagi iboralar.
// Til tanlanganda ilova qayta yuklanadi, shuning uchun to'plam modul yuklanganda bir marta tanlanadi.
// Matnlar o'zimizniki: oddiy, kundalik iboralar; hech qaysi ilovadan ko'chirilmagan.

import { targetLang, type TargetLang } from '../langs';

/** Maqsad tildagi ibora va uning o'zbekcha ma'nosi (yapon tilida romaji bilan). */
export interface Phrase {
  readonly t: string;
  readonly uz: string;
}

export interface RolePhrases {
  /** Ko'plikdagi xalq nomi: «Nemislar». */
  readonly people: string;
  /** Uchrashuv va mehmonxona sahnalari uchun shaharlar (o'zbekcha yozilishi). */
  readonly city: string;
  readonly city2: string;
  /** Imtihon nomi (qisqa). */
  readonly exam: string;
  readonly hello: Phrase;
  readonly cafeWelcome: Phrase;
  readonly cafeAsk: Phrase;
  readonly meet: Phrase;
  readonly shop: Phrase;
  readonly hotel: Phrase;
  readonly examQ: Phrase;
  /** Ish suhbatidagi birinchi savol (ish beruvchi). */
  readonly interviewQ: Phrase;
  readonly cafeSay: readonly string[];
  readonly meetSay: readonly string[];
  readonly shopSay: readonly string[];
  readonly hotelSay: readonly string[];
  readonly examSay: readonly string[];
  readonly interviewSay: readonly string[];
  readonly grammarAsk: readonly string[];
  /** Grammatika mavzulari, o'zbekcha. */
  readonly grammarTopics: string;
}

const P = (t: string, uz: string): Phrase => ({ t, uz });

export const ROLE_PHRASES: Record<TargetLang, RolePhrases> = {
  de: {
    people: 'Nemislar', city: 'Berlin', city2: 'Myunxen', exam: 'Goethe A1',
    hello: P('Hallo!', 'xallo'),
    cafeWelcome: P('Guten Tag! Willkommen im Café!', 'Salom! Kafega xush kelibsiz!'),
    cafeAsk: P('Was möchten Sie?', 'Nima xohlaysiz?'),
    meet: P('Hallo! Ich heiße Ustoz. Und du?', 'Salom! Mening ismim Ustoz. Seningchi?'),
    shop: P('Guten Tag! Kann ich Ihnen helfen?', 'Salom! Yordam bera olamanmi?'),
    hotel: P('Guten Abend! Haben Sie eine Reservierung?', 'Xayrli kech! Bron qilganmisiz?'),
    examQ: P('Stellen Sie sich bitte vor.', "O'zingizni tanishtiring."),
    cafeSay: ['Einen Kaffee, bitte.', 'Die Speisekarte, bitte.'],
    meetSay: ['Ich heiße Ali.', 'Ich komme aus Usbekistan.'],
    shopSay: ['Ich suche eine Jacke.', 'Was kostet das?'],
    hotelSay: ['Ja, ich habe eine Reservierung.', 'Wann gibt es Frühstück?'],
    examSay: ['Ich heiße Ali. Ich bin 25 Jahre alt.'],
    interviewQ: P('Guten Tag! Erzählen Sie bitte etwas über sich.', "Salom! O'zingiz haqingizda biroz gapirib bering."),
    interviewSay: ['Ich heiße Ali und ich bin Elektriker.', 'Ich habe fünf Jahre Berufserfahrung.'],
    grammarAsk: ['der, die, das ning farqi nima?', "sein fe'lini tushuntir", 'Inkor gap qanday tuziladi?'],
    grammarTopics: "artikllar (der/die/das), kelishiklar, fe'llar, so'z tartibi",
  },
  en: {
    people: 'Inglizlar', city: 'London', city2: 'Manchester', exam: 'IELTS Life Skills A1',
    hello: P('Hello!', 'xellou'),
    cafeWelcome: P('Hello! Welcome to the café!', 'Salom! Kafega xush kelibsiz!'),
    cafeAsk: P('What would you like?', 'Nima xohlaysiz?'),
    meet: P('Hi! My name is Ustoz. And you?', 'Salom! Mening ismim Ustoz. Sizchi?'),
    shop: P('Hello! Can I help you?', 'Salom! Yordam bera olamanmi?'),
    hotel: P('Good evening! Do you have a reservation?', 'Xayrli kech! Bron qilganmisiz?'),
    examQ: P('Please introduce yourself.', "O'zingizni tanishtiring."),
    cafeSay: ['A coffee, please.', 'Can I see the menu, please?'],
    meetSay: ['My name is Ali.', "I'm from Uzbekistan."],
    shopSay: ["I'm looking for a jacket.", 'How much is this?'],
    hotelSay: ['Yes, I have a reservation.', 'What time is breakfast?'],
    examSay: ["My name is Ali. I'm twenty-five."],
    interviewQ: P('Hello! Please tell me a little about yourself.', "Salom! O'zingiz haqingizda biroz gapirib bering."),
    interviewSay: ["My name is Ali. I'm a welder.", 'I have five years of experience.'],
    grammarAsk: ['a va the ning farqi nima?', "to be fe'lini tushuntir", 'Inkor gap qanday tuziladi?'],
    grammarTopics: "artikllar (a/the), zamonlar, fe'llar, so'z tartibi",
  },
  fr: {
    people: 'Fransuzlar', city: 'Parij', city2: 'Lion', exam: 'DELF A1',
    hello: P('Salut !', 'salyu'),
    cafeWelcome: P('Bonjour ! Bienvenue au café !', 'Salom! Kafega xush kelibsiz!'),
    cafeAsk: P("Qu'est-ce que vous voulez ?", 'Nima xohlaysiz?'),
    meet: P("Salut ! Je m'appelle Ustoz. Et toi ?", 'Salom! Mening ismim Ustoz. Seningchi?'),
    shop: P('Bonjour ! Je peux vous aider ?', 'Salom! Yordam bera olamanmi?'),
    hotel: P('Bonsoir ! Vous avez une réservation ?', 'Xayrli kech! Bron qilganmisiz?'),
    examQ: P("Présentez-vous, s'il vous plaît.", "O'zingizni tanishtiring."),
    cafeSay: ["Bonjour ! Un café, s'il vous plaît.", "Le menu, s'il vous plaît."],
    meetSay: ["Je m'appelle Ali.", 'Je suis ouzbek.'],
    shopSay: ['Je voudrais un t-shirt.', "C'est combien ?"],
    hotelSay: ["Oui, j'ai une réservation.", "Le petit-déjeuner, c'est à quelle heure ?"],
    examSay: ["Je m'appelle Ali, j'ai vingt-cinq ans."],
    interviewQ: P('Bonjour ! Parlez-moi un peu de vous.', "Salom! O'zingiz haqingizda biroz gapirib bering."),
    interviewSay: ["Je m'appelle Ali, je suis électricien.", "J'ai cinq ans d'expérience."],
    grammarAsk: ['un va une ning farqi nima?', "être fe'lini tushuntir", 'Inkor gap qanday tuziladi?'],
    grammarTopics: "artikllar, rod, fe'llar, inkor",
  },
  ru: {
    people: 'Ruslar', city: 'Moskva', city2: 'Sankt-Peterburg', exam: 'Migrant imtihoni',
    hello: P('Привет!', 'privet'),
    cafeWelcome: P('Здравствуйте! Добро пожаловать в кафе!', 'Salom! Kafega xush kelibsiz!'),
    cafeAsk: P('Что вы будете заказывать?', 'Nima buyurtma qilasiz?'),
    meet: P('Привет! Меня зовут Устоз. А тебя?', 'Salom! Mening ismim Ustoz. Seningchi?'),
    shop: P('Здравствуйте! Вам помочь?', 'Salom! Yordam beraymi?'),
    hotel: P('Добрый вечер! У вас есть бронь?', 'Xayrli kech! Bron qilganmisiz?'),
    examQ: P('Расскажите, пожалуйста, о себе.', "O'zingiz haqingizda gapirib bering."),
    cafeSay: ['Кофе, пожалуйста.', 'Можно меню, пожалуйста?'],
    meetSay: ['Меня зовут Али.', 'Я из Узбекистана.'],
    shopSay: ['Я ищу куртку.', 'Сколько это стоит?'],
    hotelSay: ['Да, у меня есть бронь.', 'Во сколько завтрак?'],
    examSay: ['Меня зовут Али. Мне двадцать пять лет.'],
    interviewQ: P('Здравствуйте! Расскажите немного о себе.', "Salom! O'zingiz haqingizda biroz gapirib bering."),
    interviewSay: ['Меня зовут Али, я сварщик.', 'У меня пять лет опыта работы.'],
    grammarAsk: ['Kelishiklar qanday ishlaydi?', "Fe'l zamonlarini tushuntir", 'он, она, оно ning farqi nima?'],
    grammarTopics: "kelishiklar, rod, fe'l zamonlari, harakat fe'llari",
  },
  ja: {
    people: 'Yaponlar', city: 'Tokio', city2: 'Osaka', exam: 'JFT-Basic',
    hello: P('こんにちは！', 'konnichiwa'),
    cafeWelcome: P('いらっしゃいませ！', 'irasshaimase — Xush kelibsiz!'),
    cafeAsk: P('ご注文は何になさいますか？', "go-chūmon wa nani ni nasaimasu ka — Nima buyurtma qilasiz?"),
    meet: P('はじめまして。ウストズです。お名前は？', 'hajimemashite. Usutozu desu. O-namae wa? — Tanishganimdan xursandman. Men Ustozman. Ismingiz nima?'),
    shop: P('いらっしゃいませ！何かお探しですか？', 'irasshaimase! Nanika o-sagashi desu ka? — Xush kelibsiz! Nimadir qidiryapsizmi?'),
    hotel: P('こんばんは！ご予約はありますか？', 'konbanwa! Go-yoyaku wa arimasu ka? — Xayrli kech! Bron qilganmisiz?'),
    examQ: P('自己紹介をしてください。', "jiko shōkai o shite kudasai — O'zingizni tanishtiring."),
    cafeSay: ['コーヒーをください。', 'メニューをください。'],
    meetSay: ['アリです。', 'ウズベキスタンから来ました。'],
    shopSay: ['ジャケットを探しています。', 'これはいくらですか？'],
    hotelSay: ['はい、予約しています。', '朝ごはんは何時ですか？'],
    examSay: ['アリです。二十五歳です。'],
    interviewQ: P('こんにちは。簡単に自己紹介をお願いします。', "konnichiwa. Kantan ni jiko shōkai o onegai shimasu — Salom. Qisqacha o'zingizni tanishtiring."),
    interviewSay: ['アリです。建設の仕事をしていました。', '五年の経験があります。'],
    grammarAsk: ['は va が ning farqi nima?', 'です va ます shakllarini tushuntir', 'Inkor gap qanday tuziladi?'],
    grammarTopics: "yuklamalar (は, が, を), fe'l shakllari, hurmat shakllari, so'z tartibi",
  },
  pl: {
    people: 'Polyaklar', city: 'Varshava', city2: 'Krakov', exam: 'Polyak tili B1',
    hello: P('Cześć!', 'cheshch'),
    cafeWelcome: P('Dzień dobry! Zapraszamy do kawiarni!', 'Salom! Kafega xush kelibsiz!'),
    cafeAsk: P('Co podać?', 'Nima beray?'),
    meet: P('Cześć! Mam na imię Ustoz. A ty?', 'Salom! Mening ismim Ustoz. Seningchi?'),
    shop: P('Dzień dobry! W czym mogę pomóc?', 'Salom! Qanday yordam bera olaman?'),
    hotel: P('Dobry wieczór! Na jakie nazwisko jest rezerwacja?', 'Xayrli kech! Bron qaysi familiyaga?'),
    examQ: P('Proszę się przedstawić.', "O'zingizni tanishtiring."),
    cafeSay: ['Poproszę kawę.', 'Poproszę menu.'],
    meetSay: ['Mam na imię Ali.', 'Jestem z Uzbekistanu.'],
    shopSay: ['Szukam kurtki.', 'Ile to kosztuje?'],
    hotelSay: ['Rezerwacja na nazwisko Karimov.', 'O której jest śniadanie?'],
    examSay: ['Nazywam się Ali. Mam dwadzieścia pięć lat.'],
    interviewQ: P('Dzień dobry! Proszę powiedzieć coś o sobie.', "Salom! O'zingiz haqingizda biroz gapirib bering."),
    interviewSay: ['Nazywam się Ali, jestem spawaczem.', 'Mam pięć lat doświadczenia.'],
    grammarAsk: ['Kelishiklar qanday ishlaydi?', "być fe'lini tushuntir", 'Inkor gap qanday tuziladi?'],
    grammarTopics: "kelishiklar, rod, fe'l turlari, talaffuz",
  },
};

/** Joriy til uchun rol iboralari. */
export function rolePhrases(lang: TargetLang = targetLang()): RolePhrases {
  return ROLE_PHRASES[lang];
}

/** «[fr]Hallo![/fr] (xallo)» — matnda maqsad til teg bilan, ma'nosi qavsda. */
export const say = (p: Phrase): string => `[fr]${p.t}[/fr] (${p.uz})`;
