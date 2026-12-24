# Safar AI — Claude uchun

Egasi o'zbekcha yozadi; javoblar o'zbekcha (lotin). Safar AI — chet elda ishlash va yashash uchun tillar
(nemis, ingliz, rus, yapon, polyak, fransuz) o'zbek tilida, AI ustoz bilan. Aloqa Ventures'ga taqdim etiladi:
sifat birinchi, shoshilinch emas.

- Voilà (fransuz, `xadjibayev88/Salut`) va Go Topic (koreys) — alohida ilovalar, ularga tegilmaydi.
- **Dizayn — «Tonggi osmon» (egasi 2026-12-23)**: `src/design/` (`tokens` → `base` → `shell` → sahifalar → `scenes` → `motion`), eski CSS past qatlamda (`@layer eski.*`), unga yangi qoida yozilmaydi. Rang va vaqt faqat `tokens.css` dan; osmon foni `components/Sky.tsx`. Batafsil: `docs/PREMIUM-SAFAR.md`.
- Yangi ekran qoidalari: emoji o'rniga `Ic` ikonkalar, bitta shrift (Plus Jakarta Sans), bitta asosiy rang, bosh harfli yorliqlar yo'q, sababsiz cheksiz animatsiya yo'q, sahifa o'tishi yengil CSS. Ilova matnlarida samolyot so'zlari (reys, mil, aeroport) ishlatilmaydi: «dars», «ball», «Keyingi savol». Obuna tugmalari (bot va ilova) hozircha yashirin, Super sahifasi #/shop turibdi (egasi 2026-12-12).
- **Maskot — Safar, yagona (egasi 2026-12-17 va 2026-12-23)**: katta ko'zli 3D samolyot, `src/mascot3d/`, 59 emotsiya. Voqea → emotsiya faqat `events.ts` da (`mascot.emit('correct')`), tasodifiy tanlov yo'q; ishora tugagach tinch turadi; bir ekranda bitta katta Safar (`data-mascot-hero`). Libos faqat o'quv natijasi bilan (`outfits.ts`). Model manbasi: `tools/mascot3d/README.md`.
- AI yordamchi kartasi (`src/components/SafarAssistant.tsx`): yozilgan savolga karta ichida javob beradi (`/api/tutor`, `assistant` sahnasi), suhbat qurilmada saqlanadi (oxirgi 40 xabar), javobdagi `{{go:id}}` tegi bo'lim tugmasiga aylanadi.
- Raqobatchilarning (Duolingo, Ewa, Praktika…) kodi, rasmi va dars matnlari ko'chirilmaydi — faqat g'oyalar o'rganiladi.
- Kurs ma'lumotida maqsad tildagi matn `fr` maydonida saqlanadi (barcha tillar uchun bir xil sxema).
- Til qo'shish: `src/langs/index.ts` (meta, `ready`), `src/data/course-<kod>.ts`, `src/data/course-load.ts` dagi LOADERS.
- **Tezlik (egasi 2026-12-14: «eng tez ilova»)**: faqat joriy til kursi yuklanadi (`main.tsx` → `loadCourse` → `boot.tsx`); three.js va maskot modeli asosiy paketga kirmaydi (lazy); maskot bir marta harakat qilib tinchlanadi, doimiy rAF yo'q; server statik fayllarni brotli/gzip bilan yuboradi (`server/compress.ts`). Yangi og'ir kutubxona faqat `import()` bilan.
- Reja: `docs/SAFAR-PLAN.md`.
- **Yil yakuni va reytingda ko'tarilish (2026-12-23, naqsh: 21ar/open-ui)**: `components/YearStory.tsx` + `engine/year.ts` (10-dekabr – 15-yanvar, faqat foydalanuvchining o'z yozuvlari; 3 kundan kam bo'lsa chiqmaydi), `engine/climb.ts` (`useClimb`: o'z qatori ko'ringanda eski o'rindan yangisiga siljiydi). Ko'rinish: `design/year.css`.
- **3D buyumlar va sovg'a qutisi (2026-12-23)**: hammasi `tools/hud3d/scene.js` da chiziladi → `public/hud/`. Sahifada faqat `Item3D` (`components/Item3D.tsx`) va `GiftStill`/`GiftOpen` (`components/GiftBox.tsx`); ko'rinish `design/gift.css`. Quti bir marta ochiladi va tinch turadi. Safar yo'lida quti bekati yo'q (`buildPath`), sovg'a vazifalarda ko'rinadi.
- **Tugma harakati va interfeys ovozi (2026-12-23)**: hammasi ikki faylda — `src/engine/press.ts` (bosish, to'lqin, tebranish) va `src/engine/uisound.ts` (qaysi element → qaysi ovoz, `public/sfx/ui/`). CSS'da `:active { transform }` yozilmaydi; jim turishi kerak bo'lgan joyga `data-sfx="off"`. Sozlama qatorlari faqat `components/Setting.tsx` + `design/settings.css`.
- **Seriyani saqlash (2026-12-23)**: do'stlar va umumiy seriya — `server/friends.ts` + `friend-routes.ts`, `src/engine/friends.ts`, `components/Friends.tsx` (do'stga faqat ism, avatar va seriya ko'rinadi); soyabon, tiklash, klub va qaytish sahnalari — `components/StreakScenes.tsx`, hisob `engine/game.ts`. Kechki bot eslatmasi — `server/retention.ts`, `server/saver.ts` (matnlar almashib turadi); o'chirish Profilda (`ReminderSetting`).
- **Standart til — English (2026-12-23)**: yangi foydalanuvchiga ingliz tili (`src/i18n/choose.ts`), eski foydalanuvchi tili o'zgarmaydi. Yangi matndan keyin `node scripts/i18n-extract.mjs` va 11 tilga tarjima; AI ustozning birinchi gapi — `src/data/greet.ts`.
- **Ulashish (2026-12-24)**: faqat `engine/share.ts` (`openShare`, `shareText`) + `components/ShareSheet.tsx` + `server/share.ts`; Telegram ichida `navigator.share` ishlamaydi, shuning uchun rasm serverga vaqtincha qo'yilib, tayyor xabar/hikoya/yuklab olish ishlatiladi.
- **Profil sozlamalari**: hammasi bitta `Folder.set-all` ichida; yangi sozlama ham shu yerga.
