// Migrant markazi uchun internetsiz ma'lumotlar: til imtihonlari, har mamlakat uchun birinchi qadamlar
// va ish e'lonidagi firibgarlik belgilari. Qoidalar o'zgarib turadi — ekranda har doim «rasmiy saytdan tekshiring» deyiladi.
import type { TargetLang } from '../langs';

export interface ExamInfo {
  name: string;
  levels: string;
  /** Kimga va nima uchun kerak (qisqa, umumiy). */
  forWhat: string;
  parts: string;
  site: string;
  /** Ustoz bilan mashq uchun birinchi xabar. */
  practice: string;
}

export const EXAMS: Readonly<Record<TargetLang, readonly ExamInfo[]>> = {
  de: [
    { name: 'Goethe-Zertifikat', levels: 'A1 – C2', forWhat: "Viza, ish va o'qish uchun eng ko'p tan olinadigan sertifikat.", parts: "O'qish, tinglash, yozish, gapirish", site: 'goethe.de', practice: 'Goethe-Zertifikat' },
    { name: 'telc Deutsch / DTZ', levels: 'A1 – C2 (DTZ: A2–B1)', forWhat: "Integratsiya kursi oxirida (DTZ) va ish beruvchilar uchun. Hamshiralar uchun alohida telc Pflege bor.", parts: "O'qish, tinglash, yozish, gapirish", site: 'telc.net', practice: 'telc Deutsch' },
    { name: 'ÖSD', levels: 'A1 – C2', forWhat: 'Avstriyada ayniqsa keng tan olinadi.', parts: "O'qish, tinglash, yozish, gapirish", site: 'osd.at', practice: 'ÖSD' },
  ],
  en: [
    { name: 'IELTS (Academic / General Training)', levels: 'Ball 0 – 9', forWhat: "Ish, o'qish va immigratsiya uchun. Buyuk Britaniya vizalari uchun «IELTS for UKVI» varianti topshiriladi.", parts: 'Listening, Reading, Writing, Speaking', site: 'ielts.org', practice: 'IELTS General Training' },
    { name: 'IELTS Life Skills', levels: 'A1, A2, B1', forWhat: "Faqat tinglash va gapirish. Ayrim Buyuk Britaniya oilaviy va yashash vizalari uchun.", parts: 'Speaking & Listening', site: 'ielts.org', practice: 'IELTS Life Skills' },
  ],
  fr: [
    { name: 'TCF (TCF Canada, TCF IRN)', levels: 'A1 – C2', forWhat: "Fransiya yashash hujjatlari va Kanada immigratsiyasi uchun.", parts: "Tinglash, o'qish, yozish, gapirish", site: 'france-education-international.fr', practice: 'TCF' },
    { name: 'TEF / TEF Canada', levels: 'A1 – C2', forWhat: 'Kanada (Kvebek) immigratsiyasi va Fransiya fuqaroligi uchun.', parts: "Tinglash, o'qish, yozish, gapirish", site: 'lefrancaisdesaffaires.fr', practice: 'TEF Canada' },
    { name: 'DELF / DALF', levels: 'A1 – C2', forWhat: "Muddatsiz diplom; o'qish va ish uchun.", parts: "Tinglash, o'qish, yozish, gapirish", site: 'france-education-international.fr', practice: 'DELF' },
  ],
  ru: [
    { name: 'Migrantlar uchun kompleks imtihon', levels: 'Patent / RVP / VNJ uchun', forWhat: "Rus tili, Rossiya tarixi va huquq asoslari. Patent va yashash ruxsatnomasi uchun talab qilinadi.", parts: "Test: o'qish, tinglash, grammatika, yozish, gapirish + tarix va huquq", site: 'gosuslugi.ru', practice: 'migrantlar uchun kompleks imtihon (rus tili qismi)' },
    { name: 'TRKI (ТРКИ)', levels: 'Elementar – 4-daraja', forWhat: "Chet elliklar uchun rus tili davlat sertifikati: o'qish va ish uchun.", parts: "O'qish, tinglash, yozish, gapirish, grammatika", site: 'ruscenter.ru', practice: 'TRKI-1' },
  ],
  ja: [
    { name: 'JLPT (日本語能力試験)', levels: 'N5 – N1', forWhat: "Eng mashhur yapon tili sertifikati. Yiliga ikki marta (iyul va dekabr) o'tkaziladi.", parts: "Til bilimi (so'z, grammatika), o'qish, tinglash — gapirish yo'q", site: 'jlpt.jp', practice: 'JLPT N4' },
    { name: 'JFT-Basic', levels: 'A2 darajasi', forWhat: "«Belgilangan malakali ishchi» (Tokutei Ginō) vizasi uchun; kompyuterda topshiriladi.", parts: "Yozuv va so'zlar, suhbat va ifoda, tinglash, o'qish", site: 'jft-basic.jpf.go.jp', practice: 'JFT-Basic' },
  ],
  pl: [
    { name: "Polyak tili davlat sertifikati", levels: 'A1 – C2', forWhat: "B1 darajasi fuqarolik olish uchun talab qilinadi; ish beruvchilar ham so'raydi.", parts: "Tinglash, o'qish, grammatika, yozish, gapirish", site: 'certyfikatpolski.pl', practice: 'polyak tili davlat sertifikati B1' },
  ],
};

export interface GuideStep {
  id: 'register' | 'bank' | 'health' | 'tax';
  text: string;
}

export const GUIDE_TITLES: Readonly<Record<GuideStep['id'], { title: string; icon: string }>> = {
  register: { title: "Ro'yxatdan o'tish", icon: '🏠' },
  bank: { title: 'Bank hisobi', icon: '🏦' },
  health: { title: "Tibbiy sug'urta", icon: '🩺' },
  tax: { title: 'Soliq raqami', icon: '🧾' },
};

/** Mamlakat nomi (engine/plan.ts dagi COUNTRIES bilan bir xil) → 4 ta birinchi qadam. */
export const COUNTRY_GUIDES: Readonly<Record<string, Readonly<Record<GuideStep['id'], string>>>> = {
  Germaniya: {
    register: "Yangi manzilga ko'chganingizdan keyin 14 kun ichida Bürgeramt'da ro'yxatdan o'ting (Anmeldung). Uy egasidan «Wohnungsgeberbestätigung» olib boring. Sizga «Meldebescheinigung» beriladi.",
    bank: "Oddiy hisob — Girokonto. Pasport va Meldebescheinigung kerak. Har kim kamida asosiy hisob (Basiskonto) ochish huquqiga ega.",
    health: "Tibbiy sug'urta majburiy. Ishlasangiz, davlat sug'urta kassasini (Krankenkasse) tanlaysiz, badalning yarmini ish beruvchi to'laydi.",
    tax: "Anmeldung'dan keyin soliq raqami (Steuer-ID, 11 xonali) pochta orqali keladi. Uni ish beruvchiga bering.",
  },
  Avstriya: {
    register: "Kelganingizdan keyin 3 kun ichida Meldeamt'da yashash joyini ro'yxatdan o'tkazing — sizga «Meldezettel» beriladi.",
    bank: 'Hisob ochish uchun pasport va Meldezettel kerak.',
    health: "Ishga kirganingizda ish beruvchi sizni davlat sug'urtasiga (ÖGK) ro'yxatdan o'tkazadi; shifokorga «e-card» bilan borasiz.",
    tax: "Ish haqidan soliqni ish beruvchi ushlab qoladi. Qaytarim uchun Finanzamt'da (FinanzOnline) deklaratsiya topshirish mumkin.",
  },
  Shveytsariya: {
    register: "Kelganingizdan keyin 14 kun ichida yashash joyingiz kommunasida (Gemeinde) ro'yxatdan o'ting; yashash ruxsatnomasi (Ausweis) shu orqali beriladi.",
    bank: 'Hisob ochish uchun pasport va yashash ruxsatnomasi kerak.',
    health: "Asosiy tibbiy sug'urta (Grundversicherung) majburiy: kelganingizdan keyin 3 oy ichida o'zingiz sug'urta kompaniyasini tanlab, o'zingiz to'laysiz.",
    tax: "Ko'p xorijlik ishchilarning soliqi ish haqidan to'g'ridan-to'g'ri ushlanadi (Quellensteuer). Ijtimoiy sug'urta raqami — AHV.",
  },
  'Buyuk Britaniya': {
    register: "Manzilni davlatga ro'yxatdan o'tkazish shart emas. Immigratsiya maqomingiz onlayn eVisa (UKVI hisobi) orqali ko'rsatiladi. Yaqin atrofdagi shifokorga (GP) ro'yxatdan o'ting.",
    bank: "Pasport, viza holati va manzil isboti kerak. Raqamli banklar odatda tezroq hisob ochadi.",
    health: "Davlat tibbiyoti — NHS. Viza arizasida tibbiy yig'im (Immigration Health Surcharge) to'langan bo'ladi.",
    tax: "National Insurance raqamini GOV.UK orqali oling. Soliqni ish beruvchi PAYE tizimi orqali ushlab qoladi.",
  },
  Irlandiya: {
    register: "90 kundan ortiq qolsangiz, immigratsiya xizmatida ro'yxatdan o'tib, yashash kartasini (IRP) olasiz.",
    bank: 'Pasport va manzil isboti (masalan, ijara shartnomasi) kerak.',
    health: "Davlat tibbiyoti — HSE. Ko'pchilik qo'shimcha xususiy sug'urta ham oladi.",
    tax: "PPS raqamini oling — u ish, soliq va davlat xizmatlari uchun kerak. Soliq ma'lumotlari Revenue'ning myAccount bo'limida.",
  },
  Fransiya: {
    register: "Uzoq muddatli viza (VLS-TS) bo'lsa, kelganingizdan keyin 3 oy ichida uni ANEF saytida onlayn tasdiqlang.",
    bank: "Pasport va manzil isboti (justificatif de domicile) kerak. Bank rad etsa, Banque de France orqali hisob ochish huquqingiz bor.",
    health: "Assurance Maladie (CPAM)ga ro'yxatdan o'ting va «carte Vitale» oling. Qo'shimcha sug'urta — «mutuelle».",
    tax: "Soliq raqami (numéro fiscal) birinchi deklaratsiyadan keyin beriladi (impots.gouv.fr). Soliq ish haqidan avtomatik ushlanadi.",
  },
  Belgiya: {
    register: "Kelganingizdan keyin 8 ish kuni ichida kommunada (commune / gemeente) ro'yxatdan o'ting.",
    bank: "Pasport va kommuna ro'yxati kerak.",
    health: "Kasallik kassasiga (mutualité / ziekenfonds) a'zo bo'lish majburiy.",
    tax: "Milliy raqam (numéro national) soliq va ijtimoiy xizmatlarda ishlatiladi.",
  },
  'Kanada (Kvebek)': {
    register: "Majburiy manzil ro'yxati yo'q, lekin ishlash uchun Service Canada'dan SIN (Social Insurance Number) oling.",
    bank: 'Pasport va immigratsiya hujjati (ish ruxsatnomasi) kerak.',
    health: "Kvebekda tibbiy sug'urta — RAMQ. Kelganingizdan keyin darhol ro'yxatdan o'ting.",
    tax: "Kvebekda ikkita soliq deklaratsiyasi topshiriladi: federal (CRA) va viloyat (Revenu Québec).",
  },
  Rossiya: {
    register: "Kelgach migratsiya hisobiga qo'yiling (миграционный учёт) — muddat fuqaroligingizga qarab farq qiladi. Patent uchun barmoq izi va tibbiy ko'rikdan o'ting. Holatingizni Gosuslugi'da tekshirib turing.",
    bank: "Pasport (notarial tarjimasi bilan), migratsiya kartasi va ro'yxat kerak.",
    health: "Patent olish uchun ixtiyoriy tibbiy sug'urta (DMS) polisi majburiy.",
    tax: "INN (ИНН) soliq idorasida beriladi. Patent uchun har oy oldindan soliq to'lanadi — kechiktirsangiz patent bekor bo'ladi.",
  },
  "Qozog'iston": {
    register: "Kelganingizdan keyin belgilangan muddatda (odatda bir necha ish kuni) qabul qiluvchi tomon sizni ro'yxatdan o'tkazadi — muddatni tekshiring.",
    bank: 'Pasport va IIN (individual identifikatsiya raqami) kerak.',
    health: "Ish beruvchidan tibbiy sug'urta haqida so'rang va shartnomada yozilganini tekshiring.",
    tax: "IIN — soliq va bank uchun asosiy raqam. Uni Xalqqa xizmat ko'rsatish markazida (ЦОН) olasiz.",
  },
  Yaponiya: {
    register: "Yashash joyiga ko'chganingizdan keyin 14 kun ichida shahar yoki tuman hokimiyatida (市役所・区役所) manzilni ro'yxatdan o'tkazing. «Residence card» (在留カード) doim yoningizda bo'lsin.",
    bank: "Residence card va manzil kerak. Ayrim banklar 6 oydan kam yashaganlarga hisob ochmaydi; pochta banki odatda osonroq.",
    health: "Tibbiy sug'urta majburiy: ish joyidagi sug'urta (社会保険) yoki milliy sug'urta (国民健康保険). Davolanishning 30% ini o'zingiz to'laysiz.",
    tax: "Manzil ro'yxatidan keyin «My Number» (マイナンバー) raqami beriladi — ish va soliq uchun kerak.",
  },
  Polsha: {
    register: "30 kundan ortiq qolsangiz, 30-kundan kechiktirmay urząd gminy'da ro'yxatdan o'ting (zameldowanie). Shu bilan PESEL raqami beriladi.",
    bank: "Pasport va yashash yoki ish hujjati kerak.",
    health: "Ishga kirganingizda ish beruvchi sizni ZUS orqali davlat sug'urtasiga (NFZ) ro'yxatdan o'tkazadi.",
    tax: "Soliq uchun PESEL (yoki NIP) ishlatiladi. Har yili aprel oxirigacha PIT deklaratsiyasi topshiriladi.",
  },
};

/** Ish e'loni va shartnomadagi xavf belgilari — internetsiz ham ko'rinadi. */
export const JOB_RED_FLAGS: readonly { title: string; text: string }[] = [
  { title: 'Oldindan pul so\'rashadi', text: "«Viza», «hujjat», «o'qish» yoki «joy band qilish» uchun to'lov. Qonuniy ish beruvchi ishchidan pul olmaydi." },
  { title: 'Pasportingizni olib qo\'yishadi', text: "Pasportni ish beruvchiga «saqlash uchun» berish shart emas — bu majburiy mehnat belgisi." },
  { title: 'Yozma shartnoma yo\'q', text: "Ish haqi, soatlar, dam olish va turar joy yozma ravishda, siz tushunadigan tilda bo'lishi kerak." },
  { title: 'Ish haqi juda baland', text: "Bozordan ancha baland va hech qanday malaka so'ralmasa — ehtiyot bo'ling." },
  { title: 'Kompaniya aniq emas', text: "Nomi, manzili, ro'yxat raqami va rasmiy sayti yo'q; faqat messenjer orqali gaplashadi." },
  { title: 'Turist vizasida ishlash', text: "«Turist vizasida boring, keyin to'g'rilaymiz» — bu noqonuniy ish va chiqarib yuborish xavfi." },
  { title: 'Qarzga bog\'lash', text: "Yo'l, turar joy yoki «xizmat» haqi ish haqidan ushlanadi va qarz tugamaydi." },
];
