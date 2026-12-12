// Safar AI — Polyak tili (A1–A2), o'zbek tilida. Mavzular Polshada ishlash va yashash uchun.
// Maqsad tildagi matn `fr` maydonida saqlanadi (kurs sxemasi barcha tillar uchun bir xil).
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const PL_COURSE: Unit[] = buildCourse([
  // 1. Salomlashish
  {
    guide: [
      ['Dzień dobry va Cześć', "«Dzień dobry» — rasmiy salom (kunduzi): ish joyida, idorada. «Cześć» — do'stlarga: ham salom, ham xayr. Kechqurun — «Dobry wieczór».", [['Dzień dobry!', 'Assalomu alaykum!'], ['Cześć, Ania!', 'Salom, Anya!']]],
      ['Pan va Pani', "Polyak tilida hurmat bilan murojaat: erkakka «Pan», ayolga «Pani» (so'zma-so'z: janob, xonim). «Jak się Pan ma?» — ahvolingiz qalay? (erkakka).", [['Dziękuję bardzo.', 'Katta rahmat.'], ['Przepraszam.', 'Kechirasiz.']]],
    ],
    lessons: [
      [
        [['dzień dobry', 'assalomu alaykum', '👋', ['salom', 'xayrli kun']], ['cześć', 'salom', '🙋'], ['do widzenia', 'xayr', '🚪', ["ko'rishguncha"]], ['tak', 'ha', '✅'], ['nie', "yo'q", '❌'], ['dziękuję', 'rahmat', '💐', ['tashakkur']]],
        [['Dzień dobry!', 'Assalomu alaykum!', ['Xayrli kun!', 'Salom!']], ['Dziękuję bardzo.', 'Katta rahmat.', ['Juda katta rahmat.']], ['Tak, proszę.', 'Ha, iltimos.'], ['Do widzenia!', 'Xayr!', ["Ko'rishguncha!"]]],
      ],
      [
        [['dobry wieczór', 'xayrli kech', '🌆'], ['dobranoc', 'xayrli tun', '🌙'], ['proszę', 'iltimos', '🙏'], ['przepraszam', 'kechirasiz', '🙇', ['uzr']], ['dobrze', 'yaxshi', '👍'], ['do jutra', 'ertagacha', '➡️', ["ertaga ko'rishguncha"]]],
        [['Dobry wieczór!', 'Xayrli kech!'], ['Jak się masz?', 'Qalaysan?', ['Qalaysiz?', 'Ishlar qalay?']], ['Dobrze, dziękuję.', 'Yaxshi, rahmat.'], ['Przepraszam, nie rozumiem.', 'Kechirasiz, tushunmayapman.', ['Kechirasiz, men tushunmayapman.']]],
      ],
    ],
  },
  // 2. O'zim haqimda
  {
    guide: [
      ['Mam na imię', "Ism aytish: «Mam na imię Aziz» yoki «Nazywam się Aziz» — mening ismim Aziz. «Jestem z Uzbekistanu» — men O'zbekistondanman.", [['Mam na imię Aziz.', 'Mening ismim Aziz.'], ['Jestem z Uzbekistanu.', "Men O'zbekistondanman."]]],
      ['Gdzie? Skąd?', "«Gdzie» — qayerda, «skąd» — qayerdan. «Mieszkam w Warszawie» — men Varshavada yashayman («w» dan keyin so'z oxiri o'zgaradi: Warszawa → w Warszawie).", [['Skąd Pan jest?', 'Qayerdansiz?'], ['Mieszkam w Warszawie.', 'Men Varshavada yashayman.']]],
    ],
    lessons: [
      [
        [['imię', 'ism', '🏷️'], ['ja', 'men', '🙋'], ['ty', 'sen', '👉', ['siz']], ['mężczyzna', 'erkak', '👨'], ['kobieta', 'ayol', '👩'], ['przyjaciel', "do'st", '🤝']],
        [['Mam na imię Aziz.', 'Mening ismim Aziz.', ['Ismim Aziz.']], ['Jak masz na imię?', 'Isming nima?', ['Ismingiz nima?']], ['Miło mi.', 'Tanishganimdan xursandman.', ['Juda xursandman.']], ['To jest mój przyjaciel.', "Bu mening do'stim.", ["Bu do'stim."]]],
      ],
      [
        [['Uzbekistan', "O'zbekiston", '🇺🇿'], ['kraj', 'mamlakat', '🌍', ['davlat']], ['miasto', 'shahar', '🏙️'], ['mieszkać', 'yashamoq', '🏠', ['yashash']], ['pracować', 'ishlamoq', '🛠️', ['ishlash']], ['tutaj', 'bu yerda', '📍', ['shu yerda']]],
        [['Jestem z Uzbekistanu.', "Men O'zbekistondanman.", ["O'zbekistondanman."]], ['Skąd Pan jest?', 'Qayerdansiz?', ['Siz qayerdansiz?']], ['Mieszkam w Warszawie.', 'Men Varshavada yashayman.', ['Varshavada yashayman.']], ['Pracuję tutaj.', 'Men shu yerda ishlayman.', ['Shu yerda ishlayman.', 'Men bu yerda ishlayman.']]],
      ],
    ],
  },
  // 3. Raqamlar va vaqt
  {
    guide: [
      ['Raqamlar', "1–10: jeden, dwa, trzy, cztery, pięć, sześć, siedem, osiem, dziewięć, dziesięć. 20 — dwadzieścia, 100 — sto. Polsha puli — zlotiy (złoty).", [['Mam dwadzieścia pięć lat.', 'Men yigirma besh yoshdaman.'], ['Ile to kosztuje?', 'Bu qancha turadi?']]],
      ['Soat va kunlar', "«Która jest godzina?» — soat necha? «Jest ósma» — soat sakkiz. «W poniedziałek» — dushanba kuni.", [['Jest ósma.', 'Soat sakkiz.'], ['Pracuję w poniedziałek.', 'Men dushanba kuni ishlayman.']]],
    ],
    lessons: [
      [
        [['jeden', 'bir', '1️⃣'], ['dwa', 'ikki', '2️⃣'], ['trzy', 'uch', '3️⃣'], ['pięć', 'besh', '5️⃣'], ['dziesięć', "o'n", '🔟'], ['sto', 'yuz', '💯']],
        [['Mam dwadzieścia pięć lat.', 'Men yigirma besh yoshdaman.', ['Yigirma besh yoshdaman.']], ['Ile to kosztuje?', 'Bu qancha turadi?', ['Necha pul?', 'Qancha turadi?']], ['Dziesięć złotych, proszę.', "O'n zlotiy, iltimos."], ['Mam dwoje dzieci.', 'Mening ikkita farzandim bor.', ['Ikkita farzandim bor.', 'Ikki farzandim bor.']]],
      ],
      [
        [['godzina', 'soat', '⏰'], ['minuta', 'daqiqa', '⏱️', ['minut']], ['dzisiaj', 'bugun', '📅'], ['jutro', 'ertaga', '➡️'], ['poniedziałek', 'dushanba', '🗓️'], ['piątek', 'juma', '🎉']],
        [['Która jest godzina?', 'Soat necha?', ['Soat nechchi?']], ['Jest ósma.', 'Soat sakkiz.'], ['Zaczynam pracę o siódmej.', 'Men ishni soat yettida boshlayman.', ['Ishni soat yettida boshlayman.']], ['W niedzielę mam wolne.', 'Yakshanba kuni dam olaman.', ["Yakshanba kuni bo'shman."]]],
      ],
    ],
  },
  // 4. Ish joyida
  {
    guide: [
      ['Jestem ...', "Kasb aytish: «Jestem kierowcą» — men haydovchiman (kasb so'zining oxiri o'zgaradi: kierowca → kierowcą). «Pracuję w magazynie» — men omborda ishlayman.", [['Jestem budowlańcem.', 'Men quruvchiman.'], ['Pracuję w magazynie.', 'Men omborda ishlayman.']]],
      ['Uwaga!', "Ish joyidagi ogohlantirishlar: «Uwaga!» — diqqat, «Ostrożnie!» — ehtiyot bo'ling, «Stop!» — to'xtang. «Proszę założyć kask» — kaska kiying, iltimos.", [['Uwaga!', 'Diqqat!'], ['Proszę założyć kask.', 'Kaska kiying, iltimos.']]],
    ],
    lessons: [
      [
        [['praca', 'ish', '💼'], ['kierowca', 'haydovchi', '🚚'], ['budowlaniec', 'quruvchi', '👷'], ['kucharz', 'oshpaz', '👨‍🍳'], ['szef', 'boshliq', '🧑‍💼', ['rahbar']], ['kolega', 'hamkasb', '🤝']],
        [['Jestem kierowcą.', 'Men haydovchiman.', ['Haydovchiman.']], ['Gdzie jest szef?', 'Boshliq qayerda?', ['Rahbar qayerda?']], ['To jest mój kolega.', 'Bu mening hamkasbim.', ['Bu hamkasbim.']], ['Pracuję w magazynie.', 'Men omborda ishlayman.', ['Omborda ishlayman.']]],
      ],
      [
        [['kask', 'kaska', '⛑️'], ['rękawice', "qo'lqoplar", '🧤', ["qo'lqop"]], ['niebezpieczeństwo', 'xavf', '⚠️'], ['uwaga', 'diqqat', '🦺'], ['przerwa', 'tanaffus', '☕'], ['pomóc', 'yordam bermoq', '🆘', ['yordam berish']]],
        [['Uwaga!', 'Diqqat!'], ['Proszę założyć kask.', 'Kaska kiying, iltimos.', ['Iltimos, kaska kiying.']], ['Czy może mi Pan pomóc?', 'Menga yordam bera olasizmi?', ['Yordam bera olasizmi?']], ['Kiedy jest przerwa?', 'Tanaffus qachon?']],
      ],
    ],
  },
  // 5. Idora va hujjatlar
  {
    guide: [
      ['Mam / Potrzebuję', "«Mam» — menda bor, «Potrzebuję» — menga kerak. Polshada muhim hujjatlar: viza, yashash kartasi (karta pobytu), PESEL raqami.", [['Mam wizę.', 'Menda viza bor.'], ['Potrzebuję numeru PESEL.', 'Menga PESEL raqami kerak.']]],
      ['Wizyta va kolejka', "«Wizyta» — qabul (uchrashuv) vaqti, «kolejka» — navbat, «urząd» — davlat idorasi. «Mam wizytę o dziesiątej» — soat o'nda qabulim bor.", [['Mam wizytę o dziesiątej.', "Soat o'nda qabulim bor."], ['Gdzie jest kolejka?', 'Navbat qayerda?']]],
    ],
    lessons: [
      [
        [['paszport', 'pasport', '🛂'], ['wiza', 'viza', '📄'], ['karta pobytu', 'yashash kartasi', '🪪'], ['formularz', 'anketa', '📝', ['blanka']], ['podpis', 'imzo', '✍️'], ['adres', 'manzil', '🏠']],
        [['Oto mój paszport.', 'Mana mening pasportim.', ['Mana pasportim.']], ['Potrzebuję formularza.', 'Menga anketa kerak.', ['Menga blanka kerak.']], ['Proszę tu podpisać.', "Shu yerga imzo qo'ying, iltimos."], ['Jaki jest Pana adres?', 'Manzilingiz qanday?', ['Manzilingiz qayer?']]],
      ],
      [
        [['wizyta', 'qabul vaqti', '🗓️', ['uchrashuv']], ['urząd', 'idora', '🏢', ['davlat idorasi']], ['kolejka', 'navbat', '🧍'], ['numer', 'raqam', '🔢'], ['rano', 'ertalab', '🌅'], ['dokumenty', 'hujjatlar', '📁']],
        [['Mam wizytę o dziesiątej.', "Soat o'nda qabulim bor.", ["Mening soat o'nda qabulim bor."]], ['Gdzie jest urząd?', 'Idora qayerda?'], ['Proszę tu poczekać.', 'Shu yerda kuting, iltimos.', ['Iltimos, shu yerda kuting.']], ['Jakie dokumenty są potrzebne?', 'Qanday hujjatlar kerak?', ['Qaysi hujjatlar kerak?']]],
      ],
    ],
  },
  // 6. Shifokorda
  {
    guide: [
      ['Boli mnie', "Og'riqni aytish: «Boli mnie głowa» — boshim og'riyapti. Ko'plikdagi so'z bilan «bolą»: «Bolą mnie plecy» — belim og'riyapti. «Mam gorączkę» — isitmam bor.", [['Bolą mnie plecy.', "Belim og'riyapti."], ['Mam gorączkę.', 'Isitmam bor.']]],
      ['Tez yordam', "Polshada favqulodda raqam — 112, tez yordam — 999. Rasmiy ishlasangiz, davlat tibbiy sug'urtasi (NFZ) bo'ladi.", [['Potrzebuję lekarza.', 'Menga shifokor kerak.'], ['Proszę wezwać karetkę!', 'Tez yordam chaqiring!']]],
    ],
    lessons: [
      [
        [['lekarz', 'shifokor', '🩺', ['doktor', 'vrach']], ['głowa', 'bosh', '🧠'], ['brzuch', 'qorin', '🫃'], ['plecy', 'bel', '🧍', ['orqa']], ['ból', "og'riq", '🤕'], ['gorączka', 'isitma', '🌡️', ['harorat']]],
        [['Jestem chory.', 'Men kasalman.', ['Kasalman.'], ['Jestem chora.']], ['Boli mnie głowa.', "Boshim og'riyapti.", ["Mening boshim og'riyapti."]], ['Mam gorączkę.', 'Isitmam bor.', ['Haroratim bor.']], ['Potrzebuję lekarza.', 'Menga shifokor kerak.']],
      ],
      [
        [['apteka', 'dorixona', '💊', ['apteka']], ['lek', 'dori', '💉'], ['tabletka', 'tabletka', '⚪', ['hap']], ['recepta', 'retsept', '📋'], ['trzy razy', 'uch marta', '3️⃣'], ['codziennie', 'har kuni', '🔁']],
        [['Gdzie jest apteka?', 'Dorixona qayerda?', ['Apteka qayerda?']], ['Trzy razy dziennie.', 'Kuniga uch marta.'], ['Mam receptę.', 'Menda retsept bor.', ['Retseptim bor.']], ['Proszę brać jedną tabletkę rano.', 'Ertalab bitta tabletka iching.', ['Ertalab bitta tabletka qabul qiling.']]],
      ],
    ],
  },
  // 7. Uy-joy
  {
    guide: [
      ['Jest / Nie ma', "«Jest» — bor, «nie ma» — yo'q. «W mieszkaniu jest kuchnia» — kvartirada oshxona bor. «Nie ma ciepłej wody» — issiq suv yo'q.", [['Są dwa pokoje.', 'Ikkita xona bor.'], ['Nie ma ciepłej wody.', "Issiq suv yo'q."]]],
      ['Nie działa', "Nosozlik: «... nie działa» — ... ishlamayapti, «zepsuty» — buzilgan. Uy egasi — «właściciel».", [['Prysznic nie działa.', 'Dush ishlamayapti.'], ['Proszę zadzwonić do właściciela.', "Uy egasiga qo'ng'iroq qiling, iltimos."]]],
    ],
    lessons: [
      [
        [['mieszkanie', 'kvartira', '🏢'], ['pokój', 'xona', '🚪'], ['kuchnia', 'oshxona', '🍳'], ['łazienka', 'hammom', '🛁', ['vannaxona']], ['łóżko', 'karavot', '🛏️', ['krovat']], ['klucz', 'kalit', '🔑']],
        [['Mieszkam w małym mieszkaniu.', 'Men kichkina kvartirada yashayman.', ['Kichkina kvartirada yashayman.']], ['Są dwa pokoje.', 'Ikkita xona bor.', ['Ikki xona bor.']], ['Gdzie jest łazienka?', 'Hammom qayerda?', ['Vannaxona qayerda?']], ['Mam klucz.', 'Menda kalit bor.', ['Kalitim bor.']]],
      ],
      [
        [['ogrzewanie', 'isitish', '🔥'], ['woda', 'suv', '💧'], ['światło', 'chiroq', '💡', ["yorug'lik"]], ['zepsuty', 'buzilgan', '🔧', ['buzuq']], ['właściciel', 'uy egasi', '🧑‍💼'], ['naprawić', 'tuzatmoq', '🛠️', ["ta'mirlamoq"]]],
        [['Ogrzewanie nie działa.', 'Isitish ishlamayapti.'], ['Nie ma ciepłej wody.', "Issiq suv yo'q."], ['Światło nie działa.', 'Chiroq ishlamayapti.'], ['Kiedy może Pan to naprawić?', 'Buni qachon tuzata olasiz?', ['Qachon tuzata olasiz?']]],
      ],
    ],
  },
  // 8. Transport
  {
    guide: [
      ['Bilet', "«Poproszę bilet do ...» — ...ga bitta chipta bering. Shahar avtobusida qog'oz chiptani kompostirlash (skasować) kerak.", [['Poproszę bilet do Krakowa.', 'Krakovga bitta chipta bering.'], ['Ile kosztuje bilet?', 'Chipta qancha turadi?']]],
      ["Yo'l so'rash", "«Przepraszam, gdzie jest ...?» — kechirasiz, ... qayerda? «W lewo» — chapga, «w prawo» — o'ngga, «prosto» — to'g'riga.", [['Przepraszam, gdzie jest dworzec?', 'Kechirasiz, vokzal qayerda?'], ['Proszę iść prosto.', "To'g'riga yuring."]]],
    ],
    lessons: [
      [
        [['bilet', 'chipta', '🎫', ['bilet']], ['autobus', 'avtobus', '🚌'], ['pociąg', 'poyezd', '🚆'], ['dworzec', 'vokzal', '🚉'], ['przystanek', 'bekat', '🚏', ['ostanovka']], ['peron', 'platforma', '🛤️']],
        [['Poproszę bilet do Krakowa.', 'Krakovga bitta chipta bering.', ['Krakovga chipta, iltimos.']], ['Kiedy odjeżdża pociąg?', "Poyezd qachon jo'naydi?", ['Poyezd qachon ketadi?']], ['Który autobus jedzie do centrum?', 'Markazga qaysi avtobus boradi?'], ['Czy to dobry peron?', "Bu to'g'ri platformami?"]],
      ],
      [
        [['w lewo', 'chapga', '⬅️'], ['w prawo', "o'ngga", '➡️'], ['prosto', "to'g'riga", '⬆️'], ['ulica', "ko'cha", '🛣️'], ['mapa', 'xarita', '🗺️'], ['blisko', 'yaqin', '📍']],
        [['Przepraszam, gdzie jest dworzec?', 'Kechirasiz, vokzal qayerda?'], ['Proszę skręcić w lewo.', 'Chapga buriling.', ['Chapga buriling, iltimos.']], ['Proszę iść prosto.', "To'g'riga yuring.", ["To'g'ri boring."]], ['Czy to daleko?', 'Bu uzoqmi?', ['Uzoqmi?']]],
      ],
    ],
  },
  // 9. Ishga kirish (A2)
  {
    guide: [
      ["O'tgan zamon", "O'tgan zamon: «pracowałem» (erkak), «pracowałam» (ayol) — men ishlaganman. «Mam trzy lata doświadczenia» — uch yillik tajribam bor.", [['Pracowałem w hotelu.', 'Men mehmonxonada ishlaganman.'], ['Mam trzy lata doświadczenia.', 'Uch yillik tajribam bor.']]],
      ['Umowa', "«Umowa o pracę» — mehnat shartnomasi (eng ko'p himoya beradi), «umowa zlecenie» — fuqarolik-huquqiy shartnoma. «Wypłata» — maosh. Imzolashdan oldin o'qing!", [['Jaka jest stawka za godzinę?', 'Soatbay stavka qancha?'], ['Czy mogę najpierw przeczytać umowę?', "Avval shartnomani o'qisam bo'ladimi?"]]],
    ],
    lessons: [
      [
        [['oferta pracy', "ish e'loni", '📢', ['vakansiya']], ['doświadczenie', 'tajriba', '📈'], ['CV', 'rezyume', '📄'], ['rozmowa kwalifikacyjna', 'ish suhbati', '🗣️', ['suhbat', 'intervyu']], ['umiejętności', "ko'nikmalar", '🧰', ['malaka']], ['szukać', 'qidirmoq', '🔍', ['izlamoq']]],
        [['Szukam pracy.', 'Men ish qidiryapman.', ['Ish qidiryapman.']], ['Pracowałem w hotelu dwa lata.', 'Men ikki yil mehmonxonada ishlaganman.', ['Ikki yil mehmonxonada ishlaganman.'], ['Pracowałam w hotelu dwa lata.']], ['Mogę zacząć w poniedziałek.', 'Dushanbadan boshlay olaman.', ['Dushanba kuni boshlay olaman.']], ['Oto moje CV.', 'Mana mening rezyumem.', ['Mana rezyumem.']]],
      ],
      [
        [['umowa', 'shartnoma', '📑'], ['wypłata', 'maosh', '💵', ['ish haqi', 'oylik']], ['zmiana', 'smena', '🔄'], ['urlop', "ta'til", '🏖️'], ['nadgodziny', "qo'shimcha soatlar", '⏳', ["qo'shimcha ish"]], ['stawka', 'stavka', '💰']],
        [['Jaka jest stawka za godzinę?', 'Soatbay stavka qancha?', ['Soatiga qancha maosh?']], ['Pracuję na nocną zmianę.', 'Men tungi smenada ishlayman.', ['Tungi smenada ishlayman.']], ['Czy mogę najpierw przeczytać umowę?', "Avval shartnomani o'qisam bo'ladimi?"], ['Nie dostałem wypłaty.', 'Maoshimni olmadim.', ['Men maoshimni olmadim.'], ['Nie dostałam wypłaty.']]],
      ],
    ],
  },
  // 10. Bank va pul
  {
    guide: [
      ['W banku', "«Chcę otworzyć konto» — hisob ochmoqchiman. Bank pasport va ko'pincha PESEL raqamini so'raydi.", [['Chcę otworzyć konto.', 'Hisob ochmoqchiman.'], ['Moja karta nie działa.', 'Kartam ishlamayapti.']]],
      ["Pul jo'natish", "«Przelew» — o'tkazma, «prowizja» — komissiya, «kurs» — valyuta kursi, «podatek» — soliq.", [['Jaka jest prowizja?', 'Komissiya qancha?'], ['Chcę wysłać pieniądze do domu.', "Uyga pul jo'natmoqchiman."]]],
    ],
    lessons: [
      [
        [['konto', 'hisob', '🏦', ['bank hisobi']], ['karta', 'karta', '💳'], ['gotówka', 'naqd pul', '💵', ['naqd']], ['kod PIN', 'PIN-kod', '🔢', ['pin kod']], ['saldo', 'balans', '📊', ['qoldiq']], ['bankomat', 'bankomat', '🏧']],
        [['Chcę otworzyć konto.', 'Hisob ochmoqchiman.', ['Men hisob ochmoqchiman.']], ['Moja karta nie działa.', 'Kartam ishlamayapti.', ['Mening kartam ishlamayapti.']], ['Zapomniałem kodu PIN.', 'PIN-kodimni unutdim.', ['Pin kodimni unutdim.'], ['Zapomniałam kodu PIN.']], ['Czy mogę zapłacić kartą?', "Karta bilan to'lasam bo'ladimi?"]],
      ],
      [
        [['przelew', "o'tkazma", '🔁', ["pul o'tkazish"]], ['prowizja', 'komissiya', '🧾'], ['kurs', 'valyuta kursi', '💱', ['kurs']], ['paragon', 'chek', '🧾'], ['podatek', 'soliq', '🏛️'], ['PESEL', 'PESEL raqami', '🪪', ['shaxsiy raqam']]],
        [['Chcę wysłać pieniądze do Uzbekistanu.', "O'zbekistonga pul jo'natmoqchiman."], ['Jaka jest prowizja?', 'Komissiya qancha?'], ['Jaki jest dzisiaj kurs?', 'Bugun kurs qanday?', ['Bugungi kurs qancha?', 'Bugun valyuta kursi qancha?']], ['Potrzebuję numeru PESEL.', 'Menga PESEL raqami kerak.']],
      ],
    ],
  },
  // 11. Sog'liq
  {
    guide: [
      ['Zapisać się do lekarza', "«Chcę się zapisać do lekarza» — shifokor qabuliga yozilmoqchiman. Kasallik qachondan beri: «od trzech dni» — uch kundan beri.", [['Chcę się zapisać do lekarza.', 'Shifokor qabuliga yozilmoqchiman.'], ['Kaszlę od trzech dni.', "Uch kundan beri yo'talyapman."]]],
      ['Favqulodda holat', "112 — umumiy favqulodda raqam. Qisqa ayting: nima bo'ldi va qayerdasiz.", [['Był wypadek.', "Baxtsiz hodisa bo'ldi."], ['On nie może oddychać.', 'U nafas ola olmayapti.']]],
    ],
    lessons: [
      [
        [['wizyta u lekarza', 'shifokor qabuli', '🗓️', ['qabul vaqti']], ['kaszel', "yo'tal", '😷'], ['przeziębienie', 'shamollash', '🤧'], ['alergia', 'allergiya', '🌼'], ['ubezpieczenie', "sug'urta", '🛡️'], ['badanie krwi', 'qon tahlili', '🩸', ['qon analizi']]],
        [['Chcę się zapisać do lekarza.', 'Shifokor qabuliga yozilmoqchiman.', ['Shifokorga yozilmoqchiman.']], ['Kaszlę od trzech dni.', "Uch kundan beri yo'talyapman."], ['Mam alergię na penicylinę.', 'Menda penitsillinga allergiya bor.', ['Penitsillinga allergiyam bor.']], ['Czy potrzebuję badania krwi?', 'Menga qon tahlili kerakmi?']],
      ],
      [
        [['karetka', 'tez yordam', '🚑', ['tez yordam mashinasi']], ['wypadek', 'baxtsiz hodisa', '💥', ['avariya']], ['szpital', 'kasalxona', '🏥', ['shifoxona']], ['krew', 'qon', '🩸'], ['upaść', 'yiqilmoq', '⬇️'], ['pilne', 'shoshilinch', '🚨']],
        [['Proszę wezwać karetkę!', 'Tez yordam chaqiring!'], ['Był wypadek.', "Baxtsiz hodisa bo'ldi.", ["Avariya bo'ldi."]], ['Mój kolega upadł.', 'Hamkasbim yiqilib tushdi.', ['Mening hamkasbim yiqildi.', 'Hamkasbim yiqildi.']], ['Gdzie jest najbliższy szpital?', 'Eng yaqin kasalxona qayerda?']],
      ],
    ],
  },
  // 12. Ijara va qo'shnilar
  {
    guide: [
      ['Wynajem', "«Czynsz» — ijara haqi, «kaucja» — garov puli, «media» — kommunal to'lovlar (elektr, gaz, suv). So'rang: «Czy media są wliczone?» — kommunal to'lovlar ichidami?", [['Ile wynosi czynsz?', 'Ijara qancha?'], ['Czy media są wliczone?', "Kommunal to'lovlar ichidami?"]]],
      ["Qo'shnilar", "Muloyim iltimos: «Czy mógłby Pan ...?» — ... qila olarmidingiz? Polshada odatda soat 22:00 dan 6:00 gacha tungi sokinlik vaqti (cisza nocna).", [['Jestem nowym sąsiadem.', "Men yangi qo'shningizman."], ['Czy mógłby Pan być trochę ciszej?', "Biroz tinchroq bo'la olarmidingiz?"]]],
    ],
    lessons: [
      [
        [['czynsz', 'ijara haqi', '🏠', ['ijara']], ['kaucja', 'garov puli', '💰', ['depozit', 'zalog']], ['media', "kommunal to'lovlar", '🧾', ['kommunal']], ['najemca', 'ijarachi', '🧳'], ['umeblowane', 'jihozlangan', '🛋️', ['mebelli']], ['wprowadzić się', "ko'chib kirmoq", '📦', ["ko'chib o'tmoq"]]],
        [['Ile wynosi czynsz?', 'Ijara qancha?', ['Ijara haqi qancha?']], ['Czy media są wliczone?', "Kommunal to'lovlar ichidami?", ["Kommunal to'lovlar kiradimi?"]], ['Kiedy mogę się wprowadzić?', "Qachon ko'chib kira olaman?"], ['Proszę oddać kaucję.', 'Garov pulini qaytaring, iltimos.', ['Garov pulini qaytarib bering.']]],
      ],
      [
        [['sąsiad', "qo'shni", '🏘️'], ['hałas', 'shovqin', '🔊'], ['śmieci', 'chiqindi', '🗑️', ['axlat']], ['cicho', 'tinch', '🤫', ['jim']], ['paczka', 'posilka', '📦', ["jo'natma"]], ['drzwi', 'eshik', '🚪']],
        [['Jestem nowym sąsiadem.', "Men yangi qo'shningizman.", ["Men sizning yangi qo'shningizman."]], ['Czy mógłby Pan być trochę ciszej?', "Biroz tinchroq bo'la olarmidingiz?", ["Biroz sekinroq bo'la olasizmi?"]], ['Gdzie wyrzucać śmieci?', 'Chiqindini qayerga tashlash kerak?', ['Axlatni qayerga tashlayman?']], ['Mam dla Pana paczkę.', 'Menda siz uchun posilka bor.', ['Sizga posilka bor.']]],
      ],
    ],
  },
  // 13. Shaharda
  {
    guide: [
      ['W sklepie', "«Ile to kosztuje?» — bu qancha turadi? «Poproszę ...» — ... bering, iltimos. Kassada «Czy potrzebuje Pan reklamówki?» — paket kerakmi? deb so'rashadi.", [['Ile to kosztuje?', 'Bu qancha turadi?'], ['Poproszę chleb.', 'Non bering, iltimos.']]],
      ['Na poczcie', "«Poczta» — pochta. «Chcę wysłać paczkę» — posilka jo'natmoqchiman. «Znaczek» — marka.", [['Chcę wysłać paczkę.', "Posilka jo'natmoqchiman."], ['Poproszę znaczek.', 'Bitta marka bering, iltimos.']]],
    ],
    lessons: [
      [
        [['sklep', "do'kon", '🏪'], ['chleb', 'non', '🍞'], ['mleko', 'sut', '🥛'], ['reklamówka', 'paket', '🛍️', ['xalta']], ['cena', 'narx', '🏷️'], ['tanio', 'arzon', '💸']],
        [['Ile to kosztuje?', 'Bu qancha turadi?', ['Bu necha pul?']], ['Poproszę chleb.', 'Non bering, iltimos.', ['Menga non bering, iltimos.']], ['Czy potrzebuje Pan reklamówki?', 'Paket kerakmi?', ['Sizga paket kerakmi?']], ['To jest za drogie.', 'Bu juda qimmat.', ['Juda qimmat.']]],
      ],
      [
        [['poczta', 'pochta', '🏤'], ['znaczek', 'marka', '📮'], ['list', 'xat', '✉️'], ['koperta', 'konvert', '📨'], ['wysłać', "jo'natmoq", '📤', ['yubormoq']], ['odebrać', 'olib ketmoq', '📥', ['olmoq']]],
        [['Gdzie jest poczta?', 'Pochta qayerda?'], ['Chcę wysłać paczkę do Uzbekistanu.', "O'zbekistonga posilka jo'natmoqchiman."], ['Ile dni idzie paczka?', 'Posilka necha kunda yetib boradi?'], ['Chcę odebrać paczkę.', 'Posilkani olib ketmoqchiman.', ['Posilka olmoqchiman.']]],
      ],
    ],
  },
]);
