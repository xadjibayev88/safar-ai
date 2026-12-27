# MOTION.md — Safar AI

> **Ilova interfeysi (egasi 2026-12-27):** ilovaning o'zi endi «Aurora Shisha» ko'rinishida: ranglar, shrift (Onest) va vaqtlar `src/ui/tokens.css` dan olinadi. Quyidagi qiymatlar reels, bot kartalari va reklama videolari uchun amal qiladi.

Har qanday video, animatsiya yoki harakatli grafika qilishdan oldin shu faylni to'liq o'qing. Ranglar `brand.md` dan, harakat qoidalari shu yerdan olinadi. Namuna kadrlar bu repoda yo'q: `xadjibayev88/Salut` dagi `media/motion-examples/ref-1…5.jpg` (faqat harakat usuli uchun — ulardagi rang va logo Voilà'niki).

## 1. Video ranglari (egasi 2026-12-23: ko'k + binafsha). Ilova ichida — «Aurora Shisha», `src/ui/tokens.css`
| Hex | Vazifasi |
|---|---|
| `#070B24` | Asosiy qorong'i fon (tungi osmon, yakuniy logo kartasi) |
| `#EEF2FF` | Yorug' fon (kunduzgi, UI sahnalari) |
| `#FFFFFF` | Yorug' fondagi kartalar |
| `#2650F0` | Asosiy rang: tugmalar, faol holat (ustidagi matn `#FFFFFF`) |
| `#7440F0` | Ikkinchi rang: gradient oxiri, daraja belgisi |
| `#0B7CA3` | Osmon rangi: kichik urg'u |
| `#8FB6FF` → `#CFDCFF` → `#ECDCFF` | Tong osmoni (fon sahnalari, bulutlar bilan) |
| `#FFC53D` | Oltin: faqat ball, mukofot, seriya |

Gradient faqat ko'k → binafsha (chipta kartasi, tugma) va tong osmoni. Boshqa qiymatlar `tokens.css` da.

## 2. Shrift va o'lchamlar
- Sarlavha: Plus Jakarta Sans 800, kadr kengligining 8–14% balandlikda. Bir kadrda 1–4 so'z.
- Matn va UI: Plus Jakarta Sans 500–700. UI ichidagi matn ≥ 28 px (1080 kenglikda).
- Chet tildagi so'zlar (nemischa, yaponcha...) asosiy ko'k rangda yoki ostida ko'k chiziq bilan ajratiladi.
- Bitta shrift oilasi; yaponcha belgilar uchun tizim shrifti (Noto Sans JP) ruxsat.

## 3. Vaqt
- 9:16, 30 yoki 60 fps. Reels uzunligi 12–30 s.
- Birinchi 1 soniyada ilmoq: katta so'z yoki kursor bosishi.
- Har sahna 1.2–2.5 s, bitta g'oya. Bir holatda 0.5 s dan ortiq qotib turmaydi: doim sekin push-in yoki suzish bor.
- Kirish 0.35–0.6 s, chiqish 0.25–0.4 s (chiqish kirishdan tezroq).
- Musiqa zarbiga tushadi: kesish va urilishlar zarbda.
- Oxirida 1–1.5 s logo kartasi va havola.

## 4. Harakat
Namunalardan olingan asosiy usullar (har videoda kamida 3 tasi):
1. **Kursor bilan UI** (ref-2, ref-3, ref-5): kursor kirib keladi, tugmani bosadi (tugma 0.95 ga siqilib qaytadi), matn yoziladi, so'z belgilanadi.
2. **3D perspektivadagi suzuvchi ekranlar** (ref-3, ref-5): ilova ekranlari 15–30° egilib, chuqurlikda suzadi, kamera ular orasidan o'tadi.
3. **Sarlavha atrofidagi halqa** (ref-2, ref-4): darslar, so'zlar yoki til bayroqlari sarlavha atrofida aylanadi va yig'iladi.
4. **Faol nuqtali ro'yxat** (ref-1): so'zlar ustma-ust, nuqta biridan boshqasiga sakraydi, faol so'z to'q, qolganlari xira.
5. **Niqobli va kinetik matn**: so'z chiziq yoki shakl ortidan chiqadi, harflar bo'linadi, matn keyingi sahnaga aylanadi.
6. **Shisha pill va nur** (ref-5): shisha tugma, ichida yumshoq ko'k-binafsha shar.
7. **Parvoz xaritasi**: Safar (3D samolyot) shtrix yo'l bo'ylab mamlakatdan mamlakatga uchadi; har nuqta — dars yoki til.
8. **Logo morfi** (ref-3): oxirgi shakl Safar yoki ilova belgisiga aylanadi.

Easing: eksponensial ease-out yoki kritik so'ndirilgan prujina; sakrovchi (bouncy) easing yo'q. Harakat xiraligi tezlik va yo'nalishga mos. Har sahna oldingisidan yasaladi: crossfade o'rniga morf, niqob, kamera o'tishi, urilish.

Ovoz: bu repoda yo'q — `xadjibayev88/Salut` dagi `media/sfx/` (whoosh — o'tish, click/pop — bosish, success — natija).

Ilova ichida: Safar 3D (`src/mascot3d`), har ishora voqeaga bog'langan, tugagach tinch turadi. Statik rasmni qimirlatish animatsiya hisoblanmaydi. Vaqtlar `src/design/tokens.css` da.

## 5. Tekstura va yakun
Yumshoq soyalar, katta radiusli kartalar (24–40 px), tiniq «liquid glass» panellar (fon xiraligi, ingichka oq chegara). Shovqin yoki eski plyonka teksturasi yo'q. Emoji o'rniga ikonka. Yakuniy kadr toza: ilova belgisi (`public/icon-512.png`), bitta qator, havola.

## 6. Hech qachon
1. Oddiy slayd-shou: rasm + matn + fade.
2. Crossfade va standart shablon o'tishlari (wipe, zoom-blur preset).
3. Sakrovchi easing. Safar yuzini qayta chizish: faqat `src/mascot3d/models/safar.glb` dagi yuz va rang ishlatiladi.
4. Bir kadrda 6 so'zdan ortiq matn yoki o'qib bo'lmaydigan mayda UI.
5. Brenddan tashqari ranglar, lens flare, uchqun portlashi, kamera titrashi.
6. Voilà (Vivi, binafsha-pushti) va Go Topic (Hori) elementlari.

## 7. To'g'ri qilinganiga misol (15 s, 9:16)
- 0.0–1.0 s: qorong'i fon, kursor kirib «Guten Tag» yozadi, Enter bosiladi.
- 1.0–3.0 s: so'z katta Plus Jakarta Sans sarlavhaga aylanib, ko'k-binafsha nur bilan to'ladi; atrofida 6 til bayrog'i halqa bo'lib aylanadi.
- 3.0–6.0 s: halqa telefon ekraniga yig'iladi; ekran 20° egilib suzadi; kursor javob variantini bosadi, to'g'ri javob ko'k rangda yonadi.
- 6.0–9.0 s: samolyot Toshkentdan Berlinga shtrix yo'l bo'ylab uchadi; yo'ldagi nuqtalar — darslar, faol nuqta sakraydi.
- 9.0–12.0 s: AI ustoz kartasi to'liq ekranga o'sadi, chat pufaklari zarb bilan chiqadi, shisha mikrofon shar yonadi.
- 12.0–15.0 s: shar Safar AI logosiga morf bo'ladi, ostida havola; oxirgi kadr birinchisiga ulanadi.

## Qarorlar
- Ilova interfeysi — «Aurora Shisha» (egasi 2026-12-27, to'rtala ilovada bir xil). Voilà (binafsha-pushti-oltin) va Go Topic showreel ranglari (`#6D4AFF`, `#FF3B5C`, `#2BB8F0`) Safar'da ishlatilmaydi.
- Musiqa: har video uchun alohida, video ritmi va kayfiyatiga moslab (zarbda kick, sahna almashinuvida hit, cho'qqidan oldin riser). WebAudio'da sintez qilish yoki Salut'dagi `media/sfx/music` dan tanlash mumkin; asosiy shart — kesishlar zarbga tushsin va chiroyli eshitilsin.
