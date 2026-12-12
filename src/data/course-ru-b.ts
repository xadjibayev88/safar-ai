// Safar AI — Rus tili B1–C2 (14–23 mavzular): ishda muloqot, mehnat huquqlari, oila, malaka, rasmiy xatlar,
// yangiliklar, muzokaralar, huquq, nozik til va notiqlik. A1–A2 dan keyin keladi.
// «ё» bor gaplarda «е» bilan yozilgan variant ham qabul qilinadi (frAlt).
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const RU_COURSE_B: Unit[] = buildCourse(
  [
    // 14. Ishda muloqot (B1)
    {
      guide: [
        ["Не могли бы вы ...?", "Iltimosni yumshatish uchun «Не могли бы вы ...?» — ... qila olmaysizmi? yoki «Можно ...?» ishlating. Ishda boshliqqa doim «вы» bilan murojaat qiling.", [["Не могли бы вы повторить?", "Takrorlab bera olmaysizmi?"], ["Можно задать вопрос?", "Savol bersam maylimi?"]]],
        ["Потому что va поэтому", "«потому что» — chunki (sabab), «поэтому» — shuning uchun (natija). «Станок остановился, поэтому я позвонил мастеру» — stanok to'xtadi, shuning uchun ustaga qo'ng'iroq qildim.", [["Я опоздал, потому что автобус не пришёл.", "Avtobus kelmagani uchun kechikdim."], ["Принтер сломался, поэтому нужен новый.", "Printer buzildi, shuning uchun yangisi kerak."]]],
      ],
      lessons: [
        [
          [["совещание", "majlis", "🗓️", ["yig'ilish"]], ["задание", "vazifa", "📋"], ["срок", "muddat", "⏳"], ["коллега", "hamkasb", "🧑‍🤝‍🧑"], ["предложение", "taklif", "💡"], ["начальник", "boshliq", "🧑‍💼", ["rahbar"]]],
          [["Во сколько начинается совещание?", "Majlis soat nechada boshlanadi?", ["Yig'ilish soat nechada boshlanadi?"]], ["Я уже выполнил задание.", "Men vazifani allaqachon bajardim.", ["Vazifani allaqachon bajardim."], ["Я уже выполнила задание."]], ["До какого числа нужно закончить?", "Qaysi sanagacha tugatish kerak?", ["Qachongacha tugatish kerak?"]], ["У меня есть предложение.", "Mening bir taklifim bor.", ["Bir taklifim bor."]]],
        ],
        [
          [["проблема", "muammo", "⚠️"], ["ошибка", "xato", "❌"], ["станок", "stanok", "⚙️", ["uskuna"]], ["мастер", "usta", "👷", ["smena boshlig'i"]], ["сообщить", "xabar bermoq", "📣", ["bildirmoq"]], ["сразу", "darhol", "⚡", ["zudlik bilan"]]],
          [["Станок странно шумит.", "Stanok g'alati shovqin qilyapti.", ["Uskuna g'alati ovoz chiqaryapti."]], ["Я сделал ошибку.", "Men xato qildim.", ["Xato qildim."], ["Я сделала ошибку.", "Я допустил ошибку."]], ["Нужно сразу сообщить мастеру.", "Darhol ustaga xabar berish kerak.", ["Zudlik bilan ustaga aytish kerak."]], ["Не могли бы вы мне помочь?", "Menga yordam bera olmaysizmi?", ["Menga yordam bera olasizmi?"]]],
        ],
      ],
    },
    // 15. Mehnat huquqlari (B1)
    {
      guide: [
        ["Отпуск и зарплата", "Rossiyada mehnat kodeksi bo'yicha har yili kamida 28 kalendar kunlik haq to'lanadigan ta'til beriladi. Qo'shimcha ish — «сверхурочная работа». Hammasi mehnat shartnomasida (трудовой договор) yozilishi kerak.", [["Я хочу взять отпуск в августе.", "Avgustda ta'til olmoqchiman."], ["Сверхурочные оплачиваются?", "Qo'shimcha soatlar to'lanadimi?"]]],
        ["Больничный", "Kasal bo'lsangiz, ish beruvchiga darhol xabar bering va shifokorga boring. Shifokor kasallik varaqasi — «больничный лист» ochadi, hozir u ko'pincha elektron. Ishdagi jarohat — «травма на производстве».", [["Я заболел и не могу выйти на работу.", "Kasal bo'lib qoldim, ishga chiqa olmayman."], ["Я получил травму на работе.", "Ishda jarohat oldim."]]],
      ],
      lessons: [
        [
          [["рабочее время", "ish vaqti", "⏰"], ["отпуск", "ta'til", "🏖️"], ["сверхурочные", "qo'shimcha soatlar", "➕"], ["зарплата", "ish haqi", "💰", ["maosh", "oylik"]], ["выходной", "dam olish kuni", "🎉"], ["заявление", "ariza", "📝"]],
          [["Я хочу взять отпуск в августе.", "Avgustda ta'til olmoqchiman.", ["Avgustda ta'tilga chiqmoqchiman."]], ["Сколько дней отпуска мне положено?", "Menga necha kun ta'til beriladi?", ["Menga necha kunlik ta'til tegishli?"]], ["Сверхурочные оплачиваются?", "Qo'shimcha soatlar uchun pul to'lanadimi?", ["Qo'shimcha soatlar to'lanadimi?"]], ["Нужно написать заявление на отпуск.", "Ta'tilga ariza yozish kerak."]],
        ],
        [
          [["больничный", "kasallik varaqasi", "📄", ["bulleten"]], ["травма", "jarohat", "🩹"], ["несчастный случай", "baxtsiz hodisa", "🚑"], ["безопасность", "xavfsizlik", "🦺"], ["аптечка", "dori qutisi", "⛑️", ["birinchi yordam qutisi"]], ["заболеть", "kasal bo'lib qolmoq", "🤒"]],
          [["Я заболел и сегодня не могу работать.", "Kasal bo'lib qoldim, bugun ishlay olmayman.", ["Kasalman, bugun ishlay olmayman."], ["Я заболела и сегодня не могу работать."]], ["Врач открыл мне больничный.", "Shifokor menga kasallik varaqasini ochdi.", ["Shifokor menga bulleten ochdi."]], ["Я повредил руку на работе.", "Ishda qo'limni jarohatladim.", ["Ishda qo'lim jarohatlandi."], ["Я повредила руку на работе."]], ["Где аптечка?", "Dori qutisi qayerda?", ["Birinchi yordam qutisi qayerda?"]]],
        ],
      ],
    },
    // 16. Oila va maktab (B1)
    {
      guide: [
        ["Семья", "Oilani olib kelish tartibi yashash maqomingizga bog'liq (патент, РВП, ВНЖ). Chet el hujjatlari, masalan tug'ilganlik haqidagi guvohnoma, odatda notarial tasdiqlangan rus tilidagi tarjima bilan topshiriladi.", [["Я хочу перевезти семью в Россию.", "Oilamni Rossiyaga ko'chirib olib kelmoqchiman."], ["Моя жена приедет летом.", "Xotinim yozda keladi."]]],
        ["Школа и детский сад", "Bog'cha — «детский сад», maktab — «школа». 2025-yildan chet ellik bolalar maktabga yozilishdan oldin rus tili bo'yicha test topshiradi. Ota-onalar majlisi — «родительское собрание».", [["Мой сын учится во втором классе.", "O'g'lim ikkinchi sinfda o'qiydi."], ["Когда родительское собрание?", "Ota-onalar majlisi qachon?"]]],
      ],
      lessons: [
        [
          [["семья", "oila", "👨‍👩‍👧"], ["жена", "xotin", "👩", ["rafiqa"]], ["родители", "ota-ona", "👫"], ["сын", "o'g'il", "👦"], ["дочь", "qiz", "👧"], ["свидетельство о рождении", "tug'ilganlik guvohnomasi", "📜"]],
          [["Я хочу перевезти семью в Россию.", "Oilamni Rossiyaga olib kelmoqchiman.", ["Oilamni Rossiyaga ko'chirib kelmoqchiman."]], ["Моя жена приедет летом.", "Xotinim yozda keladi.", ["Rafiqam yozda keladi."]], ["У нас двое детей.", "Bizning ikkita farzandimiz bor.", ["Ikki farzandimiz bor.", "Ikkita bolamiz bor."]], ["Нужен перевод свидетельства о рождении.", "Tug'ilganlik guvohnomasining tarjimasi kerak."]],
        ],
        [
          [["школа", "maktab", "🏫"], ["детский сад", "bolalar bog'chasi", "🧸", ["bog'cha"]], ["учитель", "o'qituvchi", "👨‍🏫", ["ustoz"]], ["класс", "sinf", "📚"], ["домашнее задание", "uy vazifasi", "📝"], ["записать", "yozdirmoq", "🖊️", ["ro'yxatdan o'tkazmoq"]]],
          [["Я хочу записать ребёнка в школу.", "Farzandimni maktabga yozdirmoqchiman.", ["Bolamni maktabga yozdirmoqchiman."], ["Я хочу записать ребенка в школу."]], ["Мой сын учится во втором классе.", "O'g'lim ikkinchi sinfda o'qiydi."], ["В детском саду есть места?", "Bog'chada joy bormi?", ["Bolalar bog'chasida joy bormi?"]], ["Учительница хочет с вами поговорить.", "O'qituvchi siz bilan gaplashmoqchi.", ["Ustoz siz bilan gaplashmoqchi."]]],
        ],
      ],
    },
    // 17. Malaka va karyera (B2)
    {
      guide: [
        ["Признание диплома", "Chet el diplomini tan oldirish — «признание образования». Ba'zi davlatlar bilan o'zaro tan olish kelishuvlari bor, lekin diplomga baribir notarial tarjima kerak bo'ladi. Aniq tartibni rasmiy idoradan so'rang.", [["Мой диплом нужно признать.", "Diplomim tan olinishi kerak."], ["Документы переведены и заверены.", "Hujjatlar tarjima qilinib, tasdiqlangan."]]],
        ["Страдательный залог", "Rasmiy matnlarda majhul nisbat ko'p: «заявление рассматривается» — ariza ko'rib chiqilmoqda, «вакансия закрыта» — bo'sh o'ringa odam olindi.", [["Ваше заявление рассматривается.", "Arizangiz ko'rib chiqilmoqda."], ["Вакансия уже закрыта.", "Bo'sh ish o'rni allaqachon yopilgan."]]],
      ],
      lessons: [
        [
          [["диплом", "diplom", "🎓"], ["признание", "tan olish", "✅"], ["опыт работы", "ish tajribasi", "🧰"], ["профессия", "kasb", "🛠️"], ["нотариус", "notarius", "🔏"], ["перевод", "tarjima", "📜"]],
          [["Мне нужно признать диплом.", "Diplomimni tan oldirishim kerak.", ["Diplomim tan olinishi kerak."]], ["У меня пять лет опыта работы.", "Besh yillik ish tajribam bor.", ["Mening besh yillik ish tajribam bor."]], ["Нужен нотариальный перевод?", "Notarial tarjima kerakmi?", ["Notarius tasdiqlagan tarjima kerakmi?"]], ["Ваше заявление рассматривается.", "Arizangiz ko'rib chiqilmoqda."]],
        ],
        [
          [["повышение", "lavozimga ko'tarilish", "🪜"], ["должность", "lavozim", "💼"], ["навык", "ko'nikma", "🧠", ["mahorat"]], ["ответственный", "mas'ul", "🧭"], ["цель", "maqsad", "🎯"], ["курсы", "kurslar", "📗"]],
          [["Я хочу пройти курсы повышения квалификации.", "Malaka oshirish kursidan o'tmoqchiman.", ["Malaka oshirish kurslarida o'qimoqchiman."]], ["Для этой должности нужен хороший русский.", "Bu lavozim uchun yaxshi rus tili kerak.", ["Bu lavozimga rus tilini yaxshi bilish kerak."]], ["Я отвечаю за склад.", "Men omborga mas'ulman.", ["Omborga men javob beraman."]], ["Через два года я хочу стать бригадиром.", "Ikki yildan keyin brigadir bo'lmoqchiman.", ["Ikki yildan so'ng brigadir bo'lmoqchiman."]]],
        ],
      ],
    },
    // 18. Rasmiy xatlar (B2)
    {
      guide: [
        ["Заявление", "Rossiyada ariza ko'pincha andoza bo'yicha yoziladi: yuqori o'ng burchakda — kimga va kimdan, o'rtada — «Заявление», matn «Прошу ...» bilan boshlanadi. Oxirida sana va imzo.", [["Прошу предоставить мне отпуск.", "Menga ta'til berishingizni so'rayman."], ["Дата, подпись.", "Sana, imzo."]]],
        ["Жалоба", "Shikoyat — «жалоба», rasmiy murojaat — «обращение». Aniq yozing: nima bo'ldi, qachon va nima talab qilasiz. Har bir xatning nusxasini va qabul qilinganlik belgisini saqlang.", [["Прошу разобраться в ситуации.", "Vaziyatni o'rganib chiqishingizni so'rayman."], ["Прошу дать письменный ответ.", "Yozma javob berishingizni so'rayman."]]],
      ],
      lessons: [
        [
          [["заявление", "ariza", "📝"], ["бланк", "blanka", "📄", ["anketa"]], ["подпись", "imzo", "✍️"], ["копия", "nusxa", "📎"], ["подать", "topshirmoq", "📬"], ["справка", "ma'lumotnoma", "🧾", ["spravka"]]],
          [["Где можно подать заявление?", "Arizani qayerga topshirish mumkin?", ["Arizani qayerda topshirsa bo'ladi?"]], ["Заполните, пожалуйста, бланк.", "Iltimos, blankani to'ldiring.", ["Iltimos, anketani to'ldiring."]], ["Нужна справка с места работы.", "Ish joyidan ma'lumotnoma kerak.", ["Ish joyidan spravka kerak."]], ["Я подал все документы.", "Barcha hujjatlarni topshirdim.", ["Men barcha hujjatlarni topshirdim."], ["Я подала все документы."]]],
        ],
        [
          [["жалоба", "shikoyat", "😠"], ["решение", "qaror", "📨"], ["квитанция", "kvitansiya", "🧾", ["to'lov kvitansiyasi"]], ["неправильный", "noto'g'ri", "❗"], ["возврат", "pulni qaytarish", "💸"], ["обращение", "murojaat", "📮"]],
          [["Я хочу пожаловаться на шум.", "Shovqin haqida shikoyat qilmoqchiman.", ["Shovqindan shikoyat qilmoqchiman."]], ["В квитанции неправильная сумма.", "Kvitansiyada summa noto'g'ri.", ["Kvitansiyadagi summa noto'g'ri."]], ["Я не согласен с этим решением.", "Men bu qarorga rozi emasman.", ["Bu qarorga rozi emasman."], ["Я не согласна с этим решением."]], ["Прошу вернуть деньги.", "Pulni qaytarishingizni so'rayman.", ["Pulni qaytarib berishingizni so'rayman."]]],
        ],
      ],
    },
    // 19. Yangiliklar va jamiyat (B2)
    {
      guide: [
        ["Новости", "Yangiliklarda rasmiy so'zlar ko'p: «по данным ...» — ... ma'lumotlariga ko'ra, «сообщает» — xabar beradi. Avval kim, nima, qachon, qayerda degan savollarga javob qidiring.", [["По данным синоптиков, завтра будет снег.", "Sinoptiklar ma'lumotiga ko'ra, ertaga qor yog'adi."], ["Цены выросли.", "Narxlar oshdi."]]],
        ["Своё мнение", "Fikr bildirish: «По-моему, ...», «Я считаю, что ...». Rozilik: «Я с вами согласен» (ayol: «согласна»). Muloyim rad etish: «Я понимаю, но ...».", [["По-моему, это справедливо.", "Menimcha, bu adolatli."], ["Я понимаю, но я не согласен.", "Tushunaman, lekin rozi emasman."]]],
      ],
      lessons: [
        [
          [["новости", "yangiliklar", "📰"], ["правительство", "hukumat", "🏛️"], ["выборы", "saylov", "🗳️"], ["закон", "qonun", "⚖️"], ["налог", "soliq", "💰"], ["расти", "oshmoq", "📈", ["ko'tarilmoq"]]],
          [["Вы сегодня смотрели новости?", "Bugun yangiliklarni ko'rdingizmi?", ["Bugungi yangiliklarni ko'rdingizmi?"]], ["Цены на аренду растут каждый год.", "Ijara narxlari har yili oshyapti.", ["Ijara narxi har yili oshmoqda."]], ["Правительство готовит новый закон.", "Hukumat yangi qonun tayyorlamoqda.", ["Hukumat yangi qonun tayyorlayapti."]], ["По данным газеты, рабочих мест стало больше.", "Gazeta ma'lumotiga ko'ra, ish o'rinlari ko'paydi.", ["Gazetaning yozishicha, ish o'rinlari ko'paydi."]]],
        ],
        [
          [["мнение", "fikr", "💭"], ["согласиться", "rozi bo'lmoq", "👍"], ["преимущество", "afzallik", "➕"], ["недостаток", "kamchilik", "➖"], ["с одной стороны", "bir tomondan", "↔️"], ["довод", "dalil", "🗣️", ["argument"]]],
          [["По-моему, это хорошая идея.", "Menimcha, bu yaxshi fikr.", ["Mening fikrimcha, bu yaxshi g'oya."]], ["Я полностью с вами согласен.", "Siz bilan to'liq roziman.", ["Sizga butunlay qo'shilaman."], ["Я полностью с вами согласна."]], ["У этого есть плюсы и минусы.", "Buning yaxshi va yomon tomonlari bor.", ["Buning afzalliklari ham, kamchiliklari ham bor."]], ["С одной стороны, зарплата хорошая, но аренда дорогая.", "Bir tomondan maosh yaxshi, lekin ijara qimmat."]],
        ],
      ],
    },
    // 20. Muzokaralar (C1)
    {
      guide: [
        ["Переговоры о зарплате", "Maosh haqida gaplashganda aniq raqam va dalil keltiring: tajriba, natijalar, bozordagi narx. Rossiyada maosh ko'pincha oylik va «на руки» (soliqdan keyin qo'lga tegadigan) summada aytiladi.", [["Я рассчитываю на зарплату около ста тысяч рублей.", "Taxminan yuz ming rubl maosh kutyapman."], ["Возможно ли повышение с января?", "Yanvardan maosh oshirilishi mumkinmi?"]]],
        ["Дипломатичный язык", "C1 darajada talab yumshoq aytiladi: «Мы были бы готовы ...» — ...ga tayyor bo'lardik, «Было бы хорошо, если бы ...» — ... bo'lsa yaxshi bo'lardi. «К сожалению» — afsuski.", [["Мы были бы готовы продлить договор.", "Shartnomani uzaytirishga tayyor bo'lardik."], ["К сожалению, это невозможно.", "Afsuski, buning iloji yo'q."]]],
      ],
      lessons: [
        [
          [["оклад", "oklad", "💶", ["asosiy maosh"]], ["повышение зарплаты", "maosh oshirilishi", "📈"], ["на руки", "qo'lga tegadigan", "💵", ["sof"]], ["до вычета налогов", "soliqdan oldin", "🧮", ["yalpi"]], ["переговоры", "muzokaralar", "🤝"], ["справедливый", "adolatli", "⚖️", ["munosib"]]],
          [["Я хотел бы обсудить свою зарплату.", "Maoshimni muhokama qilmoqchi edim.", ["Maoshim haqida gaplashmoqchi edim."], ["Я хотела бы обсудить свою зарплату.", "Я хотел бы обсудить мою зарплату."]], ["Учитывая мой опыт, это справедливо.", "Tajribamni hisobga olsak, bu adolatli.", ["Tajribamni inobatga olsak, bu munosib."]], ["Сколько получается на руки?", "Qo'lga qancha tegadi?", ["Sof maosh qancha?"]], ["Вы были бы готовы пересмотреть оклад?", "Okladni qayta ko'rib chiqishga tayyor bo'larmidingiz?", ["Maoshni qayta ko'rib chiqishga tayyormisiz?"]]],
        ],
        [
          [["условие", "shart", "📌"], ["компромисс", "murosa", "🫱"], ["испытательный срок", "sinov muddati", "🧪"], ["срочный договор", "muddatli shartnoma", "⏱️"], ["бессрочный", "muddatsiz", "♾️"], ["увольнение", "ishdan bo'shatish", "🚪"]],
          [["Договор заключён на один год.", "Shartnoma bir yilga tuzilgan.", ["Shartnoma bir yillik."], ["Договор заключен на один год."]], ["Какой испытательный срок?", "Sinov muddati qancha?", ["Sinov muddati qanday?"]], ["На этом условии я согласен.", "Shu shart bilan roziman.", ["Bu shart bilan men roziman."], ["На этом условии я согласна."]], ["Давайте найдём компромисс.", "Keling, murosa topaylik.", ["Keling, murosaga kelaylik."], ["Давайте найдем компромисс."]]],
        ],
      ],
    },
    // 21. Huquq va idoralar (C1)
    {
      guide: [
        ["ВНЖ и гражданство", "Rossiyada maqom bosqichlari: vaqtincha yashash ruxsati (РВП), yashash guvohnomasi (ВНЖ), keyin fuqarolik. Bosqichlarda rus tili, tarix va qonunchilik asoslari bo'yicha imtihon talab qilinishi mumkin. Qoidalar tez-tez o'zgaradi — rasmiy manbadan tekshiring.", [["Я хочу подать документы на ВНЖ.", "Yashash guvohnomasiga hujjat topshirmoqchiman."], ["Какие нужны документы?", "Qanday hujjatlar kerak?"]]],
        ["Официально-деловой стиль", "Rasmiy matnlarda fe'l o'rniga ot ko'p ishlatiladi: «рассмотреть» → «рассмотрение», «предоставить» → «предоставление». «В случае отказа ...» — rad etilgan taqdirda ...", [["Срок рассмотрения составляет три месяца.", "Ko'rib chiqish muddati uch oy."], ["В случае отказа вы можете обжаловать решение.", "Rad etilgan taqdirda qaror ustidan shikoyat qilishingiz mumkin."]]],
      ],
      lessons: [
        [
          [["вид на жительство", "yashash guvohnomasi", "🪪"], ["патент", "patent", "📃"], ["гражданство", "fuqarolik", "🇷🇺"], ["требование", "talab", "📋"], ["миграционная служба", "migratsiya xizmati", "🏛️"], ["продлить", "uzaytirmoq", "🔁"]],
          [["Мой патент заканчивается в марте.", "Patentimning muddati martda tugaydi.", ["Patentim martda tugaydi."]], ["Нужно вовремя его продлить.", "Uni o'z vaqtida uzaytirish kerak.", ["Uni vaqtida uzaytirish kerak."]], ["Какие требования для получения гражданства?", "Fuqarolik olish uchun qanday talablar bor?"], ["Рассмотрение может занять несколько месяцев.", "Ko'rib chiqish bir necha oy davom etishi mumkin.", ["Ko'rib chiqish bir necha oy olishi mumkin."]]],
        ],
        [
          [["юрист", "huquqshunos", "👨‍⚖️", ["yurist"]], ["консультация", "maslahat", "💬"], ["права", "huquqlar", "⚖️"], ["иск", "da'vo", "📑"], ["бесплатно", "bepul", "🆓"], ["обязанность", "majburiyat", "🔒"]],
          [["Мне нужна юридическая консультация.", "Menga huquqiy maslahat kerak.", ["Huquqiy maslahatga muhtojman."]], ["Где можно получить бесплатную консультацию?", "Bepul maslahatni qayerdan olsa bo'ladi?", ["Bepul maslahat qayerda beriladi?"]], ["Я знаю свои права и обязанности.", "Men huquq va majburiyatlarimni bilaman.", ["Huquq va majburiyatlarimni bilaman."]], ["Юрист подал иск в суд.", "Huquqshunos sudga da'vo arizasi berdi.", ["Yurist sudga da'vo topshirdi."]]],
        ],
      ],
    },
    // 22. Nozik til (C2)
    {
      guide: [
        ["Идиомы", "Ruslar iboralarni ko'p ishlatadi: «ни пуха ни пера» — omad! (javobi: «к чёрту»), «как по маслу» — hammasi silliq, «вешать лапшу на уши» — aldamoq. So'zma-so'z tarjima qilmang.", [["Всё прошло как по маслу.", "Hammasi juda silliq o'tdi."], ["Не вешай мне лапшу на уши!", "Meni aldama!"]]],
        ["Ирония и тон", "Kinoyada so'z teskari ma'noda aytiladi: kechikkan hamkasbga «Ну ты, как всегда, вовремя!» — «Sen har doimgidek vaqtida keldingmi!». Ohangga qarang. «Ну-ну» — ishonchsizlikni bildiradi.", [["Ну конечно, как всегда вовремя.", "Ha, albatta, har doimgidek vaqtida."], ["Ну-ну, посмотрим.", "Xo'p-xo'p, ko'ramiz."]]],
      ],
      lessons: [
        [
          [["как по маслу", "juda silliq", "🧈", ["muammosiz"]], ["ни пуха ни пера", "omad tilayman", "🤞"], ["вешать лапшу на уши", "aldamoq", "🍜", ["laqillatmoq"]], ["держать в курсе", "xabardor qilib turmoq", "📡"], ["сесть в лужу", "noqulay ahvolga tushmoq", "🙊"], ["ходить вокруг да около", "gapni aylantirmoq", "🌀"]],
          [["Переезд прошёл как по маслу.", "Ko'chish juda silliq o'tdi.", ["Ko'chish muammosiz o'tdi."], ["Переезд прошел как по маслу."]], ["Держите меня в курсе, пожалуйста.", "Iltimos, meni xabardor qilib turing."], ["Хватит ходить вокруг да около.", "Gapni aylantirishni bas qiling.", ["Gapni aylantirmang."]], ["На собрании я сел в лужу.", "Majlisda noqulay ahvolga tushib qoldim.", ["Majlisda sharmanda bo'ldim."], ["На собрании я села в лужу."]]],
        ],
        [
          [["ирония", "kinoya", "😏"], ["тон", "ohang", "🎵"], ["вежливый", "xushmuomala", "🙂", ["odobli"]], ["прямо", "to'g'ridan-to'g'ri", "➡️"], ["намекнуть", "ishora qilmoq", "👉"], ["шутка", "hazil", "😄"]],
          [["Это была шутка.", "Bu hazil edi.", ["Hazillashdim."]], ["Он сказал это с иронией.", "U buni kinoya bilan aytdi."], ["Нужно читать между строк.", "Satrlar orasini o'qish kerak.", ["Yashirin ma'noni tushunish kerak."]], ["Она намекнула, что хочет уволиться.", "U ishdan ketmoqchi ekaniga ishora qildi."]],
        ],
      ],
    },
    // 23. Notiqlik (C2)
    {
      guide: [
        ["Презентация", "Taqdimot tuzilishi: kirish («Сегодня я хочу рассказать о ...»), asosiy qism («Во-первых, ..., во-вторых, ...»), xulosa («Подводя итог, ...»). Oxirida: «Есть ли у вас вопросы?»", [["Сегодня я хочу представить наш проект.", "Bugun sizga loyihamizni taqdim etmoqchiman."], ["Подводя итог, проект оказался успешным.", "Xulosa qilib aytganda, loyiha muvaffaqiyatli bo'ldi."]]],
        ["Дискуссия", "Bahsda fikrni dalil bilan quvvatlang: «Факты говорят о том, что ...». Qarshi fikrni hurmat bilan rad eting: «Это справедливое замечание, однако ...» — bu o'rinli e'tiroz, biroq ...", [["Это справедливое замечание.", "Bu o'rinli e'tiroz."], ["Факты говорят о том, что расходы снизятся.", "Faktlar xarajatlar kamayishini ko'rsatmoqda."]]],
      ],
      lessons: [
        [
          [["презентация", "taqdimot", "📊"], ["слушатели", "tinglovchilar", "👥"], ["слайд", "slayd", "🖼️"], ["подвести итог", "xulosa qilmoq", "🧾"], ["объяснить", "tushuntirmoq", "🧑‍🏫"], ["главная мысль", "asosiy fikr", "🎯"]],
          [["Сегодня я хочу представить наш проект.", "Bugun sizga loyihamizni taqdim etmoqchiman.", ["Bugun loyihamizni taqdim etmoqchiman."]], ["На следующем слайде вы видите цифры.", "Keyingi slaydda raqamlarni ko'ryapsiz.", ["Keyingi slaydda raqamlarni ko'rasiz."]], ["Позвольте коротко объяснить.", "Qisqacha tushuntirishga ruxsat bering.", ["Ruxsat bering, qisqacha tushuntiray."]], ["Подводя итог, проект оказался успешным.", "Xulosa qilib aytganda, loyiha muvaffaqiyatli bo'ldi."]],
        ],
        [
          [["дискуссия", "munozara", "🗨️", ["bahs"]], ["возражение", "e'tiroz", "✋"], ["убедить", "ishontirmoq", "💪"], ["опровергнуть", "rad etmoq", "🚫"], ["вывод", "xulosa", "🏁"], ["обоснованный", "asosli", "✔️"]],
          [["Это обоснованное возражение.", "Bu asosli e'tiroz."], ["Ваши доводы меня убедили.", "Dalillaringiz meni ishontirdi.", ["Sizning dalillaringiz meni ishontirdi."]], ["Это утверждение легко опровергнуть.", "Bu da'voni rad etish oson.", ["Bu fikrni oson rad etsa bo'ladi."]], ["Я пришёл к другому выводу.", "Men boshqa xulosaga keldim.", [], ["Я пришел к другому выводу.", "Я пришла к другому выводу."]]],
        ],
      ],
    },
  ],
  13,
);
