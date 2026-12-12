// Safar AI — Ingliz tili (A1–A2, Britaniya varianti), o'zbek tilida. Mavzular chet elda ishlash va yashash uchun.
// Maqsad tildagi matn `fr` maydonida saqlanadi (kurs sxemasi barcha tillar uchun bir xil).
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const EN_COURSE: Unit[] = buildCourse([
  // 1. Salomlashish
  {
    guide: [
      ['Hello va Hi', "«Hello» — har kimga aytsa bo'ladigan salom. «Hi» — do'st va hamkasblarga, oddiyroq. Ertalab «Good morning», tushdan keyin «Good afternoon», kechqurun «Good evening».", [['Good morning!', 'Xayrli tong!'], ['Hi, Tom!', 'Salom, Tom!']]],
      ['Please va thank you', "Inglizlar «please» (iltimos) va «thank you» (rahmat) so'zlarini juda ko'p ishlatadi. Ish joyida har bir iltimosga «please» qo'shing.", [['Thank you very much.', 'Katta rahmat.'], ['Yes, please.', 'Ha, iltimos.']]],
    ],
    lessons: [
      [
        [['hello', 'salom', '👋', ['assalomu alaykum']], ['goodbye', 'xayr', '🚪', ["ko'rishguncha"]], ['yes', 'ha', '✅'], ['no', "yo'q", '❌'], ['please', 'iltimos', '🙏'], ['thank you', 'rahmat', '💐', ['tashakkur']]],
        [['Hello!', 'Salom!', ['Assalomu alaykum!']], ['Thank you very much.', 'Katta rahmat.', ['Juda katta rahmat.']], ['Yes, please.', 'Ha, iltimos.'], ['Goodbye!', 'Xayr!', ["Ko'rishguncha!"]]],
      ],
      [
        [['good morning', 'xayrli tong', '🌅'], ['good evening', 'xayrli kech', '🌆'], ['good night', 'xayrli tun', '🌙'], ['see you', "ko'rishguncha", '👀', ["ko'rishamiz"]], ['sorry', 'kechirasiz', '🙇', ['uzr']], ['fine', 'yaxshi', '👍']],
        [['Good morning!', 'Xayrli tong!'], ['How are you?', 'Qalaysiz?', ['Ahvolingiz qalay?', 'Yaxshimisiz?']], ['I am fine, thank you.', 'Yaxshiman, rahmat.', ['Men yaxshiman, rahmat.'], ["I'm fine, thank you."]], ['See you tomorrow!', "Ertaga ko'rishguncha!", ["Ertaga ko'rishamiz!"]]],
      ],
    ],
  },
  // 2. O'zim haqimda
  {
    guide: [
      ['I am / I come from', "«I am» (qisqasi «I'm») — men ...man. «I am from ...» — men ...danman. Mamlakat va shahar nomlari katta harf bilan yoziladi.", [['I am from Uzbekistan.', "Men O'zbekistondanman."], ['My name is Aziz.', 'Mening ismim Aziz.']]],
      ['Savol berish', "Savol so'zlari: «What» — nima, «Where» — qayerda, «How» — qanday. «What is your name?» — ismingiz nima?", [['Where do you live?', 'Qayerda yashaysiz?'], ['What is your name?', 'Ismingiz nima?']]],
    ],
    lessons: [
      [
        [['name', 'ism', '🏷️'], ['I', 'men', '🙋'], ['you', 'siz', '👉', ['sen']], ['man', 'erkak', '👨'], ['woman', 'ayol', '👩'], ['friend', "do'st", '🤝']],
        [['My name is Aziz.', 'Mening ismim Aziz.', ['Ismim Aziz.']], ['What is your name?', 'Ismingiz nima?', ['Sizning ismingiz nima?'], ["What's your name?"]], ['Nice to meet you.', 'Tanishganimdan xursandman.'], ['This is my friend.', "Bu mening do'stim.", ["Bu do'stim."]]],
      ],
      [
        [['Uzbekistan', "O'zbekiston", '🇺🇿'], ['country', 'mamlakat', '🌍', ['davlat']], ['city', 'shahar', '🏙️'], ['to live', 'yashamoq', '🏠', ['yashash']], ['to work', 'ishlamoq', '🛠️', ['ishlash']], ['here', 'bu yerda', '📍', ['shu yerda']]],
        [['I am from Uzbekistan.', "Men O'zbekistondanman.", ["O'zbekistondanman."], ["I'm from Uzbekistan."]], ['Where are you from?', 'Qayerdansiz?', ['Siz qayerdansiz?']], ['I live in London.', 'Men Londonda yashayman.', ['Londonda yashayman.']], ['I work here.', 'Men shu yerda ishlayman.', ['Shu yerda ishlayman.', 'Men bu yerda ishlayman.']]],
      ],
    ],
  },
  // 3. Raqamlar va vaqt
  {
    guide: [
      ['Raqamlar', '1–10: one, two, three, four, five, six, seven, eight, nine, ten. 20 — twenty, 100 — one hundred. Britaniya puli — funt (pound).', [['I have two children.', 'Mening ikkita farzandim bor.'], ['Ten pounds, please.', "O'n funt, iltimos."]]],
      ['Soat va kunlar', "Soat: «It is eight o'clock» — soat sakkiz. «Half past seven» — yetti yarim. Ish kunlari — Monday (dushanba) dan Friday (juma) gacha.", [["It is eight o'clock.", 'Soat sakkiz.'], ['I work on Monday.', 'Men dushanba kuni ishlayman.']]],
    ],
    lessons: [
      [
        [['one', 'bir', '1️⃣'], ['two', 'ikki', '2️⃣'], ['three', 'uch', '3️⃣'], ['five', 'besh', '5️⃣'], ['ten', "o'n", '🔟'], ['hundred', 'yuz', '💯']],
        [['I am twenty-five years old.', 'Men yigirma besh yoshdaman.', ['Yigirma besh yoshdaman.'], ["I'm twenty-five years old.", 'I am twenty five years old.']], ['How much is it?', 'Bu qancha turadi?', ['Necha pul?', 'Qancha turadi?']], ['Ten pounds, please.', "O'n funt, iltimos."], ['I have two children.', 'Mening ikkita farzandim bor.', ['Ikkita farzandim bor.', 'Ikki farzandim bor.']]],
      ],
      [
        [['hour', 'soat', '⏰'], ['minute', 'daqiqa', '⏱️', ['minut']], ['today', 'bugun', '📅'], ['tomorrow', 'ertaga', '➡️'], ['Monday', 'dushanba', '🗓️'], ['Friday', 'juma', '🎉']],
        [['What time is it?', 'Soat necha?', ['Soat nechchi?']], ["It is eight o'clock.", 'Soat sakkiz.', [], ["It's eight o'clock."]], ['I start work at seven.', 'Men ishni soat yettida boshlayman.', ['Ishni soat yettida boshlayman.']], ['I am free on Sunday.', "Yakshanba kuni bo'shman.", ["Men yakshanba kuni bo'shman."], ["I'm free on Sunday."]]],
      ],
    ],
  },
  // 4. Ish joyida
  {
    guide: [
      ['Kasb nomlari', "Kasb oldidan «a» qo'yiladi: «I am a driver» — men haydovchiman. Unli tovush oldidan «an»: «an electrician» — elektrik.", [['I am a builder.', 'Men quruvchiman.'], ['She is a nurse.', 'U hamshira.']]],
      ['Buyruq va ogohlantirish', "Xavfsizlik belgilarida buyruq shakli: «Be careful!» — ehtiyot bo'ling, «Stop!» — to'xtang, «Do not touch!» — tegmang.", [['Be careful!', "Ehtiyot bo'ling!"], ['Wear a helmet.', 'Kaska kiying.']]],
    ],
    lessons: [
      [
        [['job', 'ish', '💼'], ['driver', 'haydovchi', '🚚'], ['builder', 'quruvchi', '👷'], ['cook', 'oshpaz', '👨‍🍳'], ['boss', 'boshliq', '🧑‍💼', ['rahbar']], ['colleague', 'hamkasb', '🤝']],
        [['I am a driver.', 'Men haydovchiman.', ['Haydovchiman.'], ["I'm a driver."]], ['Where is the boss?', 'Boshliq qayerda?', ['Rahbar qayerda?']], ['This is my colleague.', 'Bu mening hamkasbim.', ['Bu hamkasbim.']], ['I work in a warehouse.', 'Men omborda ishlayman.', ['Omborda ishlayman.']]],
      ],
      [
        [['helmet', 'kaska', '⛑️'], ['gloves', "qo'lqop", '🧤', ["qo'lqoplar"]], ['danger', 'xavf', '⚠️'], ['careful', 'ehtiyotkor', '🦺', ['ehtiyot']], ['break', 'tanaffus', '☕'], ['to help', 'yordam bermoq', '🆘', ['yordam berish']]],
        [['Be careful!', "Ehtiyot bo'ling!"], ['Wear your helmet.', 'Kaskangizni kiying.', ['Kaskani kiying.']], ['Can you help me?', 'Menga yordam bera olasizmi?', ['Yordam bera olasizmi?']], ['When is the break?', 'Tanaffus qachon?']],
      ],
    ],
  },
  // 5. Idora va hujjatlar
  {
    guide: [
      ['I have / I need', "«I have» — menda bor, «I need» — menga kerak. Idorada ko'p ishlatiladi: «I need a form» — menga anketa kerak.", [['I have a visa.', 'Menda viza bor.'], ['I need help.', 'Menga yordam kerak.']]],
      ['Appointment', "Britaniyada ko'p idoralarga oldindan yoziladi: «appointment» — uchrashuv (qabul) vaqti. Kelganda: «I have an appointment at ten».", [['I have an appointment.', 'Mening uchrashuvim bor.'], ['Can I book an appointment?', "Qabulga yozilsam bo'ladimi?"]]],
    ],
    lessons: [
      [
        [['passport', 'pasport', '🛂'], ['visa', 'viza', '📄'], ['form', 'anketa', '📝', ['blanka']], ['address', 'manzil', '🏠'], ['signature', 'imzo', '✍️'], ['photo', 'rasm', '📷', ['surat']]],
        [['Here is my passport.', 'Mana mening pasportim.', ['Mana pasportim.']], ['I need a form.', 'Menga anketa kerak.', ['Menga blanka kerak.']], ['Sign here, please.', "Shu yerga imzo qo'ying, iltimos.", ["Bu yerga imzo qo'ying, iltimos."]], ['What is your address?', 'Manzilingiz qanday?', ['Manzilingiz qayer?']]],
      ],
      [
        [['appointment', 'qabul vaqti', '🗓️', ['uchrashuv vaqti']], ['office', 'idora', '🏢', ['ofis']], ['queue', 'navbat', '🧍'], ['number', 'raqam', '🔢'], ['morning', 'ertalab', '🌅'], ['afternoon', 'tushdan keyin', '🌤️']],
        [['I have an appointment at ten.', "Soat o'nda qabulim bor.", ["Mening soat o'nda uchrashuvim bor."]], ['Where is the office?', 'Idora qayerda?', ['Ofis qayerda?']], ['Please wait here.', 'Shu yerda kuting, iltimos.', ['Iltimos, shu yerda kuting.']], ['Is this the queue?', 'Navbat shumi?', ['Bu navbatmi?']]],
      ],
    ],
  },
  // 6. Shifokorda
  {
    guide: [
      ['It hurts', "Og'riqni aytish: «My head hurts» — boshim og'riyapti. «I have a cold» — shamollaganman.", [['My back hurts.', "Belim og'riyapti."], ['I have a cold.', 'Shamollaganman.']]],
      ['GP va NHS', "Britaniyada avval oilaviy shifokorga (GP) yoziladi. Hayot xavf ostida bo'lsa — 999. Shoshilinch emas, lekin maslahat kerak bo'lsa — 111.", [['I need a doctor.', 'Menga shifokor kerak.'], ['Call an ambulance!', 'Tez yordam chaqiring!']]],
    ],
    lessons: [
      [
        [['doctor', 'shifokor', '🩺', ['doktor', 'vrach']], ['head', 'bosh', '🧠'], ['stomach', 'qorin', '🫃', ['oshqozon']], ['back', 'bel', '🧍', ['orqa']], ['pain', "og'riq", '🤕'], ['fever', 'isitma', '🌡️', ['harorat']]],
        [['I am ill.', 'Men kasalman.', ['Kasalman.'], ["I'm ill.", 'I am sick.']], ['My head hurts.', "Boshim og'riyapti.", ["Mening boshim og'riyapti."]], ['I have a fever.', 'Isitmam bor.', ['Haroratim bor.']], ['I need a doctor.', 'Menga shifokor kerak.']],
      ],
      [
        [['pharmacy', 'dorixona', '💊', ['apteka']], ['medicine', 'dori', '💉'], ['tablet', 'tabletka', '⚪', ['hap']], ['prescription', 'retsept', '📋'], ['three times', 'uch marta', '3️⃣'], ['every day', 'har kuni', '🔁']],
        [['Where is the pharmacy?', 'Dorixona qayerda?', ['Apteka qayerda?']], ['Three times a day.', 'Kuniga uch marta.'], ['I have a prescription.', 'Menda retsept bor.', ['Retseptim bor.']], ['Take one tablet in the morning.', 'Ertalab bitta tabletka iching.', ['Ertalab bitta tabletka qabul qiling.']]],
      ],
    ],
  },
  // 7. Uy-joy
  {
    guide: [
      ['There is / there are', "«There is» — bor (bitta narsa), «there are» — bor (ko'p narsa). «There is a kitchen» — oshxona bor. «There is no ...» — ... yo'q.", [['There are two rooms.', 'Ikkita xona bor.'], ['There is no hot water.', "Issiq suv yo'q."]]],
      ['Uyda nosozlik', "Nosozlikni uy egasiga (landlord) ayting: «The heating is broken» — isitish buzilgan. «It does not work» — ishlamayapti.", [['The shower does not work.', 'Dush ishlamayapti.'], ['Please call the landlord.', "Iltimos, uy egasiga qo'ng'iroq qiling."]]],
    ],
    lessons: [
      [
        [['flat', 'kvartira', '🏢', ['xonadon']], ['room', 'xona', '🚪'], ['kitchen', 'oshxona', '🍳'], ['bathroom', 'hammom', '🛁', ['vannaxona']], ['bed', 'karavot', '🛏️', ['krovat']], ['key', 'kalit', '🔑']],
        [['I live in a small flat.', 'Men kichkina kvartirada yashayman.', ['Kichkina kvartirada yashayman.']], ['There are two rooms.', 'Ikkita xona bor.', ['Ikki xona bor.']], ['Where is the bathroom?', 'Hammom qayerda?', ['Vannaxona qayerda?']], ['I have a key.', 'Menda kalit bor.', ['Kalitim bor.']]],
      ],
      [
        [['heating', 'isitish', '🔥'], ['water', 'suv', '💧'], ['light', 'chiroq', '💡'], ['broken', 'buzilgan', '🔧', ['buzuq']], ['landlord', 'uy egasi', '🧑‍💼'], ['to repair', 'tuzatmoq', '🛠️', ["ta'mirlamoq"]]],
        [['The heating is broken.', 'Isitish buzilgan.', ['Isitish ishlamayapti.']], ['There is no hot water.', "Issiq suv yo'q."], ['The light does not work.', 'Chiroq ishlamayapti.', [], ["The light doesn't work."]], ['When can you repair it?', 'Uni qachon tuzata olasiz?', ['Qachon tuzata olasiz?']]],
      ],
    ],
  },
  // 8. Transport
  {
    guide: [
      ['Chipta olish', "«A ticket to ..., please» — ...ga bitta chipta, iltimos. «Single» — bir tomonga, «return» — borib-kelish.", [['A ticket to Manchester, please.', 'Manchesterga bitta chipta, iltimos.'], ['A return ticket, please.', 'Borib-kelish chiptasi, iltimos.']]],
      ["Yo'l so'rash", "«Excuse me, where is ...?» — kechirasiz, ... qayerda? Javobda: «turn left» — chapga buriling, «turn right» — o'ngga, «go straight on» — to'g'riga.", [['Excuse me, where is the station?', 'Kechirasiz, vokzal qayerda?'], ['Turn left.', 'Chapga buriling.']]],
    ],
    lessons: [
      [
        [['ticket', 'chipta', '🎫', ['bilet']], ['bus', 'avtobus', '🚌'], ['train', 'poyezd', '🚆'], ['station', 'vokzal', '🚉'], ['bus stop', 'avtobus bekati', '🚏', ['bekat']], ['platform', 'platforma', '🛤️']],
        [['A ticket to London, please.', 'Londonga bitta chipta, iltimos.', ['Londonga chipta, iltimos.']], ['When does the train leave?', "Poyezd qachon jo'naydi?", ['Poyezd qachon ketadi?']], ['Which bus goes to the centre?', 'Markazga qaysi avtobus boradi?'], ['Is this the right platform?', "Bu to'g'ri platformami?"]],
      ],
      [
        [['left', 'chap', '⬅️'], ['right', "o'ng", '➡️'], ['straight on', "to'g'riga", '⬆️', ["to'g'ri"]], ['street', "ko'cha", '🛣️'], ['map', 'xarita', '🗺️'], ['near', 'yaqin', '📍']],
        [['Excuse me, where is the station?', 'Kechirasiz, vokzal qayerda?'], ['Turn left.', 'Chapga buriling.'], ['Go straight on.', "To'g'riga yuring.", ["To'g'ri boring."]], ['Is it far?', 'Uzoqmi?', ['Bu uzoqmi?']]],
      ],
    ],
  },
  // 9. Ishga kirish (A2)
  {
    guide: [
      ['Tajriba haqida', "O'tgan ish haqida: «I worked» — ishlaganman. «I have worked as a cook for five years» — besh yildan beri oshpaz bo'lib ishlayman.", [['I worked in a hotel.', 'Men mehmonxonada ishlaganman.'], ['I have three years of experience.', 'Uch yillik tajribam bor.']]],
      ["Shartnomadagi so'zlar", "«Contract» — shartnoma, «wage» — maosh, «per hour» — soatiga, «overtime» — qo'shimcha ish soatlari, «payslip» — maosh varaqasi. Imzolashdan oldin o'qing!", [['How much is the wage per hour?', 'Soatiga qancha maosh?'], ['Is there overtime?', "Qo'shimcha ish soatlari bormi?"]]],
    ],
    lessons: [
      [
        [['vacancy', "bo'sh ish o'rni", '📢', ['vakansiya']], ['experience', 'tajriba', '📈'], ['skills', "ko'nikmalar", '🧰', ['malaka']], ['interview', 'suhbat', '🗣️', ['intervyu']], ['CV', 'rezyume', '📄'], ['to apply', 'ariza bermoq', '📨', ['ariza topshirmoq']]],
        [['I am looking for a job.', 'Men ish qidiryapman.', ['Ish qidiryapman.'], ["I'm looking for a job."]], ['I worked in a hotel for two years.', 'Men ikki yil mehmonxonada ishlaganman.', ['Ikki yil mehmonxonada ishlaganman.']], ['I can start on Monday.', 'Dushanbadan boshlay olaman.', ['Dushanba kuni boshlay olaman.']], ['Here is my CV.', 'Mana mening rezyumem.', ['Mana rezyumem.']]],
      ],
      [
        [['contract', 'shartnoma', '📑'], ['wage', 'maosh', '💷', ['ish haqi', 'oylik']], ['overtime', "qo'shimcha soatlar", '⏳', ["qo'shimcha ish"]], ['holiday', "ta'til", '🏖️'], ['shift', 'smena', '🔄'], ['payslip', 'maosh varaqasi', '🧾']],
        [['How much is the wage per hour?', 'Soatiga qancha maosh?'], ['I work the night shift.', 'Men tungi smenada ishlayman.', ['Tungi smenada ishlayman.']], ['Can I read the contract first?', "Avval shartnomani o'qisam bo'ladimi?"], ['I did not get my payslip.', 'Maosh varaqamni olmadim.', ['Men maosh varaqamni olmadim.'], ["I didn't get my payslip."]]],
      ],
    ],
  },
  // 10. Bank va pul
  {
    guide: [
      ['Bank hisobi', "Britaniyada maosh bank hisobiga tushadi. Hisob ochish uchun odatda pasport, viza (yoki eVisa) va manzilni tasdiqlovchi hujjat so'raladi.", [['I would like to open an account.', 'Hisob ochmoqchiman.'], ['My card does not work.', 'Kartam ishlamayapti.']]],
      ["Pul jo'natish", "«To send money» — pul jo'natmoq, «fee» — komissiya, «exchange rate» — valyuta kursi. Komissiyani doim oldindan so'rang.", [['What is the fee?', 'Komissiya qancha?'], ['I want to send money home.', "Uyga pul jo'natmoqchiman."]]],
    ],
    lessons: [
      [
        [['bank account', 'bank hisobi', '🏦', ['hisob']], ['card', 'karta', '💳'], ['cash', 'naqd pul', '💵', ['naqd']], ['PIN', 'PIN-kod', '🔢', ['pin kod']], ['balance', 'balans', '📊', ['qoldiq']], ['cash machine', 'bankomat', '🏧']],
        [['I would like to open an account.', 'Hisob ochmoqchiman.', ['Men hisob ochmoqchiman.'], ["I'd like to open an account."]], ['My card does not work.', 'Kartam ishlamayapti.', ['Mening kartam ishlamayapti.'], ["My card doesn't work."]], ['I forgot my PIN.', 'PIN-kodimni unutdim.', ['Pin kodimni unutdim.']], ['Can I pay by card?', "Karta bilan to'lasam bo'ladimi?"]],
      ],
      [
        [['transfer', "o'tkazma", '🔁', ["pul o'tkazish"]], ['fee', 'komissiya', '🧾', ["to'lov"]], ['exchange rate', 'valyuta kursi', '💱', ['kurs']], ['receipt', 'chek', '🧾', ['kvitansiya']], ['tax', 'soliq', '🏛️'], ['National Insurance number', "sug'urta raqami", '🪪', ['NI raqami']]],
        [['I want to send money to Uzbekistan.', "O'zbekistonga pul jo'natmoqchiman."], ['What is the fee?', 'Komissiya qancha?', ["To'lov qancha?"]], ['What is the exchange rate today?', 'Bugun valyuta kursi qancha?', ['Bugungi kurs qancha?']], ['I need a National Insurance number.', "Menga sug'urta raqami kerak."]],
      ],
    ],
  },
  // 11. Sog'liq
  {
    guide: [
      ['Shifokorga yozilish', "GP ga qo'ng'iroq qilib: «I would like to make an appointment» — qabulga yozilmoqchiman. Kasallik qachondan beri: «for three days» — uch kundan beri.", [['I would like to make an appointment.', 'Qabulga yozilmoqchiman.'], ['I have had a cough for three days.', "Uch kundan beri yo'talyapman."]]],
      ['Favqulodda holat', "Hayot xavf ostida bo'lsa — 999 (yoki 112). Qisqa va aniq ayting: nima bo'ldi va qayerdasiz.", [['There has been an accident.', "Baxtsiz hodisa bo'ldi."], ['He cannot breathe.', 'U nafas ola olmayapti.']]],
    ],
    lessons: [
      [
        [['appointment', 'qabul vaqti', '🗓️', ['navbat']], ['cough', "yo'tal", '😷'], ['cold', 'shamollash', '🤧'], ['allergy', 'allergiya', '🌼'], ['insurance', "sug'urta", '🛡️'], ['blood test', 'qon tahlili', '🩸', ['qon analizi']]],
        [['I would like to make an appointment.', 'Qabulga yozilmoqchiman.', ['Shifokor qabuliga yozilmoqchiman.'], ["I'd like to make an appointment."]], ['I have had a cough for three days.', "Uch kundan beri yo'talyapman.", ["Uch kundan beri yo'talim bor."], ["I've had a cough for three days."]], ['I am allergic to penicillin.', 'Menda penitsillinga allergiya bor.', ['Penitsillinga allergiyam bor.'], ["I'm allergic to penicillin."]], ['Do I need a blood test?', 'Menga qon tahlili kerakmi?']],
      ],
      [
        [['ambulance', 'tez yordam', '🚑'], ['emergency', 'favqulodda holat', '🚨'], ['accident', 'baxtsiz hodisa', '💥', ['avariya']], ['hospital', 'kasalxona', '🏥', ['shifoxona']], ['to bleed', 'qon ketmoq', '🩸'], ['to fall', 'yiqilmoq', '⬇️']],
        [['Call an ambulance!', 'Tez yordam chaqiring!'], ['There has been an accident.', "Baxtsiz hodisa bo'ldi.", ["Avariya bo'ldi."]], ['My colleague fell down.', 'Hamkasbim yiqilib tushdi.', ['Mening hamkasbim yiqildi.', 'Hamkasbim yiqildi.']], ['Where is the nearest hospital?', 'Eng yaqin kasalxona qayerda?']],
      ],
    ],
  },
  // 12. Ijara va qo'shnilar
  {
    guide: [
      ['Ijara', "«Rent» — ijara haqi, «deposit» — garov puli, «bills» — kommunal to'lovlar. So'rang: «Are bills included?» — kommunal to'lovlar ichidami? Angliyada garov puli maxsus himoya sxemasida saqlanishi shart.", [['How much is the rent?', 'Ijara qancha?'], ['Are bills included?', "Kommunal to'lovlar ichidami?"]]],
      ["Qo'shnilar bilan", "Muloyim iltimos: «Could you ...?» — ... qila olasizmi? Masalan: «Could you be a bit quieter, please?» — biroz sekinroq bo'la olasizmi?", [['I am your new neighbour.', "Men yangi qo'shningizman."], ['Could you be a bit quieter, please?', "Biroz sekinroq bo'la olasizmi, iltimos?"]]],
    ],
    lessons: [
      [
        [['rent', 'ijara haqi', '🏠', ['ijara']], ['deposit', 'garov puli', '💰', ['depozit', 'zalog']], ['bills', "kommunal to'lovlar", '🧾', ['kommunal']], ['tenant', 'ijarachi', '🧳'], ['furnished', 'jihozlangan', '🛋️', ['mebelli']], ['to move in', "ko'chib kirmoq", '📦', ["ko'chib o'tmoq"]]],
        [['How much is the rent?', 'Ijara qancha?', ['Ijara haqi qancha?']], ['Are bills included?', "Kommunal to'lovlar ichidami?", ["Kommunal to'lovlar kiradimi?"]], ['When can I move in?', "Qachon ko'chib kira olaman?"], ['I want my deposit back.', 'Garov pulimni qaytarib olmoqchiman.', ['Garov pulimni qaytaring.']]],
      ],
      [
        [['neighbour', "qo'shni", '🏘️'], ['noise', 'shovqin', '🔊'], ['rubbish', 'chiqindi', '🗑️', ['axlat']], ['quiet', 'tinch', '🤫', ['sokin']], ['parcel', 'posilka', '📦', ["jo'natma"]], ['door', 'eshik', '🚪']],
        [['I am your new neighbour.', "Men yangi qo'shningizman.", ["Men sizning yangi qo'shningizman."], ["I'm your new neighbour."]], ['Could you be a bit quieter, please?', "Biroz sekinroq bo'la olasizmi, iltimos?", ["Biroz tinchroq bo'la olasizmi?"]], ['When do they collect the rubbish?', 'Chiqindi qachon olib ketiladi?', ['Axlat qachon olib ketiladi?']], ['I have a parcel for you.', 'Menda siz uchun posilka bor.', ['Sizga posilka bor.']]],
      ],
    ],
  },
  // 13. Shaharda
  {
    guide: [
      ["Do'konda", "«How much is this?» — bu qancha turadi? «I would like ...» — ... olmoqchiman. Paket (bag) ko'pincha pullik.", [['How much is this?', 'Bu qancha turadi?'], ['I would like some bread.', 'Non olmoqchiman.']]],
      ['Pochtada', "«Post office» — pochta. «I want to send this parcel to Uzbekistan» — bu posilkani O'zbekistonga jo'natmoqchiman. «Stamp» — marka.", [['I want to send this parcel.', "Bu posilkani jo'natmoqchiman."], ['A stamp, please.', 'Bitta marka, iltimos.']]],
    ],
    lessons: [
      [
        [['shop', "do'kon", '🏪'], ['bread', 'non', '🍞'], ['milk', 'sut', '🥛'], ['bag', 'paket', '🛍️', ['xalta']], ['price', 'narx', '🏷️'], ['cheap', 'arzon', '💸']],
        [['How much is this?', 'Bu qancha turadi?', ['Bu necha pul?']], ['I would like some bread.', 'Non olmoqchiman.', ['Men non olmoqchiman.'], ["I'd like some bread."]], ['Do you need a bag?', 'Paket kerakmi?', ['Sizga paket kerakmi?']], ['It is too expensive.', 'Bu juda qimmat.', ['Juda qimmat.'], ["It's too expensive."]]],
      ],
      [
        [['post office', 'pochta', '🏤'], ['stamp', 'marka', '📮'], ['letter', 'xat', '✉️'], ['envelope', 'konvert', '📨'], ['to send', "jo'natmoq", '📤', ['yubormoq']], ['to pick up', 'olib ketmoq', '📥', ['olmoq']]],
        [['Where is the post office?', 'Pochta qayerda?'], ['I want to send this parcel to Uzbekistan.', "Bu posilkani O'zbekistonga jo'natmoqchiman."], ['How long does it take?', 'Qancha vaqt oladi?', ['Qancha vaqtda yetib boradi?']], ['I am here to pick up a parcel.', 'Posilka olgani keldim.', ['Posilkani olgani keldim.'], ["I'm here to pick up a parcel."]]],
      ],
    ],
  },
]);
