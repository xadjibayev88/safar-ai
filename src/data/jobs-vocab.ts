// Kasbga oid lug'atlar: chet elda migrantlar eng ko'p ishlaydigan 5 soha bo'yicha birinchi kundan kerak bo'ladigan so'zlar.
// Asosiy paketga kiradi — internetsiz ham ochiladi. Matnlar o'zimizniki; yapon so'zlarida o'qilishi (romaji) ham bor.
import type { TargetLang } from '../langs';

/** [maqsad tildagi so'z, romaji (faqat yapon tilida)] */
type Entry = readonly [string, string?];

export interface JobField {
  id: 'build' | 'care' | 'kitchen' | 'drive' | 'store';
  title: string;
  icon: string;
  uz: readonly string[];
  words: Readonly<Record<TargetLang, readonly Entry[]>>;
}

export const JOB_FIELDS: readonly JobField[] = [
  {
    id: 'build',
    title: 'Qurilish',
    icon: '🏗️',
    uz: ["dubulg'a", 'xavfsizlik poyabzali', 'iskala (havoza)', "g'isht", 'sement', 'narvon', "burg'u (drel)", "bolg'a", 'smena', "Ehtiyot bo'ling!"],
    words: {
      de: [['der Helm'], ['die Sicherheitsschuhe'], ['das Gerüst'], ['der Ziegel'], ['der Zement'], ['die Leiter'], ['die Bohrmaschine'], ['der Hammer'], ['die Schicht'], ['Vorsicht!']],
      en: [['hard hat'], ['safety boots'], ['scaffolding'], ['brick'], ['cement'], ['ladder'], ['drill'], ['hammer'], ['shift'], ['Watch out!']],
      fr: [['le casque'], ['les chaussures de sécurité'], ["l'échafaudage"], ['la brique'], ['le ciment'], ["l'échelle"], ['la perceuse'], ['le marteau'], ['le poste'], ['Attention !']],
      ru: [['каска'], ['защитная обувь'], ['леса'], ['кирпич'], ['цемент'], ['лестница'], ['дрель'], ['молоток'], ['смена'], ['Осторожно!']],
      pl: [['kask'], ['buty robocze'], ['rusztowanie'], ['cegła'], ['cement'], ['drabina'], ['wiertarka'], ['młotek'], ['zmiana'], ['Uwaga!']],
      ja: [['ヘルメット', 'herumetto'], ['安全靴', 'anzengutsu'], ['足場', 'ashiba'], ['レンガ', 'renga'], ['セメント', 'semento'], ['はしご', 'hashigo'], ['ドリル', 'doriru'], ['ハンマー', 'hanmā'], ['シフト', 'shifuto'], ['危ない！', 'abunai!']],
    },
  },
  {
    id: 'care',
    title: 'Qariyalar parvarishi',
    icon: '🧓',
    uz: ['dori', 'qon bosimi', 'nogironlar aravachasi', "cho'miltirish", 'ovqatlantirishga yordam', "yotoq (karavot)", "og'riq", 'yiqilish', 'shifokor', 'Yordam beraymi?'],
    words: {
      de: [['das Medikament'], ['der Blutdruck'], ['der Rollstuhl'], ['das Baden'], ['beim Essen helfen'], ['das Bett'], ['der Schmerz'], ['der Sturz'], ['der Arzt / die Ärztin'], ['Kann ich Ihnen helfen?']],
      en: [['medicine'], ['blood pressure'], ['wheelchair'], ['bathing'], ['help with meals'], ['bed'], ['pain'], ['fall'], ['doctor'], ['Can I help you?']],
      fr: [['le médicament'], ['la tension artérielle'], ['le fauteuil roulant'], ['la toilette'], ["l'aide au repas"], ['le lit'], ['la douleur'], ['la chute'], ['le médecin'], ['Je peux vous aider ?']],
      ru: [['лекарство'], ['давление'], ['инвалидная коляска'], ['купание'], ['помощь при еде'], ['кровать'], ['боль'], ['падение'], ['врач'], ['Вам помочь?']],
      pl: [['lek'], ['ciśnienie krwi'], ['wózek inwalidzki'], ['kąpiel'], ['pomoc przy jedzeniu'], ['łóżko'], ['ból'], ['upadek'], ['lekarz'], ['Czy mogę pomóc?']],
      ja: [['薬', 'kusuri'], ['血圧', 'ketsuatsu'], ['車いす', 'kurumaisu'], ['入浴', 'nyūyoku'], ['食事介助', 'shokuji kaijo'], ['ベッド', 'beddo'], ['痛み', 'itami'], ['転倒', 'tentō'], ['医者', 'isha'], ['お手伝いしましょうか？', 'otetsudai shimashō ka?']],
    },
  },
  {
    id: 'kitchen',
    title: 'Oshxona',
    icon: '🍳',
    uz: ['pichoq', 'kesish taxtasi', 'qozon (kastryul)', 'tova', 'duxovka', 'muzlatgich', 'idish yuvish', 'retsept', 'buyurtma', "Qo'lingizni yuving!"],
    words: {
      de: [['das Messer'], ['das Schneidebrett'], ['der Topf'], ['die Pfanne'], ['der Ofen'], ['der Kühlschrank'], ['der Abwasch'], ['das Rezept'], ['die Bestellung'], ['Hände waschen!']],
      en: [['knife'], ['chopping board'], ['pot'], ['frying pan'], ['oven'], ['fridge'], ['washing up'], ['recipe'], ['order'], ['Wash your hands!']],
      fr: [['le couteau'], ['la planche à découper'], ['la casserole'], ['la poêle'], ['le four'], ['le frigo'], ['la plonge'], ['la recette'], ['la commande'], ['Lavez-vous les mains !']],
      ru: [['нож'], ['разделочная доска'], ['кастрюля'], ['сковорода'], ['духовка'], ['холодильник'], ['мытьё посуды'], ['рецепт'], ['заказ'], ['Мойте руки!']],
      pl: [['nóż'], ['deska do krojenia'], ['garnek'], ['patelnia'], ['piekarnik'], ['lodówka'], ['zmywanie'], ['przepis'], ['zamówienie'], ['Umyj ręce!']],
      ja: [['包丁', 'hōchō'], ['まな板', 'manaita'], ['鍋', 'nabe'], ['フライパン', 'furaipan'], ['オーブン', 'ōbun'], ['冷蔵庫', 'reizōko'], ['皿洗い', 'saraarai'], ['レシピ', 'reshipi'], ['注文', 'chūmon'], ['手を洗ってください', 'te o aratte kudasai']],
    },
  },
  {
    id: 'drive',
    title: 'Haydovchilik',
    icon: '🚚',
    uz: ['haydovchilik guvohnomasi', 'yuk', 'manzil', "yoqilg'i quyish shoxobchasi", 'tormoz', 'shina', 'svetofor', 'tirbandlik', 'dam olish tanaffusi', 'yetkazib berish'],
    words: {
      de: [['der Führerschein'], ['die Ladung'], ['die Adresse'], ['die Tankstelle'], ['die Bremse'], ['der Reifen'], ['die Ampel'], ['der Stau'], ['die Ruhepause'], ['die Lieferung']],
      en: [['driving licence'], ['load'], ['address'], ['petrol station'], ['brake'], ['tyre'], ['traffic lights'], ['traffic jam'], ['rest break'], ['delivery']],
      fr: [['le permis de conduire'], ['la cargaison'], ["l'adresse"], ['la station-service'], ['le frein'], ['le pneu'], ['le feu'], ["l'embouteillage"], ['la pause'], ['la livraison']],
      ru: [['водительские права'], ['груз'], ['адрес'], ['заправка'], ['тормоз'], ['шина'], ['светофор'], ['пробка'], ['перерыв на отдых'], ['доставка']],
      pl: [['prawo jazdy'], ['ładunek'], ['adres'], ['stacja benzynowa'], ['hamulec'], ['opona'], ['sygnalizacja świetlna'], ['korek'], ['przerwa'], ['dostawa']],
      ja: [['運転免許証', 'unten menkyoshō'], ['荷物', 'nimotsu'], ['住所', 'jūsho'], ['ガソリンスタンド', 'gasorin sutando'], ['ブレーキ', 'burēki'], ['タイヤ', 'taiya'], ['信号', 'shingō'], ['渋滞', 'jūtai'], ['休憩', 'kyūkei'], ['配達', 'haitatsu']],
    },
  },
  {
    id: 'store',
    title: 'Ombor',
    icon: '📦',
    uz: ['ombor', 'quti', 'javon (stellaj)', "yuk ko'targich (forklift)", 'skaner', "buyurtmani yig'ish", 'qadoqlash', 'yorliq', 'smena boshlig\'i', "og'ir"],
    words: {
      de: [['das Lager'], ['der Karton'], ['das Regal'], ['der Gabelstapler'], ['der Scanner'], ['die Kommissionierung'], ['das Verpacken'], ['das Etikett'], ['der Schichtleiter'], ['schwer']],
      en: [['warehouse'], ['box'], ['shelf'], ['forklift'], ['scanner'], ['order picking'], ['packing'], ['label'], ['shift supervisor'], ['heavy']],
      fr: [["l'entrepôt"], ['le carton'], ["l'étagère"], ['le chariot élévateur'], ['le scanner'], ['la préparation de commandes'], ["l'emballage"], ["l'étiquette"], ["le chef d'équipe"], ['lourd']],
      ru: [['склад'], ['коробка'], ['стеллаж'], ['погрузчик'], ['сканер'], ['комплектация заказов'], ['упаковка'], ['этикетка'], ['начальник смены'], ['тяжёлый']],
      pl: [['magazyn'], ['karton'], ['regał'], ['wózek widłowy'], ['skaner'], ['kompletacja zamówień'], ['pakowanie'], ['etykieta'], ['kierownik zmiany'], ['ciężki']],
      ja: [['倉庫', 'sōko'], ['段ボール箱', 'danbōru bako'], ['棚', 'tana'], ['フォークリフト', 'fōkurifuto'], ['スキャナー', 'sukyanā'], ['ピッキング', 'pikkingu'], ['梱包', 'konpō'], ['ラベル', 'raberu'], ['班長', 'hanchō'], ['重い', 'omoi']],
    },
  },
];
