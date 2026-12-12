// Safar AI — Yapon tili (A1–A2), o'zbek tilida. Mavzular Yaponiyada ishlash va yashash uchun (TITP, SSW).
// Matn kana bilan yozilgan; so'zlar orasida bo'sh joy bor (plitkali mashqlar uchun), yuklamalar (は, を, に) alohida.
// Ilova har kana matn ostida lotincha o'qilishini (romaji) avtomatik ko'rsatadi; javob romaji bilan ham qabul qilinadi.
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const JA_COURSE: Unit[] = buildCourse([
  // 1. Salomlashish
  {
    guide: [
      ['こんにちは', "«こんにちは» (konnichiwa) — kunduzgi salom. Ertalab «おはよう ございます» (ohayou gozaimasu), kechqurun «こんばんは» (konbanwa). Salomlashganda biroz ta'zim qilinadi.", [['おはよう ございます。', 'Xayrli tong.'], ['こんにちは。', 'Assalomu alaykum.']]],
      ['すみません', "«すみません» (sumimasen) — ham «kechirasiz», ham «uzr», ham birovning e'tiborini tortish uchun. «ありがとう ございます» — hurmat bilan rahmat.", [['ありがとう ございます。', 'Katta rahmat.'], ['すみません。', 'Kechirasiz.']]],
    ],
    lessons: [
      [
        [['こんにちは', 'assalomu alaykum', '👋', ['salom']], ['さようなら', 'xayr', '🚪', ["ko'rishguncha"]], ['はい', 'ha', '✅'], ['いいえ', "yo'q", '❌'], ['ありがとう', 'rahmat', '💐', ['tashakkur']], ['おねがいします', 'iltimos', '🙏']],
        [['こんにちは。', 'Assalomu alaykum!', ['Salom!']], ['ありがとう ございます。', 'Katta rahmat.', ['Rahmat.', 'Tashakkur.']], ['はい、おねがいします。', 'Ha, iltimos.'], ['さようなら。', 'Xayr!', ["Ko'rishguncha!"]]],
      ],
      [
        [['おはよう', 'xayrli tong', '🌅'], ['こんばんは', 'xayrli kech', '🌆'], ['おやすみなさい', 'xayrli tun', '🌙'], ['すみません', 'kechirasiz', '🙇', ['uzr']], ['げんき', "sog'-salomat", '🙂', ['yaxshi']], ['わかりません', 'tushunmayapman', '🤷', ['tushunmadim']]],
        [['おはよう ございます。', 'Xayrli tong!'], ['おげんき ですか。', 'Yaxshimisiz?', ['Qalaysiz?', "Sog'-salomatmisiz?"]], ['はい、げんき です。', 'Ha, yaxshiman.', ["Ha, sog'-salomatman."]], ['すみません、わかりません。', 'Kechirasiz, tushunmayapman.', ['Kechirasiz, tushunmadim.']]],
      ],
    ],
  },
  // 2. O'zim haqimda
  {
    guide: [
      ['わたし は ... です', "«わたし は アジズ です» — men Azizman. Bu yerda «は» «wa» deb o'qiladi va gap kim haqida ekanini bildiradi. «です» — hurmatli «-man / -dir».", [['わたし は アジズ です。', 'Men Azizman.'], ['ウズベキスタン から きました。', "O'zbekistondan keldim."]]],
      ['Savol: か', "Gap oxiriga «か» qo'shilsa — savol bo'ladi: «おなまえ は なん ですか» — ismingiz nima?", [['おなまえ は なん ですか。', 'Ismingiz nima?'], ['どこ から きましたか。', 'Qayerdan keldingiz?']]],
    ],
    lessons: [
      [
        [['なまえ', 'ism', '🏷️'], ['わたし', 'men', '🙋'], ['あなた', 'siz', '👉', ['sen']], ['ともだち', "do'st", '🤝'], ['がいこくじん', 'chet ellik', '🌐'], ['よろしく', 'tanishganimdan xursandman', '😊', ['xursandman']]],
        [['わたし は アジズ です。', 'Men Azizman.', ['Mening ismim Aziz.']], ['おなまえ は なん ですか。', 'Ismingiz nima?', ['Sizning ismingiz nima?']], ['よろしく おねがいします。', 'Tanishganimdan xursandman.', ['Juda xursandman.']], ['こちら は ともだち です。', "Bu mening do'stim.", ["Bu do'stim."]]],
      ],
      [
        [['ウズベキスタン', "O'zbekiston", '🇺🇿'], ['くに', 'mamlakat', '🌍', ['davlat']], ['まち', 'shahar', '🏙️'], ['すんでいます', 'yashayman', '🏠', ['yashamoq']], ['はたらきます', 'ishlayman', '🛠️', ['ishlamoq']], ['ここ', 'bu yer', '📍', ['shu yer', 'bu yerda']]],
        [['ウズベキスタン から きました。', "O'zbekistondan keldim.", ["Men O'zbekistondanman."]], ['どこ から きましたか。', 'Qayerdan keldingiz?', ['Qayerdansiz?']], ['とうきょう に すんでいます。', 'Tokioda yashayman.', ['Men Tokioda yashayman.']], ['ここ で はたらいています。', 'Shu yerda ishlayman.', ['Men shu yerda ishlayman.', 'Bu yerda ishlayman.']]],
      ],
    ],
  },
  // 3. Raqamlar va vaqt
  {
    guide: [
      ['Raqamlar', "1–10: いち, に, さん, よん, ご, ろく, なな, はち, きゅう, じゅう. 100 — ひゃく, 1000 — せん. Yaponiya puli — iyena (えん).", [['いくら ですか。', 'Qancha turadi?'], ['せん えん です。', 'Ming iyena.']]],
      ['Soat va kunlar', "Soat «じ» bilan aytiladi: «はちじ» — soat sakkiz. «いま なんじ ですか» — hozir soat necha? Kunlar: げつようび — dushanba, きんようび — juma, にちようび — yakshanba.", [['いま なんじ ですか。', 'Hozir soat necha?'], ['はちじ です。', 'Soat sakkiz.']]],
    ],
    lessons: [
      [
        [['いち', 'bir', '1️⃣'], ['に', 'ikki', '2️⃣'], ['さん', 'uch', '3️⃣'], ['ご', 'besh', '5️⃣'], ['じゅう', "o'n", '🔟'], ['えん', 'iyena', '💴', ['yen']]],
        [['にじゅうご さい です。', 'Yigirma besh yoshdaman.', ['Men yigirma besh yoshdaman.']], ['いくら ですか。', 'Qancha turadi?', ['Necha pul?']], ['せん えん です。', 'Ming iyena.', ['Ming yen.']], ['こども が ふたり います。', 'Ikkita farzandim bor.', ['Mening ikkita farzandim bor.', 'Ikki farzandim bor.']]],
      ],
      [
        [['じかん', 'vaqt', '⏰'], ['ふん', 'daqiqa', '⏱️', ['minut']], ['きょう', 'bugun', '📅'], ['あした', 'ertaga', '➡️'], ['げつようび', 'dushanba', '🗓️'], ['きんようび', 'juma', '🎉']],
        [['いま なんじ ですか。', 'Hozir soat necha?', ['Soat necha?']], ['はちじ です。', 'Soat sakkiz.'], ['しちじ に しごと を はじめます。', 'Ishni soat yettida boshlayman.', ['Men ishni soat yettida boshlayman.']], ['にちようび は やすみ です。', 'Yakshanba — dam olish kuni.', ['Yakshanba kuni dam olaman.']]],
      ],
    ],
  },
  // 4. Ish joyida
  {
    guide: [
      ['しごと', "Kasb: «わたし は ドライバー です» — men haydovchiman. Yaponiyada boshliqning ko'rsatmasiga «はい、わかりました» (ha, tushundim) deb javob berish odat.", [['はい、わかりました。', 'Ha, tushundim.'], ['こうじょう で はたらいています。', 'Zavodda ishlayman.']]],
      ['あぶない！', "Xavfsizlik: «あぶない！» — xavfli!, «きをつけて ください» — ehtiyot bo'ling. Qurilish va zavodlarda kaska (ヘルメット) kiyish majburiy.", [['あぶない！', 'Xavfli!'], ['ヘルメット を かぶって ください。', 'Kaskani kiying.']]],
    ],
    lessons: [
      [
        [['しごと', 'ish', '💼'], ['ドライバー', 'haydovchi', '🚚'], ['こうじょう', 'zavod', '🏭'], ['りょうりにん', 'oshpaz', '👨‍🍳'], ['じょうし', 'boshliq', '🧑‍💼', ['rahbar']], ['どうりょう', 'hamkasb', '🤝']],
        [['わたし は ドライバー です。', 'Men haydovchiman.', ['Haydovchiman.']], ['じょうし は どこ ですか。', 'Boshliq qayerda?', ['Rahbar qayerda?']], ['こちら は どうりょう です。', 'Bu mening hamkasbim.', ['Bu hamkasbim.']], ['こうじょう で はたらいています。', 'Zavodda ishlayman.', ['Men zavodda ishlayman.']]],
      ],
      [
        [['ヘルメット', 'kaska', '⛑️'], ['てぶくろ', "qo'lqop", '🧤'], ['あぶない', 'xavfli', '⚠️'], ['きをつけて', "ehtiyot bo'ling", '🦺', ['ehtiyot']], ['きゅうけい', 'tanaffus', '☕'], ['てつだって', 'yordam bering', '🆘', ['yordam']]],
        [['あぶない！', 'Xavfli!', ["Ehtiyot bo'ling!"]], ['ヘルメット を かぶって ください。', 'Kaskani kiying.', ['Kaska kiying, iltimos.']], ['てつだって ください。', 'Yordam bering, iltimos.', ['Iltimos, yordam bering.', 'Menga yordam bering.']], ['きゅうけい は なんじ ですか。', 'Tanaffus soat nechada?', ['Tanaffus qachon?']]],
      ],
    ],
  },
  // 5. Idora va hujjatlar
  {
    guide: [
      ['Hujjatlar', "Yaponiyada asosiy hujjatlar: pasport (パスポート) va yashash kartasi — «ざいりゅうカード» (zairyuu kaado). Yashash kartasini doim yoningizda olib yuring.", [['パスポート を みせて ください。', "Pasportingizni ko'rsating."], ['これ は わたし の ざいりゅうカード です。', 'Bu mening yashash kartam.']]],
      ['Idorada', "Manzil shahar idorasida («しやくしょ») ro'yxatdan o'tkaziladi. «まどぐち» — xizmat darchasi, «ばんごう» — navbat raqami.", [['しやくしょ は どこ ですか。', 'Shahar idorasi qayerda?'], ['ここ で まって ください。', 'Shu yerda kuting.']]],
    ],
    lessons: [
      [
        [['パスポート', 'pasport', '🛂'], ['ビザ', 'viza', '📄'], ['ざいりゅうカード', 'yashash kartasi', '🪪'], ['じゅうしょ', 'manzil', '🏠'], ['サイン', 'imzo', '✍️'], ['しゃしん', 'rasm', '📷', ['surat']]],
        [['これ は わたし の パスポート です。', 'Bu mening pasportim.', ['Mana mening pasportim.']], ['ここ に サイン して ください。', "Shu yerga imzo qo'ying.", ["Bu yerga imzo qo'ying."]], ['じゅうしょ を おしえて ください。', 'Manzilingizni ayting.', ['Manzilingizni aytib bering.']], ['しゃしん が ひつよう です。', 'Rasm kerak.', ['Surat kerak.']]],
      ],
      [
        [['しやくしょ', 'shahar idorasi', '🏢', ['hokimiyat']], ['まどぐち', 'darcha', '🪟', ['oyna']], ['ばんごう', 'raqam', '🔢'], ['よやく', 'oldindan yozilish', '🗓️', ['bron']], ['ごぜん', 'tushgacha', '🌅', ['ertalab']], ['しょるい', 'hujjatlar', '📁', ['hujjat']]],
        [['じゅうじ に よやく が あります。', "Soat o'nga yozilganman.", ["Soat o'nda qabulim bor."]], ['しやくしょ は どこ ですか。', 'Shahar idorasi qayerda?', ['Hokimiyat qayerda?']], ['ここ で まって ください。', 'Shu yerda kuting.', ['Bu yerda kuting.']], ['どんな しょるい が ひつよう ですか。', 'Qanday hujjatlar kerak?', ['Qaysi hujjatlar kerak?']]],
      ],
    ],
  },
  // 6. Shifokorda
  {
    guide: [
      ['... が いたい です', "Og'riqni aytish: «あたま が いたい です» — boshim og'riyapti. «ねつ が あります» — isitmam bor.", [['おなか が いたい です。', "Qornim og'riyapti."], ['ねつ が あります。', 'Isitmam bor.']]],
      ['Tez yordam', "Yaponiyada tez yordam va o't o'chiruvchilar — 119, politsiya — 110. Shifokorga borganda tibbiy sug'urta kartasini (ほけんしょう) olib boring.", [['びょういん は どこ ですか。', 'Kasalxona qayerda?'], ['きゅうきゅうしゃ を よんで ください！', 'Tez yordam chaqiring!']]],
    ],
    lessons: [
      [
        [['いしゃ', 'shifokor', '🩺', ['doktor', 'vrach']], ['あたま', 'bosh', '🧠'], ['おなか', 'qorin', '🫃'], ['こし', 'bel', '🧍'], ['いたい', "og'riyapti", '🤕', ["og'riq"]], ['ねつ', 'isitma', '🌡️', ['harorat']]],
        [['ぐあい が わるい です。', 'Ahvolim yomon.', ["O'zimni yomon his qilyapman.", 'Kasalman.']], ['あたま が いたい です。', "Boshim og'riyapti."], ['ねつ が あります。', 'Isitmam bor.', ['Haroratim bor.']], ['いしゃ に みて もらいたい です。', "Shifokorga ko'rinmoqchiman.", ['Menga shifokor kerak.']]],
      ],
      [
        [['くすりや', 'dorixona', '💊', ['apteka']], ['くすり', 'dori', '💉'], ['じょうざい', 'tabletka', '⚪', ['hap']], ['しょほうせん', 'retsept', '📋'], ['さんかい', 'uch marta', '3️⃣'], ['まいにち', 'har kuni', '🔁']],
        [['くすりや は どこ ですか。', 'Dorixona qayerda?', ['Apteka qayerda?']], ['いちにち さんかい です。', 'Kuniga uch marta.'], ['しょほうせん が あります。', 'Menda retsept bor.', ['Retseptim bor.']], ['あさ ひとつ のんで ください。', 'Ertalab bittadan iching.', ['Ertalab bitta iching.']]],
      ],
    ],
  },
  // 7. Uy-joy
  {
    guide: [
      ['あります / ありません', "«あります» — bor (narsa haqida), «ありません» — yo'q. «へや が ふたつ あります» — ikkita xona bor.", [['へや が ふたつ あります。', 'Ikkita xona bor.'], ['おゆ が でません。', 'Issiq suv kelmayapti.']]],
      ['こわれています', "Nosozlik: «... が こわれています» — ... buzilgan. Uy egasi — «おおやさん». Yaponiyada chiqindi turlarga ajratiladi va belgilangan kunda chiqariladi — qoidani so'rang.", [['エアコン が こわれています。', 'Konditsioner buzilgan.'], ['おおやさん に でんわ して ください。', "Uy egasiga qo'ng'iroq qiling."]]],
    ],
    lessons: [
      [
        [['アパート', 'kvartira', '🏢'], ['へや', 'xona', '🚪'], ['だいどころ', 'oshxona', '🍳'], ['おふろ', 'hammom', '🛁', ['vannaxona']], ['ベッド', 'karavot', '🛏️', ['krovat']], ['かぎ', 'kalit', '🔑']],
        [['ちいさい アパート に すんでいます。', 'Kichkina kvartirada yashayman.', ['Men kichkina kvartirada yashayman.']], ['へや が ふたつ あります。', 'Ikkita xona bor.', ['Ikki xona bor.']], ['おふろ は どこ ですか。', 'Hammom qayerda?', ['Vannaxona qayerda?']], ['かぎ が あります。', 'Menda kalit bor.', ['Kalit bor.']]],
      ],
      [
        [['エアコン', 'konditsioner', '❄️'], ['おゆ', 'issiq suv', '💧'], ['でんき', 'chiroq', '💡', ['elektr', 'svet']], ['こわれています', 'buzilgan', '🔧', ['buzildi']], ['おおやさん', 'uy egasi', '🧑‍💼'], ['なおして', 'tuzating', '🛠️', ["ta'mirlang"]]],
        [['エアコン が こわれています。', 'Konditsioner buzilgan.', ['Konditsioner ishlamayapti.']], ['おゆ が でません。', 'Issiq suv kelmayapti.', ["Issiq suv yo'q."]], ['でんき が つきません。', 'Chiroq yonmayapti.', ['Chiroq ishlamayapti.']], ['いつ なおせますか。', 'Qachon tuzata olasiz?', ["Qachon ta'mirlay olasiz?"]]],
      ],
    ],
  },
  // 8. Transport
  {
    guide: [
      ['きっぷ', "Chipta — «きっぷ». Ko'p shaharlarda transport IC karta bilan to'lanadi. «... まで いくら ですか» — ...gacha qancha?", [['おおさか まで いくら ですか。', 'Osakagacha qancha?'], ['きっぷ を ください。', 'Chipta bering.']]],
      ["Yo'l so'rash", "«すみません、... は どこ ですか» — kechirasiz, ... qayerda? «ひだり» — chap, «みぎ» — o'ng, «まっすぐ» — to'g'ri.", [['すみません、えき は どこ ですか。', 'Kechirasiz, vokzal qayerda?'], ['まっすぐ いって ください。', "To'g'riga yuring."]]],
    ],
    lessons: [
      [
        [['きっぷ', 'chipta', '🎫', ['bilet']], ['バス', 'avtobus', '🚌'], ['でんしゃ', 'poyezd', '🚆', ['elektrichka']], ['えき', 'vokzal', '🚉', ['bekat', 'stansiya']], ['バスてい', 'avtobus bekati', '🚏', ['bekat']], ['ちかてつ', 'metro', '🚇']],
        [['おおさか まで いくら ですか。', 'Osakagacha qancha?', ['Osakagacha chipta qancha?']], ['でんしゃ は なんじ に でますか。', "Poyezd soat nechada jo'naydi?", ['Poyezd qachon ketadi?']], ['この バス は えき に いきますか。', 'Bu avtobus vokzalga boradimi?'], ['ちかてつ は どこ ですか。', 'Metro qayerda?']],
      ],
      [
        [['ひだり', 'chap', '⬅️'], ['みぎ', "o'ng", '➡️'], ['まっすぐ', "to'g'ri", '⬆️'], ['みち', "yo'l", '🛣️', ["ko'cha"]], ['ちず', 'xarita', '🗺️'], ['ちかい', 'yaqin', '📍']],
        [['すみません、えき は どこ ですか。', 'Kechirasiz, vokzal qayerda?'], ['ひだり に まがって ください。', 'Chapga buriling.'], ['まっすぐ いって ください。', "To'g'riga yuring.", ["To'g'ri boring."]], ['とおい ですか。', 'Uzoqmi?', ['Bu uzoqmi?']]],
      ],
    ],
  },
  // 9. Ishga kirish (A2)
  {
    guide: [
      ["O'tgan zamon: ました", "O'tgan zamon: «はたらきます» → «はたらきました» (ishladim). Tajriba: «にねん はたらきました» — ikki yil ishladim.", [['ホテル で にねん はたらきました。', 'Mehmonxonada ikki yil ishladim.'], ['げつようび から はじめられます。', 'Dushanbadan boshlay olaman.']]],
      ['Shartnoma', "«けいやくしょ» — shartnoma, «きゅうりょう» — maosh, «じきゅう» — soatbay haq, «ざんぎょう» — qo'shimcha ish. Shartnoma nusxasini doim o'zingizda saqlang.", [['じきゅう は いくら ですか。', 'Soatbay haq qancha?'], ['けいやくしょ を よんでも いいですか。', "Shartnomani o'qisam bo'ladimi?"]]],
    ],
    lessons: [
      [
        [['きゅうじん', "ish e'loni", '📢', ['vakansiya']], ['けいけん', 'tajriba', '📈'], ['りれきしょ', 'rezyume', '📄'], ['めんせつ', 'suhbat', '🗣️', ['intervyu']], ['とくい', 'kuchli tomon', '🧰', ['mahorat']], ['さがしています', 'qidiryapman', '🔍', ['izlayapman']]],
        [['しごと を さがしています。', 'Ish qidiryapman.', ['Men ish qidiryapman.']], ['ホテル で にねん はたらきました。', 'Mehmonxonada ikki yil ishladim.', ['Men ikki yil mehmonxonada ishlaganman.', 'Ikki yil mehmonxonada ishlaganman.']], ['げつようび から はじめられます。', 'Dushanbadan boshlay olaman.', ['Dushanba kuni boshlay olaman.']], ['これ は わたし の りれきしょ です。', 'Bu mening rezyumem.', ['Mana mening rezyumem.']]],
      ],
      [
        [['けいやくしょ', 'shartnoma', '📑'], ['きゅうりょう', 'maosh', '💴', ['ish haqi', 'oylik']], ['じきゅう', 'soatbay haq', '⏱️', ['soatiga maosh']], ['ざんぎょう', "qo'shimcha ish", '⏳', ["qo'shimcha soatlar"]], ['やすみ', 'dam olish', '🏖️', ["ta'til"]], ['やきん', 'tungi smena', '🌙', ['tungi ish']]],
        [['じきゅう は いくら ですか。', 'Soatbay haq qancha?', ['Soatiga qancha maosh?']], ['やきん で はたらいています。', 'Tungi smenada ishlayman.', ['Men tungi smenada ishlayman.']], ['けいやくしょ を よんでも いいですか。', "Shartnomani o'qisam bo'ladimi?", ["Avval shartnomani o'qisam bo'ladimi?"]], ['きゅうりょう を まだ もらっていません。', 'Maoshimni hali olmadim.', ['Hali maosh olmadim.']]],
      ],
    ],
  },
  // 10. Bank va pul
  {
    guide: [
      ['Bankda', "Hisob ochish: «こうざ を ひらきたい です» — hisob ochmoqchiman. Odatda yashash kartasi, telefon raqami va muhr (はんこ) yoki imzo so'raladi.", [['こうざ を ひらきたい です。', 'Hisob ochmoqchiman.'], ['カード が つかえません。', 'Kartam ishlamayapti.']]],
      ["Pul jo'natish", "«そうきん» — pul jo'natish, «てすうりょう» — komissiya, «レート» — kurs, «ぜいきん» — soliq, «マイナンバー» — shaxsiy raqam.", [['てすうりょう は いくら ですか。', 'Komissiya qancha?'], ['ウズベキスタン に そうきん したい です。', "O'zbekistonga pul jo'natmoqchiman."]]],
    ],
    lessons: [
      [
        [['ぎんこう', 'bank', '🏦'], ['こうざ', 'hisob', '📒', ['bank hisobi']], ['カード', 'karta', '💳'], ['げんきん', 'naqd pul', '💵', ['naqd']], ['あんしょうばんごう', 'PIN-kod', '🔢', ['pin kod', 'parol']], ['ATM', 'bankomat', '🏧']],
        [['こうざ を ひらきたい です。', 'Hisob ochmoqchiman.', ['Men hisob ochmoqchiman.']], ['カード が つかえません。', 'Kartam ishlamayapti.', ['Karta ishlamayapti.']], ['あんしょうばんごう を わすれました。', 'PIN-kodimni unutdim.', ['Pin kodimni unutdim.']], ['カード で はらえますか。', "Karta bilan to'lasam bo'ladimi?", ["Karta bilan to'lash mumkinmi?"]]],
      ],
      [
        [['そうきん', "pul jo'natish", '🔁', ["o'tkazma"]], ['てすうりょう', 'komissiya', '🧾'], ['レート', 'kurs', '💱', ['valyuta kursi']], ['レシート', 'chek', '🧾'], ['ぜいきん', 'soliq', '🏛️'], ['マイナンバー', 'shaxsiy raqam', '🪪']],
        [['ウズベキスタン に そうきん したい です。', "O'zbekistonga pul jo'natmoqchiman."], ['てすうりょう は いくら ですか。', 'Komissiya qancha?'], ['きょう の レート は いくら ですか。', 'Bugungi kurs qancha?', ['Bugun kurs qanday?']], ['マイナンバー が ひつよう です。', 'Shaxsiy raqam kerak.', ['Menga shaxsiy raqam kerak.']]],
      ],
    ],
  },
  // 11. Sog'liq
  {
    guide: [
      ['Qabulga yozilish', "«よやく したい です» — yozilmoqchiman. Kasallik qachondan beri: «みっか まえ から» — uch kundan beri.", [['よやく したい です。', 'Qabulga yozilmoqchiman.'], ['みっか まえ から せき が でます。', "Uch kundan beri yo'talyapman."]]],
      ['Favqulodda holat', "119 — tez yordam va yong'in, 110 — politsiya. Avval nima bo'lganini, keyin manzilni ayting.", [['じこ が ありました。', "Baxtsiz hodisa bo'ldi."], ['いき が できません。', 'Nafas ololmayapti.']]],
    ],
    lessons: [
      [
        [['よやく', 'yozilish', '🗓️', ['bron']], ['せき', "yo'tal", '😷'], ['かぜ', 'shamollash', '🤧'], ['アレルギー', 'allergiya', '🌼'], ['ほけんしょう', "sug'urta kartasi", '🛡️', ["sug'urta"]], ['けつえき けんさ', 'qon tahlili', '🩸', ['qon analizi']]],
        [['よやく したい です。', 'Qabulga yozilmoqchiman.', ['Yozilmoqchiman.']], ['みっか まえ から せき が でます。', "Uch kundan beri yo'talyapman."], ['ペニシリン の アレルギー が あります。', 'Menda penitsillinga allergiya bor.', ['Penitsillinga allergiyam bor.']], ['ほけんしょう を もっています。', "Sug'urta kartam bor.", ["Menda sug'urta kartasi bor."]]],
      ],
      [
        [['きゅうきゅうしゃ', 'tez yordam', '🚑', ['tez yordam mashinasi']], ['じこ', 'baxtsiz hodisa', '💥', ['avariya']], ['びょういん', 'kasalxona', '🏥', ['shifoxona']], ['ち', 'qon', '🩸'], ['たおれました', 'yiqildi', '⬇️', ['yiqilib tushdi']], ['いそいで', 'tezroq', '🚨', ['shoshiling']]],
        [['きゅうきゅうしゃ を よんで ください！', 'Tez yordam chaqiring!'], ['じこ が ありました。', "Baxtsiz hodisa bo'ldi.", ["Avariya bo'ldi."]], ['どうりょう が たおれました。', 'Hamkasbim yiqilib tushdi.', ['Hamkasbim yiqildi.']], ['いちばん ちかい びょういん は どこ ですか。', 'Eng yaqin kasalxona qayerda?']],
      ],
    ],
  },
  // 12. Ijara va qo'shnilar
  {
    guide: [
      ['Ijara', "«やちん» — ijara haqi, «しききん» — garov puli, «れいきん» — uy egasiga beriladigan qaytarilmaydigan «minnatdorlik puli», «こうねつひ» — kommunal to'lovlar.", [['やちん は いくら ですか。', 'Ijara qancha?'], ['しききん は かえって きますか。', 'Garov puli qaytariladimi?']]],
      ["Qo'shnilar", "Yaponiyada yangi qo'shnilarga kichik sovg'a bilan tanishish odat. Kechqurun shovqin qilmang. Chiqindi turlarga ajratiladi va belgilangan kunda chiqariladi.", [['となり に ひっこして きました。', "Qo'shni uyga ko'chib keldim."], ['ゴミ は なんようび ですか。', 'Chiqindi qaysi kuni olinadi?']]],
    ],
    lessons: [
      [
        [['やちん', 'ijara haqi', '🏠', ['ijara']], ['しききん', 'garov puli', '💰', ['depozit']], ['こうねつひ', "kommunal to'lovlar", '🧾', ['kommunal']], ['ふどうさんや', 'uy-joy agentligi', '🏢', ['rieltor']], ['かぐ', 'mebel', '🛋️'], ['ひっこし', "ko'chish", '📦', ["ko'chib o'tish"]]],
        [['やちん は いくら ですか。', 'Ijara qancha?', ['Ijara haqi qancha?']], ['こうねつひ は ふくまれていますか。', "Kommunal to'lovlar ichidami?", ["Kommunal to'lovlar kiradimi?"]], ['いつ ひっこせますか。', "Qachon ko'chib o'ta olaman?", ["Qachon ko'chib kira olaman?"]], ['しききん を かえして ください。', 'Garov pulini qaytaring.', ['Garov pulini qaytarib bering.']]],
      ],
      [
        [['となり', "qo'shni", '🏘️', ["qo'shni uy"]], ['うるさい', 'shovqinli', '🔊', ['shovqin']], ['ゴミ', 'chiqindi', '🗑️', ['axlat']], ['しずか', 'tinch', '🤫', ['jim']], ['にもつ', 'posilka', '📦', ["jo'natma", 'yuk']], ['ドア', 'eshik', '🚪']],
        [['となり に ひっこして きました。', "Qo'shni uyga ko'chib keldim.", ["Men yangi qo'shningizman."]], ['すこし しずか に して ください。', "Biroz tinchroq bo'ling, iltimos.", ["Iltimos, biroz tinchroq bo'ling."]], ['ゴミ は なんようび ですか。', 'Chiqindi qaysi kuni olinadi?', ['Axlat qaysi kuni olinadi?']], ['にもつ が とどきました。', 'Posilka keldi.', ['Posilka yetib keldi.']]],
      ],
    ],
  },
  // 13. Shaharda
  {
    guide: [
      ["Do'konda", "«これ は いくら ですか» — bu qancha turadi? «... を ください» — ... bering. Kassada «ふくろ は いりますか» (paket kerakmi?) deb so'rashadi.", [['これ は いくら ですか。', 'Bu qancha turadi?'], ['パン を ください。', 'Non bering.']]],
      ['Pochtada', "«ゆうびんきょく» — pochta. «にもつ を おくりたい です» — posilka jo'natmoqchiman. «きって» — marka.", [['にもつ を おくりたい です。', "Posilka jo'natmoqchiman."], ['きって を ください。', 'Marka bering.']]],
    ],
    lessons: [
      [
        [['みせ', "do'kon", '🏪'], ['パン', 'non', '🍞'], ['ぎゅうにゅう', 'sut', '🥛'], ['ふくろ', 'paket', '🛍️', ['xalta']], ['ねだん', 'narx', '🏷️'], ['やすい', 'arzon', '💸']],
        [['これ は いくら ですか。', 'Bu qancha turadi?', ['Bu necha pul?']], ['パン を ください。', 'Non bering.', ['Non bering, iltimos.']], ['ふくろ は いりますか。', 'Paket kerakmi?'], ['ちょっと たかい です。', 'Biroz qimmat.', ['Bu biroz qimmat.']]],
      ],
      [
        [['ゆうびんきょく', 'pochta', '🏤'], ['きって', 'marka', '📮'], ['てがみ', 'xat', '✉️'], ['ふうとう', 'konvert', '📨'], ['おくります', "jo'nataman", '📤', ["jo'natmoq"]], ['うけとります', 'olaman', '📥', ['olmoq']]],
        [['ゆうびんきょく は どこ ですか。', 'Pochta qayerda?'], ['ウズベキスタン に にもつ を おくりたい です。', "O'zbekistonga posilka jo'natmoqchiman."], ['なんにち かかりますか。', 'Necha kun oladi?', ['Necha kunda yetib boradi?']], ['にもつ を うけとりに きました。', 'Posilkani olgani keldim.', ['Posilka olgani keldim.']]],
      ],
    ],
  },
]);
