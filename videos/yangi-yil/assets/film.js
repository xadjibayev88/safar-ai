KIT({ beat: .50847, music: { src: 'assets/bright-step.mp3', start: 9.36 }, logo: 'assets/logo-512.png', brand: 'Safar AI', bot: '@SafarAiUzBot',
  teases: ["Ruschada ham ikki xil tabrik bor…", "Yaponchada esa qoida qattiqroq"],
  map: ['DE: Guten Rutsch →<br>Frohes neues Jahr', 'RU: С наступающим →<br>С Новым годом', 'JA: 良いお年を →<br>あけましておめでとう'],
  caps: [[0, 'Hali <u>erta</u>'], [5, '00:00 — <u>chegara</u>'], [10, '<u>3 ta</u> til'], [15, 'Gacha: <u>Guten Rutsch</u>'], [21, 'Keyin: <u>Frohes neues Jahr</u>'], [27, "Eng <u>qizig'i</u>"], [31, 'Kunduzi <u>boshqa</u>'], [37, 'Tunda <u>boshqa</u>'], [43, '<u>Oxirgisi</u>'], [47, '31-dekabr: <u>良いお年を</u>'], [53, '1-yanvar: <u>あけまして…</u>'], [59, "<u>Saqlab</u> qo'ying"]] },
({ tl, fx, at, slam, up, count, flip, drift, $ }) => {
  tl.fromTo('#s1 .c1', { rotation: -14, scale: 1.3 }, { rotation: 5, scale: 1, duration: .55 }, 0).fromTo('#s1 .cd', { y: 230, rotation: 6 }, { y: 0, rotation: -2, duration: .55 }, .15)
    .fromTo('#s1 .x', { scaleX: 0, rotation: -4 }, { scaleX: 1, rotation: -4, duration: .35, ease: 'power3.out' }, .95).fromTo('#s1 .cd', { scale: 1 }, { scale: 1.07, duration: 1.5, ease: 'none', immediateRender: false }, .95).fromTo('#s1 .c1', { y: 0 }, { y: -26, duration: 1.8, ease: 'sine.inOut' }, .6);
  fx('whip', 0, .7); fx('pop', .2); fx('ding', .95, .7);
  const a = at.s2, T = ['23:58', '23:59', '00:00']; T.forEach((x, i) => { tl.set('#s2 .tm', { textContent: x }, a + .05 + i * .55).fromTo('#s2 .tm', { scale: 1.16 }, { scale: 1, duration: .4, immediateRender: false }, a + .05 + i * .55); fx('click', a + .05 + i * .55); });
  tl.fromTo('#s2 .tm', { color: '#F3F4FF' }, { color: '#2DD4BF', duration: .3 }, a + 1.15); up('#s2 .af', a + 1.2); fx('chime', a + 1.15);
  const b = at.s3; up('#s3 .h:not(.cn)', b + .05, .15); count('#s3 .cn', 0, 3, b + .1, 1.1, (v) => Math.round(v)); tl.fromTo('#s3 .cn', { scale: .6 }, { scale: 1.08, duration: 2.4, ease: 'power2.out' }, b); fx('click', b + .2); fx('chime', b + 1);
  // nemischa: birinchi karta chapdan «sirpanib» kiradi, ikkinchisi tunda chiqadi
  const m = at.m1; tl.fromTo('#m1 .l1', { x: -1100, rotation: -10 }, { x: 0, rotation: 0, duration: .9 }, m + .4).fromTo('#m1 .l1 b', { x: -30, skewX: 10 }, { x: 0, skewX: 0, duration: 1.4, ease: 'power2.out' }, m + .6)
    .to('#m1 .l1', { x: 24, rotation: 1.2, duration: 1.4, ease: 'sine.inOut' }, m + 1.5)
    .fromTo('#m1 .l2', { rotationX: -80, y: 160, opacity: 0, transformPerspective: 1600 }, { rotationX: 0, y: 0, opacity: 1, duration: .7 }, m + 3).to('#m1 .l1', { scale: .94, opacity: .6, duration: .5 }, m + 3).fromTo('#m1 .l2', { scale: 1 }, { scale: 1.05, duration: 2.2, ease: 'sine.inOut', immediateRender: false }, m + 3.75);
  fx('whoosh', m + .4); fx('whoosh', m + 3); fx('chime', m + 3.2);
  const n = at.m2; tl.fromTo('#m2 .fp', { y: 500, scale: .8 }, { y: 0, scale: 1, duration: .6 }, n + .35); drift('#m2 .fp', n + .95, n + 6.1, 5); up('#m2 .cl', n + .8); flip('#m2 .in', n + 2.9);
  tl.set('#m2 .cl', { textContent: '00:00', color: '#2DD4BF' }, n + 2.95).fromTo('#m2 .cl', { scale: 1.3 }, { scale: 1, duration: .5, immediateRender: false }, n + 2.95).fromTo('#m2 .cl', { scale: 1 }, { scale: 1.1, duration: 2.4, ease: 'sine.inOut', immediateRender: false }, n + 3.5); fx('pop', n + .4); fx('click', n + 2.9);
  const k = at.m3; [['.k1', '.j1', .4], ['.k2', '.j2', 2.6]].forEach(([c, j, d]) => { tl.fromTo('#m3 ' + c, { rotationX: 90, transformOrigin: '50% 0%', transformPerspective: 1200 }, { rotationX: 0, duration: .6 }, k + d).fromTo('#m3 ' + j, { x: 800 }, { x: 0, duration: .6 }, k + d + .25).fromTo('#m3 ' + j, { scale: 1 }, { scale: 1.04, duration: .9, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, k + d + .9); fx('click', k + d); fx('whoosh', k + d + .25); });
  up('#m3 .ok', k + 4.3); fx('ding', k + 4.35);
});
