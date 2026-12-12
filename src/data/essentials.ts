// «Zarur iboralar»: chet elda birinchi kunlardan kerak bo'ladigan iboralar, favqulodda raqamlar va hujjatlar ro'yxati.
// Asosiy paketga kiradi (lazy emas), shuning uchun ilova bir marta ochilgach internetsiz ham ishlaydi;
// ovoz internet bo'lmasa telefonning o'z ovozi bilan o'qiladi (engine/audio → speak).
// Matnlar o'zimizniki; yapon iboralarida o'qilishi (romaji) ham berilgan.
import type { TargetLang } from '../langs';
import { ESSENTIALS_MORE } from './essentials-more';

/** [maqsad tildagi ibora, romaji (faqat yapon tilida)] */
type Line = readonly [string, string?];

export interface EssentialTopic {
  id: string;
  title: string;
  icon: string;
  /** O'zbekcha ma'nolari — barcha tillar uchun bir xil tartibda. */
  uz: readonly string[];
  lines: Record<TargetLang, readonly Line[]>;
}

const ESSENTIALS_BASE: readonly EssentialTopic[] = [
  {
    id: 'doctor',
    title: 'Shifokorda',
    icon: '🩺',
    uz: ['Menga shifokor kerak.', "Shu yerim og'riyapti.", 'Isitmam bor.', "Menda tibbiy sug'urta bor.", "Menga kasallik varaqasi kerak (ishga bormaslik uchun).", 'Menda allergiya bor.'],
    lines: {
      de: [['Ich brauche einen Arzt.'], ['Es tut hier weh.'], ['Ich habe Fieber.'], ['Ich habe eine Krankenversicherung.'], ['Ich brauche eine Krankschreibung.'], ['Ich habe eine Allergie.']],
      en: [['I need a doctor.'], ['It hurts here.'], ['I have a fever.'], ['I have health insurance.'], ['I need a sick note.'], ['I have an allergy.']],
      fr: [["J'ai besoin d'un médecin."], ["J'ai mal ici."], ["J'ai de la fièvre."], ["J'ai une assurance maladie."], ["J'ai besoin d'un arrêt de travail."], ["J'ai une allergie."]],
      ru: [['Мне нужен врач.'], ['У меня здесь болит.'], ['У меня температура.'], ['У меня есть медицинская страховка.'], ['Мне нужен больничный.'], ['У меня аллергия.']],
      ja: [['医者が必要です。', 'isha ga hitsuyō desu'], ['ここが痛いです。', 'koko ga itai desu'], ['熱があります。', 'netsu ga arimasu'], ['健康保険があります。', 'kenkō hoken ga arimasu'], ['診断書をお願いします。', 'shindansho o onegai shimasu'], ['アレルギーがあります。', 'arerugī ga arimasu']],
      pl: [['Potrzebuję lekarza.'], ['Tu mnie boli.'], ['Mam gorączkę.'], ['Mam ubezpieczenie zdrowotne.'], ['Potrzebuję zwolnienia lekarskiego.'], ['Mam alergię.']],
    },
  },
  {
    id: 'emergency',
    title: 'Favqulodda',
    icon: '🚨',
    uz: ['Yordam bering!', 'Tez yordam chaqiring!', 'Politsiyani chaqiring!', 'Men adashib qoldim.', "Pasportimni yo'qotdim.", 'Menga tarjimon kerak.'],
    lines: {
      de: [['Hilfe!'], ['Rufen Sie einen Krankenwagen!'], ['Rufen Sie die Polizei!'], ['Ich habe mich verlaufen.'], ['Ich habe meinen Pass verloren.'], ['Ich brauche einen Dolmetscher.']],
      en: [['Help!'], ['Call an ambulance!'], ['Call the police!'], ["I'm lost."], ["I've lost my passport."], ['I need an interpreter.']],
      fr: [['Au secours !'], ['Appelez une ambulance !'], ['Appelez la police !'], ['Je suis perdu.'], ["J'ai perdu mon passeport."], ["J'ai besoin d'un interprète."]],
      ru: [['Помогите!'], ['Вызовите скорую!'], ['Вызовите полицию!'], ['Я заблудился.'], ['Я потерял паспорт.'], ['Мне нужен переводчик.']],
      ja: [['助けて！', 'tasukete!'], ['救急車を呼んでください！', 'kyūkyūsha o yonde kudasai!'], ['警察を呼んでください！', 'keisatsu o yonde kudasai!'], ['道に迷いました。', 'michi ni mayoimashita'], ['パスポートをなくしました。', 'pasupōto o nakushimashita'], ['通訳が必要です。', 'tsūyaku ga hitsuyō desu']],
      pl: [['Pomocy!'], ['Proszę wezwać karetkę!'], ['Proszę wezwać policję!'], ['Zgubiłem się.'], ['Zgubiłem paszport.'], ['Potrzebuję tłumacza.']],
    },
  },
  {
    id: 'work',
    title: 'Ish va ish haqi',
    icon: '💼',
    uz: ['Ish haqim qachon beriladi?', 'Menga mehnat shartnomasi kerak.', 'Bir soatlik ish haqi qancha?', "Qo'shimcha soatlar to'lanadimi?", "Ish haqim to'liq berilmadi.", 'Pasportimni qaytarib bering.'],
    lines: {
      de: [['Wann bekomme ich meinen Lohn?'], ['Ich brauche einen Arbeitsvertrag.'], ['Wie viel verdiene ich pro Stunde?'], ['Werden Überstunden bezahlt?'], ['Mein Lohn wurde nicht vollständig bezahlt.'], ['Geben Sie mir bitte meinen Pass zurück.']],
      en: [['When do I get paid?'], ['I need an employment contract.'], ['What is the hourly rate?'], ['Is overtime paid?'], ["I haven't been paid in full."], ['Please give me back my passport.']],
      fr: [['Quand est-ce que je suis payé ?'], ["J'ai besoin d'un contrat de travail."], ['Combien je gagne par heure ?'], ['Les heures supplémentaires sont-elles payées ?'], ["Mon salaire n'a pas été payé en entier."], ["Rendez-moi mon passeport, s'il vous plaît."]],
      ru: [['Когда мне заплатят?'], ['Мне нужен трудовой договор.'], ['Сколько платят в час?'], ['Сверхурочные оплачиваются?'], ['Мне не выплатили всю зарплату.'], ['Верните, пожалуйста, мой паспорт.']],
      ja: [['給料はいつもらえますか？', 'kyūryō wa itsu moraemasu ka?'], ['雇用契約書をください。', 'koyō keiyakusho o kudasai'], ['時給はいくらですか？', 'jikyū wa ikura desu ka?'], ['残業代は出ますか？', 'zangyōdai wa demasu ka?'], ['給料が全部支払われていません。', 'kyūryō ga zenbu shiharawarete imasen'], ['パスポートを返してください。', 'pasupōto o kaeshite kudasai']],
      pl: [['Kiedy dostanę wypłatę?'], ['Potrzebuję umowy o pracę.'], ['Ile wynosi stawka za godzinę?'], ['Czy nadgodziny są płatne?'], ['Nie dostałem całej wypłaty.'], ['Proszę oddać mi paszport.']],
    },
  },
  {
    id: 'rent',
    title: 'Ijara va uy',
    icon: '🏠',
    uz: ['Ijaraga xona qidiryapman.', 'Oylik ijara qancha?', "Kommunal to'lovlar ichidami?", 'Garov puli (depozit) qancha?', "Ijara shartnomasini ko'rsam bo'ladimi?", 'Isitish ishlamayapti.'],
    lines: {
      de: [['Ich suche ein Zimmer zur Miete.'], ['Wie hoch ist die Miete im Monat?'], ['Sind die Nebenkosten inklusive?'], ['Wie hoch ist die Kaution?'], ['Kann ich den Mietvertrag sehen?'], ['Die Heizung funktioniert nicht.']],
      en: [["I'm looking for a room to rent."], ['How much is the rent per month?'], ['Are bills included?'], ['How much is the deposit?'], ['Can I see the tenancy agreement?'], ["The heating isn't working."]],
      fr: [['Je cherche une chambre à louer.'], ['Le loyer est de combien par mois ?'], ['Les charges sont comprises ?'], ['La caution est de combien ?'], ['Je peux voir le bail ?'], ['Le chauffage ne marche pas.']],
      ru: [['Я ищу комнату в аренду.'], ['Сколько стоит аренда в месяц?'], ['Коммунальные услуги включены?'], ['Какой залог?'], ['Можно посмотреть договор аренды?'], ['Отопление не работает.']],
      ja: [['部屋を探しています。', 'heya o sagashite imasu'], ['家賃は月いくらですか？', 'yachin wa tsuki ikura desu ka?'], ['光熱費は含まれていますか？', 'kōnetsuhi wa fukumarete imasu ka?'], ['敷金はいくらですか？', 'shikikin wa ikura desu ka?'], ['賃貸契約書を見せてください。', 'chintai keiyakusho o misete kudasai'], ['暖房が壊れています。', 'danbō ga kowarete imasu']],
      pl: [['Szukam pokoju do wynajęcia.'], ['Ile wynosi czynsz miesięcznie?'], ['Czy opłaty są wliczone?'], ['Ile wynosi kaucja?'], ['Czy mogę zobaczyć umowę najmu?'], ['Ogrzewanie nie działa.']],
    },
  },
  {
    id: 'bank',
    title: 'Bank',
    icon: '🏦',
    uz: ['Bank hisobi ochmoqchiman.', 'Qanday hujjatlar kerak?', "Oilamga pul jo'natmoqchiman.", 'Kartam bloklandi.', 'Komissiya qancha?', 'Bankomat qayerda?'],
    lines: {
      de: [['Ich möchte ein Konto eröffnen.'], ['Welche Unterlagen brauche ich?'], ['Ich möchte Geld an meine Familie schicken.'], ['Meine Karte ist gesperrt.'], ['Wie hoch ist die Gebühr?'], ['Wo ist ein Geldautomat?']],
      en: [["I'd like to open a bank account."], ['What documents do I need?'], ['I want to send money to my family.'], ['My card is blocked.'], ["What's the fee?"], ['Where is a cash machine?']],
      fr: [['Je voudrais ouvrir un compte.'], ['Quels documents faut-il ?'], ["Je voudrais envoyer de l'argent à ma famille."], ['Ma carte est bloquée.'], ['Les frais sont de combien ?'], ['Où est le distributeur ?']],
      ru: [['Я хочу открыть счёт.'], ['Какие документы нужны?'], ['Я хочу отправить деньги семье.'], ['Моя карта заблокирована.'], ['Какая комиссия?'], ['Где банкомат?']],
      ja: [['口座を開きたいです。', 'kōza o hirakitai desu'], ['どんな書類が必要ですか？', 'donna shorui ga hitsuyō desu ka?'], ['家族にお金を送りたいです。', 'kazoku ni okane o okuritai desu'], ['カードが使えません。', 'kādo ga tsukaemasen'], ['手数料はいくらですか？', 'tesūryō wa ikura desu ka?'], ['ATMはどこですか？', 'ē-tī-emu wa doko desu ka?']],
      pl: [['Chcę otworzyć konto.'], ['Jakie dokumenty są potrzebne?'], ['Chcę wysłać pieniądze do rodziny.'], ['Moja karta jest zablokowana.'], ['Jaka jest prowizja?'], ['Gdzie jest bankomat?']],
    },
  },
];

export const ESSENTIALS: readonly EssentialTopic[] = [ESSENTIALS_MORE[0], ...ESSENTIALS_BASE, ...ESSENTIALS_MORE.slice(1)];

/** Favqulodda raqamlar (davlat → [raqam, nima uchun]). */
export const EMERGENCY: Record<string, readonly (readonly [string, string])[]> = {
  Germaniya: [['112', "Tez yordam, o't o'chirish"], ['110', 'Politsiya']],
  Avstriya: [['112', 'Yagona raqam'], ['144', 'Tez yordam'], ['133', 'Politsiya']],
  Shveytsariya: [['112', 'Yagona raqam'], ['144', 'Tez yordam'], ['117', 'Politsiya']],
  'Buyuk Britaniya': [['999', "Tez yordam, politsiya, o't o'chirish"], ['112', 'Yagona raqam']],
  Irlandiya: [['112', 'Yagona raqam'], ['999', "Tez yordam, politsiya, o't o'chirish"]],
  Fransiya: [['112', 'Yagona raqam'], ['15', 'Tez yordam'], ['17', 'Politsiya']],
  Belgiya: [['112', "Tez yordam, o't o'chirish"], ['101', 'Politsiya']],
  'Kanada (Kvebek)': [['911', "Tez yordam, politsiya, o't o'chirish"]],
  Rossiya: [['112', 'Yagona raqam'], ['103', 'Tez yordam'], ['102', 'Politsiya']],
  "Qozog'iston": [['112', 'Yagona raqam'], ['103', 'Tez yordam'], ['102', 'Politsiya']],
  Yaponiya: [['119', "Tez yordam, o't o'chirish"], ['110', 'Politsiya']],
  Polsha: [['112', 'Yagona raqam'], ['999', 'Tez yordam'], ['997', 'Politsiya']],
};

/** Hujjatlar: doim yoningizda (yoki telefoningizda nusxasi) bo'lsin. */
export const DOCUMENTS: readonly { title: string; text: string }[] = [
  { title: 'Pasport va viza (yoki yashash ruxsatnomasi)', text: "Asl nusxasini xavfsiz joyda saqlang, telefoningizda rasm nusxasi bo'lsin. Muddati tugashidan oldin uzaytirishni unutmang." },
  { title: 'Mehnat shartnomasi', text: "Imzolashdan oldin o'qing, tushunmagan joyini so'rang yoki tarjimasini talab qiling. Bir nusxasi sizda qolsin." },
  { title: "Tibbiy sug'urta", text: "Sug'urta kartasi yoki raqami doim yoningizda bo'lsin — shifokorga borganda birinchi shuni so'rashadi." },
  { title: 'Yashash manzili', text: "Ijara shartnomasi va (talab qilinsa) manzil bo'yicha ro'yxatdan o'tganingiz haqidagi qog'oz." },
  { title: "Ish haqi qog'ozlari", text: "Har oylik to'lov varaqasi va bank o'tkazmalarini saqlab qo'ying — kelishmovchilik bo'lsa, eng kuchli dalil shu." },
  { title: 'Elchixona raqami', text: "O'zbekiston elchixonasi yoki konsulligining manzili va telefonini oldindan yozib qo'ying." },
];

export const DOC_TIPS: readonly string[] = [
  "Pasportingizni ish beruvchiga yoki vositachiga garovga bermang: hujjatni ushlab qolish — majburiy mehnat belgilaridan biri.",
  "Tushunmagan hujjatga imzo qo'ymang.",
  'Ish soatlaringizni har kuni yozib boring.',
];
