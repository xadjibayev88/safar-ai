// Safar AI — Rus tili: qo'shimcha B1–C2 mavzulari (24–31): telefon va onlayn xizmatlar, hamkasblar bilan, xavfsizlik,
// soliq va ijtimoiy yordam, yuqori darajadagi suhbat, hisobot va yozishma, madaniyat va odob, murakkab muhokama.
// «ё» bor gaplarda «е» bilan yozilgan variant ham qabul qilinadi (frAlt).
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const RU_COURSE_C: Unit[] = buildCourse(
  [
    // 24. Telefon va onlayn xizmatlar (B1)
    {
      guide: [
        ["По телефону", "Telefonda o'zingizni tanishtiring: «Здравствуйте, это ... (ism)». Tushunmasangiz: «Повторите, пожалуйста, помедленнее» — iltimos, sekinroq takrorlang. Ulashni so'rash: «Соедините меня, пожалуйста, с ...». Tugatishda: «Спасибо, до свидания».", [["Здравствуйте, это Алишер из склада.", "Assalomu alaykum, bu ombordan Alisher."], ["Повторите, пожалуйста, помедленнее.", "Iltimos, sekinroq takrorlang."]]],
        ["Госуслуги и онлайн-заявки", "Rossiyada ko'p davlat xizmatlari «Госуслуги» portali orqali onlayn qilinadi: ro'yxatdan o'tish, ariza berish, navbatga yozilish. Kod SMS orqali keladi — «код подтверждения». Kodni hech kimga aytmang. Aniq tartibni rasmiy saytda tekshirib ko'ring.", [["Мне пришёл код подтверждения.", "Menga tasdiqlash kodi keldi."], ["Как записаться на приём онлайн?", "Qabulga onlayn qanday yozilsa bo'ladi?"]]],
      ],
      lessons: [
        [
          [["звонить", "qo'ng'iroq qilmoq", "📞", ["telefon qilmoq"]], ["трубка", "go'shak", "☎️"], ["перезвонить", "qayta qo'ng'iroq qilmoq", "🔁"], ["номер телефона", "telefon raqami", "🔢"], ["сообщение", "xabar", "💬"], ["связь", "aloqa", "📶"]],
          [["Здравствуйте, это Алишер из склада.", "Assalomu alaykum, bu ombordan Alisher.", ["Salom, bu ombordan Alisher."]], ["Повторите, пожалуйста, помедленнее.", "Iltimos, sekinroq takrorlang.", ["Sekinroq takrorlang, iltimos."]], ["Я перезвоню вам через десять минут.", "O'n daqiqadan keyin sizga qayta qo'ng'iroq qilaman.", ["O'n daqiqadan so'ng qayta qo'ng'iroq qilaman."]], ["Плохая связь, я вас не слышу.", "Aloqa yomon, sizni eshitmayapman.", ["Aloqa yomon, eshitmayapman."]], ["Оставьте, пожалуйста, сообщение.", "Iltimos, xabar qoldiring.", ["Xabar qoldiring, iltimos."]]],
        ],
        [
          [["заявка", "ariza", "📝", ["so'rov"]], ["личный кабинет", "shaxsiy kabinet", "👤"], ["пароль", "parol", "🔑"], ["код подтверждения", "tasdiqlash kodi", "🔐"], ["загрузить", "yuklamoq", "⬆️"], ["запись", "navbatga yozilish", "📅", ["yozilish"]]],
          [["Мне пришёл код подтверждения.", "Menga tasdiqlash kodi keldi.", ["Tasdiqlash kodi keldi."], ["Мне пришел код подтверждения."]], ["Я забыл пароль от личного кабинета.", "Shaxsiy kabinet parolini unutdim.", ["Shaxsiy kabinetning parolini unutib qo'ydim."], ["Я забыла пароль от личного кабинета."]], ["Нужно загрузить скан паспорта.", "Pasport skanini yuklash kerak.", ["Pasportning skanini yuklash kerak."]], ["Как записаться на приём онлайн?", "Qabulga onlayn qanday yozilsa bo'ladi?", ["Qabulga onlayn qanday yozilaman?"], ["Как записаться на прием онлайн?"]], ["Моя заявка уже отправлена.", "Arizam allaqachon yuborildi.", ["Mening arizam yuborilgan."]]],
        ],
      ],
    },
    // 25. Hamkasblar bilan (B1)
    {
      guide: [
        ["Давай ...", "Taklif qilish uchun «Давай(те) + fe'l» ishlating: «Давай пообедаем вместе» — keling, birga tushlik qilaylik. Yaqin hamkasbga «ты», notanish yoki kattaroq kishiga «вы» deng. Kim «давай на ты» desa, «sen»ga o'tish mumkin.", [["Давай пообедаем вместе.", "Keling, birga tushlik qilaylik."], ["Давайте перейдём на ты.", "Keling, «sen»ga o'taylik."]]],
        ["Собираюсь + fe'l", "Reja haqida: «Я собираюсь ...» — ... qilmoqchiman, niyatim bor. «Я планирую ...» — rejalashtiryapman. Kelasi zamon: «буду + noaniq fe'l» (буду работать) yoki tugallangan fe'l (сделаю).", [["Я собираюсь в отпуск летом.", "Yozda ta'tilga chiqmoqchiman."], ["Завтра я буду работать в ночную смену.", "Ertaga tungi smenada ishlayman."]]],
      ],
      lessons: [
        [
          [["перерыв", "tanaffus", "☕"], ["обед", "tushlik", "🍲"], ["выходные", "dam olish kunlari", "🏖️"], ["болтать", "gaplashmoq", "🗣️", ["suhbatlashmoq"]], ["новости", "yangiliklar", "📰"], ["вместе", "birga", "🤝"]],
          [["Давай пообедаем вместе.", "Keling, birga tushlik qilaylik.", ["Kel, birga tushlik qilamiz."]], ["Как прошли выходные?", "Dam olish kunlari qanday o'tdi?", ["Dam olish kunlaringiz qanday o'tdi?"]], ["У нас перерыв пятнадцать минут.", "Bizda o'n besh daqiqalik tanaffus bor.", ["Tanaffusimiz o'n besh daqiqa."]], ["Что нового?", "Nima yangiliklar?", ["Qanday yangiliklar bor?"]], ["Давайте перейдём на ты.", "Keling, «sen»ga o'taylik.", ["Keling, senlashaylik."], ["Давайте перейдем на ты."]]],
        ],
        [
          [["план", "reja", "🗺️"], ["собираться", "niyat qilmoq", "🎯", ["... qilmoqchi bo'lmoq"]], ["смена", "smena", "🔄"], ["график", "jadval", "📆", ["ish jadvali"]], ["поменяться", "almashmoq", "🔀"], ["договориться", "kelishmoq", "🤜"]],
          [["Я собираюсь в отпуск летом.", "Yozda ta'tilga chiqmoqchiman.", ["Yozda ta'tilga bormoqchiman."]], ["Можно поменяться со мной сменой?", "Men bilan smena almashsangiz bo'ladimi?", ["Men bilan smenani almashsa bo'ladimi?"]], ["Завтра я буду работать в ночную смену.", "Ertaga tungi smenada ishlayman.", ["Ertaga tungi smenada ishlayman-da."]], ["Мы договорились встретиться в шесть.", "Soat oltida uchrashishga kelishdik.", ["Oltida uchrashishga kelishib oldik."]], ["Какие у тебя планы на вечер?", "Kechqurunga qanday rejalaring bor?", ["Kechga nima rejang bor?"]]],
        ],
      ],
    },
    // 26. Xavfsizlik va qoidalar (B2)
    {
      guide: [
        ["Запрещается / необходимо", "Ko'rsatmalarda rasmiy shakllar ishlatiladi: «Запрещается курить» — chekish taqiqlanadi, «Необходимо надевать каску» — kaska kiyish shart, «Следует ...» — ... lozim. Ular ortidan doim noaniq fe'l (инфинитив) keladi.", [["На территории запрещается курить.", "Hududda chekish taqiqlanadi."], ["Необходимо надевать каску.", "Kaska kiyish shart."]]],
        ["Если бы ...", "Shart mayli: «Если бы + o'tgan zamon ..., (то) + o'tgan zamon + бы». «Если бы он надел перчатки, он бы не поранился» — agar qo'lqop kiyganida, jarohatlanmagan bo'lardi. Hodisa hisobotida majhul shakl ham ko'p: «был повреждён» — shikastlangan.", [["Если бы он надел перчатки, он бы не поранился.", "Agar qo'lqop kiyganida, jarohatlanmagan bo'lardi."], ["Кабель был повреждён.", "Kabel shikastlangan edi."]]],
      ],
      lessons: [
        [
          [["инструкция", "yo'riqnoma", "📘", ["ko'rsatma"]], ["каска", "kaska", "⛑️"], ["перчатки", "qo'lqop", "🧤"], ["запрещается", "taqiqlanadi", "🚫", ["man etiladi"]], ["огнетушитель", "o't o'chirgich", "🧯"], ["аварийный выход", "favqulodda chiqish", "🚪", ["zaxira chiqish"]]],
          [["На территории запрещается курить.", "Hududda chekish taqiqlanadi.", ["Hududda chekish man etiladi."]], ["Необходимо надевать каску.", "Kaska kiyish shart.", ["Kaskani kiyish majburiy."]], ["Где находится аварийный выход?", "Favqulodda chiqish qayerda?", ["Zaxira chiqish qayerda joylashgan?"]], ["Перед работой нужно пройти инструктаж.", "Ishdan oldin yo'riqnomadan o'tish kerak.", ["Ish boshlashdan oldin instruktajdan o'tish kerak."]], ["Без перчаток к станку не подходите.", "Qo'lqopsiz stanokka yaqinlashmang.", ["Qo'lqop kiymasdan stanokka yaqinlashmang."]]],
        ],
        [
          [["происшествие", "hodisa", "🚨", ["voqea"]], ["свидетель", "guvoh", "👀"], ["пострадавший", "jabrlanuvchi", "🤕"], ["причина", "sabab", "❓"], ["повреждён", "shikastlangan", "💥", ["buzilgan"]], ["отчёт", "hisobot", "📄"]],
          [["Если бы он надел перчатки, он бы не поранился.", "Agar qo'lqop kiyganida, jarohatlanmagan bo'lardi.", ["Qo'lqop kiyganida, jarohat olmagan bo'lardi."]], ["Кабель был повреждён.", "Kabel shikastlangan edi.", ["Kabel buzilgan edi."], ["Кабель был поврежден."]], ["Я был свидетелем происшествия.", "Men hodisaning guvohi bo'ldim.", ["Hodisaga guvoh bo'ldim."], ["Я была свидетелем происшествия."]], ["Причина аварии пока не установлена.", "Avariya sababi hali aniqlanmagan.", ["Avariyaning sababi hozircha aniqlanmadi."]], ["Пострадавшему сразу оказали помощь.", "Jabrlanuvchiga darhol yordam ko'rsatildi.", ["Jabrlanganga darhol yordam berildi."]]],
        ],
      ],
    },
    // 27. Soliq va ijtimoiy yordam (B2)
    {
      guide: [
        ["Налоги", "Ish haqidan daromad solig'i — «НДФЛ» olinadi; ko'pincha uni ish beruvchi o'zi ushlab qoladi. Soliq raqami — «ИНН», pensiya hisobi raqami — «СНИЛС». Patent bilan ishlasangiz, patent uchun to'lov ham soliq hisoblanadi. Stavka va imtiyozlar o'zgarib turadi, soliq xizmati (ФНС) saytida tekshirib ko'ring.", [["Как получить ИНН?", "INN qanday olinadi?"], ["Налог удерживает работодатель.", "Soliqni ish beruvchi ushlab qoladi."]]],
        ["Чтобы + noaniq fe'l", "Maqsadni bildirish: «чтобы + инфинитив» (egasi bir xil bo'lsa) — «Чтобы получить вычет, нужно подать декларацию». Egasi boshqa bo'lsa, «чтобы + o'tgan zamon»: «Я хочу, чтобы мне вернули налог».", [["Чтобы получить вычет, нужно подать декларацию.", "Chegirma olish uchun deklaratsiya topshirish kerak."], ["Я хочу, чтобы мне вернули налог.", "Soliqni menga qaytarishlarini xohlayman."]]],
      ],
      lessons: [
        [
          [["налог", "soliq", "🧾"], ["налоговый вычет", "soliq chegirmasi", "➖"], ["декларация", "deklaratsiya", "📑"], ["доход", "daromad", "💵"], ["удерживать", "ushlab qolmoq", "✋"], ["справка о доходах", "daromad haqida ma'lumotnoma", "📃", ["daromad spravkasi"]]],
          [["Как получить ИНН?", "INN qanday olinadi?", ["INNni qanday olsam bo'ladi?"]], ["Налог удерживает работодатель.", "Soliqni ish beruvchi ushlab qoladi.", ["Soliqni ish beruvchi ushlab qoladi-da."]], ["Чтобы получить вычет, нужно подать декларацию.", "Chegirma olish uchun deklaratsiya topshirish kerak.", ["Soliq chegirmasini olish uchun deklaratsiya topshirish kerak."]], ["Мне нужна справка о доходах.", "Menga daromad haqida ma'lumotnoma kerak.", ["Daromad spravkasi kerak."]], ["Я хочу, чтобы мне вернули налог.", "Soliqni menga qaytarishlarini xohlayman.", ["Soliq qaytarilishini xohlayman."]]],
        ],
        [
          [["пособие", "nafaqa", "💶"], ["пенсия", "pensiya", "👴"], ["страховка", "sug'urta", "🛡️"], ["взнос", "badal", "💳", ["to'lov"]], ["право на", "... ga huquq", "⚖️"], ["полис ОМС", "tibbiy sug'urta polisi", "🏥", ["OMS polisi"]]],
          [["Имею ли я право на пособие?", "Nafaqa olishga haqqim bormi?", ["Nafaqaga huquqim bormi?"]], ["Работодатель платит страховые взносы.", "Ish beruvchi sug'urta badallarini to'laydi.", ["Sug'urta badallarini ish beruvchi to'laydi."]], ["Как оформить полис ОМС?", "OMS polisini qanday rasmiylashtirsa bo'ladi?", ["Tibbiy sug'urta polisini qanday olsa bo'ladi?"]], ["Пособие было назначено в прошлом месяце.", "Nafaqa o'tgan oy tayinlangan.", ["Nafaqa o'tgan oyda tayinlandi."]], ["Эти взносы идут на будущую пенсию.", "Bu badallar kelajakdagi pensiyaga ketadi.", ["Bu badallar kelgusi pensiya uchun."]]],
        ],
      ],
    },
    // 28. Yuqori darajadagi suhbat (C1)
    {
      guide: [
        ["Rasmiy taqdimot", "Suhbatda (собеседование) o'zingizni tizimli tanishtiring: «В течение пяти лет я работал ...», «В мои обязанности входило ...» — vazifalarimga ... kirardi. Kuchli tomonni misol bilan ayting: «Благодаря мне ...» — mening hissam tufayli ...", [["В мои обязанности входило управление складом.", "Vazifalarimga omborni boshqarish kirardi."], ["Благодаря мне сроки сократились.", "Mening hissam tufayli muddatlar qisqardi."]]],
        ["Qiyin savollarga javob", "Vaqt yutish uchun: «Хороший вопрос, позвольте подумать». Zaif tomonni ijobiy talqin qiling: «Я работаю над тем, чтобы ...» — ... ustida ishlayapman. Ravishdosh (деепричастие) rasmiy nutqni boyitadi: «Оглядываясь назад, ...» — orqaga nazar tashlab, ...", [["Хороший вопрос, позвольте подумать.", "Yaxshi savol, o'ylab olishga ruxsat bering."], ["Оглядываясь назад, я бы поступил иначе.", "Orqaga nazar tashlasam, boshqacha yo'l tutgan bo'lardim."]]],
      ],
      lessons: [
        [
          [["собеседование", "ish suhbati", "🤝", ["intervyu"]], ["опыт работы", "ish tajribasi", "📈"], ["обязанности", "vazifalar", "📋", ["majburiyatlar"]], ["достижение", "yutuq", "🏆"], ["навыки", "ko'nikmalar", "🛠️"], ["резюме", "rezyume", "📄"]],
          [["В течение пяти лет я работал на стройке.", "Besh yil davomida qurilishda ishladim.", ["Besh yil qurilishda ishlaganman."], ["В течение пяти лет я работала на стройке."]], ["В мои обязанности входило управление складом.", "Vazifalarimga omborni boshqarish kirardi.", ["Mening vazifam omborni boshqarish edi."]], ["Благодаря мне сроки сократились.", "Mening hissam tufayli muddatlar qisqardi.", ["Men tufayli muddatlar qisqardi."]], ["Моё главное достижение — запуск новой линии.", "Asosiy yutug'im — yangi liniyani ishga tushirish.", ["Eng katta yutug'im yangi liniyani ishga tushirish bo'ldi."], ["Мое главное достижение — запуск новой линии."]], ["Я свободно владею узбекским и русским.", "O'zbek va rus tillarini erkin bilaman.", ["O'zbek va rus tillarida erkin gaplashaman."]]],
        ],
        [
          [["слабая сторона", "zaif tomon", "🔻"], ["сильная сторона", "kuchli tomon", "💪"], ["конфликт", "nizo", "⚡", ["mojaro", "konflikt"]], ["ожидания", "kutilmalar", "🔭", ["umidlar"]], ["мотивация", "motivatsiya", "🔥", ["rag'bat"]], ["честно", "rostini aytganda", "🫱", ["ochig'i"]]],
          [["Хороший вопрос, позвольте подумать.", "Yaxshi savol, o'ylab olishga ruxsat bering.", ["Yaxshi savol, bir o'ylab olay."]], ["Оглядываясь назад, я бы поступил иначе.", "Orqaga nazar tashlasam, boshqacha yo'l tutgan bo'lardim.", ["Hozir o'ylasam, boshqacha qilgan bo'lardim."], ["Оглядываясь назад, я бы поступила иначе."]], ["Я работаю над тем, чтобы лучше планировать время.", "Vaqtni yaxshiroq rejalashtirish ustida ishlayapman.", ["Vaqtni yaxshiroq rejalashtirishni o'rganyapman."]], ["Честно говоря, конфликт возник из-за недопонимания.", "Rostini aytganda, nizo tushunmovchilik tufayli kelib chiqdi.", ["Ochig'i, mojaro tushunmovchilikdan chiqdi."]], ["Каковы ваши ожидания по зарплате?", "Maosh bo'yicha kutilmalaringiz qanday?", ["Qancha maosh kutyapsiz?"]]],
        ],
      ],
    },
    // 29. Hisobot va yozishma (C1)
    {
      guide: [
        ["Отчёт", "Hisobotda shaxssiz va majhul shakllar ishlatiladi: «Было установлено, что ...» — ... aniqlandi, «Проведена проверка» — tekshiruv o'tkazildi. Raqamlar: «вырос на 10 процентов» — 10 foizga o'sdi, «снизился на ...» — ...ga kamaydi.", [["Было установлено, что оборудование устарело.", "Uskuna eskirgani aniqlandi."], ["Объём продаж вырос на десять процентов.", "Sotuv hajmi o'n foizga o'sdi."]]],
        ["Деловое письмо", "Rasmiy xat: «Уважаемый Иван Петрович!» bilan boshlanadi (ism + otasining ismi). Asosiy iboralar: «В ответ на Ваше письмо ...», «Прошу Вас рассмотреть ...». Xatda «Вы» bosh harf bilan yoziladi. Yakun: «С уважением, ...».", [["В ответ на Ваше письмо сообщаем следующее.", "Xatingizga javoban quyidagilarni ma'lum qilamiz."], ["Прошу Вас рассмотреть моё заявление.", "Arizamni ko'rib chiqishingizni so'rayman."]]],
      ],
      lessons: [
        [
          [["отчёт о работе", "ish hisoboti", "📊"], ["показатель", "ko'rsatkich", "📉"], ["проверка", "tekshiruv", "🔍"], ["рост", "o'sish", "📈"], ["снижение", "pasayish", "⬇️", ["kamayish"]], ["вывод", "xulosa", "🏁"]],
          [["Было установлено, что оборудование устарело.", "Uskuna eskirgani aniqlandi.", ["Uskunaning eskirgani aniqlandi."]], ["Объём продаж вырос на десять процентов.", "Sotuv hajmi o'n foizga o'sdi.", ["Sotuvlar o'n foizga oshdi."], ["Объем продаж вырос на десять процентов."]], ["В прошлом квартале была проведена проверка.", "O'tgan chorakda tekshiruv o'tkazildi.", ["O'tgan kvartalda tekshiruv o'tkazilgan."]], ["Основные показатели приведены в таблице.", "Asosiy ko'rsatkichlar jadvalda keltirilgan.", ["Asosiy ko'rsatkichlar jadvalda berilgan."]], ["На основании данных можно сделать вывод.", "Ma'lumotlar asosida xulosa chiqarish mumkin.", ["Ma'lumotlarga asoslanib xulosa qilish mumkin."]]],
        ],
        [
          [["уважаемый", "hurmatli", "🎩"], ["в ответ на", "... ga javoban", "↩️"], ["приложение", "ilova", "📎"], ["рассмотреть", "ko'rib chiqmoq", "🧐"], ["с уважением", "hurmat bilan", "✍️"], ["подпись", "imzo", "🖊️"]],
          [["Уважаемый Иван Петрович!", "Hurmatli Ivan Petrovich!"], ["В ответ на Ваше письмо сообщаем следующее.", "Xatingizga javoban quyidagilarni ma'lum qilamiz.", ["Maktubingizga javoban quyidagini bildiramiz."]], ["Прошу Вас рассмотреть моё заявление.", "Arizamni ko'rib chiqishingizni so'rayman.", ["Arizamni ko'rib chiqishingizni iltimos qilaman."], ["Прошу Вас рассмотреть мое заявление."]], ["Копия договора прилагается.", "Shartnoma nusxasi ilova qilinadi.", ["Shartnomaning nusxasi ilovada."]], ["Заранее благодарю за ответ.", "Javobingiz uchun oldindan rahmat.", ["Javob uchun oldindan minnatdorman."]]],
        ],
      ],
    },
    // 30. Madaniyat va odob (C2)
    {
      guide: [
        ["Традиции и приметы", "Rossiyada ba'zi urf-odatlar bor: ostona orqali qo'l berib ko'rishilmaydi, gul juft sonda faqat ta'ziyada beriladi, mehmonga quruq qo'l bilan borilmaydi. «Присесть на дорожку» — yo'lga chiqishdan oldin bir zum o'tirib olish odati. Bular hamma uchun majburiy emas, lekin bilish foydali.", [["Через порог не здороваются.", "Ostona orqali salomlashilmaydi."], ["Давайте присядем на дорожку.", "Keling, yo'l oldidan bir zum o'tiraylik."]]],
        ["Nozik ohang", "Rad etishni yumshatish: «Боюсь, что ...» — afsuski, ..., «Мне бы не хотелось ...» — ... istamagan bo'lardim. Ehtiyotkor tanqid: «Возможно, стоит ...» — balki ... arzir. «Неудобно» — noqulay, uyalaman degan ma'noni ham beradi.", [["Боюсь, что я не смогу прийти.", "Afsuski, kela olmayman shekilli."], ["Мне неудобно вас беспокоить.", "Sizni bezovta qilishga uyalaman."]]],
      ],
      lessons: [
        [
          [["обычай", "odat", "🎎", ["urf"]], ["примета", "irim", "🐈‍⬛", ["belgi"]], ["порог", "ostona", "🚪"], ["тост", "qadah so'zi", "🥂", ["tost"]], ["гостеприимство", "mehmondo'stlik", "🏠"], ["поминки", "ta'ziya marosimi", "🕯️", ["ehson"]]],
          [["Через порог не здороваются.", "Ostona orqali salomlashilmaydi.", ["Ostona osha ko'rishilmaydi."]], ["Давайте присядем на дорожку.", "Keling, yo'l oldidan bir zum o'tiraylik.", ["Yo'lga chiqishdan oldin bir o'tiraylik."]], ["В гости не принято ходить с пустыми руками.", "Mehmonga quruq qo'l bilan borish odat emas.", ["Mehmonga quruq qo'l bilan borilmaydi."]], ["Чётное число цветов дарят только на похороны.", "Juft sonli gul faqat dafn marosimiga olib boriladi.", ["Juft gul faqat ta'ziyada beriladi."], ["Четное число цветов дарят только на похороны."]], ["Мне сказали, что это плохая примета.", "Menga bu yomon irim ekanini aytishdi.", ["Bu yomon belgi deyishdi."]]],
        ],
        [
          [["неловко", "noqulay", "😬", ["xijolat"]], ["тактично", "nazokat bilan", "🕊️", ["odob bilan"]], ["обидеть", "xafa qilmoq", "😢", ["ranjitmoq"]], ["извиниться", "uzr so'ramoq", "🙏"], ["деликатный", "nozik", "🪶"], ["отказать", "rad etmoq", "🙅"]],
          [["Боюсь, что я не смогу прийти.", "Afsuski, kela olmayman shekilli.", ["Afsuski, kela olmayman."]], ["Мне неудобно вас беспокоить.", "Sizni bezovta qilishga uyalaman.", ["Sizni bezovta qilish noqulay."]], ["Я не хотел вас обидеть.", "Sizni xafa qilmoqchi emasdim.", ["Sizni ranjitmoqchi emas edim."], ["Я не хотела вас обидеть."]], ["Это деликатный вопрос, давайте обсудим его наедине.", "Bu nozik masala, uni yolg'iz gaplashib olaylik.", ["Bu nozik savol, keling, uni xoli muhokama qilaylik."]], ["Как тактично отказать начальнику?", "Boshliqqa qanday qilib nazokat bilan rad javobini berish mumkin?", ["Rahbarga qanday odob bilan yo'q deyish mumkin?"]]],
        ],
      ],
    },
    // 31. Murakkab muhokama (C2)
    {
      guide: [
        ["Аргументация", "Dalillarni bog'lash: «Во-первых, ... Во-вторых, ... Наконец, ...». Kuchaytirish: «Более того, ...» — bundan tashqari, «Тем не менее, ...» — shunga qaramay. Ritorik savol: «Разве можно с этим спорить?» — bunga e'tiroz bildirib bo'ladimi?", [["Более того, это сэкономит деньги.", "Bundan tashqari, bu pulni tejaydi."], ["Разве можно с этим спорить?", "Bunga e'tiroz bildirib bo'ladimi?"]]],
        ["Подводя итог", "Xulosa iboralari: «Таким образом, ...» — shunday qilib, «Подводя итог, ...» — xulosa qilib aytganda, «Всё сводится к тому, что ...» — hammasi ... ga borib taqaladi. Murosaga chaqirish: «Истина, как обычно, где-то посередине».", [["Таким образом, мы пришли к компромиссу.", "Shunday qilib, murosaga keldik."], ["Истина, как обычно, где-то посередине.", "Haqiqat, odatdagidek, o'rtada bir joyda."]]],
      ],
      lessons: [
        [
          [["довод", "dalil", "🧩", ["argument"]], ["более того", "bundan tashqari", "➕", ["qolaversa"]], ["тем не менее", "shunga qaramay", "↔️", ["baribir"]], ["спорный", "bahsli", "🤔", ["munozarali"]], ["доказательство", "isbot", "🔬"], ["точка зрения", "nuqtai nazar", "👁️", ["fikr"]]],
          [["Во-первых, это безопасно, во-вторых, дёшево.", "Birinchidan, bu xavfsiz, ikkinchidan, arzon.", [], ["Во-первых, это безопасно, во-вторых, дешево."]], ["Более того, это сэкономит деньги.", "Bundan tashqari, bu pulni tejaydi.", ["Qolaversa, bu pul tejaydi."]], ["Тем не менее, у меня остаются сомнения.", "Shunga qaramay, menda shubhalar qolmoqda.", ["Baribir menda shubha qolyapti."]], ["Разве можно с этим спорить?", "Bunga e'tiroz bildirib bo'ladimi?", ["Bu bilan bahslashib bo'ladimi?"]], ["С моей точки зрения, это спорное решение.", "Mening nuqtai nazarimcha, bu bahsli qaror.", ["Menimcha, bu munozarali qaror."]]],
        ],
        [
          [["таким образом", "shunday qilib", "🔚"], ["компромисс", "murosa", "🤝", ["kompromiss"]], ["итог", "yakun", "🏁", ["natija"]], ["в целом", "umuman olganda", "🌐"], ["сводиться к", "... ga borib taqalmoq", "🎯"], ["посередине", "o'rtada", "⚖️"]],
          [["Таким образом, мы пришли к компромиссу.", "Shunday qilib, murosaga keldik.", ["Shunday qilib, kelishuvga erishdik."]], ["Подводя итог, я поддерживаю это предложение.", "Xulosa qilib aytganda, men bu taklifni qo'llab-quvvatlayman.", ["Yakunida aytganda, bu taklifni qo'llayman."]], ["Всё сводится к тому, что нам не хватает людей.", "Hammasi bizga odam yetishmasligiga borib taqaladi.", ["Gap shundaki, bizga odam yetishmayapti."], ["Все сводится к тому, что нам не хватает людей."]], ["В целом, я с вами согласен.", "Umuman olganda, men siz bilan roziman.", ["Umuman, siz bilan qo'shilaman."], ["В целом, я с вами согласна.", "В целом я с вами согласен."]], ["Истина, как обычно, где-то посередине.", "Haqiqat, odatdagidek, o'rtada bir joyda.", ["Haqiqat odatda o'rtada bo'ladi."]]],
        ],
      ],
    },
  ],
  23,
);
