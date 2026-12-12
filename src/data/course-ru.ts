// Safar AI — Rus tili (A1–A2), o'zbek tilida. Mavzular Rossiya va MDHda ishlash va yashash uchun.
// Maqsad tildagi matn `fr` maydonida saqlanadi. «ё» bor gaplarda «е» bilan yozilgan variant ham qabul qilinadi.
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const RU_COURSE: Unit[] = buildCourse([
  // 1. Salomlashish
  {
    guide: [
      ['Здравствуйте va Привет', "«Здравствуйте» — rasmiy salom: ish joyida, idorada, katta yoshdagilarga. «Привет» — faqat do'st va tengdoshlarga.", [['Здравствуйте!', 'Assalomu alaykum!'], ['Привет, Саша!', 'Salom, Sasha!']]],
      ['Вы va ты', "«Вы» — hurmat bilan «siz»: ish beruvchi, shifokor, notanishlarga. «Ты» — «sen», faqat yaqinlarga. Ishda doim «вы» deng.", [['Как у вас дела?', 'Ishlaringiz qalay?'], ['Спасибо, хорошо.', 'Rahmat, yaxshi.']]],
    ],
    lessons: [
      [
        [['здравствуйте', 'assalomu alaykum', '👋', ['salom']], ['привет', 'salom', '🙋'], ['до свидания', 'xayr', '🚪', ["ko'rishguncha"]], ['да', 'ha', '✅'], ['нет', "yo'q", '❌'], ['спасибо', 'rahmat', '💐', ['tashakkur']]],
        [['Здравствуйте!', 'Assalomu alaykum!', ['Salom!']], ['Большое спасибо.', 'Katta rahmat.', ['Juda katta rahmat.']], ['Да, пожалуйста.', 'Ha, iltimos.'], ['До свидания!', 'Xayr!', ["Ko'rishguncha!"]]],
      ],
      [
        [['доброе утро', 'xayrli tong', '🌅'], ['добрый день', 'xayrli kun', '☀️'], ['добрый вечер', 'xayrli kech', '🌆'], ['пожалуйста', 'iltimos', '🙏'], ['извините', 'kechirasiz', '🙇', ['uzr']], ['хорошо', 'yaxshi', '👍']],
        [['Доброе утро!', 'Xayrli tong!'], ['Как дела?', 'Ishlar qalay?', ['Qalaysiz?', 'Ahvollar qalay?']], ['Спасибо, хорошо.', 'Rahmat, yaxshi.'], ['Извините, я не понимаю.', 'Kechirasiz, men tushunmayapman.', ['Kechirasiz, tushunmayapman.']]],
      ],
    ],
  },
  // 2. O'zim haqimda
  {
    guide: [
      ['Меня зовут', "Ism aytish: «Меня зовут Азиз» — mening ismim Aziz. Rus tilida hozirgi zamonda «-man» ma'nosidagi fe'l tushib qoladi: «Я из Узбекистана» — men O'zbekistondanman.", [['Меня зовут Азиз.', 'Mening ismim Aziz.'], ['Я из Узбекистана.', "Men O'zbekistondanman."]]],
      ['Где? Откуда?', "«Где» — qayerda, «откуда» — qayerdan. «Я живу в Москве» — men Moskvada yashayman («в» dan keyin so'z oxiri o'zgaradi: Москва → в Москве).", [['Откуда вы?', 'Qayerdansiz?'], ['Я живу в Москве.', 'Men Moskvada yashayman.']]],
    ],
    lessons: [
      [
        [['имя', 'ism', '🏷️'], ['я', 'men', '🙋'], ['вы', 'siz', '👉'], ['мужчина', 'erkak', '👨'], ['женщина', 'ayol', '👩'], ['друг', "do'st", '🤝']],
        [['Меня зовут Азиз.', 'Mening ismim Aziz.', ['Ismim Aziz.']], ['Как вас зовут?', 'Ismingiz nima?', ['Sizning ismingiz nima?']], ['Очень приятно.', 'Tanishganimdan xursandman.', ['Juda xursandman.']], ['Это мой друг.', "Bu mening do'stim.", ["Bu do'stim."]]],
      ],
      [
        [['Узбекистан', "O'zbekiston", '🇺🇿'], ['страна', 'mamlakat', '🌍', ['davlat']], ['город', 'shahar', '🏙️'], ['жить', 'yashamoq', '🏠', ['yashash']], ['работать', 'ishlamoq', '🛠️', ['ishlash']], ['здесь', 'bu yerda', '📍', ['shu yerda']]],
        [['Я из Узбекистана.', "Men O'zbekistondanman.", ["O'zbekistondanman."]], ['Откуда вы?', 'Qayerdansiz?', ['Siz qayerdansiz?']], ['Я живу в Москве.', 'Men Moskvada yashayman.', ['Moskvada yashayman.']], ['Я работаю здесь.', 'Men shu yerda ishlayman.', ['Shu yerda ishlayman.', 'Men bu yerda ishlayman.']]],
      ],
    ],
  },
  // 3. Raqamlar va vaqt
  {
    guide: [
      ['Raqamlar', '1–10: один, два, три, четыре, пять, шесть, семь, восемь, девять, десять. 20 — двадцать, 100 — сто.', [['Мне двадцать пять лет.', 'Men yigirma besh yoshdaman.'], ['Сколько стоит?', 'Qancha turadi?']]],
      ['Soat va kunlar', "«Сколько времени?» yoki «Который час?» — soat necha? Javob: «Восемь часов» — soat sakkiz. «В понедельник» — dushanba kuni.", [['Сейчас восемь часов.', 'Hozir soat sakkiz.'], ['Я работаю в понедельник.', 'Men dushanba kuni ishlayman.']]],
    ],
    lessons: [
      [
        [['один', 'bir', '1️⃣'], ['два', 'ikki', '2️⃣'], ['три', 'uch', '3️⃣'], ['пять', 'besh', '5️⃣'], ['десять', "o'n", '🔟'], ['сто', 'yuz', '💯']],
        [['Мне двадцать пять лет.', 'Men yigirma besh yoshdaman.', ['Yigirma besh yoshdaman.']], ['Сколько стоит?', 'Qancha turadi?', ['Necha pul?']], ['Десять рублей, пожалуйста.', "O'n rubl, iltimos."], ['У меня двое детей.', 'Mening ikkita farzandim bor.', ['Ikkita farzandim bor.', 'Ikki farzandim bor.']]],
      ],
      [
        [['час', 'soat', '⏰'], ['минута', 'daqiqa', '⏱️', ['minut']], ['сегодня', 'bugun', '📅'], ['завтра', 'ertaga', '➡️'], ['понедельник', 'dushanba', '🗓️'], ['пятница', 'juma', '🎉']],
        [['Сколько времени?', 'Soat necha?', ['Soat nechchi?']], ['Сейчас восемь часов.', 'Hozir soat sakkiz.', ['Soat sakkiz.']], ['Я начинаю работу в семь.', 'Men ishni soat yettida boshlayman.', ['Ishni soat yettida boshlayman.']], ['В воскресенье я свободен.', "Yakshanba kuni men bo'shman.", ["Yakshanba kuni bo'shman."], ['В воскресенье я свободна.']]],
      ],
    ],
  },
  // 4. Ish joyida
  {
    guide: [
      ['Kasbim', "Kasb aytilganda «-man» qo'shimchasi kerak emas: «Я водитель» — men haydovchiman. «Я работаю на складе» — men omborda ishlayman.", [['Я строитель.', 'Men quruvchiman.'], ['Я работаю на стройке.', 'Men qurilishda ishlayman.']]],
      ["Ehtiyot bo'ling!", "Ish joyidagi buyruqlar: «Осторожно!» — ehtiyot bo'ling, «Стоп!» — to'xtang, «Не трогайте!» — tegmang. «Наденьте каску» — kaska kiying.", [['Осторожно!', "Ehtiyot bo'ling!"], ['Наденьте каску.', 'Kaska kiying.']]],
    ],
    lessons: [
      [
        [['работа', 'ish', '💼'], ['водитель', 'haydovchi', '🚚'], ['строитель', 'quruvchi', '👷'], ['повар', 'oshpaz', '👨‍🍳'], ['начальник', 'boshliq', '🧑‍💼', ['rahbar']], ['коллега', 'hamkasb', '🤝']],
        [['Я водитель.', 'Men haydovchiman.', ['Haydovchiman.']], ['Где начальник?', 'Boshliq qayerda?', ['Rahbar qayerda?']], ['Это мой коллега.', 'Bu mening hamkasbim.', ['Bu hamkasbim.']], ['Я работаю на складе.', 'Men omborda ishlayman.', ['Omborda ishlayman.']]],
      ],
      [
        [['каска', 'kaska', '⛑️'], ['перчатки', "qo'lqoplar", '🧤', ["qo'lqop"]], ['опасно', 'xavfli', '⚠️'], ['осторожно', "ehtiyot bo'ling", '🦺', ['ehtiyot']], ['перерыв', 'tanaffus', '☕'], ['помочь', 'yordam bermoq', '🆘', ['yordam berish']]],
        [['Осторожно!', "Ehtiyot bo'ling!"], ['Наденьте каску.', 'Kaska kiying.', ['Kaskani kiying.']], ['Помогите мне, пожалуйста.', 'Menga yordam bering, iltimos.', ['Iltimos, menga yordam bering.']], ['Когда перерыв?', 'Tanaffus qachon?']],
      ],
    ],
  },
  // 5. Idora va hujjatlar
  {
    guide: [
      ['У меня есть / Мне нужен', "«У меня есть» — menda bor. «Мне нужен / нужна / нужно» — menga kerak (so'zning jinsiga qarab). Rossiyada migrantlar uchun asosiy hujjatlar: patent, ro'yxatdan o'tish (регистрация), migratsiya kartasi.", [['У меня есть паспорт.', 'Menda pasport bor.'], ['Мне нужна регистрация.', "Menga ro'yxatdan o'tish kerak."]]],
      ['Navbat va qabul', "«Очередь» — navbat, «запись» — oldindan yozilish. «Мне назначено на десять» — menga soat o'nga belgilangan. «Окно» — xizmat ko'rsatish darchasi.", [['Где очередь?', 'Navbat qayerda?'], ['Мне назначено на десять.', "Menga soat o'nga belgilangan."]]],
    ],
    lessons: [
      [
        [['паспорт', 'pasport', '🛂'], ['патент', 'patent', '📄'], ['регистрация', "ro'yxatdan o'tish", '🏠', ['propiska']], ['миграционная карта', 'migratsiya kartasi', '🪪'], ['подпись', 'imzo', '✍️'], ['фото', 'rasm', '📷', ['surat']]],
        [['Вот мой паспорт.', 'Mana mening pasportim.', ['Mana pasportim.']], ['Мне нужен патент.', 'Menga patent kerak.'], ['Подпишите здесь, пожалуйста.', "Shu yerga imzo qo'ying, iltimos."], ['Какой у вас адрес?', 'Manzilingiz qanday?', ['Manzilingiz qayer?']]],
      ],
      [
        [['очередь', 'navbat', '🧍'], ['запись', 'yozilish', '🗓️', ['oldindan yozilish']], ['окно', 'darcha', '🪟', ['oyna']], ['номер', 'raqam', '🔢'], ['утром', 'ertalab', '🌅'], ['документы', 'hujjatlar', '📁']],
        [['Мне назначено на десять.', "Menga soat o'nga belgilangan."], ['Где очередь?', 'Navbat qayerda?'], ['Подождите здесь, пожалуйста.', 'Shu yerda kuting, iltimos.', ['Iltimos, shu yerda kuting.']], ['Какие документы нужны?', 'Qanday hujjatlar kerak?', ['Qaysi hujjatlar kerak?']]],
      ],
    ],
  },
  // 6. Shifokorda
  {
    guide: [
      ['У меня болит', "Og'riqni aytish: «У меня болит голова» — boshim og'riyapti. «У меня температура» — isitmam bor.", [['У меня болит спина.', "Belim og'riyapti."], ['У меня температура.', 'Isitmam bor.']]],
      ['Tez yordam', "Rossiyada umumiy favqulodda raqam — 112, tez yordam — 103. Tibbiy sug'urta polisi bo'lsa, poliklinikada davolanish mumkin.", [['Мне нужен врач.', 'Menga shifokor kerak.'], ['Вызовите скорую!', 'Tez yordam chaqiring!']]],
    ],
    lessons: [
      [
        [['врач', 'shifokor', '🩺', ['doktor', 'vrach']], ['голова', 'bosh', '🧠'], ['живот', 'qorin', '🫃'], ['спина', 'bel', '🧍', ['orqa']], ['боль', "og'riq", '🤕'], ['температура', 'isitma', '🌡️', ['harorat']]],
        [['Я болен.', 'Men kasalman.', ['Kasalman.'], ['Я больна.']], ['У меня болит голова.', "Boshim og'riyapti.", ["Mening boshim og'riyapti."]], ['У меня температура.', 'Isitmam bor.', ['Haroratim bor.']], ['Мне нужен врач.', 'Menga shifokor kerak.']],
      ],
      [
        [['аптека', 'dorixona', '💊', ['apteka']], ['лекарство', 'dori', '💉'], ['таблетка', 'tabletka', '⚪', ['hap']], ['рецепт', 'retsept', '📋'], ['три раза', 'uch marta', '3️⃣'], ['каждый день', 'har kuni', '🔁']],
        [['Где аптека?', 'Dorixona qayerda?', ['Apteka qayerda?']], ['Три раза в день.', 'Kuniga uch marta.'], ['У меня есть рецепт.', 'Menda retsept bor.', ['Retseptim bor.']], ['Принимайте одну таблетку утром.', 'Ertalab bitta tabletka iching.', ['Ertalab bitta tabletka qabul qiling.']]],
      ],
    ],
  },
  // 7. Uy-joy
  {
    guide: [
      ['Есть va нет', "«Есть» — bor: «В квартире есть кухня» — kvartirada oshxona bor. «Нет» — yo'q: «Нет горячей воды» — issiq suv yo'q.", [['В квартире две комнаты.', 'Kvartirada ikkita xona bor.'], ['Нет горячей воды.', "Issiq suv yo'q."]]],
      ['Не работает', "Nosozlik: «... не работает» — ... ishlamayapti, «сломался» — buzilib qoldi. Uy egasi — «хозяин квартиры».", [['Душ не работает.', 'Dush ishlamayapti.'], ['Позвоните хозяину, пожалуйста.', "Uy egasiga qo'ng'iroq qiling, iltimos."]]],
    ],
    lessons: [
      [
        [['квартира', 'kvartira', '🏢'], ['комната', 'xona', '🚪'], ['кухня', 'oshxona', '🍳'], ['ванная', 'hammom', '🛁', ['vannaxona']], ['кровать', 'karavot', '🛏️', ['krovat']], ['ключ', 'kalit', '🔑']],
        [['Я живу в маленькой квартире.', 'Men kichkina kvartirada yashayman.', ['Kichkina kvartirada yashayman.']], ['В квартире две комнаты.', 'Kvartirada ikkita xona bor.', ['Kvartirada ikki xona bor.']], ['Где ванная?', 'Hammom qayerda?', ['Vannaxona qayerda?']], ['У меня есть ключ.', 'Menda kalit bor.', ['Kalitim bor.']]],
      ],
      [
        [['отопление', 'isitish', '🔥'], ['вода', 'suv', '💧'], ['свет', 'chiroq', '💡', ['elektr']], ['сломан', 'buzilgan', '🔧', ['buzuq']], ['хозяин', 'uy egasi', '🧑‍💼'], ['починить', 'tuzatmoq', '🛠️', ["ta'mirlamoq"]]],
        [['Отопление не работает.', 'Isitish ishlamayapti.'], ['Нет горячей воды.', "Issiq suv yo'q."], ['Свет не работает.', 'Chiroq ishlamayapti.'], ['Когда вы можете починить?', 'Qachon tuzata olasiz?', ["Qachon ta'mirlay olasiz?"]]],
      ],
    ],
  },
  // 8. Transport
  {
    guide: [
      ['Билет', "«Один билет до ..., пожалуйста» — ...gacha bitta chipta, iltimos. «До» dan keyin so'z oxiri o'zgaradi: Казань → до Казани.", [['Один билет до Казани, пожалуйста.', 'Qozongacha bitta chipta, iltimos.'], ['Сколько стоит билет?', 'Chipta qancha turadi?']]],
      ["Yo'l so'rash", "«Извините, где ...?» — kechirasiz, ... qayerda? «Налево» — chapga, «направо» — o'ngga, «прямо» — to'g'riga.", [['Извините, где вокзал?', 'Kechirasiz, vokzal qayerda?'], ['Идите прямо.', "To'g'riga yuring."]]],
    ],
    lessons: [
      [
        [['билет', 'chipta', '🎫', ['bilet']], ['автобус', 'avtobus', '🚌'], ['поезд', 'poyezd', '🚆'], ['вокзал', 'vokzal', '🚉'], ['остановка', 'bekat', '🚏', ['ostanovka']], ['метро', 'metro', '🚇']],
        [['Один билет до Казани, пожалуйста.', 'Qozongacha bitta chipta, iltimos.'], ['Когда отправляется поезд?', "Poyezd qachon jo'naydi?", ['Poyezd qachon ketadi?']], ['Какой автобус идёт в центр?', 'Markazga qaysi avtobus boradi?', [], ['Какой автобус идет в центр?']], ['Где метро?', 'Metro qayerda?']],
      ],
      [
        [['налево', 'chapga', '⬅️'], ['направо', "o'ngga", '➡️'], ['прямо', "to'g'riga", '⬆️'], ['улица', "ko'cha", '🛣️'], ['карта', 'xarita', '🗺️'], ['близко', 'yaqin', '📍']],
        [['Извините, где вокзал?', 'Kechirasiz, vokzal qayerda?'], ['Поверните налево.', 'Chapga buriling.'], ['Идите прямо.', "To'g'riga yuring.", ["To'g'ri boring."]], ['Это далеко?', 'Bu uzoqmi?', ['Uzoqmi?']]],
      ],
    ],
  },
  // 9. Ishga kirish (A2)
  {
    guide: [
      ["O'tgan zamon", "O'tgan zamonda fe'l oxiri «-л» (erkak) yoki «-ла» (ayol) bo'ladi: «Я работал» / «Я работала» — men ishlaganman.", [['Я работал в гостинице.', 'Men mehmonxonada ishlaganman.'], ['У меня три года опыта.', 'Uch yillik tajribam bor.']]],
      ['Mehnat shartnomasi', "«Трудовой договор» — mehnat shartnomasi, «зарплата» — maosh, «смена» — smena, «отпуск» — ta'til. Shartnomasiz ishlamang: u sizni himoya qiladi.", [['Какая зарплата?', 'Maosh qancha?'], ['Где мой договор?', 'Shartnomam qayerda?']]],
    ],
    lessons: [
      [
        [['вакансия', "bo'sh ish o'rni", '📢', ['vakansiya']], ['опыт', 'tajriba', '📈'], ['резюме', 'rezyume', '📄'], ['собеседование', 'suhbat', '🗣️', ['intervyu']], ['навыки', "ko'nikmalar", '🧰', ['malaka']], ['искать', 'qidirmoq', '🔍', ['izlamoq']]],
        [['Я ищу работу.', 'Men ish qidiryapman.', ['Ish qidiryapman.']], ['Я работал в гостинице два года.', 'Men ikki yil mehmonxonada ishlaganman.', ['Ikki yil mehmonxonada ishlaganman.'], ['Я работала в гостинице два года.']], ['Я могу начать в понедельник.', 'Dushanbadan boshlay olaman.', ['Dushanba kuni boshlay olaman.']], ['Вот моё резюме.', 'Mana mening rezyumem.', ['Mana rezyumem.'], ['Вот мое резюме.']]],
      ],
      [
        [['договор', 'shartnoma', '📑'], ['зарплата', 'maosh', '💵', ['ish haqi', 'oylik']], ['смена', 'smena', '🔄'], ['отпуск', "ta'til", '🏖️'], ['сверхурочные', "qo'shimcha soatlar", '⏳', ["qo'shimcha ish"]], ['аванс', 'avans', '💰', ["oldindan to'lov"]]],
        [['Какая зарплата в час?', 'Soatiga qancha maosh?'], ['Я работаю в ночную смену.', 'Men tungi smenada ishlayman.', ['Tungi smenada ishlayman.']], ['Можно сначала прочитать договор?', "Avval shartnomani o'qisam bo'ladimi?"], ['Мне не заплатили зарплату.', "Menga maosh to'lashmadi.", ["Maoshimni to'lashmadi."]]],
      ],
    ],
  },
  // 10. Bank va pul
  {
    guide: [
      ['Bankda', "Hisob ochish: «Я хочу открыть счёт» — hisob ochmoqchiman. Ko'p banklar pasport va ro'yxatdan o'tish hujjatini so'raydi.", [['Я хочу открыть счёт.', 'Hisob ochmoqchiman.'], ['Моя карта не работает.', 'Kartam ishlamayapti.']]],
      ["Pul jo'natish", "«Перевод» — o'tkazma, «комиссия» — komissiya, «курс» — valyuta kursi. «ИНН» — soliq to'lovchi raqami.", [['Какая комиссия?', 'Komissiya qancha?'], ['Я хочу отправить деньги домой.', "Uyga pul jo'natmoqchiman."]]],
    ],
    lessons: [
      [
        [['счёт', 'hisob', '🏦', ['bank hisobi']], ['карта', 'karta', '💳'], ['наличные', 'naqd pul', '💵', ['naqd']], ['пин-код', 'PIN-kod', '🔢', ['pin kod']], ['баланс', 'balans', '📊', ['qoldiq']], ['банкомат', 'bankomat', '🏧']],
        [['Я хочу открыть счёт.', 'Hisob ochmoqchiman.', ['Men hisob ochmoqchiman.'], ['Я хочу открыть счет.']], ['Моя карта не работает.', 'Kartam ishlamayapti.', ['Mening kartam ishlamayapti.']], ['Я забыл пин-код.', 'PIN-kodimni unutdim.', ['Pin kodimni unutdim.'], ['Я забыла пин-код.']], ['Можно оплатить картой?', "Karta bilan to'lasam bo'ladimi?"]],
      ],
      [
        [['перевод', "o'tkazma", '🔁', ["pul o'tkazish"]], ['комиссия', 'komissiya', '🧾'], ['курс', 'valyuta kursi', '💱', ['kurs']], ['чек', 'chek', '🧾'], ['налог', 'soliq', '🏛️'], ['ИНН', 'soliq raqami', '🪪', ['INN']]],
        [['Я хочу отправить деньги в Узбекистан.', "O'zbekistonga pul jo'natmoqchiman."], ['Какая комиссия?', 'Komissiya qancha?'], ['Какой сегодня курс?', 'Bugun kurs qanday?', ['Bugungi kurs qancha?', 'Bugun valyuta kursi qancha?']], ['Мне нужен ИНН.', 'Menga soliq raqami kerak.', ['Menga INN kerak.']]],
      ],
    ],
  },
  // 11. Sog'liq
  {
    guide: [
      ['Записаться к врачу', "«Я хочу записаться к врачу» — shifokor qabuliga yozilmoqchiman. Kasallik qachondan beri: «уже три дня» — uch kundan beri.", [['Я хочу записаться к врачу.', 'Shifokor qabuliga yozilmoqchiman.'], ['Я кашляю уже три дня.', "Uch kundan beri yo'talyapman."]]],
      ['Favqulodda holat', "112 — umumiy favqulodda raqam, 103 — tez yordam. Qisqa ayting: nima bo'ldi va manzil.", [['Произошла авария.', "Avariya bo'ldi."], ['Он не может дышать.', 'U nafas ola olmayapti.']]],
    ],
    lessons: [
      [
        [['запись к врачу', 'shifokorga yozilish', '🗓️', ['qabulga yozilish']], ['кашель', "yo'tal", '😷'], ['простуда', 'shamollash', '🤧'], ['аллергия', 'allergiya', '🌼'], ['полис', "sug'urta polisi", '🛡️', ['polis']], ['анализ крови', 'qon tahlili', '🩸', ['qon analizi']]],
        [['Я хочу записаться к врачу.', 'Shifokor qabuliga yozilmoqchiman.', ['Shifokorga yozilmoqchiman.']], ['Я кашляю уже три дня.', "Uch kundan beri yo'talyapman."], ['У меня аллергия на пенициллин.', 'Menda penitsillinga allergiya bor.', ['Penitsillinga allergiyam bor.']], ['Нужно сдать анализ крови?', 'Qon tahlili topshirish kerakmi?', ['Qon tahlili kerakmi?']]],
      ],
      [
        [['скорая помощь', 'tez yordam', '🚑'], ['авария', 'avariya', '💥', ['baxtsiz hodisa']], ['больница', 'kasalxona', '🏥', ['shifoxona']], ['кровь', 'qon', '🩸'], ['упасть', 'yiqilmoq', '⬇️'], ['срочно', 'shoshilinch', '🚨', ['tezda']]],
        [['Вызовите скорую!', 'Tez yordam chaqiring!'], ['Произошла авария.', "Avariya bo'ldi.", ['Baxtsiz hodisa yuz berdi.']], ['Мой коллега упал.', 'Hamkasbim yiqilib tushdi.', ['Mening hamkasbim yiqildi.', 'Hamkasbim yiqildi.']], ['Где ближайшая больница?', 'Eng yaqin kasalxona qayerda?']],
      ],
    ],
  },
  // 12. Ijara va qo'shnilar
  {
    guide: [
      ['Аренда', "«Аренда» — ijara, «залог» — garov puli, «коммуналка» (kommunal xizmatlar) — kommunal to'lovlar. So'rang: «Коммуналка включена?»", [['Сколько стоит аренда?', 'Ijara qancha turadi?'], ['Коммуналка включена?', "Kommunal to'lovlar ichidami?"]]],
      ["Qo'shnilar", "Muloyim iltimos: «Не могли бы вы ...?» — ... qila olmaysizmi? Masalan: «Не могли бы вы потише?» — biroz sekinroq bo'la olasizmi?", [['Я ваш новый сосед.', "Men yangi qo'shningizman."], ['Не могли бы вы потише?', "Biroz sekinroq bo'la olasizmi?"]]],
    ],
    lessons: [
      [
        [['аренда', 'ijara', '🏠'], ['залог', 'garov puli', '💰', ['depozit', 'zalog']], ['коммуналка', "kommunal to'lovlar", '🧾', ['kommunal']], ['хозяйка', 'uy bekasi', '👩‍💼', ['uy egasi']], ['мебель', 'mebel', '🛋️', ['jihoz']], ['переехать', "ko'chib o'tmoq", '📦', ["ko'chib kirmoq"]]],
        [['Сколько стоит аренда?', 'Ijara qancha turadi?', ['Ijara qancha?']], ['Коммуналка включена?', "Kommunal to'lovlar ichidami?", ["Kommunal to'lovlar kiradimi?"]], ['Когда я могу переехать?', "Qachon ko'chib o'ta olaman?", ["Qachon ko'chib kira olaman?"]], ['Верните, пожалуйста, залог.', 'Garov pulini qaytarib bering, iltimos.', ['Iltimos, garov pulini qaytaring.']]],
      ],
      [
        [['сосед', "qo'shni", '🏘️'], ['шум', 'shovqin', '🔊'], ['мусор', 'chiqindi', '🗑️', ['axlat']], ['тихо', 'tinch', '🤫', ['jim']], ['посылка', 'posilka', '📦', ["jo'natma"]], ['дверь', 'eshik', '🚪']],
        [['Я ваш новый сосед.', "Men yangi qo'shningizman.", ["Men sizning yangi qo'shningizman."]], ['Не могли бы вы потише?', "Biroz sekinroq bo'la olasizmi?", ["Biroz tinchroq bo'la olasizmi?"]], ['Куда выбрасывать мусор?', 'Chiqindini qayerga tashlash kerak?', ['Axlatni qayerga tashlayman?']], ['У меня для вас посылка.', 'Menda siz uchun posilka bor.', ['Sizga posilka bor.']]],
      ],
    ],
  },
  // 13. Shaharda
  {
    guide: [
      ['В магазине', "«Сколько это стоит?» — bu qancha turadi? «Мне, пожалуйста, ...» — menga ... bering, iltimos. «Пакет нужен?» — paket kerakmi?", [['Сколько это стоит?', 'Bu qancha turadi?'], ['Мне хлеб, пожалуйста.', 'Menga non bering, iltimos.']]],
      ['На почте', "«Почта» — pochta. «Я хочу отправить посылку» — posilka jo'natmoqchiman. «Марка» — marka, «конверт» — konvert.", [['Я хочу отправить посылку.', "Posilka jo'natmoqchiman."], ['Одну марку, пожалуйста.', 'Bitta marka, iltimos.']]],
    ],
    lessons: [
      [
        [['магазин', "do'kon", '🏪'], ['хлеб', 'non', '🍞'], ['молоко', 'sut', '🥛'], ['пакет', 'paket', '🛍️', ['xalta']], ['цена', 'narx', '🏷️'], ['дёшево', 'arzon', '💸']],
        [['Сколько это стоит?', 'Bu qancha turadi?', ['Bu necha pul?']], ['Мне хлеб, пожалуйста.', 'Menga non bering, iltimos.', ['Non bering, iltimos.']], ['Пакет нужен?', 'Paket kerakmi?'], ['Это слишком дорого.', 'Bu juda qimmat.', ['Juda qimmat.']]],
      ],
      [
        [['почта', 'pochta', '🏤'], ['марка', 'marka', '📮'], ['письмо', 'xat', '✉️'], ['конверт', 'konvert', '📨'], ['отправить', "jo'natmoq", '📤', ['yubormoq']], ['получить', 'olmoq', '📥', ['qabul qilmoq']]],
        [['Где почта?', 'Pochta qayerda?'], ['Я хочу отправить посылку в Узбекистан.', "O'zbekistonga posilka jo'natmoqchiman."], ['Сколько дней идёт посылка?', 'Posilka necha kunda yetib boradi?', [], ['Сколько дней идет посылка?']], ['Я пришёл за посылкой.', 'Posilka olgani keldim.', ['Posilkani olgani keldim.'], ['Я пришел за посылкой.', 'Я пришла за посылкой.']]],
      ],
    ],
  },
]);
