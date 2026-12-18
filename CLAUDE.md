# Safar AI — Claude uchun

Egasi o'zbekcha yozadi; javoblar o'zbekcha (lotin). Safar AI — chet elda ishlash va yashash uchun tillar
(nemis, ingliz, rus, yapon, polyak, fransuz) o'zbek tilida, AI ustoz bilan. Aloqa Ventures'ga taqdim etiladi:
sifat birinchi, shoshilinch emas.

- Voilà (fransuz, `xadjibayev88/Salut`) va Go Topic (koreys) — alohida ilovalar, ularga tegilmaydi.
- **Brend — Aurora (egasi 2026-12-12)**: logo `public/brand/logo-512.png`, banner `public/brand/banner.jpg`. Barcha tillarda bir xil ranglar: binafsha #8B5CF6 → ko'k #4F7CF7 → zangori #14B8C6 → yalpiz #2BD9A0 (`--au-grad`); `--c-main` #5A63F0, `--c-alt` #2DD4BF. Asosiy tugma va kartalar — aurora gradienti (oldingi «har tilga alohida rang» va «gradientsiz» qoidasi bekor). Tungi rejim foni #070A1E.
- Sayqal (2026-12-12): `src/theme-safar.css` oxiridagi «Sayqal qatlami» — emoji o'rniga `Ic` ikonkalar, bosh harfli yorliqlar yo'q, bitta urg'u rangi, sababsiz cheksiz animatsiya yo'q. Yangi ekran shu qoidalarga amal qiladi.
- Tepa va pastki panel — tiniq «liquid glass» (egasi 2026-12-12); fondagi nuqta va samolyot — ikkinchi rang `--c-alt`; sahifa o'tishi — yengil CSS (180ms opacity + 14px siljish; View Transitions qotirgani uchun olib tashlandi); pastki menyu — aurora «sirpanuvchi tabletka»; telefonda GSAP/ScrollTrigger o'chiq (tezlik). Obuna tugmalari (bot va ilova) hozircha yashirin, Super sahifasi #/shop turibdi (egasi 2026-12-12).
- Dizayn: **«D · Yumshoq»** (egasi tanlagan, 2026-12-11) — `src/theme-safar.css` (krem fon, Plus Jakarta Sans, tekis kartalar, shisha/gradientsiz). Ilova matnlarida samolyot so'zlari (reys, mil, aeroport) ishlatilmaydi: «dars», «ball», «Keyingi savol».
- Maskot: **Samolyotcha** — haqiqiy yo'lovchi samolyoti (ko'zsiz, multfilm emas), jonli 3D (Three.js); dumi va dvigatellari til bayrog'i rangida. Har til — yangi yo'nalish,
  darslar — parvoz xaritasi. Hamma narsa kreativ bo'lishi kerak.
- **Ziyo — yagona maskot (egasi 2026-12-17: «Barcha ilovam uchun faqat menda maskot bo'lsin»)**: `src/shared/ziyo` (README bor), rasmlar `public/ziyo/`. Ilova ichida maskot nomi «Safar», ko'rinishi Safar logosidek: tepasida samolyot, atrofida aurora halqa (egasi 2026-12-18; ApexTrader'da «Apex» — sham grafigi). Burchakdagi AI yordamchi kartasi (`src/components/SafarAssistant.tsx`) → ustoz, ish suhbati, tarjima, reja. Egasi 2026-12-18: ko'rinish yorqin «aqua splash» (suv rangi, to'lqin, sachrash, tomchilar); maskotda «aql va xotira» — yozilgan har qanday savolga karta ichida javob beradi (`/api/tutor`, `assistant` sahnasi), suhbat qurilmada saqlanadi (oxirgi 40 xabar) va tarix bo'lib boradi, javobdagi `{{go:id}}` tegi bo'lim tugmasiga aylanadi. Karta va maskotda prujinali, «bosiladigan» 3D harakat egasi so'rovi bilan (Duolingo uslubida, lekin ularning rasm/ovozisiz); qolgan ekranlar MOTION.md qoidasida. Samolyotcha 3D samolyot sifatida hozircha qoladi.
- Raqobatchilarning (Duolingo, Ewa, Praktika…) kodi, rasmi va dars matnlari ko'chirilmaydi — faqat g'oyalar o'rganiladi.
- Kurs ma'lumotida maqsad tildagi matn `fr` maydonida saqlanadi (barcha tillar uchun bir xil sxema).
- Til qo'shish: `src/langs/index.ts` (meta, `ready`), `src/data/course-<kod>.ts`, `src/data/course-load.ts` dagi LOADERS.
- **Tezlik (egasi 2026-12-14: «eng tez ilova»)**: faqat joriy til kursi yuklanadi (`main.tsx` → `loadCourse` → `boot.tsx`); three.js (maskot) va gsap/lenis asosiy paketga kirmaydi (lazy); maskot «nafas olib» harakatlanadi (4 s harakat, keyin 9 s tinch / 2.5 s harakat) — doimiy rAF yo'q; server statik fayllarni brotli/gzip bilan yuboradi (`server/compress.ts`). Yangi og'ir kutubxona faqat `import()` bilan.
- Reja: `docs/SAFAR-PLAN.md`.
