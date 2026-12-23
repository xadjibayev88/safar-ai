# Safar AI: yangi ko'rinish va 3D Safar

Branch: `feature/premium-safar`. Serverga chiqarilmagan.

## Audit (ishdan oldin)

- **Nima qiladi:** chet elda ishlash va yashash uchun olti tilni (nemis, ingliz, rus, yapon, polyak, fransuz) o'zbek tilida o'rgatadi. Bu sayohat ilovasi emas: chipta, mehmonxona yoki viza xizmati yo'q, shuning uchun ular qo'shilmadi va narx yoki viza talabi o'ylab topilmadi.
- **Tuzilma:** Vite + React 18 + TypeScript (`src/`), Node 22 server va SQLite (`server/`), PWA, Railway. Faqat tanlangan til kursi yuklanadi.
- **Topilgan kamchiliklar:** ustma-ust CSS fayllar va `!important`; uch xil maskot (yuzsiz samolyot, 2D qahramon, belgi); suhbatlar bitta oqimda; parolni tiklash va ma'lumotni yuklab olish yo'q; foydalanish shartlarida boshqa ilova nomi; ayrim matnlar tarjimasi bo'linib ketgan («K urtak лига»).
- **Saqlandi:** hisoblar, baza, darslar, Migrant markazi, Zarur iboralar, ketish rejasi, AI yordamchi kartasi, to'lov, Telegram, PIN va biometriya, 12 til.

## Nima qo'shildi

| Soha | O'zgarish |
|---|---|
| Ko'rinish | `src/design/`: tong osmoni sahnasi, chipta shaklidagi «Davom etish», shtrix yo'l, kunduzgi va tungi rejim, barcha sahifalar |
| 3D Safar | `src/mascot3d/`: 59 emotsiya, 9 ko'rinish, 1,3 MB GLB, qanot, dvigatel va yuz harakati, ko'z kuzatishi, ovozga mos og'iz |
| AI chat | bir nechta suhbat, qidirish, nomlash, o'chirish, Markdown, nusxalash, qayta javob, to'xtatish, baho, ovoz bilan yozish |
| Qidiruv | darslar, so'zlar va bo'limlar bo'yicha bitta oyna |
| Hisob | parol almashtirish va tiklash, boshqa qurilmalardan chiqish, ma'lumotni JSON qilib olish, bugungi AI hisobi |
| Mukofot | Safar garderobi: liboslar faqat o'quv natijasi bilan ochiladi |
| Barqarorlik | xato sahifasi, ochilish ekrani, kuchsiz telefon darajalari (`src/engine/perf.ts`) |
| Studiya | `#/studio`: barcha emotsiya, libos, tezlik, fon, o'tish va GLB ichini ko'rish |

Eski maskot, logo va fon fayllari o'chirilmadi, `arxiv/` da turibdi.

## Baza

Ikki yangi jadval, eskilariga tegilmagan: `password_resets` (kod faqat xesh ko'rinishida, 15 daqiqa) va `reply_votes` (matnsiz, faqat ovoz).

## Sozlamalar

Yangi, ixtiyoriy: `RESEND_API_KEY`, `MAIL_FROM`. Berilmasa parolni tiklash tugmasi ko'rinmaydi. Qolganlari `.env.example` da, o'zgarmagan. AI kaliti bo'lmasa chat buni ochiq aytadi, soxta javob bermaydi.

## Safar'ni ishlatish

```tsx
import { mascot, Mascot3D } from './mascot3d';
mascot.emit('correct');                 // haqiqiy voqea → emotsiya va gap (events.ts)
<Mascot3D emotion="auto" size={160} />  // umumiy holatni ko'rsatadi
<Mascot3D emotion="proud" size={96} />  // aniq emotsiya
```

- Voqea → emotsiya faqat `events.ts` da. Tasodifiy tanlov yo'q.
- Ishora bir marta o'ynaydi va Safar tinchlanadi; faqat o'ylash, tinglash, gapirish kabi holatlar davom etadi.
- 56 px dan kichik joyda, sekin internetda, «kamroq harakat» da va kuchsiz telefonda rasm (webp) ko'rinadi.
- Bitta sahifada bitta WebGL oynasi ishlaydi; ekrandan chiqqan Safar chizilmaydi.

## Chiqarish

`npm ci && npm run build && npm test`, keyin PR `main` ga qo'shiladi, Railway o'zi quradi. Baza ko'chirish shart emas: jadvallar ishga tushganda yaratiladi. Orqaga qaytarish: oldingi deploy.

## Cheklovlar

- Model kod bilan yaratilgan, Blender loyihasi yo'q. Rasmda ko'rinmagan orqa tomoni taxminiy, shuning uchun to'liq aylantirilmaydi. Yuqoriroq daraja uchun Blender'da: orqa ko'rinishli referens, retopologiya, og'iz ichi va til kerak.
- Parolni tiklash xati Resend kaliti berilgandan keyin ishlaydi; haqiqiy xat bilan sinalmagan.
- Haqiqiy iPhone va arzon Android'da sinalmagan, faqat Chromium'da.
- Maxfiylik sahifasi va shartlardagi aloqa manzili (`support@salut.uz`) eski, uni egasi almashtiradi.
- `public/download/Voila.apk` eski Android fayli, yangi ko'rinish unda yo'q.

## Ko'rinish

![Kunduzgi](premium/kunduzgi.jpg)
![Tungi](premium/tungi.jpg)
![59 emotsiya](premium/emotsiyalar.jpg)
