KIT({ beat: .50847, music: { src: 'assets/bright-step.mp3', start: 9.36 }, logo: 'assets/logo-512.png', brand: 'Safar AI', bot: '@SafarAiUzBot',
  teases: ["Fransuzchada esa hisoblash kerak…", "Yaponchada nol ham boshqacha"],
  map: ['DE: 21 = bir-va-yigirma', 'FR: 80 = 4 × 20,<br>90 = 4 × 20 + 10', 'JA: 1万 = 10 000<br>(nollar 4 tadan)'],
  caps: [[0, '80 = <u>4 × 20</u>'], [5, 'Kassada <u>adashmang</u>'], [10, '<u>3 ta</u> til'], [15, '<u>Nemischada</u> teskari'], [21, 'Avval <u>birlik</u>'], [27, "Eng <u>qizig'i</u>"], [31, '70 — <u>oltmish o\'n</u>'], [35, '80 — <u>4 ta yigirma</u>'], [39, "90 — <u>yana o'n</u>"], [43, '<u>Oxirgisi</u>'], [47, '万 — <u>o\'n ming</u>'], [53, 'Maoshda <u>kerak</u>'], [59, "<u>Saqlab</u> qo'ying"]] },
({ tl, fx, at, slam, up, count }) => {
  tl.fromTo('#s1 .big', { scale: 1.35 }, { scale: 1, duration: .5 }, 0).fromTo('#s1 .bx', { y: 500, rotation: (i) => i ? 25 : -25 }, { y: 0, rotation: (i) => i ? 4 : -4, duration: .6, stagger: .18 }, .3).fromTo('#s1 .op', { scale: 0, rotation: -180 }, { scale: 1, rotation: 0, duration: .5 }, .7)
    .fromTo('#s1 .eq', { scale: 1 }, { scale: 1.12, duration: 1.6, ease: 'none', immediateRender: false }, .9);
  fx('whip', 0, .7); fx('pop', .35); fx('pop', .55); fx('ding', .75);
  const a = at.s2; up('#s2 .h', a + .05, .9); tl.fromTo('#s2 .tag', { rotationY: 90, scale: .7, transformPerspective: 1500 }, { rotationY: -10, scale: 1, duration: .7 }, a + .3).to('#s2 .tag', { rotationY: 10, duration: 1.5, ease: 'sine.inOut' }, a + 1); fx('ding', a + .35);
  const b = at.s3; up('#s3 .h:not(.cn)', b + .05, .15); count('#s3 .cn', 0, 3, b + .1, 1.1, (v) => Math.round(v)); tl.fromTo('#s3 .cn', { scale: .6 }, { scale: 1.08, duration: 2.4, ease: 'power2.out' }, b); fx('click', b + .2); fx('chime', b + 1);
  // nemischa: qutilar o'rin almashadi
  [['.e1', '.w1', .5], ['.e2', '.w2', 3]].forEach(([e, w, d]) => { const t = at.m1 + d, s = '#m1 ' + e;
    tl.fromTo(s, { scale: .5, opacity: 0 }, { scale: 1, opacity: 1, duration: .5 }, t).to(s + ' .a', { x: 330, duration: .7, ease: 'power3.inOut' }, t + .8).to(s + ' .b', { x: -330, duration: .7, ease: 'power3.inOut' }, t + .8)
      .to(s + ' .a', { y: -125, duration: .35, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t + .8).to(s + ' .b', { y: 125, duration: .35, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t + .8);
    up('#m1 ' + w, t + 1.4); fx('pop', t); fx('whoosh', t + .8); fx('ding', t + 1.4, .4); });
  ['m2', 'm3'].forEach((m) => [1, 2, 3].forEach((n) => { const t = at[m] + .45 + (n - 1) * 2 * 2 * .50847 * .95, s = `#${m} .l${n}`;
    tl.fromTo(s, { x: n % 2 ? -1000 : 1000 }, { x: 0, duration: .6 }, t).fromTo(s + (m === 'm2' ? ' .f' : ' .z'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .6, ease: 'power2.out' }, t + .4)
      .fromTo(s, { scale: 1 }, { scale: 1.04, duration: .9, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, t + .7);
    fx('whoosh', t); fx('click', t + .4); }));
});
