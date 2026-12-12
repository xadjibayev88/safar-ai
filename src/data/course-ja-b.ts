// Safar AI — Yapon tili B1–C2 (14–23 mavzular): ishda muloqot, mehnat huquqlari, oila, malaka, rasmiy xatlar,
// yangiliklar, muzokaralar (keigo), huquq, nozik til va notiqlik. A1–A2 dan keyin keladi.
// Matn kana bilan, so'zlar va yuklamalar orasida bo'sh joy; ilova romaji'ni avtomatik ko'rsatadi.
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const JA_COURSE_B: Unit[] = buildCourse(
  [
    // 14. Ishda muloqot (B1)
    {
      guide: [
        ["〜て いただけませんか", "Muloyim iltimos: fe'lning «-te» shakli + «いただけませんか» — ... qilib bera olmaysizmi? «もう いちど いって いただけませんか» — yana bir marta aytib bera olmaysizmi?", [["もう いちど いって いただけませんか。", "Yana bir marta aytib bera olmaysizmi?"], ["ちょっと よろしい ですか。", "Bir daqiqaga mumkinmi?"]]],
        ["〜ので", "«ので» — ... bo'lgani uchun (muloyim sabab). Ishda uzr so'raganda ko'p ishlatiladi: «でんしゃ が おくれた ので、ちこく しました» — poyezd kechikkani uchun kechikdim.", [["でんしゃ が おくれた ので、ちこく しました。", "Poyezd kechikkani uchun kechikdim."], ["きかい が とまった ので、ほうこく しました。", "Uskuna to'xtagani uchun xabar berdim."]]],
      ],
      lessons: [
        [
          [["かいぎ", "majlis", "🗓️", ["yig'ilish"]], ["しめきり", "oxirgi muddat", "⏳", ["muddat"]], ["どうりょう", "hamkasb", "🧑‍🤝‍🧑"], ["ていあん", "taklif", "💡"], ["じょうし", "boshliq", "🧑‍💼", ["rahbar"]], ["よてい", "reja", "📋", ["jadval"]]],
          [["かいぎ は なんじ から ですか。", "Majlis soat nechadan?", ["Majlis soat nechada boshlanadi?", "Yig'ilish soat nechada?"]], ["しめきり は いつ ですか。", "Oxirgi muddat qachon?", ["Muddat qachon?"]], ["ひとつ ていあん が あります。", "Bitta taklifim bor.", ["Bir taklifim bor."]], ["じょうし に そうだん します。", "Boshliq bilan maslahatlashaman.", ["Rahbarim bilan maslahatlashaman."]]],
        ],
        [
          [["もんだい", "muammo", "⚠️"], ["まちがい", "xato", "❌"], ["きかい", "uskuna", "⚙️", ["mashina", "stanok"]], ["ほうこく", "xabar berish", "📣", ["hisobot"]], ["すぐ", "darhol", "⚡"], ["おと", "ovoz", "🔊", ["tovush"]]],
          [["きかい から へん な おと が します。", "Uskunadan g'alati ovoz chiqyapti.", ["Mashinadan g'alati tovush kelyapti."]], ["すみません、まちがえました。", "Kechirasiz, xato qildim.", ["Uzr, xato qildim."]], ["すぐ じょうし に ほうこく します。", "Darhol boshliqqa xabar beraman.", ["Darhol rahbarga xabar beraman."]], ["てつだって いただけませんか。", "Yordam berib yubora olmaysizmi?", ["Menga yordam bera olmaysizmi?"]]],
        ],
      ],
    },
    // 15. Mehnat huquqlari (B1)
    {
      guide: [
        ["ゆうきゅう きゅうか", "Yaponiyada ishga kirganingizdan 6 oy o'tgach (ish kunlarining kamida 80% ida ishlagan bo'lsangiz) kamida 10 kun haq to'lanadigan ta'til — «ゆうきゅう きゅうか» beriladi. Qo'shimcha ish — «ざんぎょう», unga qo'shimcha haq to'lanadi.", [["ゆうきゅう を とりたい です。", "Haq to'lanadigan ta'til olmoqchiman."], ["ざんぎょう だい は でますか。", "Qo'shimcha ish uchun pul to'lanadimi?"]]],
        ["びょうき と けが", "Kasal bo'lsangiz, ish boshlanishidan oldin boshliqqa qo'ng'iroq qiling: «きょう は やすませて ください» — bugun dam olishimga ruxsat bering. Ishdagi jarohat — «ろうさい», uning xarajatlarini maxsus sug'urta qoplaydi.", [["ねつ が ある ので、きょう は やすませて ください。", "Isitmam bor, bugun dam olishimga ruxsat bering."], ["しごと ちゅう に けが を しました。", "Ish paytida jarohat oldim."]]],
      ],
      lessons: [
        [
          [["ゆうきゅう", "haq to'lanadigan ta'til", "🏖️"], ["ざんぎょう", "qo'shimcha ish", "➕"], ["きゅうりょう", "ish haqi", "💴", ["maosh", "oylik"]], ["やすみ", "dam olish kuni", "🎉", ["dam olish"]], ["しんせい", "ariza", "📝"], ["シフト", "smena", "🔄"]],
          [["らいげつ ゆうきゅう を とりたい です。", "Kelasi oy haq to'lanadigan ta'til olmoqchiman.", ["Kelasi oy ta'til olmoqchiman."]], ["ざんぎょう だい は でますか。", "Qo'shimcha ish uchun pul to'lanadimi?", ["Qo'shimcha ish haqi to'lanadimi?"]], ["らいしゅう の シフト を おしえて ください。", "Keyingi haftadagi smenani aytib bering.", ["Kelasi haftaning smenasini ayting."]], ["やすみ の しんせい を します。", "Dam olish uchun ariza beraman."]],
        ],
        [
          [["びょうき", "kasallik", "🤒"], ["けが", "jarohat", "🩹"], ["ねつ", "isitma", "🌡️"], ["じこ", "baxtsiz hodisa", "🚑", ["avariya"]], ["あんぜん", "xavfsizlik", "🦺"], ["しんだんしょ", "tibbiy ma'lumotnoma", "📄"]],
          [["ねつ が ある ので、きょう は やすませて ください。", "Isitmam bor, bugun dam olishimga ruxsat bering."], ["しんだんしょ を もって きました。", "Tibbiy ma'lumotnomani olib keldim.", ["Shifokor ma'lumotnomasini olib keldim."]], ["しごと ちゅう に けが を しました。", "Ish paytida jarohat oldim.", ["Ishda jarohatlandim."]], ["あんぜん が いちばん たいせつ です。", "Xavfsizlik eng muhimi.", ["Xavfsizlik hammadan muhim."]]],
        ],
      ],
    },
    // 16. Oila va maktab (B1)
    {
      guide: [
        ["かぞく を よぶ", "Oilani Yaponiyaga olib kelish uchun «かぞく たいざい» (oila a'zosi) maqomi kerak. U har vizada berilmaydi: masalan, tokutei ginou 1 (SSW1) da odatda ruxsat yo'q, SSW2 va mutaxassis vizalarida esa mumkin.", [["かぞく を にほん に よびたい です。", "Oilamni Yaponiyaga chaqirmoqchiman."], ["つま は らいねん きます。", "Xotinim kelasi yil keladi."]]],
        ["ほいくえん と がっこう", "Bog'cha — «ほいくえん» yoki «ようちえん», boshlang'ich maktab — «しょうがっこう». Chet ellik bolalar ham davlat maktabida bepul o'qishi mumkin. Ota-onalar yig'ilishi — «ほごしゃ かい».", [["むすこ は しょうがっこう の にねんせい です。", "O'g'lim boshlang'ich maktabning ikkinchi sinfida o'qiydi."], ["ほごしゃ かい は いつ ですか。", "Ota-onalar yig'ilishi qachon?"]]],
      ],
      lessons: [
        [
          [["かぞく", "oila", "👨‍👩‍👧"], ["つま", "xotin", "👩", ["rafiqa"]], ["りょうしん", "ota-ona", "👫"], ["むすこ", "o'g'il", "👦"], ["むすめ", "qiz", "👧"], ["ビザ", "viza", "🛂"]],
          [["かぞく を にほん に よびたい です。", "Oilamni Yaponiyaga chaqirmoqchiman.", ["Oilamni Yaponiyaga olib kelmoqchiman."]], ["つま に ビザ が ひつよう です。", "Xotinimga viza kerak.", ["Rafiqamga viza kerak."]], ["こども が ふたり います。", "Ikki farzandim bor.", ["Ikkita bolam bor."]], ["りょうしん は タシケント に すんで います。", "Ota-onam Toshkentda yashaydi."]],
        ],
        [
          [["がっこう", "maktab", "🏫"], ["ほいくえん", "bolalar bog'chasi", "🧸", ["bog'cha"]], ["せんせい", "o'qituvchi", "👨‍🏫", ["ustoz"]], ["しゅくだい", "uy vazifasi", "📝"], ["にゅうがく", "o'qishga kirish", "🎒"], ["てつづき", "rasmiylashtirish", "🖊️", ["tartib"]]],
          [["むすこ を がっこう に いれたい です。", "O'g'limni maktabga bermoqchiman.", ["O'g'limni maktabga joylashtirmoqchiman."]], ["にゅうがく の てつづき を おしえて ください。", "O'qishga kirish tartibini tushuntirib bering.", ["Maktabga kirish tartibini ayting."]], ["ほいくえん に あき は ありますか。", "Bog'chada bo'sh joy bormi?", ["Bolalar bog'chasida joy bormi?"]], ["せんせい が はなしたい そう です。", "O'qituvchi gaplashmoqchi ekan.", ["Ustoz gaplashmoqchi ekan."]]],
        ],
      ],
    },
    // 17. Malaka va karyera (B2)
    {
      guide: [
        ["しかく", "Yaponiyada kasbiy malaka — «しかく» juda muhim. Tokutei ginou vizasi uchun soha imtihoni va yapon tili testi (JLPT N4 yoki JFT-Basic) topshiriladi. Yuqori daraja (N2, N1) ish topishni ancha osonlashtiradi.", [["にほんご の しけん に ごうかく しました。", "Yapon tili imtihonidan o'tdim."], ["しかく を とりたい です。", "Malaka sertifikati olmoqchiman."]]],
        ["うけみ: 〜れます", "Majhul nisbat rasmiy xatlarda ko'p uchraydi: «しんさ されて います» — ko'rib chiqilmoqda, «さいよう されました» — ishga qabul qilindi.", [["しんせい は しんさ されて います。", "Ariza ko'rib chiqilmoqda."], ["さいよう されました。", "Ishga qabul qilindim."]]],
      ],
      lessons: [
        [
          [["しかく", "malaka sertifikati", "🎓", ["malaka"]], ["しけん", "imtihon", "📝"], ["ごうかく", "imtihondan o'tish", "✅"], ["けいけん", "tajriba", "🧰"], ["しょくしゅ", "kasb turi", "🛠️", ["kasb"]], ["しょうめいしょ", "guvohnoma", "📜", ["ma'lumotnoma"]]],
          [["かいご の しかく を とりたい です。", "Parvarish bo'yicha malaka sertifikati olmoqchiman.", ["Qariyalar parvarishi malakasini olmoqchiman."]], ["しけん に ごうかく しました。", "Imtihondan o'tdim."], ["ごねん の けいけん が あります。", "Besh yillik tajribam bor."], ["しんせい は しんさ されて います。", "Ariza ko'rib chiqilmoqda.", ["Arizangiz ko'rib chiqilmoqda."]]],
        ],
        [
          [["しょうしん", "lavozimga ko'tarilish", "🪜"], ["やくしょく", "lavozim", "💼"], ["のうりょく", "qobiliyat", "🧠", ["mahorat"]], ["せきにんしゃ", "mas'ul shaxs", "🧭", ["mas'ul"]], ["もくひょう", "maqsad", "🎯"], ["けんしゅう", "trening", "📗", ["malaka oshirish"]]],
          [["けんしゅう に さんか したい です。", "Treningda qatnashmoqchiman.", ["Malaka oshirish kursida qatnashmoqchiman."]], ["この しごと に は N2 が ひつよう です。", "Bu ish uchun N2 daraja kerak."], ["わたし は そうこ の せきにんしゃ です。", "Men omborga mas'ulman.", ["Ombor uchun men mas'ulman."]], ["にねん ご に リーダー に なりたい です。", "Ikki yildan keyin rahbar bo'lmoqchiman.", ["Ikki yildan so'ng jamoa rahbari bo'lmoqchiman."]]],
        ],
      ],
    },
    // 18. Rasmiy xatlar (B2)
    {
      guide: [
        ["ていねい な ぶんしょう", "Rasmiy xat va elektron xat ko'pincha «おせわ に なって おります» (doimiy hamkorligingiz uchun rahmat) bilan boshlanadi va «よろしく おねがい いたします» bilan tugaydi. Iltimos: «〜て いただけます でしょうか».", [["おせわ に なって おります。", "Doimiy hamkorligingiz uchun rahmat."], ["よろしく おねがい いたします。", "Iltimosimni inobatga olishingizni so'rayman."]]],
        ["くじょう", "Shikoyatni muloyim yozing: avval yumshatuvchi ibora, keyin muammo: «おそれいります が、...» — kechirasizu, ... . Aniq sana va raqamlarni ko'rsating.", [["おそれいります が、せいきゅうしょ に まちがい が あります。", "Kechirasizu, hisob-fakturada xato bor."], ["ごかくにん を おねがい いたします。", "Tekshirib ko'rishingizni so'rayman."]]],
      ],
      lessons: [
        [
          [["しんせいしょ", "ariza blankasi", "📝"], ["ようし", "blanka", "📄"], ["しょめい", "imzo", "✍️"], ["てんぷ", "ilova qilish", "📎", ["biriktirish"]], ["ていしゅつ", "topshirish", "📬"], ["じゅうみんひょう", "yashash joyi ma'lumotnomasi", "🧾"]],
          [["この ようし に きにゅう して ください。", "Bu blankani to'ldiring.", ["Iltimos, bu blankani to'ldiring."]], ["ここ に しょめい を おねがい します。", "Shu yerga imzo qo'ying, iltimos.", ["Iltimos, shu yerga imzo qo'ying."]], ["しりょう を てんぷ しました。", "Hujjatlarni ilova qildim.", ["Materiallarni biriktirdim."]], ["じゅうみんひょう を ていしゅつ して ください。", "Yashash joyi ma'lumotnomasini topshiring."]],
        ],
        [
          [["くじょう", "shikoyat", "😠"], ["せいきゅうしょ", "hisob-faktura", "🧾", ["hisob"]], ["まちがい", "xato", "❗"], ["へんきん", "pulni qaytarish", "💸"], ["そうおん", "shovqin", "🔊"], ["たいおう", "chora ko'rish", "🛠️"]],
          [["そうおん に ついて くじょう が あります。", "Shovqin haqida shikoyatim bor."], ["せいきゅうしょ に まちがい が あります。", "Hisob-fakturada xato bor.", ["Hisobda xato bor."]], ["へんきん して いただけます でしょうか。", "Pulni qaytarib bera olasizmi?", ["Pulni qaytarishingiz mumkinmi?"]], ["はやめ の たいおう を おねがい いたします。", "Tezroq chora ko'rishingizni so'rayman."]],
        ],
      ],
    },
    // 19. Yangiliklar va jamiyat (B2)
    {
      guide: [
        ["ニュース", "Yangiliklarda: «〜に よると» — ...ga ko'ra, «〜そう です» — ... ekan (eshitilgan xabar). Avval kim, nima, qachon, qayerda degan savollarga javob qidiring.", [["てんき よほう に よると、あした は ゆき だ そう です。", "Ob-havo ma'lumotiga ko'ra, ertaga qor yog'ar ekan."], ["ぶっか が あがりました。", "Narxlar oshdi."]]],
        ["いけん を いう", "Fikr bildirish: «わたし は 〜と おもいます» — menimcha, ... . Yaponlar fikrni yumshatib aytadi. «ちょっと むずかしい» ko'pincha muloyim «yo'q» degani. Rozilik: «そう です ね».", [["わたし は いい と おもいます。", "Menimcha, bu yaxshi."], ["それ は ちょっと むずかしい と おもいます。", "Menimcha, bu biroz qiyin."]]],
      ],
      lessons: [
        [
          [["ニュース", "yangiliklar", "📰"], ["せいふ", "hukumat", "🏛️"], ["せんきょ", "saylov", "🗳️"], ["ほうりつ", "qonun", "⚖️"], ["ぜいきん", "soliq", "💰"], ["ぶっか", "narx-navo", "📈", ["narxlar"]]],
          [["きょう の ニュース を みましたか。", "Bugungi yangiliklarni ko'rdingizmi?"], ["やちん が まいとし あがって います。", "Ijara haqi har yili oshyapti.", ["Uy ijarasi har yili oshmoqda."]], ["せいふ は あたらしい ほうりつ を つくって います。", "Hukumat yangi qonun tayyorlamoqda.", ["Hukumat yangi qonun ishlab chiqyapti."]], ["しんぶん に よると、しごと が ふえた そう です。", "Gazetaga ko'ra, ish o'rinlari ko'paygan ekan.", ["Gazetaning yozishicha, ish ko'paygan."]]],
        ],
        [
          [["いけん", "fikr", "💭"], ["さんせい", "rozilik", "👍", ["qo'llab-quvvatlash"]], ["はんたい", "qarshilik", "👎", ["qarshi"]], ["メリット", "afzallik", "➕"], ["デメリット", "kamchilik", "➖"], ["りゆう", "sabab", "🗣️", ["dalil"]]],
          [["わたし は いい かんがえ だ と おもいます。", "Menimcha, bu yaxshi fikr.", ["Menimcha, yaxshi g'oya."]], ["その いけん に さんせい です。", "Bu fikrga qo'shilaman.", ["Bu fikrni qo'llab-quvvatlayman."]], ["メリット も デメリット も あります。", "Afzalligi ham, kamchiligi ham bor."], ["りゆう を せつめい して ください。", "Sababini tushuntirib bering.", ["Sababini tushuntiring."]]],
        ],
      ],
    },
    // 20. Muzokaralar (C1)
    {
      guide: [
        ["きゅうりょう の こうしょう", "Yaponiyada maoshni to'g'ridan-to'g'ri talab qilish kam uchraydi: tajriba va natijalarga tayanib, muloyim so'rang. Maosh ko'pincha oylik (げっきゅう) yoki soatbay (じきゅう) aytiladi; ko'p kompaniyalarda yillik bonus — «ボーナス» bor.", [["きゅうりょう に ついて ごそうだん したい の です が。", "Maosh haqida maslahatlashmoqchi edim."], ["じきゅう を あげて いただく こと は かのう でしょうか。", "Soatbay haqni oshirish mumkinmikan?"]]],
        ["けいご", "C1 darajada hurmat tili muhim: o'zingiz haqingizda kamtar shakl (けんじょうご): «いたします», «おります»; boshqalar haqida hurmat shakli (そんけいご): «いらっしゃいます», «なさいます».", [["わたくし が たんとう いたします。", "Bu ishni men o'z zimmamga olaman."], ["しゃちょう は いらっしゃいますか。", "Direktor joyidamilar?"]]],
      ],
      lessons: [
        [
          [["こうしょう", "muzokara", "🤝"], ["じきゅう", "soatbay haq", "💴", ["soatlik ish haqi"]], ["げっきゅう", "oylik maosh", "💶"], ["ボーナス", "bonus", "🎁", ["mukofot puli"]], ["てどり", "qo'lga tegadigan", "💵", ["sof"]], ["しょうきゅう", "maosh oshirilishi", "📈"]],
          [["きゅうりょう に ついて ごそうだん したい の です が。", "Maosh haqida maslahatlashmoqchi edim.", ["Maosh haqida gaplashmoqchi edim."]], ["てどり は いくら に なりますか。", "Qo'lga qancha tegadi?", ["Sof qancha bo'ladi?"]], ["らいねん しょうきゅう は ありますか。", "Kelasi yil maosh oshiriladimi?", ["Kelasi yil maosh ko'tariladimi?"]], ["けいけん を こうりょ して いただけます でしょうか。", "Tajribamni hisobga olishingiz mumkinmi?", ["Tajribamni inobatga ola olasizmi?"]]],
        ],
        [
          [["じょうけん", "shart", "📌"], ["だきょう", "murosa", "🫱"], ["しようきかん", "sinov muddati", "🧪"], ["けいやく", "shartnoma", "📃"], ["こうしん", "uzaytirish", "🔁", ["yangilash"]], ["かいやく", "bekor qilish", "✂️"]],
          [["けいやく は いちねん ごと に こうしん します。", "Shartnoma har yili yangilanadi.", ["Shartnoma har yili uzaytiriladi."]], ["しようきかん は どの くらい ですか。", "Sinov muddati qancha?", ["Sinov muddati qancha davom etadi?"]], ["その じょうけん なら さんせい です。", "Shu shart bo'lsa, roziman.", ["Shu shart bilan roziman."]], ["おたがい に だきょう しましょう。", "Keling, ikkalamiz ham yon beraylik.", ["Keling, murosaga kelaylik."]]],
        ],
      ],
    },
    // 21. Huquq va idoralar (C1)
    {
      guide: [
        ["えいじゅう", "Doimiy yashash — «えいじゅう きょか». Odatda 10 yil yashash (shundan kamida 5 yil ish maqomi bilan), soliq va sug'urta to'lovlarining muntazamligi talab qilinadi. Yashash kartasi — «ざいりゅうカード», doim yoningizda bo'lishi shart.", [["えいじゅう きょか を しんせい したい です。", "Doimiy yashash ruxsatiga ariza bermoqchiman."], ["ざいりゅうカード を みせて ください。", "Yashash kartangizni ko'rsating."]]],
        ["こうてき な ことば", "Rasmiy matnlarda xitoycha o'zakli so'zlar ko'p: «しんせい» — ariza, «きょか» — ruxsat, «ふきょか» — rad etish. «〜に つきまして» — ... haqida (rasmiy).", [["しんさ に は さんかげつ かかります。", "Ko'rib chiqish uch oy davom etadi."], ["ふきょか の ばあい は つうち します。", "Rad etilgan taqdirda xabar beramiz."]]],
      ],
      lessons: [
        [
          [["ざいりゅうカード", "yashash kartasi", "🪪"], ["えいじゅう", "doimiy yashash", "🏡"], ["きか", "fuqarolikka o'tish", "🇯🇵"], ["ようけん", "talab", "📋", ["shart"]], ["にゅうかん", "immigratsiya idorasi", "🏛️", ["migratsiya xizmati"]], ["きげん", "amal muddati", "📅", ["muddat"]]],
          [["ざいりゅうカード の きげん が さんがつ に きれます。", "Yashash kartamning muddati martda tugaydi."], ["はやめ に こうしん しなければ なりません。", "Oldindan uzaytirishim kerak.", ["Vaqtida uzaytirishim kerak."]], ["きか の ようけん は なん ですか。", "Fuqarolikka o'tish talablari qanday?", ["Fuqarolik olish uchun qanday talablar bor?"]], ["しんさ に すうかげつ かかる こと が あります。", "Ko'rib chiqish bir necha oy davom etishi mumkin."]],
        ],
        [
          [["べんごし", "advokat", "👨‍⚖️", ["huquqshunos"]], ["そうだん", "maslahat", "💬"], ["けんり", "huquq", "⚖️"], ["さいばん", "sud", "📑", ["sud jarayoni"]], ["むりょう", "bepul", "🆓"], ["ぎむ", "majburiyat", "🔒"]],
          [["べんごし に そうだん したい です。", "Advokat bilan maslahatlashmoqchiman."], ["むりょう の そうだん まどぐち は ありますか。", "Bepul maslahat beradigan joy bormi?", ["Bepul maslahat markazi bormi?"]], ["じぶん の けんり と ぎむ を しって います。", "O'z huquq va majburiyatlarimni bilaman.", ["Huquq va majburiyatlarimni bilaman."]], ["さいばん を おこす こと に しました。", "Sudga murojaat qilishga qaror qildim.", ["Sudga da'vo qilishga qaror qildim."]]],
        ],
      ],
    },
    // 22. Nozik til (C2)
    {
      guide: [
        ["かんようく", "Yapon iboralari: «ねこ の て も かりたい» — juda band (mushukning qo'lini ham qarzga olgisi keladi), «さる も き から おちる» — ustaning ham xatosi bo'ladi, «いし の うえ に も さんねん» — sabr bilan hammasi bo'ladi.", [["ねこ の て も かりたい ほど いそがしい です。", "Nafas olishga vaqt yo'q darajada bandman."], ["さる も き から おちる。", "Ustaning ham xatosi bo'ladi."]]],
        ["くうき を よむ", "«くうき を よむ» — «havoni o'qish», ya'ni aytilmagan narsani his qilish. Yaponlar ochiq «yo'q» demasdan «かんがえて おきます» (o'ylab ko'raman) yoki «ちょっと…» deydi — bu ko'pincha rad javobi.", [["かんがえて おきます。", "O'ylab ko'raman."], ["きょう は ちょっと…", "Bugun biroz... (bo'lmaydi)."]]],
      ],
      lessons: [
        [
          [["ねこ の て も かりたい", "juda band", "🐱"], ["さる も き から おちる", "ustaning ham xatosi bo'ladi", "🐒"], ["いし の うえ に も さんねん", "sabr bilan hammasi bo'ladi", "🪨"], ["くうき を よむ", "vaziyatni his qilmoq", "🌬️", ["havoni o'qimoq"]], ["てまえみそ", "o'zini maqtash", "🥣"], ["いちご いちえ", "har uchrashuv bir martalik", "🍵", ["har uchrashuvni qadrlash"]]],
          [["いま は ねこ の て も かりたい ほど いそがしい です。", "Hozir nafas olishga vaqt yo'q darajada bandman.", ["Hozir juda bandman."]], ["さる も き から おちる と いいます。", "Ustaning ham xatosi bo'ladi, deyishadi."], ["かれ は くうき が よめない ひと です。", "U vaziyatni his qilmaydigan odam.", ["U vaziyatni tushunmaydigan odam."]], ["てまえみそ です が、いい しごと が できました。", "Maqtanishga o'xshaydi-yu, yaxshi ish qildik.", ["O'zimni maqtashga o'xshaydi, lekin ish yaxshi chiqdi."]]],
        ],
        [
          [["ほんね", "asl fikr", "💭", ["chin fikr"]], ["たてまえ", "rasmiy fikr", "🎭"], ["えんりょ", "tortinish", "🙇"], ["ひにく", "kinoya", "😏"], ["あいまい", "noaniq", "🌫️", ["mavhum"]], ["ちょくせつ", "to'g'ridan-to'g'ri", "➡️"]],
          [["にほん で は ほんね を あまり いいません。", "Yaponiyada asl fikrni kam aytishadi.", ["Yaponiyada chin fikr kam aytiladi."]], ["えんりょ しないで ください。", "Tortinmang.", ["Iltimos, tortinmang.", "Uyalmang."]], ["それ は ひにく です か。", "Bu kinoyami?"], ["こたえ が あいまい で わかりません。", "Javob noaniq, tushunmayapman.", ["Javob mavhum, tushunmadim."]]],
        ],
      ],
    },
    // 23. Notiqlik (C2)
    {
      guide: [
        ["プレゼン", "Taqdimot tuzilishi: kirish («ほんじつ は 〜に ついて ごせつめい いたします»), asosiy qism («まず …、つぎに …»), xulosa («まとめますと …»). Oxirida: «ごしつもん は ありますか».", [["ほんじつ は わたしたち の プロジェクト を ごしょうかい いたします。", "Bugun loyihamizni tanishtiraman."], ["まとめますと、プロジェクト は せいこう しました。", "Xulosa qilib aytganda, loyiha muvaffaqiyatli bo'ldi."]]],
        ["ぎろん", "Bahsda fikrni dalil bilan quvvatlang: «データ に よると …». Qarshi fikrni hurmat bilan qabul qiling: «おっしゃる とおり です が、…» — aytganingizdek, lekin ... .", [["おっしゃる とおり です が、べつ の みかた も あります。", "Aytganingizdek, lekin boshqa nuqtai nazar ham bor."], ["データ に よると、コスト は さがります。", "Ma'lumotlarga ko'ra, xarajatlar kamayadi."]]],
      ],
      lessons: [
        [
          [["プレゼン", "taqdimot", "📊"], ["ちょうしゅう", "tinglovchilar", "👥"], ["スライド", "slayd", "🖼️"], ["まとめ", "xulosa", "🧾", ["yakun"]], ["せつめい", "tushuntirish", "🧑‍🏫"], ["ポイント", "asosiy nuqta", "🎯", ["asosiy fikr"]]],
          [["ほんじつ は プロジェクト に ついて ごせつめい いたします。", "Bugun loyiha haqida tushuntirib beraman.", ["Bugun loyiha haqida so'zlab beraman."]], ["つぎ の スライド を ごらん ください。", "Keyingi slaydga qarang.", ["Keyingi slaydni ko'ring."]], ["ポイント は みっつ あります。", "Asosiy nuqtalar uchta.", ["Uchta asosiy fikr bor."]], ["まとめますと、プロジェクト は せいこう しました。", "Xulosa qilib aytganda, loyiha muvaffaqiyatli bo'ldi."]],
        ],
        [
          [["ぎろん", "munozara", "🗨️", ["bahs"]], ["はんろん", "e'tiroz", "✋", ["qarshi dalil"]], ["せっとく", "ishontirish", "💪"], ["こんきょ", "asos", "✔️"], ["けつろん", "xulosa", "🏁"], ["データ", "ma'lumotlar", "📈", ["raqamlar"]]],
          [["おっしゃる とおり です が、べつ の みかた も あります。", "Aytganingizdek, lekin boshqa nuqtai nazar ham bor.", ["To'g'ri aytasiz, lekin boshqa qarash ham bor."]], ["その こんきょ は なん ですか。", "Buning asosi nima?", ["Buning dalili nima?"]], ["かれ の せつめい に せっとく されました。", "Uning tushuntirishi meni ishontirdi.", ["Uning tushuntirishiga ishondim."]], ["べつ の けつろん に いたりました。", "Boshqa xulosaga keldim."]],
        ],
      ],
    },
  ],
  13,
);
