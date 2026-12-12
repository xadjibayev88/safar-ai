# Safar AI — reja (2026-12-11)

Voilà (fransuz tili) ko'p tilli ilovaga aylanadi: **Safar AI** — chet elda ishlash va yashash uchun til,
o'zbek tilida, AI ustoz bilan. Koreys tili (Go Topic) alohida ilova bo'lib qoladi.

## Bozor
- O'zbekistonning ~1,4 mln fuqarosi ~40 davlatda ishlaydi (Markaziy bank / Migratsiya agentligi, 2026); Yevropada 258 ming.
  Yevropa ulushi 42 %, Sharqiy Osiyo 26 % gacha o'sgan. Davlat rejasi: Germaniya, Buyuk Britaniya, Yaponiya, Polsha va
  boshqa 21 davlatga yiliga 200 ming+ kishi.
- Raqobatchilar: Duolingo (Max: Lily bilan video qo'ng'iroq, rolli suhbat), Praktika (AI avatar ustozlar, $35,5 mln A seriya),
  BorderPlus va Pflegeling (Germaniyaga hamshiralar uchun nemis tili). Hech biri o'zbek tilida va «ish + hujjat + hayot»
  mavzulari bilan emas — bu bizning bo'shliq.
- Aloqa Ventures: Aloqabankning venchur fondi, pre-seed/seed, $1 mln gacha; edtech portfelida Mohirdev bor.

## Qoida
Raqobatchilarning kodi, rasmlari va dars matnlari ko'chirilmaydi. Ularning g'oyalari (seriya, liga, AI suhbat, mashq turlari)
o'rganiladi va o'z dizayn va kodimiz bilan qayta quriladi — kod va kontent 100 % bizniki (investor tekshiruvi uchun muhim).

## Bosqichlar
1. **Arxitektura (boshlandi):** maqsad til tanlash (`src/langs`), har til uchun alohida kurs va progress, ovoz (TTS) va
   maxsus harflar klaviaturasi tilga moslandi. Tayyor: barcha 6 til A1–C2 (nemis, ingliz, rus, polyak, yapon — 23 bo'limdan; fransuz).
2. **AI ustoz har tilda (asosiy qismi tayyor, 2026-12-12):** har so'rov `target` maydonini yuboradi; server (`server/targets.ts`)
   promptlar, rolli o'yinlar (o'sha mamlakat shaharlari, imtihonlar), xotira, xulosa, tarjima va Gemini STT ko'rsatmasini
   shu tilga moslaydi. Rollar va salomlashuvlar `src/data/role-phrases.ts` da (6 til). Brauzer ovozi va mikrofoni maqsad
   til kodida ishlaydi. Ovozlar (2026-12-12): Gemini nutq tanishi o'rganilayotgan til imlosida yozadi (yaponcha — kanji/kana);
   Chirp 2 har til uchun mintaqadan ishlaydi (`VIVI_STT_LOCATION_DE/EN/RU/PL/JA`); Gemini TTS 6 tilni o'zi talaffuz qiladi.
   Qoldi: Chirp 2 yoqilsa, yangi tillar mintaqasini Locations API orqali tasdiqlash (`VIVI_STT_VERIFIED`).
3. **Yangi dizayn va brend:** Safar AI logosi, ranglar, maskot, asosiy ekranlar; investor demo sifati.
4. **Kurslar (A1–C2 tayyor, 2026-12-12):** 23 mavzu × 2 dars (B1–C2: ishda muloqot, mehnat huquqlari, oila va maktab, malaka, rasmiy xatlar, yangiliklar, muzokara, huquq va idoralar, iboralar, notiqlik; `course-<til>-b.ts`), `src/data/course-build.ts` orqali; yapon kana bilan, ostida avtomatik romaji (`src/engine/romaji.ts`), javob romaji bilan ham qabul qilinadi. Keyingisi: imtihon modullari (Goethe, IELTS, JLPT, TRKI). nemis → ingliz → rus → polyak → yapon. Har biri A1–A2, mavzular: ish suhbati, xavfsizlik, hujjatlar,
   shifokor, uy-joy, transport, pul o'tkazmalari. Har bir dars tekshiruvdan o'tadi.
5. **Migrant markazi (tayyor, 2026-12-12):** «So'zlar» → «Migrant markazi» (`src/screens/Helper.tsx`):
   hujjat yordamchisi (xat matni yoki surati → o'zbekcha tarjima, qadamlar, muddat; `letter` stsenariysi, rasm Gemini'ga
   `inlineData` bo'lib boradi), ish e'loni/shartnoma tekshiruvi (`jobcheck`, 🟢🟡🔴 xulosa + internetsiz 7 ta xavf belgisi),
   imtihonlar (Goethe/telc/ÖSD, IELTS, TCF/TEF/DELF, migrant imtihoni/TRKI, JLPT/JFT-Basic, polyak B1 — AI bilan mashq),
   12 mamlakat yo'riqnomasi (ro'yxat, bank, sug'urta, soliq raqami; `src/data/migrant-guide.ts`) va 5 kasb lug'ati
   (`src/data/jobs-vocab.ts`). Yo'riqnoma faktlari investor demosidan oldin fact-checker bilan tekshirilishi kerak.
   Keyingi: pul o'tkazish (litsenziyali hamkor orqali) va aviachipta (hamkorlik dasturi orqali).
6. **Investor paketi:** pitch-deck, demo video, asosiy ko'rsatkichlar.

Manbalar: gazeta.uz (2026-08-18), techcrunch.com (Praktika, 2024-05-22), blog.duolingo.com (Video Call),
trainingindustry.com (BorderPlus, 2025), dealroom/tracxn (AloqaVentures).
