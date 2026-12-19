// Safar AI — Ingliz tili: qo'shimcha B1–C2 mavzulari (24–31): telefon va onlayn xizmatlar, hamkasblar bilan, xavfsizlik,
// soliq va ijtimoiy yordam, yuqori darajadagi suhbat, hisobot va yozishma, madaniyat va odob, murakkab muhokama.
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const EN_COURSE_C: Unit[] = buildCourse(
  [
    // 24. Telefon va onlayn xizmatlar (B1)
    {
      guide: [
        ["On the phone", "Telefonda o'zingizni «This is ...» bilan tanishtiring («I am ...» emas). Kutib turishni so'rashsa — «Hold on, please» yoki «Could you hold, please?». Kimnidir so'rash: «Could I speak to ..., please?». Eshitilmasa: «Sorry, could you speak up?»", [["Hello, this is Aziz from the warehouse.", "Salom, bu omborxonadan Aziz."], ["Could I speak to the manager, please?", "Menejer bilan gaplashsam bo'ladimi?"]]],
        ["Online forms", "Onlayn arizada odatda «first name» (ism), «surname» (familiya), «date of birth» (tug'ilgan sana) so'raladi. Buyuk Britaniyada sana kun/oy/yil tartibida yoziladi: 05/03/1995 — 5-mart. Davlat xizmatlarini faqat rasmiy gov.uk saytidan oling.", [["Please enter your date of birth.", "Tug'ilgan sanangizni kiriting."], ["I forgot my password.", "Parolimni unutib qo'ydim."]]],
      ],
      lessons: [
        [
          [["to call back", "qayta qo'ng'iroq qilmoq", "📞", ["qayta telefon qilmoq"]], ["to hold on", "kutib turmoq", "⏸️", ["kutmoq"]], ["message", "xabar", "💬"], ["line", "aloqa", "📶", ["liniya"]], ["extension", "ichki raqam", "☎️"], ["to hang up", "go'shakni qo'ymoq", "📴"]],
          [["Could you call me back later?", "Keyinroq menga qayta qo'ng'iroq qila olasizmi?", ["Keyinroq qayta telefon qila olasizmi?"]], ["Hold on, please. I'll put you through.", "Kutib turing, iltimos. Sizni ulayman.", ["Iltimos, kutib turing, sizni ulab qo'yaman."], ["Hold on, please. I will put you through."]], ["Can I leave a message?", "Xabar qoldirsam bo'ladimi?", ["Xabar qoldira olamanmi?"], ["Could I leave a message?"]], ["Sorry, the line is very bad.", "Kechirasiz, aloqa juda yomon.", ["Kechirasiz, aloqa yomon."]], ["Please don't hang up.", "Iltimos, go'shakni qo'ymang.", [], ["Please do not hang up."]]],
        ],
        [
          [["account", "hisob", "👤", ["akkaunt"]], ["password", "parol", "🔑"], ["to log in", "tizimga kirmoq", "🔓", ["kirmoq"]], ["application form", "ariza shakli", "📝", ["ariza"]], ["to upload", "yuklamoq", "⬆️", ["yuklab qo'ymoq"]], ["confirmation", "tasdiq", "✅", ["tasdiqnoma"]]],
          [["I need to create an account first.", "Avval hisob ochishim kerak.", ["Avval akkaunt yaratishim kerak."]], ["I can't log in to my account.", "Hisobimga kira olmayapman.", ["Akkauntimga kira olmayapman."], ["I cannot log in to my account."]], ["Please upload a copy of your passport.", "Iltimos, pasportingiz nusxasini yuklang.", ["Pasportingiz nusxasini yuklang."]], ["Have you received the confirmation email?", "Tasdiq xatini oldingizmi?", ["Tasdiqlash xati keldimi?"]], ["The application form must be completed online.", "Ariza shakli onlayn to'ldirilishi kerak.", ["Arizani onlayn to'ldirish kerak."]]],
        ],
      ],
    },
    // 25. Hamkasblar bilan (B1)
    {
      guide: [
        ["Small talk", "Tanaffusda britaniyaliklar ko'pincha ob-havo, dam olish kunlari va choy haqida gaplashadi. Shaxsiy savollar (maosh, din, yosh) odatda berilmaydi. «Fancy a cuppa?» — choy ichasizmi? (so'zlashuv uslubi).", [["Did you have a good weekend?", "Dam olish kunlari yaxshi o'tdimi?"], ["Lovely weather today, isn't it?", "Bugun ob-havo ajoyib, shunday emasmi?"]]],
        ["going to va will", "Oldindan rejalashtirilgan ish uchun «be going to»: «I'm going to visit my family». Shu zahoti qabul qilingan qaror yoki taklif uchun «will»: «I'll help you». Kelishilgan uchrashuv uchun Present Continuous: «We're meeting at ten».", [["I'm going to take a day off next week.", "Kelasi hafta bir kun dam olmoqchiman."], ["Don't worry, I'll do it.", "Xavotir olmang, men qilaman."]]],
      ],
      lessons: [
        [
          [["break", "tanaffus", "☕"], ["canteen", "oshxona", "🍽️", ["ovqatxona"]], ["weekend", "dam olish kunlari", "🛋️"], ["to chat", "suhbatlashmoq", "🗣️", ["gaplashmoq"]], ["kettle", "choynak", "🫖"], ["to share", "baham ko'rmoq", "🤲", ["bo'lishmoq"]]],
          [["Shall we have a break?", "Tanaffus qilamizmi?", ["Dam olamizmi?"]], ["Did you have a nice weekend?", "Dam olish kunlari yaxshi o'tdimi?", ["Dam olish kunlaringiz yaxshi o'tdimi?"], ["Did you have a good weekend?"]], ["I'll put the kettle on.", "Choynakni qo'yaman.", ["Choy qo'yaman."], ["I will put the kettle on."]], ["Do you want to share some plov with me?", "Men bilan palov baham ko'rasizmi?", ["Palovimdan yeysizmi?"]], ["We usually eat in the canteen.", "Biz odatda oshxonada ovqatlanamiz.", ["Odatda ovqatxonada ovqatlanamiz."]]],
        ],
        [
          [["plan", "reja", "🗺️"], ["shift", "smena", "🔄"], ["to swap", "almashmoq", "🔁", ["almashtirmoq"]], ["next week", "kelasi hafta", "📅", ["keyingi hafta"]], ["day off", "dam olish kuni", "🌴", ["bo'sh kun"]], ["to organise", "tashkil qilmoq", "🗂️", ["uyushtirmoq"]]],
          [["What are you going to do this weekend?", "Shu dam olish kunlari nima qilmoqchisiz?", ["Dam olish kunlari nima qilasiz?"]], ["Could we swap shifts on Friday?", "Juma kuni smenalarni almashsak bo'ladimi?", ["Jumada smenalarimizni almashtira olamizmi?"], ["Can we swap shifts on Friday?"]], ["I'm going to take a day off next week.", "Kelasi hafta bir kun dam olmoqchiman.", ["Keyingi hafta bir kunlik dam olaman."], ["I am going to take a day off next week."]], ["We're organising a farewell party for Tom.", "Tom uchun xayrlashuv kechasini tashkil qilyapmiz.", ["Tomni kuzatish uchun kecha uyushtiryapmiz."], ["We are organising a farewell party for Tom."]], ["Don't worry, I'll help you.", "Xavotir olmang, sizga yordam beraman.", ["Tashvishlanmang, yordam beraman."], ["Do not worry, I will help you."]]],
        ],
      ],
    },
    // 26. Xavfsizlik va qoidalar (B2)
    {
      guide: [
        ["must, have to, mustn't", "«must» va «have to» — majburiyat: «You must wear a helmet». Lekin «mustn't» — taqiq (mumkin emas), «don't have to» esa — shart emas. «You mustn't smoke here» — bu yerda chekish mumkin emas; «You don't have to come» — kelishingiz shart emas.", [["You must wear gloves at all times.", "Doim qo'lqop kiyishingiz shart."], ["You mustn't use your phone while driving.", "Haydayotganda telefondan foydalanish mumkin emas."]]],
        ["Passive in reports", "Hodisa hisobotida majhul nisbat ko'p ishlatiladi: «The worker was injured» — ishchi jarohatlandi; «The area has been closed» — hudud yopildi. Buyuk Britaniyada jiddiy ish hodisalari qonun bo'yicha qayd etilishi kerak — har bir hodisani rahbaringizga xabar qiling.", [["The accident was reported immediately.", "Hodisa haqida darhol xabar berildi."], ["Nobody was seriously injured.", "Hech kim jiddiy jarohatlanmadi."]]],
      ],
      lessons: [
        [
          [["helmet", "kaska", "⛑️", ["dubulg'a"]], ["gloves", "qo'lqop", "🧤"], ["fire exit", "favqulodda chiqish", "🚪", ["yong'in chiqish yo'li"]], ["hazard", "xavf", "☣️", ["xatar"]], ["to wear", "kiymoq", "👕"], ["sign", "belgi", "🪧", ["ogohlantirish belgisi"]]],
          [["You must wear a helmet on site.", "Qurilish maydonida kaska kiyishingiz shart.", ["Obyektda kaska kiyish majburiy."]], ["You mustn't block the fire exit.", "Favqulodda chiqish yo'lini to'sish mumkin emas.", ["Yong'in chiqish yo'lini to'smang."], ["You must not block the fire exit."]], ["You don't have to wear gloves in the office.", "Ofisda qo'lqop kiyishingiz shart emas.", ["Idorada qo'lqop kiyish shart emas."], ["You do not have to wear gloves in the office."]], ["Please read the safety signs carefully.", "Iltimos, xavfsizlik belgilarini diqqat bilan o'qing.", ["Xavfsizlik belgilarini diqqat bilan o'qing."]], ["This chemical is a serious hazard.", "Bu kimyoviy modda jiddiy xavf tug'diradi.", ["Bu kimyoviy modda juda xavfli."]]],
        ],
        [
          [["incident", "hodisa", "📋", ["voqea"]], ["witness", "guvoh", "👀"], ["to slip", "sirpanib ketmoq", "🧊", ["toyib ketmoq"]], ["to injure", "jarohatlamoq", "🩼"], ["damage", "zarar", "💥", ["shikast"]], ["report", "hisobot", "📑", ["bayonnoma"]]],
          [["The worker was injured when he slipped on the wet floor.", "Ishchi ho'l polda sirpanib ketib, jarohat oldi.", ["Ishchi ho'l polda toyib ketib jarohatlandi."]], ["The incident was reported to the manager.", "Hodisa haqida menejerga xabar berildi.", ["Voqea menejerga ma'lum qilindi."]], ["Were there any witnesses?", "Guvohlar bormidi?", ["Guvoh bo'lganmi?"]], ["The machine was badly damaged.", "Uskuna qattiq shikastlandi.", ["Mashina jiddiy shikastlandi."]], ["I need to fill in an incident report.", "Hodisa hisobotini to'ldirishim kerak.", ["Hodisa bayonnomasini to'ldirishim kerak."]]],
        ],
      ],
    },
    // 27. Soliq va ijtimoiy yordam (B2)
    {
      guide: [
        ["Tax basics", "Buyuk Britaniyada soliq idorasi — HMRC. Ishlasangiz, sizga National Insurance raqami kerak. Ish beruvchi soliqni odatda ish haqidan o'zi ushlaydi (PAYE). Soliq yili 6-apreldan keyingi yil 5-aprelgacha. Yil oxirida P60 hujjatini olasiz — uni saqlang. Aniq stavkalarni gov.uk saytidan tekshiring.", [["What is my tax code?", "Mening soliq kodim qanday?"], ["I think I've paid too much tax.", "Menimcha, ortiqcha soliq to'lab qo'ydim."]]],
        ["Conditionals", "Real shart (1-tur): «If you work more hours, you will pay more tax». Tasavvuriy shart (2-tur): «If I earned more, I would pay more tax» — ko'proq topganimda, ko'proq soliq to'lardim. Nafaqa olish huquqi viza turiga bog'liq — ariza berishdan oldin tekshiring.", [["If you lose your job, you can apply for benefits.", "Ishingizni yo'qotsangiz, nafaqaga ariza bera olasiz."], ["If I were you, I would ask for advice.", "Sizning o'rningizda bo'lganimda, maslahat so'rardim."]]],
      ],
      lessons: [
        [
          [["tax", "soliq", "🏛️"], ["income", "daromad", "💰"], ["tax return", "soliq deklaratsiyasi", "📄", ["deklaratsiya"]], ["refund", "qaytarib berilgan pul", "💸", ["qaytarish", "pulni qaytarish"]], ["self-employed", "o'zini o'zi band qilgan", "🧑‍🔧", ["yakka tartibdagi tadbirkor"]], ["deduction", "ushlab qolinadigan summa", "➖", ["chegirma"]]],
          [["How much tax do I have to pay?", "Qancha soliq to'lashim kerak?"], ["If you're self-employed, you must submit a tax return.", "O'zingizni o'zingiz band qilgan bo'lsangiz, soliq deklaratsiyasini topshirishingiz shart.", ["Yakka tadbirkor bo'lsangiz, deklaratsiya topshirishingiz kerak."], ["If you are self-employed, you must submit a tax return."]], ["I think I'm entitled to a tax refund.", "Menimcha, menga soliq qaytarilishi kerak.", ["Menimcha, soliqni qaytarib olishga haqqim bor."], ["I think I am entitled to a tax refund."]], ["There are several deductions on my payslip.", "Ish haqi varaqamda bir nechta ushlanma bor.", ["Ish haqi varaqamda bir necha chegirma bor."]], ["My income was lower this year.", "Bu yil daromadim kamroq bo'ldi.", ["Bu yil daromadim pastroq edi."]]],
        ],
        [
          [["benefits", "nafaqa", "🤝", ["ijtimoiy yordam"]], ["to apply for", "ariza bermoq", "🖊️", ["ariza topshirmoq"]], ["to be entitled to", "haqqi bo'lmoq", "⚖️", ["huquqiga ega bo'lmoq"]], ["unemployed", "ishsiz", "🪑"], ["maternity leave", "homiladorlik ta'tili", "🤱", ["tug'ruq ta'tili"]], ["pension", "pensiya", "👴"]],
          [["Am I entitled to any benefits?", "Biror nafaqa olishga haqqim bormi?", ["Menga biror ijtimoiy yordam bormi?"]], ["If I lost my job, would I get any support?", "Ishimni yo'qotsam, biror yordam olarmidim?", ["Ishsiz qolsam, menga yordam berilarmidi?"]], ["She's on maternity leave until March.", "U martgacha homiladorlik ta'tilida.", ["U martgacha tug'ruq ta'tilida."], ["She is on maternity leave until March."]], ["You can apply for it online.", "Unga onlayn ariza berishingiz mumkin.", ["Onlayn ariza topshirsangiz bo'ladi."]], ["My employer pays into my pension.", "Ish beruvchim pensiyamga pul o'tkazadi.", ["Ish beruvchi pensiya jamg'armamga badal to'laydi."]]],
        ],
      ],
    },
    // 28. Yuqori darajadagi suhbat (C1)
    {
      guide: [
        ["Talking about experience", "Ish suhbatida tajribani Present Perfect bilan ayting: «I have worked in logistics for five years». Yutuqni aniq natija bilan ko'rsating: «I was responsible for ...», «I managed to ...». Javobni tuzilmali bering: vaziyat, vazifa, harakat, natija.", [["I have been working in construction since 2018.", "2018-yildan beri qurilishda ishlayman."], ["I was responsible for a team of ten people.", "O'n kishilik jamoaga mas'ul edim."]]],
        ["Buying time", "Qiyin savolga darhol javob bermasangiz ham bo'ladi: «That's a good question», «Let me think about that for a moment». Kamchilik haqida so'rashsa, uni qanday tuzatayotganingizni ayting: «I'm working on ...».", [["That's an interesting question.", "Bu qiziq savol."], ["Let me think about that for a moment.", "Bir oz o'ylab ko'ray."]]],
      ],
      lessons: [
        [
          [["background", "tajriba va ma'lumot", "📚", ["kelib chiqish", "o'tmish tajriba"]], ["achievement", "yutuq", "🏆"], ["to be responsible for", "mas'ul bo'lmoq", "🧭", ["javobgar bo'lmoq"]], ["strength", "kuchli tomon", "💪"], ["reliable", "ishonchli", "🤝"], ["to manage", "boshqarmoq", "📈", ["rahbarlik qilmoq"]]],
          [["Could you tell us a bit about your background?", "O'zingiz va tajribangiz haqida bir oz gapirib bera olasizmi?", ["Tajribangiz haqida qisqacha aytib bering."], ["Can you tell us a bit about your background?"]], ["I've been working in logistics for six years.", "Olti yildan beri logistikada ishlayman.", ["Logistikada olti yildan beri ishlayapman."], ["I have been working in logistics for six years."]], ["I was responsible for training new staff.", "Yangi xodimlarni o'qitishga mas'ul edim.", ["Yangi xodimlarni o'rgatish menga yuklatilgan edi."]], ["My greatest achievement was reducing delivery times.", "Eng katta yutug'im yetkazib berish vaqtini qisqartirish bo'ldi.", ["Eng katta yutug'im — yetkazib berish muddatini qisqartirganim."]], ["I would describe myself as reliable and hard-working.", "O'zimni ishonchli va mehnatkash deb bilaman.", ["Men ishonchli va mehnatkash odamman."]]],
        ],
        [
          [["weakness", "zaif tomon", "🪫", ["kamchilik"]], ["challenge", "qiyinchilik", "🧗", ["sinov"]], ["to handle", "uddalamoq", "🛠️", ["hal qilmoq", "eplamoq"]], ["pressure", "bosim", "🗜️"], ["gap", "uzilish", "⏳", ["tanaffus"]], ["to overcome", "yengib o'tmoq", "🏔️", ["bartaraf etmoq"]]],
          [["How do you handle pressure?", "Bosim ostida qanday ishlaysiz?", ["Bosimni qanday uddalaysiz?"]], ["What would you say is your main weakness?", "Asosiy zaif tomoningiz nima deb aytardingiz?", ["Sizningcha, asosiy kamchiligingiz nima?"]], ["That's a good question; let me think for a moment.", "Yaxshi savol, bir oz o'ylab olay.", ["Yaxshi savol, ruxsat bering, bir oz o'ylay."], ["That is a good question; let me think for a moment."]], ["Could you explain the gap in your CV?", "Rezyumengizdagi uzilishni tushuntirib bera olasizmi?", ["Tarjimai holingizdagi tanaffusni izohlab bering."]], ["It was a challenge, but I managed to overcome it.", "Bu qiyin edi, lekin uni yengib o'tdim.", ["Bu sinov edi, ammo uni yenga oldim."]]],
        ],
      ],
    },
    // 29. Hisobot va yozishma (C1)
    {
      guide: [
        ["Formal letters", "Rasmiy xat: ismni bilsangiz «Dear Mr Smith» va oxirida «Yours sincerely»; bilmasangiz «Dear Sir or Madam» va «Yours faithfully». Qisqartmalar («I'm», «don't») ishlatilmaydi. Maqsadni birinchi gapda ayting: «I am writing to ...».", [["I am writing to enquire about the position.", "Lavozim haqida so'rash uchun yozyapman."], ["I look forward to hearing from you.", "Javobingizni kutib qolaman."]]],
        ["Report language", "Hisobotda shaxssiz va ehtiyotkor iboralar ishlatiladi: «It was found that ...» — ma'lum bo'ldiki; «It is recommended that ...» — tavsiya etiladi; «According to the data, ...» — ma'lumotlarga ko'ra.", [["It is recommended that the schedule be changed.", "Jadvalni o'zgartirish tavsiya etiladi."], ["According to the data, sales have increased.", "Ma'lumotlarga ko'ra, sotuvlar oshgan."]]],
      ],
      lessons: [
        [
          [["findings", "natijalar", "🔍", ["topilmalar"]], ["data", "ma'lumotlar", "📊"], ["to recommend", "tavsiya qilmoq", "👍", ["tavsiya etmoq"]], ["summary", "qisqacha bayon", "🧾", ["xulosa", "qisqa mazmun"]], ["increase", "o'sish", "📈", ["oshish"]], ["significant", "sezilarli", "❗", ["muhim"]]],
          [["The purpose of this report is to assess staff safety.", "Ushbu hisobotning maqsadi — xodimlar xavfsizligini baholash.", ["Bu hisobot xodimlar xavfsizligini baholash uchun yozilgan."]], ["According to the data, absences have increased.", "Ma'lumotlarga ko'ra, ishga kelmaslik holatlari ko'paygan.", ["Ma'lumotlarga ko'ra, ishga chiqmaslik oshgan."]], ["It was found that most accidents happen at night.", "Hodisalarning aksariyati tunda sodir bo'lishi aniqlandi.", ["Ko'p baxtsiz hodisalar kechasi yuz berishi ma'lum bo'ldi."]], ["There has been a significant increase in costs.", "Xarajatlar sezilarli darajada oshdi.", ["Xarajatlarda sezilarli o'sish kuzatildi."]], ["It is recommended that extra training be provided.", "Qo'shimcha o'qitish o'tkazish tavsiya etiladi.", ["Qo'shimcha mashg'ulot tashkil etish tavsiya qilinadi."], ["It is recommended that extra training is provided."]]],
        ],
        [
          [["to enquire", "so'rab bilmoq", "❓", ["surishtirmoq"]], ["enclosed", "ilova qilingan", "📎", ["ilovada"]], ["complaint", "shikoyat", "😤"], ["regarding", "yuzasidan", "🔗", ["haqida", "bo'yicha"]], ["to apologise", "uzr so'ramoq", "🙏"], ["sincerely", "hurmat bilan", "✍️", ["chin dildan"]]],
          [["I am writing to enquire about my visa application.", "Viza arizam haqida so'rash uchun yozyapman.", ["Viza arizam yuzasidan ma'lumot olish uchun murojaat qilyapman."]], ["Please find enclosed a copy of my contract.", "Shartnomamning nusxasi ilova qilingan.", ["Ilovada shartnomam nusxasini topasiz."]], ["I wish to make a formal complaint regarding my wages.", "Ish haqim yuzasidan rasmiy shikoyat qilmoqchiman.", ["Maoshim bo'yicha rasmiy shikoyat bermoqchiman."]], ["We apologise for any inconvenience caused.", "Yuzaga kelgan noqulayliklar uchun uzr so'raymiz.", ["Noqulaylik uchun uzr so'raymiz."]], ["I look forward to hearing from you.", "Javobingizni kutib qolaman.", ["Javobingizni kutaman."]]],
        ],
      ],
    },
    // 30. Madaniyat va odob (C2)
    {
      guide: [
        ["British understatement", "Britaniyaliklar fikrni yumshatib aytadi: «not bad» ko'pincha «juda yaxshi», «a bit disappointing» esa «juda yomon» degani bo'lishi mumkin. «With respect, ...» deb boshlangan gap — odatda keskin e'tiroz. Ohangga va vaziyatga e'tibor bering.", [["That's not bad at all.", "Bu juda yaxshi."], ["With respect, I don't quite agree.", "Hurmat bilan, unchalik qo'shilmayman."]]],
        ["Softening and tact", "Nozik vaziyatda gapni yumshating: «I was wondering if ...», «I'm afraid ...», «It might be better to ...». Navbatda turish (queue) va «sorry», «thank you»ni tez-tez aytish — muhim odob qoidasi.", [["I'm afraid I can't make it.", "Afsuski, kela olmayman."], ["I was wondering if you could help me.", "Menga yordam bera olarmikansiz, deb o'ylagandim."]]],
      ],
      lessons: [
        [
          [["custom", "urf-odat", "🎎", ["odat"]], ["etiquette", "odob qoidalari", "🎩", ["odob-axloq"]], ["to queue", "navbatda turmoq", "🧍", ["navbat kutmoq"]], ["punctual", "vaqtga aniq", "⏱️", ["o'z vaqtida keladigan"]], ["to take offence", "xafa bo'lmoq", "😠", ["ranjimoq"]], ["understatement", "yumshatib aytish", "🤏", ["kamaytirib aytish"]]],
          [["It's considered rude to jump the queue.", "Navbatsiz o'tish qo'pollik hisoblanadi.", ["Navbatni buzish odobsizlik sanaladi."], ["It is considered rude to jump the queue."]], ["People here tend to be very punctual.", "Bu yerda odamlar odatda vaqtga juda aniq.", ["Bu yerdagilar odatda vaqtga qattiq rioya qiladi."]], ["When he said it was 'not bad', he meant it was excellent.", "U «yomon emas» deganda, a'lo degani edi.", ["«Yomon emas» deganda, u juda yaxshi demoqchi edi."]], ["I hope you didn't take offence.", "Umid qilamanki, xafa bo'lmadingiz.", ["Ranjimagan bo'lsangiz kerak."], ["I hope you did not take offence."]], ["British etiquette can be hard to grasp at first.", "Britan odob qoidalarini avvaliga tushunish qiyin bo'lishi mumkin.", ["Avvaliga ingliz odobini anglash qiyin bo'lishi mumkin."]]],
        ],
        [
          [["awkward", "noqulay", "😬", ["o'ng'aysiz"]], ["tactful", "nazokatli", "🕊️", ["ehtiyotkor"]], ["to turn down", "rad etmoq", "🙅", ["ko'nmaslik"]], ["to tread carefully", "ehtiyot bo'lmoq", "👣", ["ehtiyotkorlik bilan harakat qilmoq"]], ["misunderstanding", "tushunmovchilik", "🤷"], ["to smooth things over", "vaziyatni yumshatmoq", "🧈", ["kelishtirib qo'ymoq"]]],
          [["I'm afraid I'll have to turn down your invitation.", "Afsuski, taklifingizni rad etishga majburman.", ["Afsuski, taklifingizni qabul qila olmayman."], ["I am afraid I will have to turn down your invitation."]], ["There seems to have been a misunderstanding.", "Aftidan, tushunmovchilik bo'lgan.", ["Shekilli, tushunmovchilik yuz bergan."]], ["It was a rather awkward situation.", "Bu ancha noqulay vaziyat edi.", ["Vaziyat ancha o'ng'aysiz edi."]], ["You'll need to tread carefully with this client.", "Bu mijoz bilan ehtiyot bo'lishingiz kerak.", ["Bu mijozga ehtiyotkorlik bilan yondashing."], ["You will need to tread carefully with this client."]], ["She managed to smooth things over with the manager.", "U menejer bilan vaziyatni yumshatishga muvaffaq bo'ldi.", ["U menejer bilan o'rtadagi gapni kelishtirib qo'ydi."]]],
        ],
      ],
    },
    // 31. Murakkab muhokama (C2)
    {
      guide: [
        ["Hedging and conceding", "C2 darajada fikrni ehtiyotkor va nozik ifodalang: «It could be argued that ...» — aytish mumkinki; «Admittedly, ...» — tan olish kerak; «Be that as it may, ...» — shunday bo'lsa-da. Bu iboralar raqibning fikrini tan olib, o'z fikringizni kuchaytiradi.", [["Admittedly, the plan has some flaws.", "Tan olish kerak, rejaning ba'zi kamchiliklari bor."], ["Be that as it may, we must act now.", "Shunday bo'lsa-da, hozir harakat qilishimiz kerak."]]],
        ["Inversion for emphasis", "Rasmiy nutqda urg'u uchun inversiya ishlatiladi: «Not only did costs rise, but quality also fell» — nafaqat xarajatlar oshdi, balki sifat ham pasaydi. «Under no circumstances should ...» — hech qanday holatda ... kerak emas.", [["Not only is it cheaper, but it is also safer.", "U nafaqat arzonroq, balki xavfsizroq ham."], ["Under no circumstances should this be ignored.", "Bunga hech qanday holatda e'tiborsiz qaralmasligi kerak."]]],
      ],
      lessons: [
        [
          [["evidence", "dalil", "🔎", ["isbot"]], ["claim", "da'vo", "📢"], ["to undermine", "zaiflashtirmoq", "🪓", ["putur yetkazmoq"]], ["to back up", "asoslamoq", "🧱", ["quvvatlamoq"]], ["flawed", "nuqsonli", "🧩", ["kamchilikli"]], ["admittedly", "tan olish kerakki", "🙌", ["rostini aytganda"]]],
          [["There is little evidence to back up this claim.", "Bu da'voni quvvatlaydigan dalil kam.", ["Bu da'voni asoslovchi dalillar oz."]], ["It could be argued that the policy is unfair.", "Bu siyosatni adolatsiz deb aytish mumkin.", ["Siyosat adolatsiz, degan fikr ham bor."]], ["Admittedly, the data is somewhat limited.", "Tan olish kerakki, ma'lumotlar biroz cheklangan.", ["Rostini aytganda, ma'lumotlar ancha cheklangan."], ["Admittedly, the data are somewhat limited."]], ["This flawed argument undermines the whole report.", "Bu nuqsonli dalil butun hisobotga putur yetkazadi.", ["Bu kamchilikli dalil butun hisobotni zaiflashtiradi."]], ["Not only did wages fall, but prices also rose.", "Nafaqat ish haqi kamaydi, balki narxlar ham oshdi.", ["Ish haqi kamaydi, buning ustiga narxlar ham ko'tarildi."]]],
        ],
        [
          [["on balance", "hamma narsani hisobga olganda", "⚖️", ["umuman olganda"]], ["to weigh up", "o'lchab ko'rmoq", "🧮", ["chamalab ko'rmoq"]], ["outcome", "natija", "🎯", ["oqibat"]], ["compelling", "ishonarli", "🧲", ["asosli"]], ["nuance", "nozik jihat", "🎨", ["nozik farq"]], ["to draw a conclusion", "xulosa chiqarmoq", "🏁"]],
          [["On balance, the benefits outweigh the risks.", "Hamma narsani hisobga olganda, foydasi xavfidan ko'proq.", ["Umuman olganda, foyda xavfdan ustun."]], ["We need to weigh up all the options before deciding.", "Qaror qilishdan oldin barcha variantlarni o'lchab ko'rishimiz kerak.", ["Qaror qabul qilishdan avval hamma imkoniyatlarni chamalashimiz kerak."]], ["She made a compelling case for change.", "U o'zgarish zarurligini ishonarli asoslab berdi.", ["U o'zgarish tarafdori sifatida ishonarli dalil keltirdi."]], ["It is too early to draw any firm conclusions.", "Qat'iy xulosa chiqarishga hali erta.", ["Aniq xulosaga kelishga hali vaqt erta."]], ["The issue is more nuanced than it first appears.", "Masala dastlab ko'ringanidan ko'ra nozikroq.", ["Bu masala birinchi qarashdagidan murakkabroq."]]],
        ],
      ],
    },
  ],
  23,
);
