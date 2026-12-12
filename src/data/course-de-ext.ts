// Safar AI — Nemis tili davomi: uy-joy, transport (A1) va ishga kirish, bank, sog'liq, ijara, shahar (A2).
// `course-de.ts` dagi 1–6 mavzulardan keyin keladi (7–13 mavzular).
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const DE_COURSE_EXT: Unit[] = buildCourse(
  [
    // 7. Uy-joy
    {
      guide: [
        ['Es gibt va kein', "«Es gibt» — bor: «Es gibt eine Küche» — oshxona bor. «Kein / keine» — yo'q: «Es gibt kein warmes Wasser» — issiq suv yo'q.", [['Die Wohnung hat zwei Zimmer.', 'Kvartirada ikkita xona bor.'], ['Es gibt kein warmes Wasser.', "Issiq suv yo'q."]]],
        ['Funktioniert nicht', "Nosozlik: «... funktioniert nicht» — ... ishlamayapti, «... ist kaputt» — ... buzilgan. Uy egasi — «der Vermieter».", [['Die Dusche funktioniert nicht.', 'Dush ishlamayapti.'], ['Bitte rufen Sie den Vermieter an.', "Iltimos, uy egasiga qo'ng'iroq qiling."]]],
      ],
      lessons: [
        [
          [['die Wohnung', 'kvartira', '🏢'], ['das Zimmer', 'xona', '🚪'], ['die Küche', 'oshxona', '🍳'], ['das Bad', 'hammom', '🛁', ['vannaxona']], ['das Bett', 'karavot', '🛏️', ['krovat']], ['der Schlüssel', 'kalit', '🔑']],
          [['Ich wohne in einer kleinen Wohnung.', 'Men kichkina kvartirada yashayman.', ['Kichkina kvartirada yashayman.']], ['Die Wohnung hat zwei Zimmer.', 'Kvartirada ikkita xona bor.', ['Kvartirada ikki xona bor.']], ['Wo ist das Bad?', 'Hammom qayerda?', ['Vannaxona qayerda?']], ['Ich habe einen Schlüssel.', 'Menda kalit bor.', ['Kalitim bor.']]],
        ],
        [
          [['die Heizung', 'isitish', '🔥'], ['das Wasser', 'suv', '💧'], ['das Licht', 'chiroq', '💡'], ['kaputt', 'buzilgan', '🔧', ['buzuq']], ['der Vermieter', 'uy egasi', '🧑‍💼'], ['reparieren', 'tuzatmoq', '🛠️', ["ta'mirlamoq"]]],
          [['Die Heizung ist kaputt.', 'Isitish buzilgan.', ['Isitish ishlamayapti.']], ['Es gibt kein warmes Wasser.', "Issiq suv yo'q."], ['Das Licht funktioniert nicht.', 'Chiroq ishlamayapti.'], ['Wann können Sie das reparieren?', 'Buni qachon tuzata olasiz?', ['Qachon tuzata olasiz?']]],
        ],
      ],
    },
    // 8. Transport
    {
      guide: [
        ['Die Fahrkarte', "«Eine Fahrkarte nach ..., bitte» — ...ga bitta chipta, iltimos. Germaniyada «Deutschlandticket» — butun mamlakatdagi mahalliy transport uchun oylik obuna chipta.", [['Eine Fahrkarte nach Berlin, bitte.', 'Berlinga bitta chipta, iltimos.'], ['Wie viel kostet die Fahrkarte?', 'Chipta qancha turadi?']]],
        ['Den Weg fragen', "«Entschuldigung, wo ist ...?» — kechirasiz, ... qayerda? «links» — chapga, «rechts» — o'ngga, «geradeaus» — to'g'riga.", [['Entschuldigung, wo ist der Bahnhof?', 'Kechirasiz, vokzal qayerda?'], ['Gehen Sie geradeaus.', "To'g'riga yuring."]]],
      ],
      lessons: [
        [
          [['die Fahrkarte', 'chipta', '🎫', ['bilet']], ['der Bus', 'avtobus', '🚌'], ['der Zug', 'poyezd', '🚆'], ['der Bahnhof', 'vokzal', '🚉'], ['die Haltestelle', 'bekat', '🚏', ['ostanovka']], ['das Gleis', 'platforma', '🛤️', ["yo'l"]]],
          [['Eine Fahrkarte nach Berlin, bitte.', 'Berlinga bitta chipta, iltimos.', ['Berlinga chipta, iltimos.']], ['Wann fährt der Zug ab?', "Poyezd qachon jo'naydi?", ['Poyezd qachon ketadi?']], ['Welcher Bus fährt ins Zentrum?', 'Markazga qaysi avtobus boradi?'], ['Ist das das richtige Gleis?', "Bu to'g'ri platformami?"]],
        ],
        [
          [['links', 'chapga', '⬅️', ['chap']], ['rechts', "o'ngga", '➡️', ["o'ng"]], ['geradeaus', "to'g'riga", '⬆️', ["to'g'ri"]], ['die Straße', "ko'cha", '🛣️'], ['der Stadtplan', 'shahar xaritasi', '🗺️', ['xarita']], ['in der Nähe', 'yaqinda', '📍', ['yaqin']]],
          [['Entschuldigung, wo ist der Bahnhof?', 'Kechirasiz, vokzal qayerda?'], ['Gehen Sie nach links.', 'Chapga yuring.', ['Chapga buriling.']], ['Gehen Sie geradeaus.', "To'g'riga yuring.", ["To'g'ri boring."]], ['Ist das weit?', 'Bu uzoqmi?', ['Uzoqmi?']]],
        ],
      ],
    },
    // 9. Ishga kirish (A2)
    {
      guide: [
        ['Perfekt', "O'tgan zamon (Perfekt): «Ich habe ... gearbeitet» — men ... ishlaganman. «haben» ikkinchi o'rinda, asosiy fe'l gap oxirida turadi.", [['Ich habe in einem Hotel gearbeitet.', 'Men mehmonxonada ishlaganman.'], ['Ich habe drei Jahre Erfahrung.', 'Uch yillik tajribam bor.']]],
        ['Der Arbeitsvertrag', "«Der Arbeitsvertrag» — mehnat shartnomasi, «der Lohn» — maosh, «die Überstunden» — qo'shimcha soatlar, «der Urlaub» — ta'til. Germaniyada eng kam soatbay ish haqi (Mindestlohn) qonun bilan belgilangan.", [['Wie hoch ist der Stundenlohn?', 'Soatbay maosh qancha?'], ['Kann ich den Vertrag zuerst lesen?', "Avval shartnomani o'qisam bo'ladimi?"]]],
      ],
      lessons: [
        [
          [['die Stelle', "ish o'rni", '📢', ['vakansiya']], ['die Erfahrung', 'tajriba', '📈'], ['der Lebenslauf', 'rezyume', '📄', ['tarjimai hol']], ['das Vorstellungsgespräch', 'ish suhbati', '🗣️', ['suhbat', 'intervyu']], ['die Bewerbung', 'ariza', '📨', ['ishga ariza']], ['suchen', 'qidirmoq', '🔍', ['izlamoq']]],
          [['Ich suche Arbeit.', 'Men ish qidiryapman.', ['Ish qidiryapman.'], ['Ich suche eine Arbeit.']], ['Ich habe zwei Jahre in einem Hotel gearbeitet.', 'Men ikki yil mehmonxonada ishlaganman.', ['Ikki yil mehmonxonada ishlaganman.']], ['Ich kann am Montag anfangen.', 'Dushanbadan boshlay olaman.', ['Dushanba kuni boshlay olaman.']], ['Hier ist mein Lebenslauf.', 'Mana mening rezyumem.', ['Mana rezyumem.']]],
        ],
        [
          [['der Vertrag', 'shartnoma', '📑'], ['der Lohn', 'maosh', '💶', ['ish haqi', 'oylik']], ['die Überstunden', "qo'shimcha soatlar", '⏳', ["qo'shimcha ish"]], ['der Urlaub', "ta'til", '🏖️'], ['die Schicht', 'smena', '🔄'], ['die Lohnabrechnung', 'maosh varaqasi', '🧾', ['hisob varaqasi']]],
          [['Wie hoch ist der Stundenlohn?', 'Soatbay maosh qancha?', ['Soatiga qancha maosh?']], ['Ich arbeite in der Nachtschicht.', 'Men tungi smenada ishlayman.', ['Tungi smenada ishlayman.']], ['Kann ich den Vertrag zuerst lesen?', "Avval shartnomani o'qisam bo'ladimi?"], ['Ich habe meinen Lohn nicht bekommen.', 'Maoshimni olmadim.', ['Men maoshimni olmadim.']]],
        ],
      ],
    },
    // 10. Bank va pul
    {
      guide: [
        ['Das Konto', "«Ich möchte ein Konto eröffnen» — hisob ochmoqchiman. Germaniyada maosh bank hisobiga tushadi; hisob uchun odatda pasport va yashash joyidan ro'yxat (Anmeldung) kerak.", [['Ich möchte ein Konto eröffnen.', 'Hisob ochmoqchiman.'], ['Meine Karte funktioniert nicht.', 'Kartam ishlamayapti.']]],
        ['Geld überweisen', "«Die Überweisung» — o'tkazma, «die Gebühr» — komissiya, «der Wechselkurs» — valyuta kursi, «die Steuer-ID» — soliq raqami.", [['Wie hoch ist die Gebühr?', 'Komissiya qancha?'], ['Ich möchte Geld nach Hause schicken.', "Uyga pul jo'natmoqchiman."]]],
      ],
      lessons: [
        [
          [['das Konto', 'hisob', '🏦', ['bank hisobi']], ['die Karte', 'karta', '💳'], ['das Bargeld', 'naqd pul', '💵', ['naqd']], ['die PIN', 'PIN-kod', '🔢', ['pin kod']], ['der Kontostand', 'balans', '📊', ['qoldiq']], ['der Geldautomat', 'bankomat', '🏧']],
          [['Ich möchte ein Konto eröffnen.', 'Hisob ochmoqchiman.', ['Men hisob ochmoqchiman.']], ['Meine Karte funktioniert nicht.', 'Kartam ishlamayapti.', ['Mening kartam ishlamayapti.']], ['Ich habe meine PIN vergessen.', 'PIN-kodimni unutdim.', ['Pin kodimni unutdim.']], ['Kann ich mit Karte zahlen?', "Karta bilan to'lasam bo'ladimi?"]],
        ],
        [
          [['die Überweisung', "o'tkazma", '🔁', ["pul o'tkazish"]], ['die Gebühr', 'komissiya', '🧾', ["to'lov"]], ['der Wechselkurs', 'valyuta kursi', '💱', ['kurs']], ['die Quittung', 'chek', '🧾', ['kvitansiya']], ['die Steuer', 'soliq', '🏛️'], ['die Steuer-ID', 'soliq raqami', '🪪', ['soliq ID']]],
          [['Ich möchte Geld nach Usbekistan schicken.', "O'zbekistonga pul jo'natmoqchiman."], ['Wie hoch ist die Gebühr?', 'Komissiya qancha?'], ['Wie ist der Wechselkurs heute?', 'Bugun valyuta kursi qanday?', ['Bugungi kurs qancha?']], ['Ich brauche meine Steuer-ID.', 'Menga soliq raqamim kerak.', ['Menga soliq raqami kerak.']]],
        ],
      ],
    },
    // 11. Sog'liq
    {
      guide: [
        ['Einen Termin machen', "«Ich möchte einen Termin machen» — qabulga yozilmoqchiman. Kasallik qachondan beri: «seit drei Tagen» — uch kundan beri. Germaniyada avval oilaviy shifokorga (Hausarzt) boriladi.", [['Ich möchte einen Termin machen.', 'Qabulga yozilmoqchiman.'], ['Ich habe seit drei Tagen Husten.', "Uch kundan beri yo'talyapman."]]],
        ['Der Notfall', "Favqulodda raqam — 112 (tez yordam va o't o'chiruvchilar), politsiya — 110. Shoshilinch bo'lmasa, kechasi va dam olish kunlari navbatchi shifokor — 116 117.", [['Es gab einen Unfall.', "Baxtsiz hodisa bo'ldi."], ['Er kann nicht atmen.', 'U nafas ola olmayapti.']]],
      ],
      lessons: [
        [
          [['der Termin', 'qabul vaqti', '🗓️', ['navbat']], ['der Husten', "yo'tal", '😷'], ['die Erkältung', 'shamollash', '🤧'], ['die Allergie', 'allergiya', '🌼'], ['die Krankenkasse', "tibbiy sug'urta", '🛡️', ["sug'urta kassasi"]], ['die Blutuntersuchung', 'qon tahlili', '🩸', ['qon analizi']]],
          [['Ich möchte einen Termin machen.', 'Qabulga yozilmoqchiman.', ['Shifokor qabuliga yozilmoqchiman.']], ['Ich habe seit drei Tagen Husten.', "Uch kundan beri yo'talyapman.", ["Uch kundan beri yo'talim bor."]], ['Ich bin allergisch gegen Penicillin.', 'Menda penitsillinga allergiya bor.', ['Penitsillinga allergiyam bor.']], ['Brauche ich eine Blutuntersuchung?', 'Menga qon tahlili kerakmi?']],
        ],
        [
          [['der Krankenwagen', 'tez yordam', '🚑', ['tez yordam mashinasi']], ['der Notfall', 'favqulodda holat', '🚨'], ['der Unfall', 'baxtsiz hodisa', '💥', ['avariya']], ['das Krankenhaus', 'kasalxona', '🏥', ['shifoxona']], ['bluten', 'qon ketmoq', '🩸'], ['hinfallen', 'yiqilmoq', '⬇️']],
          [['Rufen Sie einen Krankenwagen!', 'Tez yordam chaqiring!'], ['Es gab einen Unfall.', "Baxtsiz hodisa bo'ldi.", ["Avariya bo'ldi."]], ['Mein Kollege ist hingefallen.', 'Hamkasbim yiqilib tushdi.', ['Mening hamkasbim yiqildi.', 'Hamkasbim yiqildi.']], ['Wo ist das nächste Krankenhaus?', 'Eng yaqin kasalxona qayerda?']],
        ],
      ],
    },
    // 12. Ijara va qo'shnilar
    {
      guide: [
        ['Die Miete', "«Die Kaltmiete» — kommunalsiz ijara, «die Warmmiete» — isitish va boshqa xarajatlar bilan ijara, «die Nebenkosten» — qo'shimcha xarajatlar, «die Kaution» — garov puli (qonun bo'yicha 3 oylik Kaltmiete'dan oshmaydi).", [['Wie hoch ist die Miete?', 'Ijara qancha?'], ['Sind die Nebenkosten inklusive?', "Qo'shimcha xarajatlar ichidami?"]]],
        ['Die Nachbarn', "Muloyim iltimos: «Könnten Sie bitte ...?» — ... qila olarmidingiz? Ko'p uylarda odatda soat 22:00 dan keyin tungi sokinlik vaqti (Nachtruhe).", [['Ich bin Ihr neuer Nachbar.', "Men yangi qo'shningizman."], ['Könnten Sie bitte etwas leiser sein?', "Biroz sekinroq bo'la olarmidingiz?"]]],
      ],
      lessons: [
        [
          [['die Miete', 'ijara haqi', '🏠', ['ijara']], ['die Kaution', 'garov puli', '💰', ['depozit', 'zalog']], ['die Nebenkosten', "qo'shimcha xarajatlar", '🧾', ["kommunal to'lovlar"]], ['der Mieter', 'ijarachi', '🧳'], ['möbliert', 'jihozlangan', '🛋️', ['mebelli']], ['einziehen', "ko'chib kirmoq", '📦', ["ko'chib o'tmoq"]]],
          [['Wie hoch ist die Miete?', 'Ijara qancha?', ['Ijara haqi qancha?']], ['Sind die Nebenkosten inklusive?', "Qo'shimcha xarajatlar ichidami?", ["Kommunal to'lovlar ichidami?"]], ['Wann kann ich einziehen?', "Qachon ko'chib kira olaman?"], ['Ich möchte meine Kaution zurück.', 'Garov pulimni qaytarib olmoqchiman.']],
        ],
        [
          [['der Nachbar', "qo'shni", '🏘️'], ['der Lärm', 'shovqin', '🔊'], ['der Müll', 'chiqindi', '🗑️', ['axlat']], ['leise', 'sekin', '🤫', ['tinch']], ['das Paket', 'posilka', '📦', ["jo'natma"]], ['die Tür', 'eshik', '🚪']],
          [['Ich bin Ihr neuer Nachbar.', "Men yangi qo'shningizman.", ["Men sizning yangi qo'shningizman."]], ['Könnten Sie bitte etwas leiser sein?', "Biroz sekinroq bo'la olarmidingiz?", ["Iltimos, biroz tinchroq bo'ling."]], ['Wann wird der Müll abgeholt?', 'Chiqindi qachon olib ketiladi?', ['Axlat qachon olib ketiladi?']], ['Ich habe ein Paket für Sie.', 'Menda siz uchun posilka bor.', ['Sizga posilka bor.']]],
        ],
      ],
    },
    // 13. Shaharda
    {
      guide: [
        ['Im Geschäft', "«Was kostet das?» — bu qancha turadi? «Ich hätte gern ...» — ... olmoqchi edim. Germaniyada paket (die Tüte) odatda pullik.", [['Was kostet das?', 'Bu qancha turadi?'], ['Ich hätte gern ein Brot.', 'Bitta non olmoqchi edim.']]],
        ['Auf der Post', "«Die Post» — pochta. «Ich möchte dieses Paket schicken» — bu posilkani jo'natmoqchiman. «Die Briefmarke» — marka.", [['Ich möchte dieses Paket schicken.', "Bu posilkani jo'natmoqchiman."], ['Eine Briefmarke, bitte.', 'Bitta marka, iltimos.']]],
      ],
      lessons: [
        [
          [['das Geschäft', "do'kon", '🏪', ['magazin']], ['das Brot', 'non', '🍞'], ['die Milch', 'sut', '🥛'], ['die Tüte', 'paket', '🛍️', ['xalta']], ['der Preis', 'narx', '🏷️'], ['billig', 'arzon', '💸']],
          [['Was kostet das?', 'Bu qancha turadi?', ['Bu necha pul?']], ['Ich hätte gern ein Brot.', 'Bitta non olmoqchi edim.', ['Bitta non bering.', 'Non olmoqchiman.']], ['Brauchen Sie eine Tüte?', 'Paket kerakmi?', ['Sizga paket kerakmi?']], ['Das ist zu teuer.', 'Bu juda qimmat.', ['Juda qimmat.']]],
        ],
        [
          [['die Post', 'pochta', '🏤'], ['die Briefmarke', 'marka', '📮'], ['der Brief', 'xat', '✉️'], ['der Umschlag', 'konvert', '📨'], ['schicken', "jo'natmoq", '📤', ['yubormoq']], ['abholen', 'olib ketmoq', '📥', ['olmoq']]],
          [['Wo ist die Post?', 'Pochta qayerda?'], ['Ich möchte dieses Paket nach Usbekistan schicken.', "Bu posilkani O'zbekistonga jo'natmoqchiman."], ['Wie lange dauert das?', 'Qancha vaqt oladi?', ['Bu qancha vaqt oladi?']], ['Ich möchte ein Paket abholen.', 'Posilka olib ketmoqchiman.', ['Posilkani olmoqchiman.']]],
        ],
      ],
    },
  ],
  6,
);
