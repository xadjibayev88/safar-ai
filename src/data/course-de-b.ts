// Safar AI — Nemis tili B1–C2 (14–23 mavzular): ishda muloqot, mehnat huquqlari, oila, malaka, rasmiy xatlar,
// yangiliklar, muzokaralar, huquq, nozik til va notiqlik. A1–A2 dan keyin keladi.
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const DE_COURSE_B: Unit[] = buildCourse(
  [
    // 14. Ishda muloqot (B1)
    {
      guide: [
        ["Könnten Sie ...?", "Konjunktiv II bilan iltimos yumshoqroq chiqadi: «Könnten Sie mir helfen?» — menga yordam bera olarmidingiz? «Ich hätte eine Frage» — bir savolim bor edi. Ishda shunday so'rash odobli hisoblanadi.", [["Könnten Sie das bitte wiederholen?", "Buni takrorlab bera olasizmi?"], ["Ich hätte eine Frage.", "Bir savolim bor edi."]]],
        ["weil va dass", "«weil» (chunki) va «dass» (-ki, ekanini) dan keyin fe'l gap oxiriga o'tadi: «Ich glaube, dass die Maschine kaputt ist» — menimcha, mashina buzilgan.", [["Ich komme zu spät, weil der Zug ausgefallen ist.", "Poyezd bekor qilingani uchun kechikaman."], ["Ich glaube, dass die Maschine kaputt ist.", "Menimcha, mashina buzilgan."]]],
      ],
      lessons: [
        [
          [["die Besprechung", "majlis", "🗓️", ["yig'ilish"]], ["die Aufgabe", "vazifa", "📋"], ["die Frist", "muddat", "⏳"], ["der Kollege", "hamkasb", "🧑‍🤝‍🧑"], ["der Vorschlag", "taklif", "💡"], ["erledigen", "bajarmoq", "✔️", ["tugatmoq"]]],
          [["Wann beginnt die Besprechung?", "Majlis qachon boshlanadi?", ["Yig'ilish qachon boshlanadi?"]], ["Ich habe die Aufgabe schon erledigt.", "Men vazifani allaqachon bajardim.", ["Vazifani allaqachon bajardim."]], ["Bis wann muss das fertig sein?", "Bu qachongacha tayyor bo'lishi kerak?"], ["Ich habe einen Vorschlag.", "Mening bir taklifim bor.", ["Bir taklifim bor."]]],
        ],
        [
          [["das Problem", "muammo", "⚠️"], ["der Fehler", "xato", "❌"], ["die Maschine", "uskuna", "⚙️", ["mashina", "stanok"]], ["der Vorgesetzte", "rahbar", "🧑‍💼", ["boshliq"]], ["melden", "xabar bermoq", "📣", ["bildirmoq"]], ["sofort", "darhol", "⚡", ["zudlik bilan"]]],
          [["Die Maschine macht ein komisches Geräusch.", "Uskuna g'alati ovoz chiqaryapti.", ["Mashina g'alati ovoz chiqaryapti."]], ["Ich habe einen Fehler gemacht.", "Men xato qildim.", ["Xato qildim."]], ["Ich melde das sofort meinem Vorgesetzten.", "Buni darhol rahbarimga xabar qilaman.", ["Buni darhol boshlig'imga aytaman."]], ["Könnten Sie mir bitte helfen?", "Menga yordam bera olasizmi?", ["Iltimos, menga yordam bera olasizmi?"]]],
        ],
      ],
    },
    // 15. Mehnat huquqlari (B1)
    {
      guide: [
        ["Arbeitszeit und Urlaub", "Ish vaqti va ta'til mehnat shartnomasida (der Arbeitsvertrag) yoziladi. Qonun bo'yicha besh kunlik ish haftasida yiliga kamida 20 ish kuni haq to'lanadigan ta'til beriladi. Qo'shimcha soatlar — «Überstunden».", [["Ich möchte Urlaub beantragen.", "Ta'tilga ariza bermoqchiman."], ["Werden die Überstunden bezahlt?", "Qo'shimcha soatlar to'lanadimi?"]]],
        ["Krank sein", "Kasal bo'lsangiz, ish beruvchiga imkon qadar tez, odatda ish boshlanishidan oldin xabar bering. Shifokor ishga yaroqsizlik haqida tasdiq (die Arbeitsunfähigkeitsbescheinigung) rasmiylashtiradi. Ishdagi baxtsiz hodisa — «der Arbeitsunfall», darhol xabar qiling.", [["Ich bin krank und kann heute nicht kommen.", "Kasalman, bugun kela olmayman."], ["Ich hatte einen Arbeitsunfall.", "Ishda baxtsiz hodisa yuz berdi."]]],
      ],
      lessons: [
        [
          [["die Arbeitszeit", "ish vaqti", "⏰"], ["der Urlaub", "ta'til", "🏖️"], ["die Überstunde", "qo'shimcha soat", "➕"], ["der Lohn", "ish haqi", "💶", ["maosh"]], ["der Feiertag", "bayram kuni", "🎉"], ["beantragen", "ariza bermoq", "📝", ["so'ramoq"]]],
          [["Ich möchte im August Urlaub nehmen.", "Avgustda ta'tilga chiqmoqchiman.", ["Avgustda ta'til olmoqchiman."]], ["Wie viele Urlaubstage habe ich?", "Menda necha kun ta'til bor?", ["Necha kunlik ta'tilim bor?"]], ["Werden die Überstunden bezahlt?", "Qo'shimcha soatlar uchun pul to'lanadimi?", ["Qo'shimcha soatlar to'lanadimi?"]], ["Am Feiertag arbeiten wir nicht.", "Bayram kuni ishlamaymiz.", ["Bayram kunida biz ishlamaymiz."]]],
        ],
        [
          [["krank", "kasal", "🤒"], ["die Krankmeldung", "kasallik varaqasi", "📄"], ["die Krankenkasse", "sug'urta kassasi", "🏥", ["tibbiy sug'urta"]], ["die Verletzung", "jarohat", "🩹"], ["der Arbeitsunfall", "ishdagi baxtsiz hodisa", "🚑"], ["die Sicherheit", "xavfsizlik", "🦺"]],
          [["Ich bin krank und kann heute nicht arbeiten.", "Kasalman, bugun ishlay olmayman.", ["Men kasalman va bugun ishlay olmayman."]], ["Ich schicke Ihnen die Krankmeldung.", "Sizga kasallik varaqasini yuboraman."], ["Ich habe mich an der Hand verletzt.", "Qo'limni jarohatladim.", ["Qo'lim jarohatlandi."]], ["Wo ist der Erste-Hilfe-Kasten?", "Birinchi yordam qutisi qayerda?", ["Dori qutisi qayerda?"]]],
        ],
      ],
    },
    // 16. Oila va maktab (B1)
    {
      guide: [
        ["Familiennachzug", "Oilani olib kelish — «der Familiennachzug». Buning uchun odatda yetarli turar joy va daromad, turmush o'rtoq uchun esa ko'pincha oddiy nemis tili bilimi (A1) talab qilinadi. Viza arizasi elchixonaga topshiriladi.", [["Ich möchte meine Familie nach Deutschland holen.", "Oilamni Germaniyaga olib kelmoqchiman."], ["Meine Frau kommt im Sommer.", "Xotinim yozda keladi."]]],
        ["Kita und Schule", "Bolalar bog'chasi — «die Kita», maktab — «die Schule». Germaniyada bolalar uchun maktabga borish majburiy (die Schulpflicht). Ota-onalar majlisi — «der Elternabend».", [["Mein Sohn geht in die zweite Klasse.", "O'g'lim ikkinchi sinfda o'qiydi."], ["Wann ist der Elternabend?", "Ota-onalar majlisi qachon?"]]],
      ],
      lessons: [
        [
          [["die Familie", "oila", "👨‍👩‍👧"], ["der Ehepartner", "turmush o'rtoq", "💍"], ["die Eltern", "ota-ona", "👫"], ["der Sohn", "o'g'il", "👦"], ["die Tochter", "qiz", "👧"], ["das Visum", "viza", "🛂"]],
          [["Ich möchte meine Familie nach Deutschland holen.", "Oilamni Germaniyaga olib kelmoqchiman."], ["Mein Ehepartner braucht ein Visum.", "Turmush o'rtog'imga viza kerak."], ["Wir haben zwei Kinder.", "Bizning ikkita farzandimiz bor.", ["Ikki farzandimiz bor.", "Ikkita bolamiz bor."]], ["Meine Eltern wohnen in Taschkent.", "Ota-onam Toshkentda yashaydi."]],
        ],
        [
          [["die Schule", "maktab", "🏫"], ["die Kita", "bolalar bog'chasi", "🧸", ["bog'cha"]], ["der Lehrer", "o'qituvchi", "👨‍🏫", ["ustoz"]], ["die Klasse", "sinf", "📚"], ["die Hausaufgabe", "uy vazifasi", "📝"], ["anmelden", "yozdirmoq", "🖊️", ["ro'yxatdan o'tkazmoq"]]],
          [["Ich möchte mein Kind in der Schule anmelden.", "Farzandimni maktabga yozdirmoqchiman.", ["Bolamni maktabga ro'yxatdan o'tkazmoqchiman."]], ["Mein Sohn geht in die zweite Klasse.", "O'g'lim ikkinchi sinfda o'qiydi."], ["Gibt es noch einen Platz in der Kita?", "Bog'chada hali joy bormi?", ["Bolalar bog'chasida joy bormi?"]], ["Die Lehrerin möchte mit Ihnen sprechen.", "O'qituvchi siz bilan gaplashmoqchi.", ["Ustoz siz bilan gaplashmoqchi."]]],
        ],
      ],
    },
    // 17. Malaka va karyera (B2)
    {
      guide: [
        ["Anerkennung", "Chet el diplomini tan oldirish — «die Anerkennung». Shifokor va hamshira kabi tartibga solingan kasblarda bu majburiy. Odatda tarjima qilingan va tasdiqlangan hujjatlar talab qilinadi.", [["Mein Abschluss muss anerkannt werden.", "Diplomim tan olinishi kerak."], ["Die Unterlagen wurden übersetzt.", "Hujjatlar tarjima qilindi."]]],
        ["Passiv", "Rasmiy matnlarda majhul nisbat ko'p uchraydi: «werden» + sifatdosh. «Der Antrag wird geprüft» — ariza ko'rib chiqilmoqda. O'tgan zamonda: «wurde geprüft» — ko'rib chiqildi.", [["Der Antrag wird geprüft.", "Ariza ko'rib chiqilmoqda."], ["Die Stelle wurde besetzt.", "Bu lavozimga odam olindi."]]],
      ],
      lessons: [
        [
          [["der Abschluss", "diplom", "🎓"], ["die Anerkennung", "tan olish", "✅"], ["die Berufserfahrung", "ish tajribasi", "🧰"], ["die Ausbildung", "kasbiy ta'lim", "🛠️", ["kasb-hunar ta'limi"]], ["das Zeugnis", "guvohnoma", "📜", ["attestat"]], ["beglaubigt", "tasdiqlangan", "🔏"]],
          [["Mein Abschluss muss anerkannt werden.", "Diplomim tan olinishi kerak."], ["Ich habe fünf Jahre Berufserfahrung.", "Besh yillik ish tajribam bor.", ["Mening besh yillik ish tajribam bor."]], ["Brauche ich eine beglaubigte Übersetzung?", "Menga tasdiqlangan tarjima kerakmi?", ["Tasdiqlangan tarjima kerakmi?"]], ["Der Antrag wird gerade geprüft.", "Ariza hozir ko'rib chiqilmoqda."]],
        ],
        [
          [["die Weiterbildung", "malaka oshirish", "📈"], ["die Beförderung", "lavozimga ko'tarilish", "🪜"], ["die Stelle", "lavozim", "💼", ["ish o'rni"]], ["die Fähigkeit", "qobiliyat", "🧠", ["mahorat"]], ["verantwortlich", "mas'ul", "🧭"], ["das Ziel", "maqsad", "🎯"]],
          [["Ich möchte eine Weiterbildung machen.", "Malaka oshirmoqchiman.", ["Malaka oshirish kursida o'qimoqchiman."]], ["Für diese Stelle braucht man gute Deutschkenntnisse.", "Bu lavozim uchun yaxshi nemis tili kerak.", ["Bu lavozimga nemis tilini yaxshi bilish kerak."]], ["Ich bin für das Lager verantwortlich.", "Men omborga mas'ulman.", ["Omborga men mas'ulman."]], ["Ich möchte in zwei Jahren Teamleiter werden.", "Ikki yildan keyin jamoa rahbari bo'lmoqchiman.", ["Ikki yildan so'ng jamoa rahbari bo'lmoqchiman."]]],
        ],
      ],
    },
    // 18. Rasmiy xatlar (B2)
    {
      guide: [
        ["Der formelle Brief", "Rasmiy xat «Sehr geehrte Damen und Herren,» bilan boshlanadi (ism ma'lum bo'lsa — «Sehr geehrte Frau Müller,»). Oxirida — «Mit freundlichen Grüßen» va imzo. Xat mavzusi — «der Betreff».", [["Sehr geehrte Damen und Herren,", "Hurmatli xonimlar va janoblar,"], ["Mit freundlichen Grüßen", "Hurmat bilan"]]],
        ["Widerspruch", "Idora qaroriga rozi bo'lmasangiz, «Widerspruch» (e'tiroz) yozishingiz mumkin. Muddat qaror oxirida ko'rsatiladi, ko'pincha bir oy. Har bir xatning nusxasini saqlang.", [["Hiermit lege ich Widerspruch ein.", "Shu bilan e'tiroz bildiraman."], ["Ich bitte um eine schriftliche Antwort.", "Yozma javob berishingizni so'rayman."]]],
      ],
      lessons: [
        [
          [["der Antrag", "ariza", "📝"], ["das Formular", "blanka", "📄", ["anketa"]], ["die Unterschrift", "imzo", "✍️"], ["der Betreff", "xat mavzusi", "🏷️"], ["die Anlage", "ilova", "📎"], ["einreichen", "topshirmoq", "📬"]],
          [["Ich möchte einen Antrag auf Wohngeld stellen.", "Uy-joy nafaqasiga ariza bermoqchiman."], ["Bitte füllen Sie das Formular aus.", "Iltimos, blankani to'ldiring.", ["Iltimos, anketani to'ldiring."]], ["Die Kopien finden Sie in der Anlage.", "Nusxalarni ilovada topasiz.", ["Nusxalar ilovada."]], ["Ich habe alle Unterlagen eingereicht.", "Barcha hujjatlarni topshirdim.", ["Men barcha hujjatlarni topshirdim."]]],
        ],
        [
          [["die Beschwerde", "shikoyat", "😠"], ["der Widerspruch", "e'tiroz", "✋"], ["der Bescheid", "rasmiy qaror", "📨"], ["die Rechnung", "hisob", "🧾", ["hisob-faktura"]], ["fehlerhaft", "noto'g'ri", "❗", ["xato"]], ["die Erstattung", "pulni qaytarish", "💸"]],
          [["Ich möchte mich über den Lärm beschweren.", "Shovqin haqida shikoyat qilmoqchiman."], ["Die Rechnung ist leider fehlerhaft.", "Afsuski, hisob noto'g'ri.", ["Afsuski, hisobda xato bor."]], ["Gegen diesen Bescheid lege ich Widerspruch ein.", "Bu qarorga e'tiroz bildiraman.", ["Ushbu qarorga qarshi e'tiroz bildiraman."]], ["Ich bitte um Erstattung des Betrags.", "Summani qaytarishingizni so'rayman.", ["Pulni qaytarishingizni so'rayman."]]],
        ],
      ],
    },
    // 19. Yangiliklar va jamiyat (B2)
    {
      guide: [
        ["Nachrichten verstehen", "Yangiliklarda gaplar uzun va rasmiy bo'ladi. Avval kim, nima, qachon, qayerda degan savollarga javob qidiring. «laut» — ...ga ko'ra: «laut Polizei» — politsiya ma'lumotiga ko'ra.", [["Laut Wetterdienst wird es morgen kalt.", "Ob-havo xizmatiga ko'ra ertaga sovuq bo'ladi."], ["Die Preise sind gestiegen.", "Narxlar oshdi."]]],
        ["Meinung sagen", "«Meiner Meinung nach ...» — menimcha (keyin fe'l ikkinchi o'rinda: «Meiner Meinung nach ist das richtig»). Rozilik: «Da stimme ich zu». Rozi emaslik: «Das sehe ich anders».", [["Meiner Meinung nach ist das fair.", "Menimcha, bu adolatli."], ["Das sehe ich anders.", "Men bunga boshqacha qarayman."]]],
      ],
      lessons: [
        [
          [["die Nachrichten", "yangiliklar", "📰"], ["die Regierung", "hukumat", "🏛️"], ["die Wahl", "saylov", "🗳️"], ["das Gesetz", "qonun", "⚖️"], ["die Steuer", "soliq", "💰"], ["steigen", "oshmoq", "📈", ["ko'tarilmoq"]]],
          [["Hast du heute die Nachrichten gesehen?", "Bugun yangiliklarni ko'rdingmi?", ["Bugungi yangiliklarni ko'rdingmi?"]], ["Die Mieten steigen jedes Jahr.", "Ijara narxlari har yili oshyapti.", ["Ijara haqi har yili oshmoqda."]], ["Die Regierung plant ein neues Gesetz.", "Hukumat yangi qonun rejalashtirmoqda.", ["Hukumat yangi qonun tayyorlayapti."]], ["Laut Zeitung gibt es mehr Arbeitsplätze.", "Gazetaga ko'ra, ish o'rinlari ko'paygan.", ["Gazetaning yozishicha, ish o'rinlari ko'paydi."]]],
        ],
        [
          [["die Meinung", "fikr", "💭"], ["zustimmen", "rozi bo'lmoq", "👍"], ["der Vorteil", "afzallik", "➕"], ["der Nachteil", "kamchilik", "➖"], ["einerseits", "bir tomondan", "↔️"], ["das Argument", "dalil", "🗣️"]],
          [["Meiner Meinung nach ist das eine gute Idee.", "Menimcha, bu yaxshi fikr.", ["Mening fikrimcha, bu yaxshi g'oya."]], ["Da stimme ich Ihnen zu.", "Bu borada siz bilan roziman.", ["Siz bilan roziman."]], ["Das hat Vorteile und Nachteile.", "Buning afzalliklari ham, kamchiliklari ham bor.", ["Bunda afzallik ham, kamchilik ham bor."]], ["Einerseits ist der Lohn gut, andererseits ist die Miete teuer.", "Bir tomondan maosh yaxshi, boshqa tomondan ijara qimmat.", ["Bir tomondan maosh yaxshi, ikkinchi tomondan ijara qimmat."]]],
        ],
      ],
    },
    // 20. Muzokaralar (C1)
    {
      guide: [
        ["Gehaltsverhandlung", "Maosh haqida gaplashganda aniq raqam va dalil keltiring: tajriba, natijalar, bozordagi narx. Germaniyada maosh ko'pincha yillik yalpi (brutto) summada aytiladi.", [["Ich stelle mir ein Jahresgehalt von 45.000 Euro brutto vor.", "Yiliga 45 000 yevro yalpi maoshni ko'zlayapman."], ["Wäre eine Erhöhung ab Januar möglich?", "Yanvardan oshirish mumkin bo'larmidi?"]]],
        ["Diplomatische Sprache", "C1 darajada muzokara muloyim va aniq bo'ladi: «Wir wären bereit, ...» — ...ga tayyor bo'lardik. «Es wäre schön, wenn ...» — ... bo'lsa yaxshi bo'lardi. Bu shakllar talabni yumshatadi.", [["Wir wären bereit, den Vertrag zu verlängern.", "Shartnomani uzaytirishga tayyor bo'lardik."], ["Es wäre schön, wenn wir uns einigen könnten.", "Kelisha olsak yaxshi bo'lardi."]]],
      ],
      lessons: [
        [
          [["das Gehalt", "maosh", "💶"], ["die Gehaltserhöhung", "maosh oshirilishi", "📈"], ["brutto", "yalpi", "🧮", ["soliqdan oldingi"]], ["netto", "sof", "💵", ["qo'lga tegadigan"]], ["die Verhandlung", "muzokara", "🤝"], ["angemessen", "munosib", "⚖️", ["adolatli"]]],
          [["Ich würde gern über mein Gehalt sprechen.", "Maoshim haqida gaplashmoqchi edim."], ["Angesichts meiner Erfahrung halte ich das für angemessen.", "Tajribamni hisobga olsak, buni munosib deb bilaman.", ["Tajribamni inobatga olib, buni adolatli deb hisoblayman."]], ["Wie hoch ist das Nettogehalt?", "Sof maosh qancha?", ["Qo'lga qancha tegadi?"]], ["Wären Sie bereit, das Gehalt anzupassen?", "Maoshni qayta ko'rib chiqishga tayyor bo'larmidingiz?", ["Maoshni qayta ko'rib chiqishga tayyormisiz?"]]],
        ],
        [
          [["die Bedingung", "shart", "📌"], ["der Kompromiss", "murosa", "🫱"], ["die Probezeit", "sinov muddati", "🧪"], ["die Kündigungsfrist", "ogohlantirish muddati", "📆"], ["befristet", "muddatli", "⏱️"], ["unbefristet", "muddatsiz", "♾️"]],
          [["Der Vertrag ist zunächst auf ein Jahr befristet.", "Shartnoma dastlab bir yil muddatga tuzilgan.", ["Shartnoma avval bir yillik."]], ["Wie lange dauert die Probezeit?", "Sinov muddati qancha davom etadi?", ["Sinov muddati qancha?"]], ["Unter dieser Bedingung bin ich einverstanden.", "Shu shart bilan roziman.", ["Bu shart bilan men roziman."]], ["Lassen Sie uns einen Kompromiss finden.", "Keling, murosa topaylik.", ["Keling, murosaga kelaylik."]]],
        ],
      ],
    },
    // 21. Huquq va idoralar (C1)
    {
      guide: [
        ["Niederlassungserlaubnis", "Doimiy yashash ruxsatnomasi — «die Niederlassungserlaubnis». Odatda bir necha yil qonuniy yashash, ish, pensiya badallari va B1 darajada nemis tili talab qilinadi. Shartlar o'zgarib turadi — chet elliklar idorasidan (die Ausländerbehörde) aniqlang.", [["Ich möchte eine Niederlassungserlaubnis beantragen.", "Doimiy yashash ruxsatnomasiga ariza bermoqchiman."], ["Welche Voraussetzungen muss ich erfüllen?", "Qanday shartlarni bajarishim kerak?"]]],
        ["Nominalstil", "Rasmiy nemis tilida fe'llar o'rniga otlar ko'p ishlatiladi: «prüfen» → «die Prüfung», «bearbeiten» → «die Bearbeitung». «Nach Prüfung Ihres Antrags ...» — arizangiz ko'rib chiqilgach ...", [["Nach Prüfung Ihres Antrags erhalten Sie einen Bescheid.", "Arizangiz ko'rib chiqilgach, qaror olasiz."], ["Die Bearbeitung dauert drei Monate.", "Ko'rib chiqish uch oy davom etadi."]]],
      ],
      lessons: [
        [
          [["die Aufenthaltserlaubnis", "yashash ruxsatnomasi", "🪪"], ["die Niederlassungserlaubnis", "doimiy yashash ruxsatnomasi", "🏡"], ["die Einbürgerung", "fuqarolikka qabul", "🇩🇪"], ["die Voraussetzung", "talab", "📋", ["shart"]], ["die Ausländerbehörde", "chet elliklar idorasi", "🏛️", ["migratsiya idorasi"]], ["verlängern", "uzaytirmoq", "🔁"]],
          [["Meine Aufenthaltserlaubnis läuft im März ab.", "Yashash ruxsatnomam martda tugaydi.", ["Ruxsatnomamning muddati martda tugaydi."]], ["Ich muss sie rechtzeitig verlängern.", "Uni o'z vaqtida uzaytirishim kerak.", ["Uni vaqtida uzaytirishim kerak."]], ["Welche Voraussetzungen gelten für die Einbürgerung?", "Fuqarolikka qabul qilish uchun qanday talablar bor?", ["Fuqarolik olish uchun qanday shartlar bor?"]], ["Die Bearbeitung kann mehrere Monate dauern.", "Ko'rib chiqish bir necha oy davom etishi mumkin."]],
        ],
        [
          [["der Anwalt", "advokat", "👨‍⚖️", ["huquqshunos"]], ["die Beratung", "maslahat", "💬"], ["das Recht", "huquq", "⚖️"], ["die Klage", "da'vo", "📑"], ["kostenlos", "bepul", "🆓"], ["die Pflicht", "majburiyat", "🔒"]],
          [["Ich brauche rechtliche Beratung.", "Menga huquqiy maslahat kerak.", ["Huquqiy maslahatga muhtojman."]], ["Gibt es eine kostenlose Beratungsstelle?", "Bepul maslahat markazi bormi?", ["Bepul maslahat beradigan joy bormi?"]], ["Ich kenne meine Rechte und Pflichten.", "Men huquq va majburiyatlarimni bilaman.", ["Huquq va majburiyatlarimni bilaman."]], ["Mein Anwalt hat Klage eingereicht.", "Advokatim da'vo arizasi topshirdi.", ["Advokatim sudga da'vo topshirdi."]]],
        ],
      ],
    },
    // 22. Nozik til (C2)
    {
      guide: [
        ["Redewendungen", "Nemislar kundalik nutqda iboralarni ko'p ishlatadi. «Ich verstehe nur Bahnhof» — hech narsa tushunmayapman. «Ich drücke dir die Daumen» — omad tilayman. So'zma-so'z tarjima qilmang — ma'nosini yodlang.", [["Das ist nicht mein Bier.", "Bu mening ishim emas."], ["Ich drücke dir die Daumen!", "Omad tilayman!"]]],
        ["Ironie", "Kinoyada so'z teskari ma'noda aytiladi: yomg'irda «Na, super Wetter heute!» — «Ha, bugun zo'r havo-ku!». Ohang va vaziyatga qarang. Rasmiy vaziyatda kinoyadan qoching.", [["Na toll, schon wieder Stau.", "Zo'r-ku, yana tirbandlik."], ["Das hat gerade noch gefehlt.", "Shunisi yetmay turuvdi."]]],
      ],
      lessons: [
        [
          [["die Daumen drücken", "omad tilamoq", "🤞"], ["nur Bahnhof verstehen", "hech narsa tushunmaslik", "🚉"], ["die Nase voll haben", "joniga tegmoq", "😤"], ["auf dem Laufenden halten", "xabardor qilib turmoq", "📡"], ["ins Fettnäpfchen treten", "noo'rin gap qilib qo'ymoq", "🙊"], ["um den heißen Brei herumreden", "gapni aylantirmoq", "🌀"]],
          [["Ich habe die Nase voll von den Überstunden.", "Qo'shimcha soatlar jonimga tegdi."], ["Halten Sie mich bitte auf dem Laufenden.", "Iltimos, meni xabardor qilib turing."], ["Reden wir nicht um den heißen Brei herum.", "Gapni aylantirmaylik.", ["Keling, to'g'ridan-to'g'ri gaplashaylik."]], ["Da bin ich wohl ins Fettnäpfchen getreten.", "Shekilli, noo'rin gap qilib qo'ydim."]],
        ],
        [
          [["die Ironie", "kinoya", "😏"], ["der Ton", "ohang", "🎵"], ["höflich", "xushmuomala", "🙂", ["odobli"]], ["direkt", "to'g'ridan-to'g'ri", "➡️"], ["zwischen den Zeilen", "satrlar orasida", "📖"], ["andeuten", "ishora qilmoq", "👉"]],
          [["Das war ironisch gemeint.", "Bu kinoya bilan aytilgan edi.", ["Bu kinoya edi."]], ["Deutsche sind oft sehr direkt.", "Nemislar ko'pincha juda to'g'ridan-to'g'ri gapiradi."], ["Man muss zwischen den Zeilen lesen.", "Satrlar orasini o'qish kerak.", ["Yashirin ma'noni tushunish kerak."]], ["Er hat angedeutet, dass er kündigen will.", "U ishdan ketmoqchi ekaniga ishora qildi."]],
        ],
      ],
    },
    // 23. Notiqlik (C2)
    {
      guide: [
        ["Präsentieren", "Taqdimot tuzilishi: kirish («Ich möchte Ihnen heute ... vorstellen»), asosiy qism («Erstens ..., zweitens ...»), xulosa («Zusammenfassend lässt sich sagen ...»). Oxirida savollarni taklif qiling.", [["Ich möchte Ihnen heute unser Projekt vorstellen.", "Bugun sizga loyihamizni taqdim etmoqchiman."], ["Zusammenfassend lässt sich sagen, dass das Projekt erfolgreich war.", "Xulosa qilib aytganda, loyiha muvaffaqiyatli bo'ldi."]]],
        ["Argumentieren", "Bahsda fikrni dalil bilan quvvatlang: «Dafür spricht, dass ...» — buning foydasiga shuni aytish mumkin. Qarshi fikrni hurmat bilan rad eting: «Das ist ein berechtigter Einwand, allerdings ...».", [["Dafür spricht, dass die Kosten sinken.", "Buning foydasiga xarajatlar kamayishini aytish mumkin."], ["Das ist ein berechtigter Einwand.", "Bu asosli e'tiroz."]]],
      ],
      lessons: [
        [
          [["die Präsentation", "taqdimot", "📊"], ["das Publikum", "tinglovchilar", "👥"], ["die Folie", "slayd", "🖼️"], ["zusammenfassen", "xulosa qilmoq", "🧾", ["umumlashtirmoq"]], ["erläutern", "tushuntirib bermoq", "🧑‍🏫"], ["der Schwerpunkt", "asosiy e'tibor", "🎯"]],
          [["Ich möchte Ihnen heute unser Projekt vorstellen.", "Bugun sizga loyihamizni taqdim etmoqchiman."], ["Auf der nächsten Folie sehen Sie die Zahlen.", "Keyingi slaydda raqamlarni ko'rasiz."], ["Lassen Sie mich das kurz erläutern.", "Buni qisqacha tushuntirib beray.", ["Ruxsat bering, buni qisqacha tushuntiray."]], ["Zusammenfassend lässt sich sagen, dass das Projekt erfolgreich war.", "Xulosa qilib aytganda, loyiha muvaffaqiyatli bo'ldi.", ["Xulosa qilib aytish mumkinki, loyiha muvaffaqiyatli bo'ldi."]]],
        ],
        [
          [["die Diskussion", "munozara", "🗨️", ["bahs"]], ["der Einwand", "e'tiroz", "✋"], ["überzeugen", "ishontirmoq", "💪"], ["widerlegen", "rad etmoq", "🚫"], ["die Schlussfolgerung", "xulosa", "🏁"], ["berechtigt", "asosli", "✔️"]],
          [["Das ist ein berechtigter Einwand.", "Bu asosli e'tiroz."], ["Ihre Argumente haben mich überzeugt.", "Dalillaringiz meni ishontirdi.", ["Sizning dalillaringiz meni ishontirdi."]], ["Diese Behauptung lässt sich leicht widerlegen.", "Bu da'voni osongina rad etish mumkin.", ["Bu fikrni oson rad etsa bo'ladi."]], ["Ich komme zu einer anderen Schlussfolgerung.", "Men boshqa xulosaga kelaman.", ["Men boshqacha xulosaga kelyapman."]]],
        ],
      ],
    },
  ],
  13,
);
