// Safar AI — Polyak tili B1–C2 (14–23 mavzular): ishda muloqot, mehnat huquqlari, oila, malaka, rasmiy xatlar,
// yangiliklar, muzokaralar, huquq, nozik til va notiqlik. A1–A2 dan keyin keladi.
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const PL_COURSE_B: Unit[] = buildCourse(
  [
    // 14. Ishda muloqot (B1)
    {
      guide: [
        ["Czy mógłby Pan ...?", "Iltimosni yumshatish uchun shart mayli: «Czy mógłby Pan ...?» (erkakka), «Czy mogłaby Pani ...?» (ayolga) — ... qila olarmidingiz? Hamkasbga oddiyroq: «Możesz mi pomóc?»", [["Czy mógłby Pan powtórzyć?", "Takrorlab bera olarmidingiz?"], ["Możesz mi pomóc?", "Menga yordam bera olasanmi?"]]],
        ["bo va więc", "«bo» / «ponieważ» — chunki (sabab), «więc» — shuning uchun (natija). «Maszyna stanęła, więc zadzwoniłem do kierownika» — mashina to'xtadi, shuning uchun rahbarga qo'ng'iroq qildim.", [["Spóźniłem się, bo nie było autobusu.", "Avtobus bo'lmagani uchun kechikdim."], ["Drukarka się zepsuła, więc potrzebujemy nowej.", "Printer buzildi, shuning uchun bizga yangisi kerak."]]],
      ],
      lessons: [
        [
          [["zebranie", "majlis", "🗓️", ["yig'ilish"]], ["zadanie", "vazifa", "📋"], ["termin", "muddat", "⏳"], ["kolega", "hamkasb", "🧑‍🤝‍🧑"], ["propozycja", "taklif", "💡"], ["kierownik", "rahbar", "🧑‍💼", ["boshliq"]]],
          [["O której zaczyna się zebranie?", "Majlis soat nechada boshlanadi?", ["Yig'ilish soat nechada boshlanadi?"]], ["Już skończyłem to zadanie.", "Bu vazifani allaqachon tugatdim.", ["Men bu vazifani allaqachon tugatdim."], ["Już skończyłam to zadanie."]], ["Do kiedy trzeba to zrobić?", "Buni qachongacha qilish kerak?"], ["Mam propozycję.", "Mening bir taklifim bor.", ["Bir taklifim bor."]]],
        ],
        [
          [["problem", "muammo", "⚠️"], ["błąd", "xato", "❌"], ["maszyna", "uskuna", "⚙️", ["mashina", "stanok"]], ["brygadzista", "brigadir", "👷"], ["zgłosić", "xabar bermoq", "📣", ["bildirmoq"]], ["od razu", "darhol", "⚡", ["zudlik bilan"]]],
          [["Maszyna dziwnie hałasuje.", "Uskuna g'alati shovqin qilyapti.", ["Mashina g'alati ovoz chiqaryapti."]], ["Popełniłem błąd.", "Men xato qildim.", ["Xato qildim."], ["Popełniłam błąd."]], ["Trzeba to od razu zgłosić brygadziście.", "Buni darhol brigadirga xabar qilish kerak."], ["Czy może mi Pan pomóc?", "Menga yordam bera olasizmi?", ["Menga yordam berolmaysizmi?"], ["Czy może mi Pani pomóc?"]]],
        ],
      ],
    },
    // 15. Mehnat huquqlari (B1)
    {
      guide: [
        ["Urlop i wynagrodzenie", "Polshada mehnat shartnomasi (umowa o pracę) bo'yicha yiliga 20 kun (ish stajingiz 10 yildan kam bo'lsa, o'qish yillari ham hisoblanadi) yoki 26 kun haq to'lanadigan ta'til beriladi. «Umowa zlecenie» kabi fuqarolik shartnomalarida bu huquq yo'q.", [["Chcę wziąć urlop w sierpniu.", "Avgustda ta'til olmoqchiman."], ["Czy nadgodziny są płatne?", "Qo'shimcha soatlar to'lanadimi?"]]],
        ["Zwolnienie lekarskie (L4)", "Kasal bo'lsangiz, ish beruvchiga darhol xabar bering. Shifokor elektron kasallik varaqasi — «L4» beradi, u ish beruvchiga elektron tarzda yetib boradi. Ishdagi baxtsiz hodisa — «wypadek przy pracy».", [["Jestem chory i nie mogę dziś przyjść.", "Kasalman, bugun kela olmayman."], ["Miałem wypadek przy pracy.", "Ishda baxtsiz hodisa yuz berdi."]]],
      ],
      lessons: [
        [
          [["czas pracy", "ish vaqti", "⏰"], ["urlop", "ta'til", "🏖️"], ["nadgodziny", "qo'shimcha soatlar", "➕"], ["wypłata", "ish haqi", "💰", ["maosh", "oylik"]], ["dzień wolny", "dam olish kuni", "🎉"], ["wniosek", "ariza", "📝"]],
          [["Chcę wziąć urlop w sierpniu.", "Avgustda ta'til olmoqchiman.", ["Avgustda ta'tilga chiqmoqchiman."]], ["Ile dni urlopu mi przysługuje?", "Menga necha kun ta'til beriladi?", ["Menga necha kunlik ta'til tegishli?"]], ["Czy nadgodziny są płatne?", "Qo'shimcha soatlar uchun pul to'lanadimi?", ["Qo'shimcha soatlar to'lanadimi?"]], ["Muszę złożyć wniosek o urlop.", "Ta'tilga ariza berishim kerak.", ["Ta'til uchun ariza topshirishim kerak."]]],
        ],
        [
          [["chory", "kasal", "🤒"], ["zwolnienie lekarskie", "kasallik varaqasi", "📄", ["L4"]], ["uraz", "jarohat", "🩹"], ["wypadek", "baxtsiz hodisa", "🚑"], ["bezpieczeństwo", "xavfsizlik", "🦺"], ["apteczka", "dori qutisi", "⛑️", ["birinchi yordam qutisi"]]],
          [["Jestem chory i dziś nie mogę pracować.", "Kasalman, bugun ishlay olmayman.", ["Men kasalman va bugun ishlay olmayman."], ["Jestem chora i dziś nie mogę pracować."]], ["Lekarz wystawił mi zwolnienie.", "Shifokor menga kasallik varaqasi berdi.", ["Shifokor menga L4 yozib berdi."]], ["Zraniłem się w rękę w pracy.", "Ishda qo'limni jarohatladim.", ["Ishda qo'lim jarohatlandi."], ["Zraniłam się w rękę w pracy."]], ["Gdzie jest apteczka?", "Dori qutisi qayerda?", ["Birinchi yordam qutisi qayerda?"]]],
        ],
      ],
    },
    // 16. Oila va maktab (B1)
    {
      guide: [
        ["Łączenie rodzin", "Oilani olib kelish — «łączenie rodzin». Odatda yashash kartasi (karta pobytu), barqaror daromad, tibbiy sug'urta va turar joy talab qilinadi. Ariza voevodalik idorasiga (urząd wojewódzki) topshiriladi.", [["Chcę sprowadzić rodzinę do Polski.", "Oilamni Polshaga olib kelmoqchiman."], ["Moja żona przyjedzie latem.", "Xotinim yozda keladi."]]],
        ["Szkoła i przedszkole", "Bog'cha — «przedszkole», maktab — «szkoła». Polshada chet ellik bolalar ham davlat maktablarida polyaklar bilan teng shartlarda bepul o'qiydi. Ota-onalar majlisi — «zebranie z rodzicami» yoki «wywiadówka».", [["Mój syn chodzi do drugiej klasy.", "O'g'lim ikkinchi sinfda o'qiydi."], ["Kiedy jest zebranie z rodzicami?", "Ota-onalar majlisi qachon?"]]],
      ],
      lessons: [
        [
          [["rodzina", "oila", "👨‍👩‍👧"], ["żona", "xotin", "👩", ["rafiqa"]], ["rodzice", "ota-ona", "👫"], ["syn", "o'g'il", "👦"], ["córka", "qiz", "👧"], ["akt urodzenia", "tug'ilganlik guvohnomasi", "📜"]],
          [["Chcę sprowadzić rodzinę do Polski.", "Oilamni Polshaga olib kelmoqchiman."], ["Moja żona przyjedzie latem.", "Xotinim yozda keladi.", ["Rafiqam yozda keladi."]], ["Mamy dwoje dzieci.", "Bizning ikkita farzandimiz bor.", ["Ikki farzandimiz bor.", "Ikkita bolamiz bor."]], ["Potrzebne jest tłumaczenie aktu urodzenia.", "Tug'ilganlik guvohnomasining tarjimasi kerak."]],
        ],
        [
          [["szkoła", "maktab", "🏫"], ["przedszkole", "bolalar bog'chasi", "🧸", ["bog'cha"]], ["nauczyciel", "o'qituvchi", "👨‍🏫", ["ustoz"]], ["klasa", "sinf", "📚"], ["praca domowa", "uy vazifasi", "📝"], ["zapisać", "yozdirmoq", "🖊️", ["ro'yxatdan o'tkazmoq"]]],
          [["Chcę zapisać dziecko do szkoły.", "Farzandimni maktabga yozdirmoqchiman.", ["Bolamni maktabga yozdirmoqchiman."]], ["Mój syn chodzi do drugiej klasy.", "O'g'lim ikkinchi sinfda o'qiydi."], ["Czy są wolne miejsca w przedszkolu?", "Bog'chada bo'sh joy bormi?", ["Bolalar bog'chasida joy bormi?"]], ["Nauczycielka chce z Panem porozmawiać.", "O'qituvchi siz bilan gaplashmoqchi.", ["Ustoz siz bilan gaplashmoqchi."], ["Nauczycielka chce z Panią porozmawiać."]]],
        ],
      ],
    },
    // 17. Malaka va karyera (B2)
    {
      guide: [
        ["Nostryfikacja", "Chet el oliy ma'lumot diplomini Polshada tan oldirish — «nostryfikacja», u universitet orqali amalga oshiriladi. Shifokor va hamshira kabi kasblarda alohida ruxsat kerak. Qasamyodli tarjimon — «tłumacz przysięgły».", [["Muszę nostryfikować dyplom.", "Diplomimni tan oldirishim kerak."], ["Dokumenty zostały przetłumaczone.", "Hujjatlar tarjima qilindi."]]],
        ["Strona bierna", "Rasmiy matnlarda majhul nisbat ko'p: «być / zostać» + sifatdosh. «Wniosek jest rozpatrywany» — ariza ko'rib chiqilmoqda, «Stanowisko zostało obsadzone» — lavozimga odam olindi.", [["Pana wniosek jest rozpatrywany.", "Arizangiz ko'rib chiqilmoqda."], ["Stanowisko zostało już obsadzone.", "Lavozimga allaqachon odam olindi."]]],
      ],
      lessons: [
        [
          [["dyplom", "diplom", "🎓"], ["nostryfikacja", "diplomni tan oldirish", "✅"], ["doświadczenie", "tajriba", "🧰", ["ish tajribasi"]], ["zawód", "kasb", "🛠️"], ["tłumacz przysięgły", "qasamyodli tarjimon", "🔏"], ["tłumaczenie", "tarjima", "📜"]],
          [["Muszę nostryfikować dyplom.", "Diplomimni tan oldirishim kerak."], ["Mam pięć lat doświadczenia.", "Besh yillik tajribam bor.", ["Mening besh yillik ish tajribam bor."]], ["Czy potrzebne jest tłumaczenie przysięgłe?", "Qasamyodli tarjima kerakmi?", ["Rasmiy tarjima kerakmi?"]], ["Pana wniosek jest rozpatrywany.", "Arizangiz ko'rib chiqilmoqda.", [], ["Pani wniosek jest rozpatrywany."]]],
        ],
        [
          [["awans", "lavozimga ko'tarilish", "🪜"], ["stanowisko", "lavozim", "💼"], ["umiejętność", "ko'nikma", "🧠", ["mahorat"]], ["odpowiedzialny", "mas'ul", "🧭"], ["cel", "maqsad", "🎯"], ["kurs", "kurs", "📗"]],
          [["Chcę zrobić kurs zawodowy.", "Kasbiy kursda o'qimoqchiman.", ["Kasb kursini o'tmoqchiman."]], ["Na to stanowisko potrzebny jest dobry polski.", "Bu lavozim uchun yaxshi polyak tili kerak.", ["Bu lavozimga polyak tilini yaxshi bilish kerak."]], ["Jestem odpowiedzialny za magazyn.", "Men omborga mas'ulman.", ["Omborga men mas'ulman."], ["Jestem odpowiedzialna za magazyn."]], ["Za dwa lata chcę zostać brygadzistą.", "Ikki yildan keyin brigadir bo'lmoqchiman.", ["Ikki yildan so'ng brigadir bo'lmoqchiman."]]],
        ],
      ],
    },
    // 18. Rasmiy xatlar (B2)
    {
      guide: [
        ["Pismo urzędowe", "Rasmiy xat «Szanowni Państwo,» bilan boshlanadi (ism ma'lum bo'lsa: «Szanowna Pani ...», «Szanowny Panie ...»). Oxirida — «Z poważaniem» va imzo. Mavzu — «Dotyczy:».", [["Szanowni Państwo,", "Hurmatli xonimlar va janoblar,"], ["Z poważaniem", "Hurmat bilan"]]],
        ["Odwołanie", "Idora qaroriga rozi bo'lmasangiz, «odwołanie» (shikoyat) yozishingiz mumkin. Muddat qaror matnida ko'rsatiladi, ko'pincha 14 kun. Har bir xatning nusxasini saqlang.", [["Składam odwołanie od decyzji.", "Qaror ustidan shikoyat beraman."], ["Proszę o odpowiedź na piśmie.", "Yozma javob berishingizni so'rayman."]]],
      ],
      lessons: [
        [
          [["podanie", "ariza", "📝"], ["formularz", "blanka", "📄", ["anketa"]], ["podpis", "imzo", "✍️"], ["załącznik", "ilova", "📎"], ["złożyć", "topshirmoq", "📬"], ["zaświadczenie", "ma'lumotnoma", "🧾", ["spravka"]]],
          [["Gdzie mogę złożyć wniosek?", "Arizani qayerga topshirsam bo'ladi?", ["Arizani qayerda topshirish mumkin?"]], ["Proszę wypełnić formularz.", "Iltimos, blankani to'ldiring.", ["Iltimos, anketani to'ldiring."]], ["Kopie przesyłam w załączniku.", "Nusxalarni ilovada yuboryapman.", ["Nusxalar ilovada."]], ["Złożyłem wszystkie dokumenty.", "Barcha hujjatlarni topshirdim.", ["Men barcha hujjatlarni topshirdim."], ["Złożyłam wszystkie dokumenty."]]],
        ],
        [
          [["skarga", "shikoyat", "😠"], ["odwołanie", "apellyatsiya", "✋", ["qaror ustidan shikoyat"]], ["decyzja", "qaror", "📨"], ["rachunek", "hisob", "🧾", ["to'lov hisobi"]], ["błędny", "noto'g'ri", "❗"], ["zwrot pieniędzy", "pulni qaytarish", "💸"]],
          [["Chcę złożyć skargę na hałas.", "Shovqin haqida shikoyat qilmoqchiman.", ["Shovqindan shikoyat qilmoqchiman."]], ["Niestety rachunek jest błędny.", "Afsuski, hisob noto'g'ri.", ["Afsuski, hisobda xato bor."]], ["Składam odwołanie od tej decyzji.", "Bu qaror ustidan shikoyat beraman.", ["Bu qarorga e'tiroz bildiraman."]], ["Proszę o zwrot pieniędzy.", "Pulni qaytarishingizni so'rayman.", ["Pulni qaytarib berishingizni so'rayman."]]],
        ],
      ],
    },
    // 19. Yangiliklar va jamiyat (B2)
    {
      guide: [
        ["Wiadomości", "Yangiliklarda: «według ...» — ...ga ko'ra, «jak podaje ...» — ... xabar berishicha. Avval kim, nima, qachon, qayerda degan savollarga javob qidiring.", [["Według synoptyków jutro będzie śnieg.", "Sinoptiklarga ko'ra, ertaga qor yog'adi."], ["Ceny wzrosły.", "Narxlar oshdi."]]],
        ["Wyrażanie opinii", "Fikr bildirish: «Moim zdaniem ...», «Uważam, że ...». Rozilik: «Zgadzam się z Panem / z Panią». Muloyim rad etish: «Rozumiem, ale ...».", [["Moim zdaniem to jest sprawiedliwe.", "Menimcha, bu adolatli."], ["Rozumiem, ale się nie zgadzam.", "Tushunaman, lekin rozi emasman."]]],
      ],
      lessons: [
        [
          [["wiadomości", "yangiliklar", "📰"], ["rząd", "hukumat", "🏛️"], ["wybory", "saylov", "🗳️"], ["ustawa", "qonun", "⚖️"], ["podatek", "soliq", "💰"], ["rosnąć", "oshmoq", "📈", ["ko'tarilmoq"]]],
          [["Oglądałeś dziś wiadomości?", "Bugun yangiliklarni ko'rdingmi?", ["Bugungi yangiliklarni ko'rdingmi?"], ["Oglądałaś dziś wiadomości?"]], ["Czynsze rosną co roku.", "Ijara narxlari har yili oshyapti.", ["Ijara haqi har yili oshmoqda."]], ["Rząd przygotowuje nową ustawę.", "Hukumat yangi qonun tayyorlamoqda.", ["Hukumat yangi qonun tayyorlayapti."]], ["Według gazety jest więcej miejsc pracy.", "Gazetaga ko'ra, ish o'rinlari ko'paygan.", ["Gazetaning yozishicha, ish o'rinlari ko'paydi."]]],
        ],
        [
          [["opinia", "fikr", "💭"], ["zgadzać się", "rozi bo'lmoq", "👍"], ["zaleta", "afzallik", "➕"], ["wada", "kamchilik", "➖"], ["z jednej strony", "bir tomondan", "↔️"], ["argument", "dalil", "🗣️"]],
          [["Moim zdaniem to dobry pomysł.", "Menimcha, bu yaxshi fikr.", ["Mening fikrimcha, bu yaxshi g'oya."]], ["Całkowicie się z Panem zgadzam.", "Siz bilan to'liq roziman.", ["Sizga butunlay qo'shilaman."], ["Całkowicie się z Panią zgadzam."]], ["To ma zalety i wady.", "Buning afzalliklari ham, kamchiliklari ham bor.", ["Bunda afzallik ham, kamchilik ham bor."]], ["Z jednej strony pensja jest dobra, ale czynsz jest drogi.", "Bir tomondan maosh yaxshi, lekin ijara qimmat."]],
        ],
      ],
    },
    // 20. Muzokaralar (C1)
    {
      guide: [
        ["Negocjacje płacowe", "Polshada maosh ko'pincha oylik va ikki xil aytiladi: «brutto» (soliq va badallardan oldin) va «netto» (qo'lga tegadigan, «na rękę»). Muzokarada qaysi biri haqida gap ketayotganini aniqlang.", [["Oczekuję wynagrodzenia w wysokości sześciu tysięcy złotych brutto.", "Olti ming zloty yalpi maosh kutyapman."], ["Czy podwyżka od stycznia byłaby możliwa?", "Yanvardan maosh oshirilishi mumkin bo'larmidi?"]]],
        ["Język dyplomatyczny", "C1 darajada talab yumshoq aytiladi: «Bylibyśmy gotowi ...» — ...ga tayyor bo'lardik, «Byłoby dobrze, gdyby ...» — ... bo'lsa yaxshi bo'lardi. «Niestety» — afsuski.", [["Bylibyśmy gotowi przedłużyć umowę.", "Shartnomani uzaytirishga tayyor bo'lardik."], ["Niestety to nie będzie możliwe.", "Afsuski, buning iloji bo'lmaydi."]]],
      ],
      lessons: [
        [
          [["wynagrodzenie", "maosh", "💶"], ["podwyżka", "maosh oshirilishi", "📈"], ["brutto", "yalpi", "🧮", ["soliqdan oldingi"]], ["na rękę", "qo'lga tegadigan", "💵", ["sof"]], ["negocjacje", "muzokaralar", "🤝"], ["uczciwy", "adolatli", "⚖️", ["halol"]]],
          [["Chciałbym porozmawiać o wynagrodzeniu.", "Maoshim haqida gaplashmoqchi edim.", [], ["Chciałabym porozmawiać o wynagrodzeniu."]], ["Biorąc pod uwagę moje doświadczenie, to uczciwa propozycja.", "Tajribamni hisobga olsak, bu adolatli taklif."], ["Ile to jest na rękę?", "Qo'lga qancha tegadi?", ["Sof qancha bo'ladi?"]], ["Czy byłby Pan gotów podnieść wynagrodzenie?", "Maoshni oshirishga tayyor bo'larmidingiz?", [], ["Czy byłaby Pani gotowa podnieść wynagrodzenie?"]]],
        ],
        [
          [["warunek", "shart", "📌"], ["kompromis", "murosa", "🫱"], ["okres próbny", "sinov muddati", "🧪"], ["okres wypowiedzenia", "ogohlantirish muddati", "📆"], ["umowa na czas określony", "muddatli shartnoma", "⏱️"], ["na czas nieokreślony", "muddatsiz", "♾️"]],
          [["Umowa jest na rok.", "Shartnoma bir yillik.", ["Shartnoma bir yilga tuzilgan."]], ["Jak długi jest okres próbny?", "Sinov muddati qancha?", ["Sinov muddati qancha davom etadi?"]], ["Pod tym warunkiem się zgadzam.", "Shu shart bilan roziman.", ["Bu shart bilan men roziman."]], ["Znajdźmy kompromis.", "Keling, murosa topaylik.", ["Keling, murosaga kelaylik."]]],
        ],
      ],
    },
    // 21. Huquq va idoralar (C1)
    {
      guide: [
        ["Pobyt stały", "Polshada maqom bosqichlari: vaqtincha yashash (pobyt czasowy), doimiy yashash (pobyt stały) yoki Yevropa Ittifoqi uzoq muddatli rezidenti (rezydent długoterminowy UE). Oxirgisi uchun odatda 5 yil qonuniy yashash, daromad, sug'urta va polyak tili bo'yicha B1 sertifikati kerak.", [["Chcę złożyć wniosek o pobyt stały.", "Doimiy yashash uchun ariza bermoqchiman."], ["Jakie są wymagania?", "Qanday talablar bor?"]]],
        ["Styl urzędowy", "Rasmiy matnlarda fe'l o'rniga ot ko'p: «rozpatrzyć» → «rozpatrzenie», «wydać» → «wydanie». «W przypadku odmowy ...» — rad etilgan taqdirda ...", [["Termin rozpatrzenia wynosi trzy miesiące.", "Ko'rib chiqish muddati uch oy."], ["W przypadku odmowy przysługuje odwołanie.", "Rad etilgan taqdirda shikoyat qilish huquqi bor."]]],
      ],
      lessons: [
        [
          [["karta pobytu", "yashash kartasi", "🪪"], ["pobyt stały", "doimiy yashash", "🏡"], ["obywatelstwo", "fuqarolik", "🇵🇱"], ["wymaganie", "talab", "📋"], ["urząd wojewódzki", "voevodalik idorasi", "🏛️"], ["przedłużyć", "uzaytirmoq", "🔁"]],
          [["Moja karta pobytu wygasa w marcu.", "Yashash kartamning muddati martda tugaydi.", ["Yashash kartam martda tugaydi."]], ["Muszę ją przedłużyć na czas.", "Uni o'z vaqtida uzaytirishim kerak.", ["Uni vaqtida uzaytirishim kerak."]], ["Jakie są wymagania, żeby dostać obywatelstwo?", "Fuqarolik olish uchun qanday talablar bor?"], ["Rozpatrzenie może trwać kilka miesięcy.", "Ko'rib chiqish bir necha oy davom etishi mumkin."]],
        ],
        [
          [["prawnik", "huquqshunos", "👨‍⚖️", ["advokat", "yurist"]], ["porada", "maslahat", "💬"], ["prawa", "huquqlar", "⚖️"], ["pozew", "da'vo", "📑"], ["bezpłatny", "bepul", "🆓"], ["obowiązek", "majburiyat", "🔒"]],
          [["Potrzebuję porady prawnej.", "Menga huquqiy maslahat kerak.", ["Huquqiy maslahatga muhtojman."]], ["Czy jest tu bezpłatna pomoc prawna?", "Bu yerda bepul huquqiy yordam bormi?"], ["Znam swoje prawa i obowiązki.", "Men huquq va majburiyatlarimni bilaman.", ["Huquq va majburiyatlarimni bilaman."]], ["Prawnik złożył pozew do sądu.", "Huquqshunos sudga da'vo arizasi berdi.", ["Advokat sudga da'vo topshirdi."]]],
        ],
      ],
    },
    // 22. Nozik til (C2)
    {
      guide: [
        ["Idiomy", "Polyaklar iboralarni ko'p ishlatadi: «Nie mój cyrk, nie moje małpy» — bu mening ishim emas, «trzymać kciuki» — omad tilamoq, «bułka z masłem» — juda oson. So'zma-so'z tarjima qilmang.", [["Trzymam kciuki!", "Omad tilayman!"], ["To bułka z masłem.", "Bu juda oson."]]],
        ["Ironia", "Kinoyada so'z teskari ma'noda aytiladi: yomg'irda «No pięknie, wymarzona pogoda!» — «Zo'r-ku, orzu qilingan havo!». Ohangga qarang. Rasmiy vaziyatda kinoyadan qoching.", [["No świetnie, znowu korek.", "Zo'r-ku, yana tirbandlik."], ["Tego jeszcze brakowało.", "Shunisi yetmay turuvdi."]]],
      ],
      lessons: [
        [
          [["trzymać kciuki", "omad tilamoq", "🤞"], ["bułka z masłem", "juda oson", "🥐", ["hech gap emas"]], ["mieć dość", "joniga tegmoq", "😤"], ["być na bieżąco", "xabardor bo'lmoq", "📡"], ["strzelić gafę", "noo'rin gap qilib qo'ymoq", "🙊"], ["owijać w bawełnę", "gapni aylantirmoq", "🌀"]],
          [["Mam dość nadgodzin.", "Qo'shimcha soatlar jonimga tegdi."], ["Proszę informować mnie na bieżąco.", "Iltimos, meni xabardor qilib turing."], ["Nie owijajmy w bawełnę.", "Gapni aylantirmaylik.", ["Keling, to'g'ridan-to'g'ri gaplashaylik."]], ["Chyba strzeliłem gafę.", "Shekilli, noo'rin gap qilib qo'ydim.", [], ["Chyba strzeliłam gafę."]]],
        ],
        [
          [["ironia", "kinoya", "😏"], ["ton", "ohang", "🎵"], ["uprzejmy", "xushmuomala", "🙂", ["odobli"]], ["wprost", "to'g'ridan-to'g'ri", "➡️"], ["dać do zrozumienia", "ishora qilmoq", "👉"], ["żart", "hazil", "😄"]],
          [["To był żart.", "Bu hazil edi.", ["Hazillashdim."]], ["Powiedział to z ironią.", "U buni kinoya bilan aytdi."], ["Trzeba czytać między wierszami.", "Satrlar orasini o'qish kerak.", ["Yashirin ma'noni tushunish kerak."]], ["Dała do zrozumienia, że chce odejść.", "U ketmoqchi ekaniga ishora qildi."]],
        ],
      ],
    },
    // 23. Notiqlik (C2)
    {
      guide: [
        ["Prezentacja", "Taqdimot tuzilishi: kirish («Dzisiaj chciałbym przedstawić ...»), asosiy qism («Po pierwsze ..., po drugie ...»), xulosa («Podsumowując, ...»). Oxirida: «Czy mają Państwo pytania?»", [["Dzisiaj chciałbym przedstawić nasz projekt.", "Bugun loyihamizni taqdim etmoqchiman."], ["Podsumowując, projekt okazał się sukcesem.", "Xulosa qilib aytganda, loyiha muvaffaqiyatli bo'ldi."]]],
        ["Dyskusja", "Bahsda fikrni dalil bilan quvvatlang: «Dane wskazują, że ...». Qarshi fikrni hurmat bilan rad eting: «To słuszna uwaga, jednak ...» — bu o'rinli e'tiroz, biroq ...", [["To słuszna uwaga.", "Bu o'rinli e'tiroz."], ["Dane wskazują, że koszty spadną.", "Ma'lumotlar xarajatlar kamayishini ko'rsatmoqda."]]],
      ],
      lessons: [
        [
          [["prezentacja", "taqdimot", "📊"], ["słuchacze", "tinglovchilar", "👥"], ["slajd", "slayd", "🖼️"], ["podsumować", "xulosa qilmoq", "🧾"], ["wyjaśnić", "tushuntirmoq", "🧑‍🏫"], ["główna myśl", "asosiy fikr", "🎯"]],
          [["Dzisiaj chciałbym przedstawić nasz projekt.", "Bugun loyihamizni taqdim etmoqchiman.", ["Bugun sizga loyihamizni taqdim etmoqchiman."], ["Dzisiaj chciałabym przedstawić nasz projekt."]], ["Na następnym slajdzie widzą Państwo liczby.", "Keyingi slaydda raqamlarni ko'ryapsiz.", ["Keyingi slaydda raqamlarni ko'rasiz."]], ["Pozwolą Państwo, że krótko to wyjaśnię.", "Ruxsat bering, buni qisqacha tushuntiray.", ["Buni qisqacha tushuntirib beray."]], ["Podsumowując, projekt okazał się sukcesem.", "Xulosa qilib aytganda, loyiha muvaffaqiyatli bo'ldi."]],
        ],
        [
          [["dyskusja", "munozara", "🗨️", ["bahs"]], ["sprzeciw", "e'tiroz", "✋"], ["przekonać", "ishontirmoq", "💪"], ["obalić", "rad etmoq", "🚫"], ["wniosek", "xulosa", "🏁"], ["słuszny", "asosli", "✔️", ["o'rinli"]]],
          [["To słuszna uwaga.", "Bu o'rinli fikr.", ["Bu asosli e'tiroz."]], ["Pana argumenty mnie przekonały.", "Dalillaringiz meni ishontirdi.", ["Sizning dalillaringiz meni ishontirdi."], ["Pani argumenty mnie przekonały."]], ["Tę tezę łatwo obalić.", "Bu fikrni rad etish oson.", ["Bu da'voni oson rad etsa bo'ladi."]], ["Doszedłem do innego wniosku.", "Men boshqa xulosaga keldim.", [], ["Doszłam do innego wniosku."]]],
        ],
      ],
    },
  ],
  13,
);
