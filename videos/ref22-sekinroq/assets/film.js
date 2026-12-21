// Safar AI — «Sekinroq, iltimos» · ref-22 (xizmat reklamasi) uslubi · FORMULA-8 · seek-safe GSAP timeline.
(function () {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } });
  const fx = (n, t, g = 1) => OM.sfx(n, Math.max(0, t), { gain: g });
  OM.music({ src: 'assets/bright-step.mp3', start: 9.36 });

  const B = [0, 2.6, 7.4, 13.4, 15, 21, 22.6, 28.4, 33.8];
  const END = B[8];
  const S = ['#s1', '#s2', '#s3', '#s4', '#s5', '#s6', '#s7', '#s8', '#s9'];
  const AT = [0, 2.6, 5.2, 7.4, 13.4, 15, 21, 22.6, 28.4, END];

  tl.fromTo('#g1', { x: 0, y: 0 }, { x: 420, y: 760, duration: END, ease: 'sine.inOut' }, 0)
    .fromTo('#g2', { x: 0, y: 0 }, { x: -380, y: -620, duration: END, ease: 'sine.inOut' }, 0)
    .fromTo('#g3', { x: 0, y: 0 }, { x: 260, y: -380, duration: END, ease: 'sine.inOut' }, 0);

  const bar = $('#bar');
  for (let i = 0; i < 8; i++) { const e = document.createElement('i'); e.innerHTML = '<b></b>'; bar.appendChild(e); }
  $$('#bar b').forEach((b, i) => tl.fromTo(b, { scaleX: 0 }, { scaleX: 1, duration: B[i + 1] - B[i], ease: 'none' }, B[i]));

  S.forEach((id, i) => {
    tl.set(id, { opacity: 1 }, AT[i]);
    if (i < S.length - 1) tl.set(id, { opacity: 0 }, AT[i + 1]);
    if (i) tl.fromTo(id, { scale: 1.1, filter: 'blur(14px)' }, { scale: 1, filter: 'blur(0px)', duration: .5 }, AT[i]);
    if (i) fx(i % 2 ? 'whoosh' : 'whip', AT[i] - .05, .5);
  });

  [[0, 0], [1, 1], [3, 3], [5, 5], [7, 7]].forEach(([i]) => tl.fromTo(S[i], { y: 90 }, { y: -110, duration: AT[i + 1] - AT[i], ease: 'none', immediateRender: false }, AT[i]));
  const pill = $('#pill');
  const caps = [[.2, 'Sekinroq, <u>iltimos</u>'], [2.7, 'Qidirib <u>o\'tirmang</u>'], [5.3, '<u>3 ta gap</u> yetadi'], [7.5, '<u>Sekinroq</u> gapiring'],
    [13.5, '<u>Ikkinchisi</u>'], [15.1, '<u>Yozib</u> bering'], [21.1, '<u>Oxirgisi</u>'], [22.7, 'Bu <u>nima degani?</u>']];
  tl.fromTo(pill, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .4 }, .2);
  caps.forEach(([t, h]) => tl.set(pill, { innerHTML: h }, t).fromTo(pill, { scale: .92 }, { scale: 1, duration: .35, immediateRender: false }, t));
  tl.to(pill, { opacity: 0, y: 30, duration: .3, ease: 'power2.out' }, 28.4);

  // 1. blur-in so'zlar + belgilash qutisi
  tl.fromTo('#s1 .w', { opacity: 0, filter: 'blur(30px)', scale: 2.4, y: -120 }, { opacity: 1, filter: 'blur(0px)', scale: 1, y: 0, duration: .55, stagger: .22 }, .02)
    .fromTo('#s1 .box', { scaleX: 0 }, { scaleX: 1, duration: .45 }, .75)
    .fromTo('#s1 .hlw b', { color: '#F3F4FF' }, { color: '#FFFFFF', duration: .3 }, .75)
    .fromTo('#s1 .h', { scale: 1, y: 0 }, { scale: 1.18, y: -60, duration: 2.6, ease: 'power1.in' }, 0)
    .fromTo('#s1 .kick', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .45 }, 1.5);
  fx('pop', .05, .6); fx('click', .75, .7);

  // 2. logo + qidiruv qatoriga yozish + kursor bosadi
  const a2 = 2.6; const q = 'Tez gapirishsa nima deyman?'; const tp = { n: 0 };
  tl.fromTo('#s2 .logo', { scale: .4, rotation: -14, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: .55 }, a2)
    .fromTo('#s2 .search', { scaleX: .3, opacity: 0 }, { scaleX: 1, opacity: 1, duration: .5 }, a2 + .15)
    .fromTo(tp, { n: 0 }, { n: q.length, duration: 1.2, ease: 'none', onUpdate() { $('#s2 .typed').textContent = q.slice(0, Math.round(tp.n)); } }, a2 + .45)
    .fromTo('#s2 .caret', { opacity: 1 }, { opacity: 0, duration: .25, repeat: 9, yoyo: true, ease: 'steps(1)', immediateRender: false }, a2 + .3)
    .fromTo('#s2 .go', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: .45 }, a2 + 1.2)
    .fromTo('#s2 .cur', { x: 280, y: 420, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: .7, ease: 'power3.out' }, a2 + 1.3)
    .fromTo('#s2 .go', { scale: 1 }, { scale: .95, duration: .08, yoyo: true, repeat: 1, ease: 'power1.inOut', immediateRender: false }, a2 + 2.05)
    .fromTo('#s2 .search, #s2 .logo', { y: 0 }, { y: -40, duration: 2.6, ease: 'none', immediateRender: false }, a2);
  fx('type', a2 + .45, .5); fx('click', a2 + 2.05, .8);

  // 3. emoji almashadi (yorug' fon)
  const a3 = 5.2;
  tl.fromTo('#s3 .e1', { scale: .3, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: 0, duration: .5 }, a3)
    .to('#s3 .e1', { scale: .4, opacity: 0, duration: .25, ease: 'power3.in' }, a3 + 1)
    .fromTo('#s3 .e2', { scale: .3, opacity: 0 }, { scale: 1, opacity: 1, duration: .45 }, a3 + 1.2)
    .fromTo('#s3 .emo', { y: 0 }, { y: -40, duration: 2.2, ease: 'none' }, a3)
    .fromTo('#s3 .t1', { opacity: 0, y: 60, filter: 'blur(12px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .45 }, a3 + .3)
    .fromTo('#s3 .t2', { opacity: 0, y: 60, filter: 'blur(12px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .45 }, a3 + 1.2);
  fx('pop', a3, .6); fx('chime', a3 + 1.2, .5);

  // umumiy main sarlavha
  const head = (id, a) => tl.fromTo(id + ' .num', { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: .4 }, a + .05)
    .fromTo(id + ' .ttl', { opacity: 0, y: 60, filter: 'blur(14px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .5 }, a + .15);

  // 4. karta: qatorlar, «+ Qo'shish» → «Saqlandi ✓»
  const a4 = 7.4; head('#s4', a4);
  tl.fromTo('#s4 .pcard', { y: 260, opacity: 0, rotationX: 30 }, { y: 0, opacity: 1, rotationX: 10, duration: .7 }, a4 + .35)
    .fromTo('#s4 .pcard', { rotationY: -8 }, { rotationY: 6, duration: 6, ease: 'none', immediateRender: false }, a4)
    .fromTo('#s4 .row', { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: .45, stagger: .9 }, a4 + .8)
    .fromTo('#s4 .btn', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .4 }, a4 + 3.3)
    .fromTo('#s4 .cur', { x: 320, y: 500, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: .7, ease: 'power3.out' }, a4 + 3.6)
    .fromTo('#s4 .btn', { scale: 1 }, { scale: .95, duration: .08, yoyo: true, repeat: 1, ease: 'power1.inOut', immediateRender: false }, a4 + 4.35)
    .fromTo('#s4 .btn .b', { opacity: 0, scale: 1.2 }, { opacity: 1, scale: 1, duration: .4 }, a4 + 4.45)
    .to('#s4 .cur', { x: 160, y: 260, opacity: 0, duration: .5, ease: 'power2.out' }, a4 + 4.9)
    .fromTo('#s4 .toast', { y: 200, opacity: 0 }, { y: 0, opacity: 1, duration: .45 }, a4 + 4.9)
    .fromTo('#s4 .pcard', { scale: 1 }, { scale: 1.08, duration: 6, ease: 'none', immediateRender: false }, a4);
  [0, 1, 2].forEach((i) => fx('pop', a4 + .8 + i * .9, .45));
  fx('click', a4 + 4.35, .8); fx('ding', a4 + 4.9, .6);

  // teaserlar
  const tease = (id, a) => {
    tl.fromTo(id + ' .a', { opacity: 0, filter: 'blur(20px)', scale: 1.15 }, { opacity: 1, filter: 'blur(0px)', scale: 1, duration: .5 }, a + .05)
      .fromTo(id + ' .box', { scaleX: 0 }, { scaleX: 1, duration: .45 }, a + .45)
      .fromTo(id + ' .b span', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .4 }, a + .55)
      .fromTo(id + ' .a, ' + id + ' .b', { y: 0 }, { y: -40, duration: 1.6, ease: 'none', immediateRender: false }, a);
    fx('click', a + .45, .5);
  };
  tease('#s5', 13.4); tease('#s7', 21);

  // 6. ro'yxat: holatlar «…» → «✓»
  const a6 = 15; head('#s6', a6);
  tl.fromTo('#s6 .li', { opacity: 0, x: 120 }, { opacity: 1, x: 0, duration: .5, stagger: .35 }, a6 + .45)
    .fromTo('#s6 .list', { rotationY: 8, y: 0 }, { rotationY: -10, y: -120, duration: 6, ease: 'none' }, a6);
  $$('#s6 .st .k').forEach((k, i) => {
    const t = a6 + 2 + i * .9;
    tl.fromTo(k, { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .4 }, t)
      .fromTo($$('#s6 .li')[i], { scale: 1, borderColor: 'rgba(255,255,255,.16)' }, { scale: 1.05, borderColor: 'rgba(45,212,191,.9)', duration: .35, immediateRender: false }, t)
      .to($$('#s6 .li')[i], { scale: 1, borderColor: 'rgba(255,255,255,.16)', duration: .4, ease: 'power2.out' }, t + .7);
    fx('pop', t, .5);
  });
  tl.fromTo('#s6 .note', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: .45 }, a6 + 4.8);

  // 8. panel: savollar ketma-ket
  const a8 = 22.6; head('#s8', a8);
  tl.fromTo('#s8 .panel', { y: 240, opacity: 0, scale: .92 }, { y: 0, opacity: 1, scale: 1, duration: .6 }, a8 + .3)
    .fromTo('#s8 .bub', { opacity: 0, y: 40, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .45, stagger: 1.1 }, a8 + .9)
    .fromTo('#s8 .panel', { y: 0, rotationX: 0 }, { y: -100, rotationX: 10, transformPerspective: 1600, duration: 5.8, ease: 'none', immediateRender: false }, a8)
    .fromTo('#s8 .ans', { opacity: 0, y: 60, filter: 'blur(12px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: .5 }, a8 + 4.1)
    .fromTo('#s8 .dot', { scale: 1 }, { scale: 1.5, duration: .5, yoyo: true, repeat: 9, ease: 'sine.inOut', immediateRender: false }, a8 + .5);
  [0, 1, 2].forEach((i) => fx('pop', a8 + .9 + i * 1.1, .5)); fx('chime', a8 + 4.1, .5);

  // 9. ✓ Tayyor → logo kartasi
  const a9 = 28.4; const ring = $('#s9 .ring'); const tick = $('#s9 .tick');
  const rl = 2 * Math.PI * 52; const tlen = 80;
  gsap.set(ring, { strokeDasharray: rl }); gsap.set(tick, { strokeDasharray: tlen });
  tl.fromTo(ring, { strokeDashoffset: rl }, { strokeDashoffset: 0, duration: .6 }, a9 + .05)
    .fromTo(tick, { strokeDashoffset: tlen }, { strokeDashoffset: 0, duration: .4 }, a9 + .5)
    .fromTo('#s9 .dt', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .45 }, a9 + .6)
    .fromTo('#s9 .done', { scale: 1 }, { scale: 1.06, duration: 1.5, ease: 'none' }, a9)
    .set('#s9 .done', { opacity: 0 }, a9 + 1.5).set('#s9 .end', { opacity: 1 }, a9 + 1.5);
  const e = a9 + 1.5; const cur = '#s9 .cur';
  tl.fromTo('#s9 .elogo', { scale: .3, rotation: -25, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: .6 }, e)
    .fromTo('#s9 .elogo', { y: 0 }, { y: -18, duration: .9, yoyo: true, repeat: 3, ease: 'sine.inOut', immediateRender: false }, e + .6)
    .fromTo('#s9 .name', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .45 }, e + .2)
    .fromTo('#s9 .eb, #s9 .tg', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: .4, stagger: .1 }, e + .35)
    .fromTo(cur, { x: 300, y: 500, opacity: 0 }, { x: 0, y: -200, opacity: 1, duration: .5, ease: 'power3.out' }, e + .8)
    .fromTo('#s9 .sub', { scale: 1 }, { scale: .95, duration: .08, yoyo: true, repeat: 1, ease: 'power1.inOut', immediateRender: false }, e + 1.35)
    .set('#s9 .sub', { textContent: "Obuna bo'ldingiz ✓" }, e + 1.45)
    .to(cur, { y: -50, duration: .35, ease: 'power3.inOut' }, e + 1.6)
    .fromTo('#s9 .like svg', { scale: 1 }, { scale: 1.4, duration: .15, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false }, e + 2)
    .to(cur, { y: 220, duration: .4, ease: 'power3.inOut' }, e + 2.3)
    .fromTo('#s9 .save', { scale: 1 }, { scale: .95, duration: .08, yoyo: true, repeat: 1, ease: 'power1.inOut', immediateRender: false }, e + 2.75)
    .set('#s9 .save', { textContent: 'Saqlandi ✓' }, e + 2.85)
    .to({}, { duration: .01 }, END);
  fx('chime', a9 + .1, .6); fx('ding', a9 + .5, .6); fx('click', e + 1.35, .8); fx('pop', e + 2, .8); fx('click', e + 2.75, .8);

  window.__timelines['film'] = tl;
})();
