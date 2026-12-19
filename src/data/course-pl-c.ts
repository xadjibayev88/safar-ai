// Safar AI — Polyak tili: qo'shimcha B1–C2 mavzulari (24–31): telefon va onlayn xizmatlar, hamkasblar bilan, xavfsizlik,
// soliq va ijtimoiy yordam, yuqori darajadagi suhbat, hisobot va yozishma, madaniyat va odob, murakkab muhokama.
import type { Unit } from './course.ts';
import { buildCourse } from './course-build.ts';

export const PL_COURSE_C: Unit[] = buildCourse(
  [
    // 24. Telefon va onlayn xizmatlar (B1)
    {
      guide: [
        ["Rozmowa telefoniczna", "Polshada telefonda rasmiy suhbat «Dzień dobry, mówi ...» (Assalomu alaykum, ... gapiryapti) bilan boshlanadi. Kimnidir so'rash: «Czy mogę rozmawiać z Panem/Panią ...?». Kutib turing — «Proszę chwilę poczekać», ulayman — «Już łączę». Tugatishda: «Dziękuję, do widzenia».", [["Dzień dobry, mówi Aziz Karimow.", "Assalomu alaykum, Aziz Karimov gapiryapti."], ["Proszę chwilę poczekać, już łączę.", "Biroz kutib turing, hozir ulayman."]]],
        ["Konto i hasło", "Ko'p davlat xizmatlari onlayn: «Profil Zaufany» yoki «mObywatel» orqali kiriladi, chet elliklar uchun ariza tizimi esa voevodalik idorasining saytida bo'ladi. Fe'l buyruq shakli: «wpisz» (kirit), «kliknij» (bos), «wyślij» (yubor). Rasmiy saytlarda: «Proszę wpisać hasło» — parolni kiriting.", [["Wpisz login i hasło.", "Login va parolni kirit."], ["Proszę kliknąć „Wyślij”.", "«Yuborish» tugmasini bosing."]]],
      ],
      lessons: [
        [
          [["dzwonić", "qo'ng'iroq qilmoq", "📞", ["telefon qilmoq"]], ["rozmowa", "suhbat", "💬", ["gaplashuv"]], ["połączyć", "ulamoq", "🔌", ["ulab qo'ymoq"]], ["wiadomość", "xabar", "✉️"], ["oddzwonić", "qayta qo'ng'iroq qilmoq", "🔁", ["qaytib qo'ng'iroq qilmoq"]], ["numer wewnętrzny", "ichki raqam", "☎️"]],
          [["Dzień dobry, mówi Aziz Karimow.", "Assalomu alaykum, Aziz Karimov gapiryapti.", ["Salom, Aziz Karimov gapiryapti."]], ["Czy mogę rozmawiać z kierownikiem?", "Rahbar bilan gaplashsam bo'ladimi?", ["Rahbar bilan gaplasha olamanmi?", "Boshliq bilan gaplashsam bo'ladimi?"]], ["Proszę chwilę poczekać, już łączę.", "Biroz kutib turing, hozir ulayman.", ["Bir daqiqa kuting, hozir ulayman."]], ["Czy mogę zostawić wiadomość?", "Xabar qoldirsam bo'ladimi?", ["Xabar qoldira olamanmi?"]], ["Oddzwonię za godzinę.", "Bir soatdan keyin qayta qo'ng'iroq qilaman.", ["Bir soatdan keyin o'zim qo'ng'iroq qilaman."]]],
        ],
        [
          [["konto", "hisob", "👤", ["akkaunt"]], ["hasło", "parol", "🔑"], ["formularz", "anketa", "🧾", ["shakl", "blanka"]], ["załącznik", "ilova", "📎", ["biriktirilgan fayl"]], ["potwierdzenie", "tasdiq", "✅", ["tasdiqnoma"]], ["zalogować się", "tizimga kirmoq", "💻", ["kirmoq"]]],
          [["Nie mogę się zalogować.", "Tizimga kira olmayapman.", ["Hisobimga kira olmayapman."]], ["Zapomniałem hasła.", "Parolni unutib qo'ydim.", ["Parolimni unutdim."], ["Zapomniałam hasła."]], ["Trzeba dodać skan paszportu jako załącznik.", "Pasport skanini ilova sifatida qo'shish kerak.", ["Pasport nusxasini ilova qilish kerak."]], ["Dostałem potwierdzenie na maila.", "Elektron pochtamga tasdiq keldi.", ["Pochtamga tasdiq xati keldi."], ["Dostałam potwierdzenie na maila.", "Dostałem potwierdzenie mailem."]], ["Formularz trzeba wypełnić online.", "Anketani onlayn to'ldirish kerak.", ["Arizani internetda to'ldirish kerak."]]],
        ],
      ],
    },
    // 25. Hamkasblar bilan (B1)
    {
      guide: [
        ["Ty czy Pan?", "Polshada notanish yoki yoshi katta odamga «Pan/Pani» deb, fe'lni 3-shaxsda ishlatib murojaat qilinadi: «Czy Pan chce kawy?». Hamkasblar ko'pincha tezda «ty» ga o'tadi — buni odatda kattaroq yoki rahbar taklif qiladi: «Mówmy sobie po imieniu».", [["Czy Pani chce kawy?", "Qahva xohlaysizmi?"], ["Mówmy sobie po imieniu.", "Keling, bir-birimizni ismimiz bilan chaqiraylik."]]],
        ["Plany: zamierzam, będę robić", "Kelajak rejasi: «zamierzam + infinitiv» (... qilmoqchiman, niyatim bor), «będę + infinitiv» (... qilaman, davomli kelasi zamon). Mukammal fe'l bilan oddiy kelasi zamon: «zrobię» — qilib qo'yaman.", [["W weekend zamierzam odpocząć.", "Dam olish kunlari dam olmoqchiman."], ["Jutro będę pracować do późna.", "Ertaga kechgacha ishlayman."]]],
      ],
      lessons: [
        [
          [["przerwa", "tanaffus", "☕", ["dam olish"]], ["kuchnia", "oshxona", "🍳"], ["pogadać", "gaplashib olmoq", "🗣️", ["suhbatlashmoq"]], ["weekend", "dam olish kunlari", "📅", ["hafta oxiri"]], ["zmęczony", "charchagan", "😩"], ["żartować", "hazillashmoq", "😄", ["hazil qilmoq"]]],
          [["Masz chwilę na kawę?", "Qahva ichishga bir daqiqang bormi?", ["Qahvaga vaqting bormi?"]], ["Jak minął weekend?", "Dam olish kunlari qanday o'tdi?", ["Hafta oxiri qanday o'tdi?"]], ["Jestem dziś bardzo zmęczony.", "Bugun juda charchaganman.", ["Bugun juda charchadim."], ["Jestem dziś bardzo zmęczona."]], ["On tylko żartował.", "U shunchaki hazillashdi.", ["U faqat hazil qildi."]], ["Przerwa trwa piętnaście minut.", "Tanaffus o'n besh daqiqa davom etadi.", ["Tanaffus 15 daqiqa."]]],
        ],
        [
          [["plan", "reja", "🗺️"], ["zamierzać", "niyat qilmoq", "🎯", ["mo'ljallamoq"]], ["projekt", "loyiha", "📁"], ["grafik", "jadval", "📆", ["ish jadvali"]], ["zmiana", "smena", "🔄", ["navbatchilik"]], ["zastąpić", "o'rnini bosmoq", "🤝", ["almashtirmoq"]]],
          [["W przyszłym tygodniu zamierzam wziąć dzień wolny.", "Kelasi hafta bir kun dam olmoqchiman.", ["Keyingi hafta bir kunlik dam olish olmoqchiman."]], ["Czy możesz mnie zastąpić w piątek?", "Juma kuni o'rnimga ishlab bera olasanmi?", ["Juma kuni o'rnimni bosa olasanmi?"]], ["Grafik na przyszły miesiąc jest już gotowy.", "Kelasi oyning jadvali allaqachon tayyor.", ["Keyingi oy jadvali tayyor."]], ["Jutro będę pracować na nocnej zmianie.", "Ertaga tungi smenada ishlayman.", ["Ertaga tungi smenadaman."], ["Jutro będę pracował na nocnej zmianie.", "Jutro będę pracowała na nocnej zmianie."]]],
        ],
      ],
    },
    // 26. Xavfsizlik va qoidalar (B2)
    {
      guide: [
        ["Zakazy i nakazy", "Ko'rsatmalarda qat'iy shakllar: «należy + infinitiv» (... qilish lozim), «nie wolno / zabrania się + infinitiv» (... qilish taqiqlanadi), «trzeba» (kerak). Ishga kirishda odatda «szkolenie BHP» — mehnat xavfsizligi bo'yicha o'qitishdan o'tiladi.", [["Należy nosić kask.", "Kaska kiyish lozim."], ["Zabrania się palenia na terenie zakładu.", "Korxona hududida chekish taqiqlanadi."]]],
        ["Strona bierna: został uszkodzony", "Majhul nisbat: «zostać + sifatdosh» (natija, hodisa) — «Maszyna została uszkodzona» (uskuna shikastlandi); «być + sifatdosh» (holat) — «Drzwi są zamknięte» (eshik yopiq). Hisobotlarda kim qilgani muhim bo'lmasa, shu shakl ishlatiladi.", [["Pracownik został ranny.", "Ishchi jarohat oldi."], ["Wypadek został zgłoszony kierownikowi.", "Hodisa rahbarga xabar qilindi."]]],
      ],
      lessons: [
        [
          [["kask", "kaska", "⛑️", ["dubulg'a"]], ["rękawice", "qo'lqop", "🧤"], ["kamizelka odblaskowa", "nur qaytaruvchi nimcha", "🦺", ["yorqin jilet"]], ["wyjście ewakuacyjne", "favqulodda chiqish", "🚪", ["evakuatsiya chiqishi"]], ["gaśnica", "o't o'chirgich", "🧯"], ["przepisy", "qoidalar", "📜"]],
          [["Na hali należy nosić kask i rękawice.", "Sexda kaska va qo'lqop kiyish lozim.", ["Sexda kaska va qo'lqop kiyish shart."]], ["Na terenie budowy nie wolno palić.", "Qurilish hududida chekish mumkin emas.", ["Qurilish maydonida chekish taqiqlangan."], ["Na terenie budowy zabrania się palenia."]], ["Gdzie jest najbliższe wyjście ewakuacyjne?", "Eng yaqin favqulodda chiqish qayerda?"], ["Każdy nowy pracownik musi przejść szkolenie BHP.", "Har bir yangi ishchi xavfsizlik bo'yicha o'qishdan o'tishi kerak.", ["Har bir yangi xodim mehnat xavfsizligi o'qishidan o'tishi shart."]], ["Gaśnica wisi przy drzwiach.", "O't o'chirgich eshik yonida osilib turibdi.", ["O't o'chirgich eshik oldida."]]],
        ],
        [
          [["zdarzenie", "hodisa", "📝", ["voqea"]], ["świadek", "guvoh", "👀"], ["uszkodzony", "shikastlangan", "🔧", ["buzilgan"]], ["ranny", "yarador", "🤕", ["jarohatlangan"]], ["protokół", "bayonnoma", "🗒️", ["dalolatnoma"]], ["przyczyna", "sabab", "❓"]],
          [["Maszyna została uszkodzona podczas transportu.", "Uskuna tashish paytida shikastlandi.", ["Mashina tashish vaqtida buzilib qoldi."]], ["Nikt nie został ranny.", "Hech kim jarohat olmadi.", ["Hech kim yaralanmadi."]], ["Byłem świadkiem tego zdarzenia.", "Men bu hodisaning guvohi bo'lganman.", ["Bu voqeaning guvohi bo'ldim."], ["Byłam świadkiem tego zdarzenia."]], ["Przyczyna wypadku nie jest jeszcze znana.", "Baxtsiz hodisaning sababi hali ma'lum emas.", ["Hodisa sababi hali noma'lum."]], ["Musimy sporządzić protokół.", "Bayonnoma tuzishimiz kerak.", ["Dalolatnoma tuzishimiz kerak."]]],
        ],
      ],
    },
    // 27. Soliq va ijtimoiy yordam (B2)
    {
      guide: [
        ["PIT i urząd skarbowy", "Polshada daromad solig'i — «podatek dochodowy», yillik deklaratsiya — «zeznanie roczne» (masalan, PIT-37). Ish beruvchi yil boshida «PIT-11» ma'lumotnomasini beradi. Deklaratsiyani odatda keyingi yil 30-aprelgacha topshirish kerak; «Twój e-PIT» xizmati uni onlayn tayyorlab beradi. Aniq muddatlarni soliq idorasi (urząd skarbowy) saytidan tekshirib ko'ring.", [["Muszę rozliczyć PIT za zeszły rok.", "O'tgan yil uchun soliq deklaratsiyasini topshirishim kerak."], ["Pracodawca przysłał mi PIT-11.", "Ish beruvchi menga PIT-11 yubordi."]]],
        ["Gdybym ... , to ...", "Shart mayli: «gdybym + o'tgan zamon shakli» — agar ... bo'lsam edi. «Gdybym miał dzieci, dostałbym zasiłek» — farzandim bo'lganida, nafaqa olgan bo'lardim. Ijtimoiy yordam (ZUS, MOPS) huquqi hujjat turiga va ish stajiga bog'liq — har holatni alohida so'rang.", [["Gdybym stracił pracę, dostałbym zasiłek?", "Ishimni yo'qotsam, nafaqa olarmidim?"], ["Gdyby Pan złożył wniosek wcześniej, dostałby Pan zwrot.", "Arizani oldinroq bersangiz, pulni qaytarib olgan bo'lardingiz."]]],
      ],
      lessons: [
        [
          [["podatek", "soliq", "🧾"], ["urząd skarbowy", "soliq idorasi", "🏛️", ["soliq inspeksiyasi"]], ["zeznanie podatkowe", "soliq deklaratsiyasi", "📄", ["deklaratsiya"]], ["dochód", "daromad", "💵"], ["ulga", "imtiyoz", "🎁", ["soliq imtiyozi"]], ["zwrot podatku", "soliq qaytarimi", "💸", ["soliqni qaytarish"]]],
          [["Muszę rozliczyć podatek za zeszły rok.", "O'tgan yil uchun soliq hisobini topshirishim kerak.", ["O'tgan yilgi soliqni rasmiylashtirishim kerak."]], ["Czy przysługuje mi ulga na dziecko?", "Menga bola uchun soliq imtiyozi beriladimi?", ["Farzand uchun imtiyozga haqqim bormi?"]], ["Zeznanie można złożyć przez internet.", "Deklaratsiyani internet orqali topshirish mumkin.", ["Deklaratsiyani onlayn topshirsa bo'ladi."]], ["W tym roku dostanę zwrot podatku.", "Bu yil menga soliq qaytariladi.", ["Bu yil soliq qaytarimini olaman."]]],
        ],
        [
          [["zasiłek", "nafaqa", "🤲", ["yordam puli"]], ["ubezpieczenie", "sug'urta", "🛡️"], ["emerytura", "pensiya", "👴", ["nafaqa puli"]], ["bezrobotny", "ishsiz", "🙍"], ["składka", "badal", "💳", ["to'lov", "ajratma"]], ["uprawniony", "haqli", "✔️", ["huquqi bor"]]],
          [["Gdybym stracił pracę, dostałbym zasiłek?", "Ishimni yo'qotsam, nafaqa olarmidim?", ["Ishsiz qolsam, nafaqa olamanmi?"], ["Gdybym straciła pracę, dostałabym zasiłek?"]], ["Pracodawca płaci za mnie składki do ZUS.", "Ish beruvchi men uchun ZUSga badal to'laydi.", ["Ish beruvchi ZUSga men uchun ajratma to'laydi."]], ["Czy jestem uprawniony do tego świadczenia?", "Men bu to'lovni olishga haqlimanmi?", ["Bu yordamga haqqim bormi?"], ["Czy jestem uprawniona do tego świadczenia?"]], ["Gdybym wiedział wcześniej, złożyłbym wniosek.", "Oldinroq bilganimda, ariza bergan bo'lardim.", ["Oldinroq bilsam edi, ariza topshirardim."], ["Gdybym wiedziała wcześniej, złożyłabym wniosek."]]],
        ],
      ],
    },
    // 28. Yuqori darajadagi suhbat (C1)
    {
      guide: [
        ["Autoprezentacja", "Ish suhbatida rasmiy iboralar: «Posiadam doświadczenie w ...» (... sohasida tajribam bor), «Specjalizuję się w ...» (... bo'yicha ixtisoslashganman), «Jestem odpowiedzialny za ...» (... uchun mas'ulman). «Mam» o'rniga «posiadam» — rasmiyroq.", [["Posiadam pięcioletnie doświadczenie w logistyce.", "Logistika sohasida besh yillik tajribam bor."], ["Specjalizuję się w obsłudze maszyn CNC.", "CNC dastgohlarida ishlash bo'yicha ixtisoslashganman."]]],
        ["Odpowiedzi dyplomatyczne", "Qiyin savolga vaqt yutish: «To dobre pytanie», «Pozwolę sobie się zastanowić» (biroz o'ylab olishga ruxsat bering). Kamchilik haqida: «Pracuję nad tym, żeby ...» — ... uchun ustida ishlayapman. «żeby + o'tgan zamon shakli» maqsadni bildiradi.", [["To bardzo dobre pytanie.", "Bu juda yaxshi savol."], ["Pracuję nad tym, żeby lepiej zarządzać czasem.", "Vaqtni yaxshiroq boshqarish ustida ishlayapman."]]],
      ],
      lessons: [
        [
          [["doświadczenie", "tajriba", "🏅"], ["umiejętności", "ko'nikmalar", "🛠️", ["malaka"]], ["kwalifikacje", "kvalifikatsiya", "🎓", ["malaka darajasi"]], ["odpowiedzialny", "mas'ul", "🧭", ["javobgar"]], ["specjalizować się", "ixtisoslashmoq", "🔬"], ["osiągnięcie", "yutuq", "🏆", ["muvaffaqiyat"]]],
          [["Posiadam pięcioletnie doświadczenie w logistyce.", "Logistika sohasida besh yillik tajribam bor.", ["Logistikada besh yil ishlaganman."]], ["Byłem odpowiedzialny za zespół dziesięciu osób.", "O'n kishilik jamoa uchun mas'ul edim.", ["O'n kishilik jamoaga rahbarlik qilganman."], ["Byłam odpowiedzialna za zespół dziesięciu osób."]], ["Moim największym osiągnięciem było wdrożenie nowego systemu.", "Eng katta yutug'im yangi tizimni joriy etish bo'ldi.", ["Eng katta muvaffaqiyatim yangi tizimni joriy qilganim bo'ldi."]], ["Chciałbym rozwijać swoje umiejętności w Państwa firmie.", "Kompaniyangizda ko'nikmalarimni rivojlantirmoqchiman.", ["Sizning firmangizda malakamni oshirishni xohlardim."], ["Chciałabym rozwijać swoje umiejętności w Państwa firmie."]]],
        ],
        [
          [["słaba strona", "zaif tomon", "🔻", ["kamchilik"]], ["mocna strona", "kuchli tomon", "💪"], ["oczekiwania", "kutilmalar", "🤔", ["talablar"]], ["wynagrodzenie", "ish haqi", "💰", ["maosh", "oylik"]], ["zastanowić się", "o'ylab ko'rmoq", "💭", ["o'ylab olmoq"]], ["wyzwanie", "sinov", "⛰️", ["qiyin vazifa", "chaqiriq"]]],
          [["Jakie są Pana oczekiwania finansowe?", "Moliyaviy kutilmalaringiz qanday?", ["Qancha maosh kutyapsiz?"], ["Jakie są Pani oczekiwania finansowe?"]], ["Pozwolę sobie chwilę się zastanowić.", "Biroz o'ylab olishimga ruxsat bering.", ["Bir oz o'ylab ko'ray."]], ["Moją słabą stroną bywa perfekcjonizm.", "Ba'zan mukammallikka intilish mening zaif tomonim bo'ladi.", ["Zaif tomonim — ba'zida haddan tashqari mukammallikka intilaman."]], ["Lubię wyzwania i szybko się uczę.", "Qiyin vazifalarni yoqtiraman va tez o'rganaman.", ["Sinovlarni yaxshi ko'raman va tez o'rganaman."]], ["Pracuję nad tym, żeby lepiej zarządzać czasem.", "Vaqtni yaxshiroq boshqarish ustida ishlayapman.", ["Vaqtimni yaxshiroq taqsimlashni o'rganyapman."]]],
        ],
      ],
    },
    // 29. Hisobot va yozishma (C1)
    {
      guide: [
        ["Język raportu", "Hisobotda shaxssiz shakllar: «-no/-to» (zrobiono — qilindi, stwierdzono — aniqlandi) va «się» (Planuje się ... — ... rejalashtirilmoqda). Bog'lovchilar: «w związku z» (... munosabati bilan), «ponadto» (bundan tashqari), «w rezultacie» (natijada).", [["Stwierdzono usterkę w systemie.", "Tizimda nosozlik aniqlandi."], ["W związku z tym planuje się dodatkowe szkolenie.", "Shu munosabat bilan qo'shimcha o'qish rejalashtirilmoqda."]]],
        ["Pismo urzędowe", "Rasmiy xat: «Szanowni Państwo,» yoki «Szanowny Panie / Szanowna Pani» bilan boshlanadi, vergul qo'yiladi va keyingi qator kichik harf bilan davom etadi. Yakuni: «Z poważaniem» (hurmat bilan). «Uprzejmie proszę o ...» — ... ni so'rayman (juda rasmiy).", [["Szanowni Państwo, zwracam się z prośbą o ...", "Hurmatli janoblar, ... iltimosi bilan murojaat qilaman."], ["Z poważaniem, Aziz Karimow", "Hurmat bilan, Aziz Karimov"]]],
      ],
      lessons: [
        [
          [["raport", "hisobot", "📊"], ["wyniki", "natijalar", "📈"], ["wzrost", "o'sish", "⬆️"], ["spadek", "pasayish", "⬇️", ["kamayish"]], ["wniosek końcowy", "yakuniy xulosa", "🧩"], ["okres", "davr", "🗓️", ["muddat"]]],
          [["W tym okresie odnotowano wzrost sprzedaży.", "Bu davrda savdo o'sishi qayd etildi.", ["Shu davrda savdo o'sdi."]], ["Stwierdzono usterkę w systemie.", "Tizimda nosozlik aniqlandi.", ["Tizimda nuqson topildi."]], ["Ponadto liczba reklamacji spadła o połowę.", "Bundan tashqari, shikoyatlar soni ikki baravar kamaydi.", ["Bundan tashqari, shikoyatlar yarmiga qisqardi."]], ["W rezultacie udało się obniżyć koszty.", "Natijada xarajatlarni kamaytirishga erishildi.", ["Natijada xarajatlar kamaydi."]]],
        ],
        [
          [["pismo", "xat", "📨", ["maktub"]], ["szanowny", "hurmatli", "🎩"], ["z poważaniem", "hurmat bilan", "🖋️"], ["uprzejmie", "iltifot bilan", "🙏", ["muloyimlik bilan"]], ["odpowiedź", "javob", "↩️"], ["niniejszym", "ushbu bilan", "📌", ["shu orqali"]]],
          [["Szanowni Państwo, piszę w sprawie mojego wniosku.", "Hurmatli janoblar, arizam yuzasidan yozyapman.", ["Hurmatli janoblar, arizam bo'yicha murojaat qilyapman."]], ["Uprzejmie proszę o przedłużenie terminu.", "Muddatni uzaytirishingizni so'rayman.", ["Muddatni uzaytirib berishingizni iltimos qilaman."]], ["Niniejszym informuję, że zmieniłem adres.", "Ushbu xat bilan manzilimni o'zgartirganimni ma'lum qilaman.", ["Shu orqali manzilim o'zgarganini bildiraman."], ["Niniejszym informuję, że zmieniłam adres."]], ["Z góry dziękuję za odpowiedź.", "Javobingiz uchun oldindan rahmat.", ["Javob uchun oldindan minnatdorman."]], ["Czekam na odpowiedź w tej sprawie.", "Bu masala bo'yicha javobingizni kutaman.", ["Ushbu masala yuzasidan javob kutaman."]]],
        ],
      ],
    },
    // 30. Madaniyat va odob (C2)
    {
      guide: [
        ["Zwyczaje i święta", "Polshada Wigilia (24-dekabr kechki ziyofati) va Pasxa — eng muhim oilaviy bayramlar. Ism kuni — «imieniny» ham ko'p joyda nishonlanadi. Mehmonga gul olib borilsa, odatda toq sonda beriladi. Ibora: «Gość w dom, Bóg w dom» — mehmon uyga kelsa, baraka keladi.", [["Wszystkiego najlepszego z okazji imienin!", "Ism kuningiz muborak!"], ["Gość w dom, Bóg w dom.", "Mehmon — atoyi Xudo."]]],
        ["Delikatność i niedomówienia", "Nozik vaziyatda polyaklar to'g'ridan-to'g'ri «yo'q» o'rniga yumshoq shakl ishlatadi: «Obawiam się, że ...» (afsuski, ...), «Nie jestem pewien, czy to dobry pomysł» (bu yaxshi fikrligiga ishonchim komil emas). Shart mayli bilan iltimos yanada nozik: «Byłbym wdzięczny, gdyby ...».", [["Obawiam się, że to niemożliwe.", "Afsuski, bu imkonsiz deb qo'rqaman."], ["Byłbym wdzięczny, gdyby Pan to przemyślał.", "Buni yana bir o'ylab ko'rsangiz, minnatdor bo'lardim."]]],
      ],
      lessons: [
        [
          [["zwyczaj", "odat", "🎎", ["urf-odat", "an'ana"]], ["święto", "bayram", "🎊"], ["imieniny", "ism kuni", "🎂"], ["gościnność", "mehmondo'stlik", "🏡"], ["toast", "qadah so'zi", "🥂", ["tost"]], ["wypada", "odobdan", "🙇", ["joiz", "o'rinli"]]],
          [["Czy wypada przyjść bez zaproszenia?", "Taklifsiz kelish odobdanmi?", ["Taklifsiz borish joizmi?"]], ["Na Wigilię zostawia się wolne miejsce przy stole.", "Wigilia kechasi dasturxonda bo'sh joy qoldiriladi.", ["Rojdestvo arafasida stolda bitta bo'sh joy qoldiriladi."]], ["Gość w dom, Bóg w dom.", "Mehmon — atoyi Xudo.", ["Mehmon uyga — baraka uyga."]], ["Wszystkiego najlepszego z okazji imienin!", "Ism kuningiz muborak!", ["Ism kuningiz bilan tabriklayman!"]], ["Polska gościnność słynie na cały świat.", "Polyak mehmondo'stligi butun dunyoga mashhur.", ["Polyaklarning mehmondo'stligi dunyoga mashhur."]]],
        ],
        [
          [["takt", "nazokat", "🕊️", ["odob", "xushmuomalalik"]], ["urazić", "ranjitmoq", "💔", ["xafa qilmoq"]], ["nieporozumienie", "anglashilmovchilik", "🌀", ["tushunmovchilik"]], ["przeprosiny", "uzr", "🙏", ["kechirim so'rash"]], ["drażliwy", "nozik", "⚡", ["og'riqli", "ta'sirchan"]], ["gafa", "noqulay xato", "😳", ["xijolatli xato"]]],
          [["Nie chciałem nikogo urazić.", "Hech kimni ranjitmoqchi emas edim.", ["Hech kimni xafa qilish niyatim yo'q edi."], ["Nie chciałam nikogo urazić."]], ["To chyba jakieś nieporozumienie.", "Bu, shekilli, qandaydir anglashilmovchilik.", ["Bu qandaydir tushunmovchilik bo'lsa kerak."]], ["Obawiam się, że to drażliwy temat.", "Afsuski, bu nozik mavzu.", ["Bu og'riqli mavzu deb qo'rqaman."]], ["Popełniłem gafę i od razu przeprosiłem.", "Noqulay xato qildim va darhol uzr so'radim.", ["Xijolatli xato qildim va shu zahoti kechirim so'radim."], ["Popełniłam gafę i od razu przeprosiłam."]], ["Byłbym wdzięczny, gdyby Pan to przemyślał.", "Buni yana bir o'ylab ko'rsangiz, minnatdor bo'lardim.", ["Buni qayta o'ylab ko'rsangiz, minnatdor bo'lardim."], ["Byłabym wdzięczna, gdyby Pan to przemyślał.", "Byłbym wdzięczny, gdyby Pani to przemyślała."]]],
        ],
      ],
    },
    // 31. Murakkab muhokama (C2)
    {
      guide: [
        ["Argumentacja", "Dalil keltirish: «Po pierwsze ..., po drugie ...» (birinchidan, ikkinchidan), «Należy wziąć pod uwagę, że ...» (... ni hisobga olish lozim), «Z jednej strony ..., z drugiej strony ...» (bir tomondan, ikkinchi tomondan). E'tiroz: «Nie sposób się z tym zgodzić» — bunga qo'shilib bo'lmaydi.", [["Z jednej strony to się opłaca, z drugiej strony jest ryzykowne.", "Bir tomondan bu foydali, ikkinchi tomondan xavfli."], ["Należy wziąć pod uwagę koszty.", "Xarajatlarni hisobga olish lozim."]]],
        ["Podsumowanie i idiomy", "Xulosa: «Reasumując» / «Podsumowując» (xulosa qilib aytganda), «Summa summarum» (umuman olganda). Idiomalar: «gra nie warta świeczki» — bu ishga arzimaydi, «wylać dziecko z kąpielą» — yaxshisini ham yomoni bilan birga tashlab yubormoq, «trafić w sedno» — ayni nishonga urmoq.", [["Reasumując, projekt jest wart realizacji.", "Xulosa qilib aytganda, loyiha amalga oshirishga arziydi."], ["Trafił Pan w sedno.", "Ayni nishonga urdingiz."]]],
      ],
      lessons: [
        [
          [["argument", "dalil", "🧠", ["vaj"]], ["teza", "tezis", "📌", ["asosiy fikr"]], ["kontrargument", "qarshi dalil", "↔️", ["e'tiroz"]], ["ryzyko", "xavf", "🎲", ["tavakkal"]], ["korzyść", "foyda", "📈", ["naf"]], ["dowód", "isbot", "🔍"]],
          [["Po pierwsze, brakuje nam dowodów.", "Birinchidan, bizda isbot yetishmaydi.", ["Birinchidan, dalillarimiz yetarli emas."]], ["Z jednej strony to się opłaca, z drugiej strony jest ryzykowne.", "Bir tomondan bu foydali, ikkinchi tomondan xavfli.", ["Bir tomondan bu o'zini oqlaydi, boshqa tomondan tavakkalli."]], ["Należy wziąć pod uwagę także koszty społeczne.", "Ijtimoiy xarajatlarni ham hisobga olish lozim.", ["Jamiyat uchun xarajatlarni ham e'tiborga olish kerak."]], ["Nie sposób się z tym zgodzić.", "Bunga qo'shilib bo'lmaydi.", ["Bunga rozi bo'lish mumkin emas."]], ["Ten argument nie wytrzymuje krytyki.", "Bu dalil tanqidga dosh berolmaydi.", ["Bu vaj tanqidga bardosh bermaydi."]]],
        ],
        [
          [["podsumowanie", "xulosa", "🧾", ["yakun"]], ["reasumując", "xulosa qilib aytganda", "🔚", ["qisqasi"]], ["kompromis", "murosa", "🤝", ["kelishuv"]], ["sedno", "mohiyat", "🎯", ["asl mohiyat"]], ["rozwiązanie", "yechim", "🔑"], ["stanowisko", "nuqtai nazar", "🧍", ["pozitsiya", "fikr"]]],
          [["Reasumując, projekt jest wart realizacji.", "Xulosa qilib aytganda, loyiha amalga oshirishga arziydi.", ["Qisqasi, loyihani amalga oshirishga arziydi."]], ["Trafił Pan w sedno sprawy.", "Masalaning ayni mohiyatini topdingiz.", ["Ayni nishonga urdingiz."], ["Trafiła Pani w sedno sprawy."]], ["Moim zdaniem ta gra nie jest warta świeczki.", "Menimcha, bu ish bunga arzimaydi.", ["Fikrimcha, bu ovoraga arzimaydi."]], ["Nie wylewajmy dziecka z kąpielą.", "Yaxshisini ham yomoni bilan birga tashlab yubormaylik.", ["Kerakli narsani keraksizi bilan birga uloqtirmaylik."]], ["Musimy wypracować kompromis, który zadowoli obie strony.", "Ikkala tomonni ham qoniqtiradigan murosaga kelishimiz kerak.", ["Ikki tomonga ham ma'qul keladigan kelishuv topishimiz kerak."]]],
        ],
      ],
    },
  ],
  23,
);
