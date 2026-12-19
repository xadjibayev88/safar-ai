// Safar AI — Yapon tili: qo'shimcha B1–C2 mavzulari (24–31): telefon va onlayn xizmatlar, hamkasblar bilan, xavfsizlik,
// soliq va ijtimoiy yordam, yuqori darajadagi suhbat, hisobot va yozishma, madaniyat va odob, murakkab muhokama.
// Matn kana bilan, so'zlar va yuklamalar orasida bo'sh joy; ilova romaji'ni avtomatik ko'rsatadi.
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const JA_COURSE_C: Unit[] = buildCourse(
  [
    // 24. Telefon va onlayn xizmatlar (B1)
    {
      guide: [
        ["でんわ の けいご", "Telefonda o'zingizni «〜と もうします» (ismim ...) deb tanishtiring, boshqa odamni so'raganda hurmat shakli «いらっしゃいますか» ishlatiladi. Kerakli odam bo'lmasa, «でんごん» (xabar) qoldiring yoki «おりかえし» (qayta qo'ng'iroq) so'rang.", [["もしもし、ラフマトフ と もうします。", "Allo, men Rahmatovman."], ["たなか さん は いらっしゃいますか。", "Tanaka-san joyidamilar?"]]],
        ["〜て から / 〜たら", "«〜て から» — ... qilgandan keyin (ketma-ketlik), «〜たら» — ... bo'lsa / ... bo'lganda (shart). Onlayn ko'rsatmalarda ikkalasi ham ko'p uchraydi.", [["とうろく して から、ログイン して ください。", "Ro'yxatdan o'tgandan keyin tizimga kiring."], ["メール が きたら、リンク を おして ください。", "Xat kelsa, havolani bosing."]]],
      ],
      lessons: [
        [
          [["でんわ", "telefon", "📞"], ["るすばんでんわ", "ovozli pochta", "📼", ["avtojavob"]], ["でんごん", "qoldirilgan xabar", "📝", ["xabar"]], ["おりかえし", "qayta qo'ng'iroq", "🔁", ["qaytib qo'ng'iroq qilish"]], ["ばんごう", "raqam", "🔢", ["nomer"]], ["つうわ", "telefon suhbati", "🗣️", ["so'zlashuv"]]],
          [
            ["もしもし、ラフマトフ と もうします。", "Allo, men Rahmatovman.", ["Allo, Rahmatov bezovta qilyapti.", "Allo, ismim Rahmatov."]],
            ["たなか さん は いらっしゃいますか。", "Tanaka-san joyidamilar?", ["Tanaka joyidami?", "Tanaka janoblari bormilar?"]],
            ["でんごん を おねがい できますか。", "Xabar qoldirsam bo'ladimi?", ["Unga xabar yetkazib qo'ya olasizmi?"]],
            ["あとで おりかえし おでんわ します。", "Keyinroq qayta qo'ng'iroq qilaman.", ["Keyin o'zim qo'ng'iroq qilaman."]],
            ["でんわ ばんごう を もう いちど おねがい します。", "Telefon raqamini yana bir marta ayting, iltimos.", ["Iltimos, telefon raqamini qaytaring."]],
          ],
        ],
        [
          [["アプリ", "ilova", "📱", ["dastur"]], ["とうろく", "ro'yxatdan o'tish", "🧾"], ["パスワード", "parol", "🔑"], ["にゅうりょく", "kiritish", "⌨️", ["yozish"]], ["よやく", "band qilish", "📅", ["bron qilish", "oldindan yozilish"]], ["オンライン", "onlayn", "🌐", ["internet orqali"]]],
          [
            ["アプリ で よやく が できます。", "Ilova orqali band qilish mumkin.", ["Ilovada oldindan yozilsa bo'ladi."]],
            ["とうろく して から、ログイン して ください。", "Ro'yxatdan o'tgandan keyin tizimga kiring.", ["Avval ro'yxatdan o'ting, keyin tizimga kiring."]],
            ["パスワード を わすれて しまいました。", "Parolni unutib qo'ydim.", ["Parolimni unutibman."]],
            ["なまえ を ローマじ で にゅうりょく して ください。", "Ismingizni lotin harflarida kiriting.", ["Ismingizni lotincha yozing."]],
            ["メール が きたら、リンク を おして ください。", "Xat kelsa, havolani bosing.", ["Xat kelganda havolani bosing."]],
          ],
        ],
      ],
    },
    // 25. Hamkasblar bilan (B1)
    {
      guide: [
        ["〜ませんか / 〜ましょう", "Taklif: «〜ませんか» — ... qilmaymizmi? (muloyim), «〜ましょう» — ... qilaylik. Rad etganda ochiq «yo'q» demasdan «ざんねん です が、…» (afsus, lekin ...) deyiladi.", [["いっしょ に ひるごはん を たべませんか。", "Birga tushlik qilmaymizmi?"], ["そろそろ やすみましょう。", "Endi biroz dam olaylik."]]],
        ["〜つもり / 〜よてい", "Niyat: «〜つもり です» — ... qilmoqchiman (o'z qarorim). Reja: «〜よてい です» — ... rejalashtirilgan (jadvalda bor). Yaponiyada ishdan keyingi o'tirish — «のみかい»; borish majburiy emas, lekin muloyim javob berish muhim.", [["らいげつ くに に かえる つもり です。", "Kelasi oy vatanga qaytmoqchiman."], ["しゅうまつ は つり に いく よてい です。", "Dam olish kunlari baliq oviga borish rejam bor."]]],
      ],
      lessons: [
        [
          [["きゅうけい", "tanaffus", "☕", ["dam olish vaqti"]], ["ひるごはん", "tushlik", "🍱", ["tushki ovqat"]], ["おべんとう", "tushlik qutisi", "🍙", ["bento"]], ["しゅみ", "sevimli mashg'ulot", "🎨", ["hobbi", "qiziqish"]], ["しゅうまつ", "dam olish kunlari", "🗓️", ["hafta oxiri"]], ["ざつだん", "gap-gashtak", "💬", ["gurung", "suhbat"]]],
          [
            ["いっしょ に ひるごはん を たべませんか。", "Birga tushlik qilmaymizmi?", ["Birga tushlik qilamizmi?"]],
            ["しゅうまつ は なに を しましたか。", "Dam olish kunlari nima qildingiz?", ["Hafta oxirida nima qildingiz?"]],
            ["しゅみ は サッカー です。", "Sevimli mashg'ulotim — futbol.", ["Hobbim futbol.", "Qiziqishim futbol."]],
            ["きゅうけい は なんぷん ですか。", "Tanaffus necha daqiqa?", ["Tanaffus qancha davom etadi?"]],
            ["この おべんとう、おいしそう です ね。", "Bu tushligingiz mazali ko'rinadi-ya.", ["Bu bento juda mazali ko'rinyapti."]],
          ],
        ],
        [
          [["けいかく", "reja", "🗺️"], ["つもり", "niyat", "🎯", ["maqsad"]], ["かんげいかい", "kutib olish ziyofati", "🎉", ["yangi xodimlar uchun ziyofat"]], ["のみかい", "ishdan keyingi o'tirish", "🍻", ["ziyofat", "o'tirish"]], ["さそい", "taklif", "💌", ["chaqiruv"]], ["さんか", "qatnashish", "🙋", ["ishtirok etish"]]],
          [
            ["らいげつ くに に かえる つもり です。", "Kelasi oy vatanga qaytmoqchiman.", ["Kelasi oy yurtimga qaytish niyatim bor."]],
            ["きんようび に のみかい が あります が、さんか しますか。", "Juma kuni o'tirish bor, qatnashasizmi?", ["Juma kuni ziyofat bor, borasizmi?"]],
            ["ざんねん です が、その ひ は ちょっと…", "Afsus, o'sha kuni biroz... (bo'lmaydi).", ["Afsuski, o'sha kuni qila olmayman."]],
            ["さそって くれて ありがとう ございます。", "Taklif qilganingiz uchun rahmat.", ["Chaqirganingiz uchun rahmat."]],
            ["よかったら、いっしょ に いきましょう。", "Xohlasangiz, birga boraylik.", ["Agar xohlasangiz, birga boramiz."]],
          ],
        ],
      ],
    },
    // 26. Xavfsizlik va qoidalar (B2)
    {
      guide: [
        ["〜なければ なりません / 〜ては いけません", "Majburiyat: fe'lning inkor shakli «〜ない» → «〜なければ なりません» (... qilish shart). Taqiq: «-te» shakli + «は いけません» (... mumkin emas). Ish joyidagi ko'rsatmalar shu ikki shakl bilan yoziladi.", [["ヘルメット を かぶらなければ なりません。", "Kaska kiyishingiz shart."], ["ここ で タバコ を すって は いけません。", "Bu yerda chekish mumkin emas."]]],
        ["〜と / 〜ば と ヒヤリハット", "Shart gaplar: «〜と» — har doim shunday natija (tugma bosilsa, to'xtaydi), «〜ば» — agar ... bo'lsa. Yaponiyada hech kim jarohatlanmagan xavfli holatni ham xabar qilish odat: buni «ヒヤリハット» deyishadi.", [["この ボタン を おす と、きかい が とまります。", "Bu tugmani bossangiz, uskuna to'xtaydi."], ["はやく ほうこく すれば、じこ を ふせげます。", "Tez xabar bersangiz, baxtsiz hodisaning oldini olish mumkin."]]],
      ],
      lessons: [
        [
          [["ヘルメット", "kaska", "⛑️", ["himoya shlemi"]], ["てぶくろ", "qo'lqop", "🧤"], ["ひじょうぐち", "favqulodda chiqish", "🚪", ["avariya chiqishi", "zaxira chiqish"]], ["きんし", "taqiq", "🚫", ["man etish"]], ["きけん", "xavf", "⚠️", ["xatar"]], ["ルール", "qoida", "📏", ["tartib"]]],
          [
            ["ヘルメット を かぶらなければ なりません。", "Kaska kiyishingiz shart.", ["Kaska kiyish majburiy."]],
            ["ここ で タバコ を すって は いけません。", "Bu yerda chekish mumkin emas.", ["Bu yerda chekish taqiqlangan."]],
            ["この ボタン を おす と、きかい が とまります。", "Bu tugmani bossangiz, uskuna to'xtaydi.", ["Bu tugma bosilsa, mashina to'xtaydi."]],
            ["ひじょうぐち は どこ に ありますか。", "Favqulodda chiqish qayerda?", ["Avariya chiqishi qayerda?"]],
            ["きけん な ばしょ に は はいらないで ください。", "Xavfli joyga kirmang.", ["Iltimos, xavfli joylarga kirmang."]],
          ],
        ],
        [
          [["じこほうこくしょ", "hodisa hisoboti", "📄", ["baxtsiz hodisa hisoboti"]], ["ヒヤリハット", "xavfli holat", "😰", ["bir baxya qolgan holat"]], ["げんいん", "sabab", "🔍", ["asosiy sabab"]], ["ふせぐ", "oldini olmoq", "🛡️", ["to'smoq"]], ["すべる", "sirpanmoq", "🧊", ["toyib ketmoq"]], ["もくげき", "guvoh bo'lish", "👀", ["ko'rib qolish"]]],
          [
            ["ゆか が ぬれて いた ため、すべって ころびました。", "Pol ho'l bo'lgani uchun sirpanib yiqildim.", ["Pol nam ekan, toyib yiqildim."]],
            ["じこ の げんいん を しらべて います。", "Hodisaning sababi o'rganilmoqda.", ["Baxtsiz hodisa sababini tekshiryapmiz."]],
            ["さぎょういん が きかい に て を はさまれました。", "Ishchining qo'li uskunaga qisilib qoldi.", ["Ishchi qo'lini mashinaga qistirib oldi."]],
            ["もし また おきたら、すぐ れんらく して ください。", "Agar yana takrorlansa, darhol xabar bering.", ["Yana shunday bo'lsa, darhol xabar bering."]],
            ["おなじ じこ を ふせぐ ため に、ルール を かえました。", "Shunday hodisaning oldini olish uchun qoidalarni o'zgartirdik.", ["Xuddi shunday hodisa takrorlanmasligi uchun qoidani o'zgartirdik."]],
          ],
        ],
      ],
    },
    // 27. Soliq va ijtimoiy yordam (B2)
    {
      guide: [
        ["ねんまつ ちょうせい と かくてい しんこく", "Yaponiyada daromad solig'ini odatda ish beruvchi maoshdan ushlab qoladi va yil oxirida «ねんまつ ちょうせい» (yillik qayta hisob) qiladi. Ikki joyda ishlasangiz yoki tibbiy xarajatingiz ko'p bo'lsa, «かくてい しんこく» (yillik deklaratsiya) topshirasiz — odatda fevral–mart oralig'ida; aniq muddatni soliq idorasidan tekshiring. Keyingi yili mahalliy soliq — «じゅうみんぜい» ham keladi.", [["かくてい しんこく が ひつよう です か。", "Yillik deklaratsiya topshirishim kerakmi?"], ["りょうしゅうしょ を とって おいて ください。", "Kvitansiyalarni saqlab qo'ying."]]],
        ["ねんきん と きゅうふ", "Pensiya badali («ねんきん») va sug'urtalar maoshdan har oy ushlanadi — bu yerda majhul nisbat «ひかれて います» ishlatiladi. Yaponiyadan butunlay ketayotgan chet elliklar ma'lum shartlarda badalning bir qismini qaytarib olishi mumkin («だったい いちじきん»); shart va muddatlarni pensiya idorasidan aniqlang.", [["ねんきん は まいつき きゅうりょう から ひかれて います。", "Pensiya badali har oy maoshdan ushlanadi."], ["きゅうふ の がく は ねんすう に よって ちがいます。", "To'lov miqdori yillar soniga qarab farq qiladi."]]],
      ],
      lessons: [
        [
          [["ぜいむしょ", "soliq idorasi", "🏢", ["soliq inspeksiyasi"]], ["かくてい しんこく", "yillik deklaratsiya", "🧮", ["soliq deklaratsiyasi"]], ["じゅうみんぜい", "mahalliy soliq", "🏘️", ["turar joy solig'i"]], ["しょとく", "daromad", "💴"], ["こうじょ", "soliq chegirmasi", "✂️", ["chegirma", "soliq imtiyozi"]], ["りょうしゅうしょ", "kvitansiya", "🧾", ["chek"]]],
          [
            ["かくてい しんこく は いつ まで ですか。", "Yillik deklaratsiya qachongacha topshiriladi?", ["Deklaratsiya muddati qachon tugaydi?"]],
            ["いりょうひ が おおければ、ぜいきん が もどる かもしれません。", "Tibbiy xarajatlar ko'p bo'lsa, soliq qaytishi mumkin.", ["Davolanishga ko'p sarflagan bo'lsangiz, soliqning bir qismi qaytarilishi mumkin."]],
            ["じゅうみんぜい の つうち が とどきました。", "Mahalliy soliq haqida bildirishnoma keldi.", ["Mahalliy soliq bo'yicha xat keldi."]],
            ["りょうしゅうしょ を とって おいて ください。", "Kvitansiyalarni saqlab qo'ying.", ["Cheklarni saqlab qo'ying."]],
            ["ふくぎょう の しょとく も しんこく しなければ なりません。", "Qo'shimcha ishdan tushgan daromadni ham deklaratsiya qilishingiz kerak.", ["Qo'shimcha ish daromadini ham ko'rsatish shart."]],
          ],
        ],
        [
          [["ねんきん", "pensiya", "👴", ["pensiya badali"]], ["こよう ほけん", "ishsizlik sug'urtasi", "🛟", ["bandlik sug'urtasi"]], ["しつぎょう", "ishsizlik", "📉"], ["じどう てあて", "bolalar nafaqasi", "👶", ["bola puli"]], ["けんこう ほけん", "tibbiy sug'urta", "🏥", ["sog'liq sug'urtasi"]], ["しきゅう", "to'lab berish", "💳", ["to'lov", "berilishi"]]],
          [
            ["かいしゃ を やめたら、しつぎょう きゅうふ を もらえます か。", "Ishdan bo'shasam, ishsizlik nafaqasini ola olamanmi?", ["Ishdan ketsam, ishsizlik nafaqasi beriladimi?"]],
            ["じどう てあて の しんせい は しやくしょ で します。", "Bolalar nafaqasiga ariza shahar hokimiyatida beriladi.", ["Bolalar nafaqasi uchun ariza shahar hokimiyatiga topshiriladi."]],
            ["ねんきん は まいつき きゅうりょう から ひかれて います。", "Pensiya badali har oy maoshdan ushlanadi.", ["Har oy maoshdan pensiya puli ushlab qolinadi."]],
            ["くに に かえる とき、だったい いちじきん を せいきゅう できます。", "Vatanga qaytganda pensiya badallarini qisman qaytarib olishni so'rash mumkin.", ["Yurtga qaytishda bir martalik qaytarish to'lovini so'rasa bo'ladi."]],
            ["しきゅう まで どの くらい かかります か。", "To'lov qancha vaqtda beriladi?", ["Pul qachon to'lanadi?", "To'lovgacha qancha vaqt ketadi?"]],
          ],
        ],
      ],
    },
    // 28. Yuqori darajadagi suhbat (C1)
    {
      guide: [
        ["けんじょうご で じこしょうかい", "Ish suhbatida o'zingiz haqingizda kamtar shakl ishlatiladi: «まいりました» (keldim), «もうします» (ismim ...), «〜て おります» (... qilmoqdaman), «〜させて いただきます» (... qilishga ruxsat bersangiz). O'zingizni «わたくし» deb ataysiz, suhbat qilayotgan kompaniyani esa og'zaki nutqda «おんしゃ» deysiz.", [["ウズベキスタン から まいりました アジズ と もうします。", "O'zbekistondan kelgan Azizman."], ["ほんじつ は よろしく おねがい いたします。", "Bugun sizga ishonib qolaman (suhbat boshida)."]]],
        ["〜を いかして / 〜に つきまして", "C1 iboralar: «〜を いかして» — ...dan foydalanib, «〜に つきまして は» — ... masalasiga kelsak (rasmiy). Qiyin savolga avval xulosa, keyin sabab va misol bilan javob bering; zaif tomon haqida gapirganda uni qanday tuzatayotganingizni ham ayting.", [["これまで の けいけん を いかして、こうけん したい と かんがえて おります。", "Orttirgan tajribamdan foydalanib, hissa qo'shmoqchiman."], ["その てん に つきまして は、まだ けいけん が ございません。", "Bu masalada hali tajribam yo'q."]]],
      ],
      lessons: [
        [
          [["じこしょうかい", "o'zini tanishtirish", "🙋"], ["りれきしょ", "rezyume", "📄", ["tarjimai hol"]], ["つよみ", "kuchli tomon", "💪", ["afzallik"]], ["しぼう どうき", "ariza berish sababi", "🎯", ["motivatsiya"]], ["こうけん", "hissa qo'shish", "🤲", ["hissa"]], ["めんせつ", "ish suhbati", "🪑", ["intervyu", "suhbat"]]],
          [
            ["ウズベキスタン から まいりました アジズ と もうします。", "O'zbekistondan kelgan Azizman.", ["Men O'zbekistondan keldim, ismim Aziz."]],
            ["わたくし の つよみ は ねばりづよい ところ です。", "Mening kuchli tomonim — qat'iyatliligim.", ["Kuchli tomonim — sabr-toqatliligim."]],
            ["これまで の けいけん を いかして、おんしゃ に こうけん したい と かんがえて おります。", "Orttirgan tajribamdan foydalanib, kompaniyangizga hissa qo'shmoqchiman.", ["Tajribamni ishga solib, kompaniyangizga foyda keltirmoqchiman."]],
            ["りれきしょ に ついて なにか ごしつもん は ございますか。", "Rezyumem bo'yicha savollaringiz bormi?", ["Rezyume haqida biror savolingiz bormi?"]],
            ["ほんじつ は おじかん を いただき、ありがとう ございます。", "Bugun vaqt ajratganingiz uchun rahmat.", ["Bugun menga vaqt ajratganingiz uchun tashakkur."]],
          ],
        ],
        [
          [["よわみ", "zaif tomon", "🩹", ["kamchilik"]], ["たいしょく", "ishdan ketish", "🚶", ["ishdan bo'shash"]], ["ブランク", "ishlamagan davr", "⏸️", ["ishdagi tanaffus"]], ["しっぱい", "muvaffaqiyatsizlik", "💥", ["omadsizlik"]], ["かいぜん", "yaxshilash", "📈", ["takomillashtirish"]], ["ちょうせん", "yangi narsaga urinish", "🧗", ["sinab ko'rish", "chaqiriq"]]],
          [
            ["まえ の かいしゃ を やめた りゆう を おきかせ ください。", "Oldingi ishdan ketish sababingizni aytib bering.", ["Oldingi kompaniyadan nega ketganingizni ayting."]],
            ["より せんもんせい を たかめたい と おもい、たいしょく いたしました。", "Mutaxassisligimni oshirish maqsadida ishdan ketdim.", ["Kasbiy mahoratimni oshirish uchun ishdan bo'shadim."]],
            ["よわみ は かんがえすぎる ところ です が、いま は かいぜん に つとめて おります。", "Zaif tomonim — ortiqcha o'ylashim, lekin hozir buni tuzatishga harakat qilyapman.", ["Kamchiligim — haddan tashqari o'ylashim, ammo uni yaxshilash ustida ishlayapman."]],
            ["しっぱい から まなんだ こと は なん です か。", "Muvaffaqiyatsizlikdan nima o'rgandingiz?", ["Xatoingizdan qanday saboq oldingiz?"]],
            ["その しつもん に つきまして は、すこし かんがえる じかん を いただけます でしょうか。", "Bu savol bo'yicha biroz o'ylab olishga vaqt bera olasizmi?", ["Bu savolga javob berishdan oldin biroz o'ylab olsam maylimi?"]],
          ],
        ],
      ],
    },
    // 29. Hisobot va yozishma (C1)
    {
      guide: [
        ["ほうれんそう と ほうこくしょ", "Yapon ish madaniyatida «ほうれんそう» — ほうこく (hisobot), れんらく (xabar berish), そうだん (maslahatlashish) asosiy qoida. Hisobotni xulosadan boshlang: «けつろん から もうしあげます と、…», keyin raqamlar, muammolar va choralar.", [["けつろん から もうしあげます と、さぎょう は よてい どおり おわりました。", "Xulosadan boshlasam, ish reja bo'yicha yakunlandi."], ["くわしく は てんぷ の しりょう を ごらん ください。", "Batafsil ma'lumot uchun ilova qilingan hujjatga qarang."]]],
        ["ビジネス メール", "Rasmiy xat qoliplari: mavzu — «〜の けん», mavzuga o'tish — «さっそく です が», yumshatish — «おいそがしい ところ おそれいります が», yakun — «ごけんとう の ほど、よろしく おねがい もうしあげます». Javob kechiksa, albatta uzr so'raladi.", [["さっそく です が、みつもり の けん で ごれんらく いたしました。", "Mavzuga o'tsam, narx taklifi bo'yicha murojaat qildim."], ["ごへんしん が おそく なり、もうしわけ ございません。", "Javob kechikkani uchun uzr so'rayman."]]],
      ],
      lessons: [
        [
          [["ほうこくしょ", "hisobot", "📑", ["hisobot hujjati"]], ["しんちょく", "ish borishi", "📶", ["jarayon holati"]], ["じっせき", "erishilgan natija", "🏆", ["natijalar"]], ["ぶんせき", "tahlil", "🔬"], ["かだい", "hal qilinadigan masala", "🧩", ["muammo", "vazifa"]], ["たいさく", "chora", "🛠️", ["choralar"]]],
          [
            ["けつろん から もうしあげます と、さぎょう は よてい どおり おわりました。", "Xulosadan boshlasam, ish reja bo'yicha yakunlandi.", ["Qisqasi, ish rejadagidek tugadi."]],
            ["せんげつ と くらべて、ふりょうひん が はんぶん に へりました。", "O'tgan oyga nisbatan yaroqsiz mahsulot yarmiga kamaydi.", ["O'tgan oyga qaraganda brak ikki baravar kamaydi."]],
            ["かだい と して は、ひとで ぶそく が あげられます。", "Muammo sifatida ishchi kuchi yetishmasligini ko'rsatish mumkin.", ["Asosiy masala — ishchilar yetishmasligi."]],
            ["こんご の たいさく に ついて ごほうこく いたします。", "Kelgusidagi choralar haqida hisobot beraman.", ["Keyingi choralar haqida ma'lum qilaman."]],
            ["くわしく は てんぷ の しりょう を ごらん ください。", "Batafsil ma'lumot uchun ilova qilingan hujjatga qarang.", ["Tafsilotlar ilova qilingan hujjatda."]],
          ],
        ],
        [
          [["けんめい", "xat mavzusi", "✉️", ["mavzu", "sarlavha"]], ["あてさき", "qabul qiluvchi", "📮", ["manzil"]], ["おわび", "uzr", "🙇", ["kechirim so'rash"]], ["ごあんない", "bildirishnoma", "📢", ["ma'lumot berish"]], ["へんしん", "javob", "📨", ["javob xati"]], ["ごけんとう", "ko'rib chiqish", "🤔", ["muhokama qilish"]]],
          [
            ["おいそがしい ところ おそれいります が、ごかくにん ください。", "Bandligingizga qaramay bezovta qilganim uchun uzr, tekshirib ko'ring.", ["Band bo'lsangiz ham, iltimos, tekshirib chiqing."]],
            ["さっそく です が、みつもり の けん で ごれんらく いたしました。", "Mavzuga o'tsam, narx taklifi bo'yicha murojaat qildim.", ["To'g'ridan-to'g'ri aytsam, smeta masalasida yozyapman."]],
            ["ごへんしん が おそく なり、もうしわけ ございません。", "Javob kechikkani uchun uzr so'rayman.", ["Kech javob berganim uchun uzr."]],
            ["ごけんとう の ほど、よろしく おねがい もうしあげます。", "Ko'rib chiqishingizni so'rayman.", ["Iltimos, ko'rib chiqing."]],
            ["ごふめい な てん が ございましたら、おきがる に おといあわせ ください。", "Tushunarsiz joylar bo'lsa, bemalol murojaat qiling.", ["Savollaringiz bo'lsa, bemalol so'rang."]],
          ],
        ],
      ],
    },
    // 30. Madaniyat va odob (C2)
    {
      guide: [
        ["しきたり と けんそん", "Yaponiyada kamtarlik — asosiy odob: maqtovni darhol qabul qilmasdan «いえいえ、まだまだ です» deyiladi. Mehmonga borganda kichik sovg'a — «てみやげ» olib boriladi va «ほんの きもち です が» (arzimas narsa, lekin) deb beriladi. «〜もの です» — «shunday qilinadi, odat shu» degan ma'noni beradi.", [["ほんの きもち です が、どうぞ おおさめ ください。", "Arzimas sovg'a, lekin qabul qiling."], ["めうえ の かた に は、ふかめ に おじぎ を する もの です。", "Kattalarga chuqurroq ta'zim qilinadi."]]],
        ["クッション ことば と 〜かねます", "Nozik vaziyatda yumshatuvchi so'zlar ishlatiladi: «せっかく です が» (iltifotingiz uchun rahmat, lekin), «あいにく» (afsuski). «〜かねます» — «... qila olmayman» ning juda muloyim, rasmiy shakli. Ta'ziyada odatiy ibora — «ごしゅうしょうさま で ございます».", [["せっかく です が、こんかい は えんりょ させて いただきます。", "Taklifingiz uchun rahmat, lekin bu safar qatnasha olmayman."], ["その けん は、わたくし の いちぞん で は きめかねます。", "Bu masalani o'zim yakka hal qila olmayman."]]],
      ],
      lessons: [
        [
          [["おじぎ", "ta'zim", "🙇"], ["てみやげ", "mehmonga olib boriladigan sovg'a", "🎁", ["kichik sovg'a"]], ["ねんがじょう", "yangi yil tabrik kartasi", "🎍", ["yangi yil otkritkasi"]], ["おせいぼ", "yil oxiri sovg'asi", "🎀"], ["けんそん", "kamtarlik", "🌾", ["kamtarinlik"]], ["しきたり", "an'ana", "🏮", ["odat", "urf-odat"]]],
          [
            ["ほんの きもち です が、どうぞ おおさめ ください。", "Arzimas sovg'a, lekin qabul qiling.", ["Kichik bir sovg'a, marhamat, qabul qiling."]],
            ["うち に あがる とき は、くつ を ぬぐ の が しきたり です。", "Uyga kirishda poyabzalni yechish odat.", ["Uyga kirganda oyoq kiyimni yechish an'anaga aylangan."]],
            ["めうえ の かた に は、ふかめ に おじぎ を する もの です。", "Kattalarga chuqurroq ta'zim qilinadi.", ["Yoshi yoki mansabi katta odamga chuqurroq ta'zim qilish odat."]],
            ["おしょうがつ に は、おせわ に なった ひと へ ねんがじょう を おくります。", "Yangi yilda yordami tekkan odamlarga tabrik kartasi yuboriladi.", ["Yangi yilda yaxshilik qilgan kishilarga otkritka yuboriladi."]],
            ["ほめられて も、けんそん する の が ふつう です。", "Maqtashsa ham, kamtarlik qilish odatiy hol.", ["Maqtov eshitganda kamtarlik qilish odat."]],
          ],
        ],
        [
          [["おくやみ", "ta'ziya", "🕯️", ["hamdardlik"]], ["ことわる", "rad etmoq", "✋", ["yo'q demoq"]], ["きまずい", "noqulay", "😬", ["xijolatli"]], ["きづかい", "e'tibor", "💞", ["g'amxo'rlik"]], ["ほのめかす", "shama qilmoq", "🤫", ["ishora qilmoq"]], ["さっする", "fahmlamoq", "🧠", ["sezmoq", "anglamoq"]]],
          [
            ["せっかく です が、こんかい は えんりょ させて いただきます。", "Taklifingiz uchun rahmat, lekin bu safar qatnasha olmayman.", ["Iltifotingiz uchun rahmat, ammo bu gal uzr."]],
            ["このたび は ごしゅうしょうさま で ございます。", "Qayg'ungizga sherikman.", ["Bosh sog'ligini tilayman.", "Chuqur hamdardlik bildiraman."]],
            ["あいて の きもち を さっして、あえて なにも いいません でした。", "Uning his-tuyg'ularini fahmlab, ataylab hech narsa demadim.", ["Uning holatini sezib, ataylab jim turdim."]],
            ["その けん は、わたくし の いちぞん で は きめかねます。", "Bu masalani o'zim yakka hal qila olmayman.", ["Bu masalani o'zimcha hal qilishga vakolatim yo'q."]],
            ["きまずい ふんいき を やわらげる ため に、わだい を かえました。", "Noqulay vaziyatni yumshatish uchun mavzuni o'zgartirdim.", ["Xijolatli muhitni yumshatish uchun gapni boshqa yoqqa burdim."]],
          ],
        ],
      ],
    },
    // 31. Murakkab muhokama (C2)
    {
      guide: [
        ["たしか に 〜。しかし …", "Bahsda avval qarshi tomonni tan oling, keyin o'z dalilingizni keltiring: «たしか に …。しかし …» (to'g'ri, ... . Biroq ...). «〜に もとづいて» — ...ga asoslanib, «〜と いう てん から みる と» — ... nuqtai nazaridan qaraganda.", [["たしか に コスト は かかります。しかし、ながい め で みれば りえき が あります。", "To'g'ri, xarajat talab qilinadi. Biroq uzoq muddatda foydasi bor."], ["データ に もとづいて はんだん する べき です。", "Ma'lumotlarga asoslanib qaror qilish kerak."]]],
        ["〜に ほか なりません / いずれ に せよ", "C2 ritorika: «〜に ほか なりません» — aynan ...dir, ...dan boshqa narsa emas; «〜と いわざる を えません» — ... demay iloj yo'q; «いずれ に せよ» — nima bo'lganda ham; «〜こそ» — aynan ... (urg'u).", [["これ は せいど の もんだい に ほか なりません。", "Bu tizim muammosidan boshqa narsa emas."], ["いずれ に せよ、はなしあい が ひつよう です。", "Nima bo'lganda ham, muhokama zarur."]]],
      ],
      lessons: [
        [
          [["ろんきょ", "dalil", "📚", ["asos"]], ["じれい", "amaliy misol", "🗂️", ["misol", "holat"]], ["とうけい", "statistika", "📊"], ["はんれい", "qarshi misol", "🔄", ["teskari misol"]], ["しゅちょう", "da'vo", "📢", ["nuqtai nazar", "fikr"]], ["ぜんてい", "premissa", "🧱", ["dastlabki shart"]]],
          [
            ["たしか に コスト は かかります。しかし、ながい め で みれば りえき が あります。", "To'g'ri, xarajat talab qilinadi. Biroq uzoq muddatda foydasi bor.", ["Rost, xarajat bor. Ammo uzoq muddatda foyda keltiradi."]],
            ["その しゅちょう は とうけい に もとづいて いません。", "Bu da'vo statistikaga asoslanmagan.", ["Bu fikr statistik ma'lumotlarga tayanmaydi."]],
            ["ぎゃく に、はんれい も すくなく ありません。", "Aksincha, qarshi misollar ham oz emas.", ["Aksincha, teskari misollar ham ko'p."]],
            ["ぜんてい そのもの が まちがって いる の で は ない でしょうか。", "Premissaning o'zi noto'g'ri emasmikan?", ["Dastlabki shartning o'zi xato bo'lsa-chi?"]],
            ["げんば の じれい を ひとつ あげさせて ください。", "Ish joyidan bitta misol keltirishga ruxsat bering.", ["Ishxonadan bir misol keltirsam."]],
          ],
        ],
        [
          [["そうかつ", "umumlashtirish", "🧾", ["yakunlash"]], ["ていげん", "tavsiya", "📜", ["rasmiy taklif"]], ["ようやく", "qisqacha bayon", "📝", ["qisqacha mazmun"]], ["みとおし", "istiqbol", "🔭", ["prognoz"]], ["だとう", "maqbul", "⚖️", ["o'rinli", "asosli"]], ["ごうい", "kelishuv", "🤝", ["konsensus"]]],
          [
            ["いじょう の てん から、この あん が もっとも だとう だ と かんがえます。", "Yuqoridagilardan kelib chiqib, bu taklifni eng maqbul deb hisoblayman.", ["Aytilganlarga ko'ra, bu variant eng o'rinli deb o'ylayman."]],
            ["これ は せいど の もんだい に ほか なりません。", "Bu tizim muammosidan boshqa narsa emas.", ["Bu aynan tizim muammosi."]],
            ["いずれ に せよ、ろうし の ごうい が ふかけつ です。", "Nima bo'lganda ham, ish beruvchi va ishchilar kelishuvi zarur.", ["Har holda, ish beruvchi bilan xodimlarning kelishuvi shart."]],
            ["ようやく すれば、きょういく へ の とうし こそ が かぎ と なります。", "Qisqacha aytganda, aynan ta'limga sarmoya asosiy kalitdir.", ["Qisqasi, ta'limga sarmoya — eng muhim kalit."]],
            ["こんご の みとおし は けっして あかるい と は いえません。", "Kelgusi istiqbolni sira ham yorqin deb bo'lmaydi.", ["Kelajak istiqboli umuman porloq emas."]],
          ],
        ],
      ],
    },
  ],
  23,
);
