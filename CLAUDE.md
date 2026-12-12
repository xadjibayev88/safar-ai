# Safar AI — Claude uchun

Egasi o'zbekcha yozadi; javoblar o'zbekcha (lotin). Safar AI — chet elda ishlash va yashash uchun tillar
(nemis, ingliz, rus, yapon, polyak, fransuz) o'zbek tilida, AI ustoz bilan. Aloqa Ventures'ga taqdim etiladi:
sifat birinchi, shoshilinch emas.

- Voilà (fransuz, `xadjibayev88/Salut`) va Go Topic (koreys) — alohida ilovalar, ularga tegilmaydi.
- Ranglar oddiy va o'rtacha (o'ta och ham, o'ta to'q ham emas — egasi 2026-12-11): har tilga bitta tinch rang (`--c-main`): nemis #2F7BE5, fransuz #E0525E, yapon #E46F35, ingliz #86E8B7 (yozuv to'q #0E3B2A), rus #1C98AE, polyak #D2486A. Fon och kulrang, kartalar oq, soyasiz.
- Sayqal (2026-12-12): `src/theme-safar.css` oxiridagi «Sayqal qatlami» — emoji o'rniga `Ic` ikonkalar, bosh harfli yorliqlar yo'q, bitta urg'u rangi, sababsiz cheksiz animatsiya yo'q. Yangi ekran shu qoidalarga amal qiladi.
- Tepa va pastki panel — tiniq «liquid glass» (egasi 2026-12-12); fondagi nuqta va samolyot — ikkinchi rang `--c-alt`; sahifa o'tishi — View Transitions (panellar joyida turadi).
- Dizayn: **«D · Yumshoq»** (egasi tanlagan, 2026-12-11) — `src/theme-safar.css` (krem fon, Plus Jakarta Sans, tekis kartalar, shisha/gradientsiz). Ilova matnlarida samolyot so'zlari (reys, mil, aeroport) ishlatilmaydi: «dars», «ball», «Keyingi savol».
- Maskot: **Samolyotcha** — haqiqiy yo'lovchi samolyoti (ko'zsiz, multfilm emas), jonli 3D (Three.js); dumi va dvigatellari til bayrog'i rangida. Har til — yangi yo'nalish,
  darslar — parvoz xaritasi. Hamma narsa kreativ bo'lishi kerak.
- Raqobatchilarning (Duolingo, Ewa, Praktika…) kodi, rasmi va dars matnlari ko'chirilmaydi — faqat g'oyalar o'rganiladi.
- Kurs ma'lumotida maqsad tildagi matn `fr` maydonida saqlanadi (barcha tillar uchun bir xil sxema).
- Til qo'shish: `src/langs/index.ts` (meta, `ready`), `src/data/course-<kod>.ts`, `src/data/course.ts` dagi COURSES.
- Reja: `docs/SAFAR-PLAN.md`.
