// Safar AI — Ingliz tili B1–C2 (14–23 mavzular, Britaniya varianti): ishda muloqot, mehnat huquqlari, oila,
// malaka, rasmiy xatlar, yangiliklar, muzokaralar, huquq, nozik til va notiqlik. A1–A2 dan keyin keladi.
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const EN_COURSE_B: Unit[] = buildCourse(
  [
    // 14. Ishda muloqot (B1)
    {
      guide: [
        ["Could you ...?", "Ishda iltimosni yumshatish uchun «Could you ...?» yoki «Would you mind ...ing?» ishlating. «Would you mind closing the door?» — eshikni yopib qo'ysangiz, qarshi emasmisiz?", [["Could you send me the schedule?", "Menga jadvalni yubora olasizmi?"], ["Would you mind helping me?", "Menga yordam bersangiz, qarshi emasmisiz?"]]],
        ["because va so", "«because» — chunki (sabab), «so» — shuning uchun (natija). «The machine stopped, so I called the supervisor» — mashina to'xtadi, shuning uchun nazoratchiga qo'ng'iroq qildim.", [["I'm late because the bus didn't come.", "Avtobus kelmagani uchun kechikdim."], ["The printer is broken, so we need a new one.", "Printer buzilgan, shuning uchun bizga yangisi kerak."]]],
      ],
      lessons: [
        [
          [["meeting", "majlis", "🗓️", ["yig'ilish"]], ["task", "vazifa", "📋"], ["deadline", "oxirgi muddat", "⏳", ["muddat"]], ["colleague", "hamkasb", "🧑‍🤝‍🧑"], ["suggestion", "taklif", "💡"], ["agenda", "kun tartibi", "🗒️"]],
          [["What time does the meeting start?", "Majlis soat nechada boshlanadi?", ["Yig'ilish soat nechada boshlanadi?"]], ["I have already finished the task.", "Men vazifani allaqachon tugatdim.", ["Vazifani allaqachon tugatdim.", "Vazifani allaqachon bajardim."], ["I've already finished the task."]], ["When is the deadline?", "Oxirgi muddat qachon?", ["Muddat qachon?"]], ["Can I make a suggestion?", "Bir taklif bersam maylimi?", ["Taklif bersam bo'ladimi?"]]],
        ],
        [
          [["problem", "muammo", "⚠️"], ["mistake", "xato", "❌", ["xatolik"]], ["supervisor", "nazoratchi", "🧑‍💼", ["rahbar", "boshliq"]], ["to report", "xabar bermoq", "📣", ["bildirmoq"]], ["immediately", "darhol", "⚡", ["zudlik bilan"]], ["noise", "shovqin", "🔊", ["ovoz"]]],
          [["The machine is making a strange noise.", "Mashina g'alati ovoz chiqaryapti.", ["Uskuna g'alati ovoz chiqaryapti."]], ["I made a mistake.", "Men xato qildim.", ["Xato qildim."]], ["I need to report this to my supervisor immediately.", "Buni darhol rahbarimga xabar qilishim kerak.", ["Buni zudlik bilan boshlig'imga bildirishim kerak."]], ["Could you help me, please?", "Iltimos, menga yordam bera olasizmi?", ["Menga yordam bera olasizmi?"]]],
        ],
      ],
    },
    // 15. Mehnat huquqlari (B1)
    {
      guide: [
        ["Holidays and pay", "Buyuk Britaniyada to'liq stavkada ishlaydiganlar qonun bo'yicha yiliga 5,6 hafta haq to'lanadigan ta'til oladi (bayram kunlari ham shunga kirishi mumkin). Ish haqi varaqasi — «payslip», qo'shimcha ish — «overtime».", [["How many days of holiday do I get?", "Menga necha kun ta'til beriladi?"], ["Is overtime paid?", "Qo'shimcha ish to'lanadimi?"]]],
        ["Calling in sick", "Kasal bo'lsangiz, ish boshlanishidan oldin rahbaringizga qo'ng'iroq qiling. Yetti kundan ortiq kasal bo'lsangiz, odatda shifokordan «fit note» (kasallik varaqasi) kerak bo'ladi.", [["I'm sorry, I'm ill and can't come in today.", "Kechirasiz, kasalman, bugun kela olmayman."], ["I had an accident at work.", "Ishda baxtsiz hodisa bo'ldi."]]],
      ],
      lessons: [
        [
          [["working hours", "ish vaqti", "⏰"], ["holiday", "ta'til", "🏖️"], ["overtime", "qo'shimcha ish", "➕"], ["wage", "ish haqi", "💷", ["maosh"]], ["bank holiday", "bayram kuni", "🎉", ["dam olish kuni"]], ["payslip", "ish haqi varaqasi", "🧾"]],
          [["I'd like to take a week off in August.", "Avgustda bir hafta dam olmoqchiman.", ["Avgustda bir hafta ta'til olmoqchiman."], ["I would like to take a week off in August."]], ["How many days of holiday do I get?", "Menga necha kun ta'til beriladi?"], ["Is overtime paid?", "Qo'shimcha ish uchun pul to'lanadimi?", ["Qo'shimcha ish to'lanadimi?"]], ["My payslip is wrong.", "Ish haqi varaqamda xato bor.", ["Ish haqi varaqam noto'g'ri."]]],
        ],
        [
          [["ill", "kasal", "🤒", ["bemor"]], ["sick note", "kasallik varaqasi", "📄"], ["injury", "jarohat", "🩹"], ["accident", "baxtsiz hodisa", "🚑"], ["safety", "xavfsizlik", "🦺"], ["first aid", "birinchi yordam", "⛑️"]],
          [["I'm ill and can't work today.", "Kasalman, bugun ishlay olmayman.", ["Men kasalman va bugun ishlay olmayman."], ["I am ill and can't work today.", "I am ill and cannot work today."]], ["I'll send you my sick note.", "Sizga kasallik varaqamni yuboraman.", [], ["I will send you my sick note."]], ["I hurt my hand at work.", "Ishda qo'limni jarohatladim.", ["Ishda qo'lim jarohatlandi."]], ["Where is the first aid kit?", "Birinchi yordam qutisi qayerda?", ["Dori qutisi qayerda?"]]],
        ],
      ],
    },
    // 16. Oila va maktab (B1)
    {
      guide: [
        ["Bringing your family", "Oilani olib kelish uchun odatda alohida viza kerak. Ko'pincha daromad, turar joy va ingliz tili bo'yicha talablar bor. Shartlar viza turiga qarab farq qiladi — rasmiy gov.uk saytidan tekshiring.", [["I want to bring my family to the UK.", "Oilamni Buyuk Britaniyaga olib kelmoqchiman."], ["My wife needs a visa.", "Xotinimga viza kerak."]]],
        ["School", "Buyuk Britaniyada bolalar odatda 4–5 yoshdan maktabga boradi; ta'lim majburiy. Sinf — «Year»: «Year 2» — ikkinchi sinf. Ota-onalar uchrashuvi — «parents' evening».", [["My daughter is in Year 2.", "Qizim ikkinchi sinfda o'qiydi."], ["When is parents' evening?", "Ota-onalar uchrashuvi qachon?"]]],
      ],
      lessons: [
        [
          [["family", "oila", "👨‍👩‍👧"], ["spouse", "turmush o'rtoq", "💍"], ["parents", "ota-ona", "👫"], ["son", "o'g'il", "👦"], ["daughter", "qiz", "👧"], ["visa", "viza", "🛂"]],
          [["I want to bring my family here.", "Oilamni bu yerga olib kelmoqchiman.", ["Oilamni shu yerga olib kelmoqchiman."]], ["My spouse needs a visa.", "Turmush o'rtog'imga viza kerak."], ["We have two children.", "Bizning ikkita farzandimiz bor.", ["Ikki farzandimiz bor.", "Ikkita bolamiz bor."]], ["My parents live in Tashkent.", "Ota-onam Toshkentda yashaydi."]],
        ],
        [
          [["school", "maktab", "🏫"], ["nursery", "bolalar bog'chasi", "🧸", ["bog'cha"]], ["teacher", "o'qituvchi", "👨‍🏫", ["ustoz"]], ["class", "sinf", "📚"], ["homework", "uy vazifasi", "📝"], ["to register", "yozdirmoq", "🖊️", ["ro'yxatdan o'tkazmoq"]]],
          [["I'd like to register my child at the school.", "Farzandimni maktabga yozdirmoqchiman.", ["Bolamni maktabga ro'yxatdan o'tkazmoqchiman."], ["I would like to register my child at the school."]], ["My daughter is in Year 2.", "Qizim ikkinchi sinfda o'qiydi."], ["Is there a place at the nursery?", "Bog'chada joy bormi?", ["Bolalar bog'chasida joy bormi?"]], ["The teacher wants to speak to you.", "O'qituvchi siz bilan gaplashmoqchi.", ["Ustoz siz bilan gaplashmoqchi."]]],
        ],
      ],
    },
    // 17. Malaka va karyera (B2)
    {
      guide: [
        ["Qualifications", "Chet el diplomining Britaniyadagi darajasini «UK ENIC» xizmati orqali solishtirish mumkin. Shifokor va hamshira kabi kasblarda alohida ro'yxatdan o'tish (registration) majburiy.", [["My degree needs to be recognised.", "Diplomim tan olinishi kerak."], ["The documents have been translated.", "Hujjatlar tarjima qilingan."]]],
        ["Passive voice", "Rasmiy ingliz tilida majhul nisbat ko'p: «be» + fe'lning uchinchi shakli. «Your application is being reviewed» — arizangiz ko'rib chiqilmoqda. «The position has been filled» — lavozimga odam olindi.", [["Your application is being reviewed.", "Arizangiz ko'rib chiqilmoqda."], ["The position has been filled.", "Bu lavozimga odam olindi."]]],
      ],
      lessons: [
        [
          [["degree", "diplom", "🎓", ["oliy ma'lumot"]], ["recognition", "tan olish", "✅"], ["work experience", "ish tajribasi", "🧰"], ["training", "kasbiy tayyorgarlik", "🛠️", ["trening"]], ["certificate", "sertifikat", "📜", ["guvohnoma"]], ["certified", "tasdiqlangan", "🔏"]],
          [["My degree needs to be recognised.", "Diplomim tan olinishi kerak.", [], ["My degree needs to be recognized."]], ["I have five years of work experience.", "Besh yillik ish tajribam bor.", ["Mening besh yillik ish tajribam bor."]], ["Do I need a certified translation?", "Menga tasdiqlangan tarjima kerakmi?", ["Tasdiqlangan tarjima kerakmi?"]], ["Your application is being reviewed.", "Arizangiz ko'rib chiqilmoqda."]],
        ],
        [
          [["promotion", "lavozimga ko'tarilish", "🪜"], ["position", "lavozim", "💼", ["ish o'rni"]], ["skill", "ko'nikma", "🧠", ["mahorat"]], ["responsible", "mas'ul", "🧭"], ["goal", "maqsad", "🎯"], ["course", "kurs", "📗"]],
          [["I'd like to take a training course.", "Malaka oshirish kursida o'qimoqchiman.", ["Kursda o'qimoqchiman."], ["I would like to take a training course."]], ["This position requires good English.", "Bu lavozim uchun yaxshi ingliz tili kerak.", ["Bu lavozim yaxshi ingliz tilini talab qiladi."]], ["I'm responsible for the warehouse.", "Men omborga mas'ulman.", ["Omborga men mas'ulman."], ["I am responsible for the warehouse."]], ["I want to become a team leader in two years.", "Ikki yildan keyin jamoa rahbari bo'lmoqchiman.", ["Ikki yildan so'ng jamoa rahbari bo'lmoqchiman."]]],
        ],
      ],
    },
    // 18. Rasmiy xatlar (B2)
    {
      guide: [
        ["Formal letters", "Rasmiy xat «Dear Sir or Madam,» bilan boshlanadi va «Yours faithfully,» bilan tugaydi. Ism ma'lum bo'lsa: «Dear Ms Smith,» — oxirida «Yours sincerely,». Mavzu qatori — «Re:».", [["Dear Sir or Madam,", "Hurmatli janob yoki xonim,"], ["Yours faithfully,", "Hurmat bilan,"]]],
        ["Complaints", "Shikoyatni aniq va muloyim yozing: nima bo'ldi, qachon va nima kutayotganingiz. «I am writing to complain about ...» — ... haqida shikoyat qilish uchun yozyapman. Barcha xatlar nusxasini saqlang.", [["I am writing to complain about the service.", "Xizmat haqida shikoyat qilish uchun yozyapman."], ["I look forward to hearing from you.", "Javobingizni kutib qolaman."]]],
      ],
      lessons: [
        [
          [["application", "ariza", "📝"], ["form", "blanka", "📄", ["anketa"]], ["signature", "imzo", "✍️"], ["attachment", "ilova", "📎", ["biriktirilgan fayl"]], ["to submit", "topshirmoq", "📬"], ["reference number", "murojaat raqami", "🔢"]],
          [["I would like to apply for a parking permit.", "Mashina qo'yish ruxsatnomasiga ariza bermoqchiman.", ["Avtoturargoh ruxsatnomasiga ariza bermoqchiman."]], ["Please fill in this form.", "Iltimos, bu blankani to'ldiring.", ["Iltimos, bu anketani to'ldiring."]], ["Please find the copies attached.", "Nusxalar ilova qilingan.", ["Nusxalarni ilovada topasiz."]], ["I have submitted all the documents.", "Barcha hujjatlarni topshirdim.", ["Men barcha hujjatlarni topshirdim."], ["I've submitted all the documents."]]],
        ],
        [
          [["complaint", "shikoyat", "😠"], ["appeal", "apellyatsiya", "✋", ["e'tiroz"]], ["decision", "qaror", "📨"], ["bill", "hisob", "🧾", ["to'lov hisobi"]], ["incorrect", "noto'g'ri", "❗"], ["refund", "pulni qaytarish", "💸"]],
          [["I'd like to complain about the noise.", "Shovqin haqida shikoyat qilmoqchiman.", [], ["I would like to complain about the noise."]], ["Unfortunately, the bill is incorrect.", "Afsuski, hisob noto'g'ri.", ["Afsuski, hisobda xato bor."]], ["I would like to appeal against this decision.", "Bu qaror ustidan shikoyat qilmoqchiman.", ["Bu qarorga e'tiroz bildirmoqchiman."]], ["I would like a full refund.", "Pulimni to'liq qaytarishingizni so'rayman.", ["Pulni to'liq qaytarib berishingizni xohlayman."]]],
        ],
      ],
    },
    // 19. Yangiliklar va jamiyat (B2)
    {
      guide: [
        ["Reading the news", "Sarlavhalar qisqa yoziladi: artikllar tushib qoladi, o'tgan voqea uchun hozirgi zamon ishlatiladi: «Prices rise again» — narxlar yana oshdi. «According to ...» — ...ga ko'ra.", [["According to the forecast, it will snow tomorrow.", "Ob-havo ma'lumotiga ko'ra, ertaga qor yog'adi."], ["Prices have gone up.", "Narxlar oshdi."]]],
        ["Giving opinions", "Fikr bildirish: «In my opinion, ...», «I think ...». Rozilik: «I agree with you». Muloyim rad etish: «I see your point, but ...» — fikringizni tushunaman, lekin ...", [["In my opinion, this is fair.", "Menimcha, bu adolatli."], ["I see your point, but I disagree.", "Fikringizni tushunaman, lekin rozi emasman."]]],
      ],
      lessons: [
        [
          [["news", "yangiliklar", "📰"], ["government", "hukumat", "🏛️"], ["election", "saylov", "🗳️"], ["law", "qonun", "⚖️"], ["tax", "soliq", "💰"], ["to rise", "oshmoq", "📈", ["ko'tarilmoq"]]],
          [["Did you see the news today?", "Bugun yangiliklarni ko'rdingizmi?", ["Bugungi yangiliklarni ko'rdingizmi?"]], ["Rents are rising every year.", "Ijara narxlari har yili oshyapti.", ["Ijara haqi har yili oshmoqda."]], ["The government is planning a new law.", "Hukumat yangi qonun rejalashtirmoqda.", ["Hukumat yangi qonun tayyorlayapti."]], ["According to the newspaper, there are more jobs.", "Gazetaga ko'ra, ish o'rinlari ko'paygan.", ["Gazetaning yozishicha, ish o'rinlari ko'paydi."]]],
        ],
        [
          [["opinion", "fikr", "💭"], ["to agree", "rozi bo'lmoq", "👍"], ["advantage", "afzallik", "➕"], ["disadvantage", "kamchilik", "➖"], ["on the one hand", "bir tomondan", "↔️"], ["argument", "dalil", "🗣️"]],
          [["In my opinion, it's a good idea.", "Menimcha, bu yaxshi fikr.", ["Mening fikrimcha, bu yaxshi g'oya."], ["In my opinion, it is a good idea."]], ["I completely agree with you.", "Siz bilan to'liq roziman.", ["Sizga butunlay qo'shilaman."]], ["It has advantages and disadvantages.", "Buning afzalliklari ham, kamchiliklari ham bor.", ["Bunda afzallik ham, kamchilik ham bor."]], ["On the one hand, the pay is good, but the rent is high.", "Bir tomondan maosh yaxshi, lekin ijara baland.", ["Bir tomondan maosh yaxshi, ammo ijara qimmat."]]],
        ],
      ],
    },
    // 20. Muzokaralar (C1)
    {
      guide: [
        ["Salary negotiation", "Maosh haqida gaplashganda aniq raqam va dalil keltiring: tajriba, natijalar, bozordagi narx. Britaniyada maosh ko'pincha yillik, soliqdan oldingi summada aytiladi: «£32,000 a year».", [["I'm looking for a salary of around £35,000.", "Taxminan 35 000 funt maosh kutyapman."], ["Would a pay rise from January be possible?", "Yanvardan maoshni oshirish mumkin bo'larmidi?"]]],
        ["Diplomatic language", "C1 darajada talablar yumshatib aytiladi: «We'd be willing to ...» — ...ga tayyor bo'lardik, «I was wondering if ...» — ... mumkinmikan deb o'ylab turgandim. «I'm afraid ...» — afsuski.", [["I was wondering if we could discuss my contract.", "Shartnomam haqida gaplasha olarmikanmiz, deb o'ylab turgandim."], ["I'm afraid that won't be possible.", "Afsuski, buning iloji bo'lmaydi."]]],
      ],
      lessons: [
        [
          [["salary", "maosh", "💷"], ["pay rise", "maosh oshirilishi", "📈"], ["gross", "yalpi", "🧮", ["soliqdan oldingi"]], ["net", "sof", "💵", ["qo'lga tegadigan"]], ["negotiation", "muzokara", "🤝"], ["reasonable", "munosib", "⚖️", ["oqilona"]]],
          [["I'd like to discuss my salary.", "Maoshim haqida gaplashmoqchi edim.", ["Maoshimni muhokama qilmoqchi edim."], ["I would like to discuss my salary."]], ["Given my experience, I think that's reasonable.", "Tajribamni hisobga olsak, menimcha bu munosib.", ["Tajribamni inobatga olsak, menimcha bu oqilona."], ["Given my experience, I think that is reasonable."]], ["What is the net salary?", "Sof maosh qancha?", ["Qo'lga qancha tegadi?"]], ["Would you be willing to review the salary?", "Maoshni qayta ko'rib chiqishga tayyor bo'larmidingiz?", ["Maoshni qayta ko'rib chiqishga tayyormisiz?"]]],
        ],
        [
          [["condition", "shart", "📌"], ["compromise", "murosa", "🫱"], ["probation period", "sinov muddati", "🧪"], ["notice period", "ogohlantirish muddati", "📆"], ["fixed-term", "muddatli", "⏱️"], ["permanent", "doimiy", "♾️", ["muddatsiz"]]],
          [["The contract is fixed-term for one year.", "Shartnoma bir yil muddatga tuzilgan.", ["Shartnoma bir yillik."]], ["How long is the probation period?", "Sinov muddati qancha?", ["Sinov muddati qancha davom etadi?"]], ["I can agree on one condition.", "Bir shart bilan rozi bo'lishim mumkin.", ["Bitta shart bilan roziman."]], ["Let's find a compromise.", "Keling, murosa topaylik.", ["Keling, murosaga kelaylik."], ["Let us find a compromise."]]],
        ],
      ],
    },
    // 21. Huquq va idoralar (C1)
    {
      guide: [
        ["Settlement", "Doimiy yashash huquqi — «Indefinite Leave to Remain» (ILR). Odatda bir necha yil qonuniy yashash, «Life in the UK» testi va ingliz tili talab qilinadi. Qoidalar o'zgarib turadi — gov.uk saytidan tekshiring.", [["I want to apply for indefinite leave to remain.", "Doimiy yashash huquqiga ariza bermoqchiman."], ["What are the requirements?", "Qanday talablar bor?"]]],
        ["Formal vocabulary", "Rasmiy xatlarda oddiy so'zlar o'rniga rasmiylari ishlatiladi: «get» → «obtain», «need» → «require», «help» → «assist». «Please provide ...» — ... taqdim eting.", [["You are required to provide proof of address.", "Manzilingizni tasdiqlovchi hujjat taqdim etishingiz kerak."], ["We are unable to process your application.", "Arizangizni ko'rib chiqa olmaymiz."]]],
      ],
      lessons: [
        [
          [["residence permit", "yashash ruxsatnomasi", "🪪"], ["settlement", "doimiy yashash", "🏡"], ["citizenship", "fuqarolik", "🇬🇧"], ["requirement", "talab", "📋", ["shart"]], ["Home Office", "Ichki ishlar vazirligi", "🏛️"], ["to extend", "uzaytirmoq", "🔁"]],
          [["My visa expires in March.", "Vizamning muddati martda tugaydi.", ["Vizam martda tugaydi."]], ["I need to extend it in time.", "Uni o'z vaqtida uzaytirishim kerak.", ["Uni vaqtida uzaytirishim kerak."]], ["What are the requirements for citizenship?", "Fuqarolik uchun qanday talablar bor?", ["Fuqarolik olish uchun qanday shartlar bor?"]], ["Processing can take several months.", "Ko'rib chiqish bir necha oy davom etishi mumkin."]],
        ],
        [
          [["lawyer", "advokat", "👨‍⚖️", ["huquqshunos"]], ["advice", "maslahat", "💬"], ["rights", "huquqlar", "⚖️"], ["claim", "da'vo", "📑"], ["free of charge", "bepul", "🆓"], ["obligation", "majburiyat", "🔒"]],
          [["I need legal advice.", "Menga huquqiy maslahat kerak.", ["Huquqiy maslahatga muhtojman."]], ["Is there free legal advice nearby?", "Yaqin atrofda bepul huquqiy maslahat bormi?", ["Bu yerda bepul huquqiy maslahat bormi?"]], ["I know my rights and obligations.", "Men huquq va majburiyatlarimni bilaman.", ["Huquq va majburiyatlarimni bilaman."]], ["My lawyer has brought a claim against the employer.", "Advokatim ish beruvchiga qarshi da'vo qo'zg'atdi.", ["Advokatim ish beruvchiga qarshi da'vo arizasi berdi."]]],
        ],
      ],
    },
    // 22. Nozik til (C2)
    {
      guide: [
        ["Idioms", "Inglizlar iboralarni ko'p ishlatadi. «It's not my cup of tea» — bu menga unchalik yoqmaydi. «Break a leg!» — omad! (sahnaga chiqishdan oldin). «Under the weather» — biroz betob. So'zma-so'z tarjima qilmang.", [["I'm feeling a bit under the weather.", "O'zimni biroz betob his qilyapman."], ["It's not my cup of tea.", "Bu menga unchalik yoqmaydi."]]],
        ["Understatement", "Britaniyaliklar fikrni ko'pincha yumshatib aytadi: «not bad» — ancha yaxshi degani, «quite good» — o'rtacha bo'lishi mumkin, «With respect, ...» — ko'pincha qattiq rozi emaslikni bildiradi. Ohangga e'tibor bering.", [["With respect, I disagree.", "Hurmat bilan, men rozi emasman."], ["That's not ideal.", "Bu unchalik yaxshi emas."]]],
      ],
      lessons: [
        [
          [["under the weather", "betob", "🤧"], ["a piece of cake", "juda oson", "🍰", ["hech gap emas"]], ["to call it a day", "ishni yakunlamoq", "🌇"], ["to keep someone posted", "xabardor qilib turmoq", "📡"], ["to put your foot in it", "noo'rin gap qilib qo'ymoq", "🙊"], ["to beat around the bush", "gapni aylantirmoq", "🌀"]],
          [["The test was a piece of cake.", "Imtihon juda oson bo'ldi.", ["Test juda oson edi."]], ["Let's call it a day.", "Bugunga yetarli.", ["Bugunga shu yetadi.", "Ishni shu yerda tugataylik."], ["Let us call it a day."]], ["Please keep me posted.", "Iltimos, meni xabardor qilib turing."], ["Stop beating around the bush.", "Gapni aylantirmang.", ["Gapni aylantirishni bas qiling."]]],
        ],
        [
          [["irony", "kinoya", "😏"], ["tone", "ohang", "🎵"], ["polite", "xushmuomala", "🙂", ["odobli"]], ["direct", "to'g'ridan-to'g'ri", "➡️"], ["to hint", "ishora qilmoq", "👉"], ["sarcastic", "kesatiqli", "🙃"]],
          [["I was being sarcastic.", "Men kesatib gapirdim.", ["Kinoya qildim."]], ["The British are often very polite.", "Britaniyaliklar ko'pincha juda xushmuomala.", ["Inglizlar ko'pincha juda odobli."]], ["You have to read between the lines.", "Satrlar orasini o'qish kerak.", ["Yashirin ma'noni tushunish kerak."]], ["She hinted that she wanted to leave.", "U ketmoqchi ekaniga ishora qildi."]],
        ],
      ],
    },
    // 23. Notiqlik (C2)
    {
      guide: [
        ["Presentations", "Taqdimot tuzilishi: kirish («Today I'd like to talk about ...»), asosiy qism («Firstly ..., secondly ...»), xulosa («To sum up, ...»). Oxirida: «Are there any questions?»", [["Today I'd like to talk about our project.", "Bugun loyihamiz haqida gapirmoqchiman."], ["To sum up, the project was a success.", "Xulosa qilib aytganda, loyiha muvaffaqiyatli bo'ldi."]]],
        ["Debating", "Bahsda fikrni dalil bilan quvvatlang: «The evidence suggests that ...». Qarshi fikrni hurmat bilan rad eting: «That's a fair point; however, ...» — bu asosli fikr, biroq ...", [["That's a fair point.", "Bu asosli fikr."], ["The evidence suggests that costs will fall.", "Dalillar xarajatlar kamayishini ko'rsatmoqda."]]],
      ],
      lessons: [
        [
          [["presentation", "taqdimot", "📊"], ["audience", "tinglovchilar", "👥"], ["slide", "slayd", "🖼️"], ["to sum up", "xulosa qilmoq", "🧾", ["umumlashtirmoq"]], ["to explain", "tushuntirmoq", "🧑‍🏫"], ["key point", "asosiy fikr", "🎯"]],
          [["Today I'd like to present our project.", "Bugun sizga loyihamizni taqdim etmoqchiman.", ["Bugun loyihamizni taqdim etmoqchiman."], ["Today I would like to present our project."]], ["On the next slide you can see the figures.", "Keyingi slaydda raqamlarni ko'rishingiz mumkin.", ["Keyingi slaydda raqamlarni ko'rasiz."]], ["Let me briefly explain this.", "Buni qisqacha tushuntirib beray.", ["Ruxsat bering, buni qisqacha tushuntiray."]], ["To sum up, the project was a success.", "Xulosa qilib aytganda, loyiha muvaffaqiyatli bo'ldi."]],
        ],
        [
          [["debate", "munozara", "🗨️", ["bahs"]], ["objection", "e'tiroz", "✋"], ["to convince", "ishontirmoq", "💪"], ["to refute", "rad etmoq", "🚫"], ["conclusion", "xulosa", "🏁"], ["valid", "asosli", "✔️"]],
          [["That's a valid objection.", "Bu asosli e'tiroz.", [], ["That is a valid objection."]], ["Your arguments have convinced me.", "Dalillaringiz meni ishontirdi.", ["Sizning dalillaringiz meni ishontirdi."]], ["This claim is easy to refute.", "Bu da'voni rad etish oson.", ["Bu fikrni oson rad etsa bo'ladi."]], ["I've come to a different conclusion.", "Men boshqa xulosaga keldim.", [], ["I have come to a different conclusion."]]],
        ],
      ],
    },
  ],
  13,
);
