# Safar AI — Claude uchun

Egasi o'zbekcha yozadi; javoblar o'zbekcha (lotin). Safar AI — chet elda ishlash va yashash uchun tillar
(nemis, ingliz, rus, yapon, polyak, fransuz) o'zbek tilida, AI ustoz bilan. Aloqa Ventures'ga taqdim etiladi:
sifat birinchi, shoshilinch emas.

- Voilà (fransuz, `xadjibayev88/Salut`) va Go Topic (koreys) — alohida ilovalar, ularga tegilmaydi.
- Uslub yetuk va neytral (oq, kulrang, qora); til ranglari kam ishlatiladi: to'q — tugma, kalit, tanlov; och — yupqa fon; yorqin — faqat kichik belgilar. Rangli kartalar to'plami, 3D soya yo'q.
- Ranglar har tilda alohida (`src/theme-safar.css`, `html[data-lang]`): nemis — #005C47/#FD550A/#E0F354; fransuz — #12302A/#DDE6DA/#FF2E8A; yapon — #2B1710/#EADBC8/#19D3C5; ingliz, rus, polyak — #2C3540/#DCE7F0/#FFD21F.
- Dizayn: **«D · Yumshoq»** (egasi tanlagan, 2026-12-11) — `src/theme-safar.css` (krem fon, Plus Jakarta Sans, tekis kartalar, shisha/gradientsiz). Ilova matnlarida samolyot so'zlari (reys, mil, aeroport) ishlatilmaydi: «dars», «ball», «Keyingi savol».
- Maskot: **Samolyotcha** — haqiqiy yo'lovchi samolyoti (ko'zsiz, multfilm emas), jonli 3D (Three.js); dumi va dvigatellari til bayrog'i rangida. Har til — yangi yo'nalish,
  darslar — parvoz xaritasi. Hamma narsa kreativ bo'lishi kerak.
- Raqobatchilarning (Duolingo, Ewa, Praktika…) kodi, rasmi va dars matnlari ko'chirilmaydi — faqat g'oyalar o'rganiladi.
- Kurs ma'lumotida maqsad tildagi matn `fr` maydonida saqlanadi (barcha tillar uchun bir xil sxema).
- Til qo'shish: `src/langs/index.ts` (meta, `ready`), `src/data/course-<kod>.ts`, `src/data/course.ts` dagi COURSES.
- Reja: `docs/SAFAR-PLAN.md`.
