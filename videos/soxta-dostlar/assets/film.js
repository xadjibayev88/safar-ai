KIT({ beat: .50847, music: { src: 'assets/bright-step.mp3', start: 9.36 }, logo: 'assets/logo-512.png', brand: 'Safar AI', bot: '@SafarAiUzBot',
  teases: ["Lekin eng qizig'i — polyakchada…", "Oxirgisi uy izlaganga kerak"],
  map: ['DE: Chef — boshliq,<br>Gift — zahar', 'PL: zapomnieć — unutmoq,<br>dywan — gilam', 'JA: マンション — kvartira,<br>FR: librairie — kitob do\'koni'],
  caps: [[0, "Gift — <u>sovg'ami?</u>"], [2.5, 'Yo\'q, <u>zahar</u>'], [5, "Soxta <u>do'stlar</u>"], [10, "<u>6 ta</u> so'z"], [15, '<u>Nemischada</u>'], [21, 'Chef — <u>boshliq</u>'], [27, "Hali <u>oldinda</u>"], [31, 'Ruscha va <u>polyakcha</u>'], [37, 'Eslash ≠ <u>unutish</u>'], [43, '<u>Oxirgisi</u>'], [47, 'Yaponcha <u>kvartira</u>'], [53, "Fransuzcha <u>do'kon</u>"], [59, "<u>Saqlab</u> qo'ying"]] },
({ tl, fx, at, slam, up, flip, drift, count }) => {
  tl.fromTo('#s1 .fc', { scale: 1.08, rotation: -4 }, { scale: 1, rotation: 0, duration: .6 }, 0).fromTo('#s1 .kick', { y: -40, opacity: 1 }, { y: 0, opacity: 1, duration: .4 }, 0);
  flip('#s1 .in', .95); fx('whip', 0, .7);
  tl.fromTo('#s1 .fc', { rotationZ: 0 }, { rotationZ: 3, scale: 1.05, duration: 1.4, ease: 'none', immediateRender: false }, 1.1);
  const a = at.s2; up('#s2 .h:not(.ne)', a + .05);
  tl.fromTo('#s2 .t1', { x: -600, rotation: -25 }, { x: 0, rotation: -7, duration: .6 }, a + .4).fromTo('#s2 .t2', { x: 600, rotation: 25 }, { x: 0, rotation: 6, duration: .6 }, a + .7);
  slam('#s2 .ne', a + 1.3); tl.fromTo('#s2 .tile', { y: 0 }, { y: -30, duration: .8, yoyo: true, repeat: 1, ease: 'sine.inOut', immediateRender: false }, a + 1.1);
  fx('pop', a + .4); fx('pop', a + .7); fx('ding', a + 1.3);
  const b = at.s3; up('#s3 .h:not(.cn)', b + .05, .15); count('#s3 .cn', 0, 6, b + .1, 1.3, (v) => Math.round(v)); tl.fromTo('#s3 .cn', { scale: .6 }, { scale: 1.08, duration: 2.4, ease: 'power2.out' }, b); fx('click', b + .2); fx('chime', b + 1.2);
  ['m1', 'm2', 'm3'].forEach((m, i) => { const t = at[m];
    tl.fromTo(`#${m} .d1`, { x: -900, rotation: -12 }, { x: 0, rotation: 0, duration: .6 }, t + .35).fromTo(`#${m} .d2`, { x: 900, rotation: 12 }, { x: 0, rotation: 0, duration: .6 }, t + 2.9);
    flip(`#${m} .d1 .in`, t + 1.5); flip(`#${m} .d2 .in`, t + 4);
    tl.fromTo(`#${m} .d1`, { scale: .97 }, { scale: 1.03, duration: 5.2, ease: 'sine.inOut', immediateRender: false }, t + .9).fromTo(`#${m} .d2`, { scale: .97 }, { scale: 1.03, duration: 2.6, ease: 'sine.inOut', immediateRender: false }, t + 3.4); });
});
