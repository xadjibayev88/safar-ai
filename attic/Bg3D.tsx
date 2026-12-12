// Orqa fondagi jonli 3D sahna (egasi 2026-12-12): har pastki bo'limning o'z sahnasi bor va bo'lim
// almashganda eski sahna kichrayib ketadi, yangisi o'sib chiqadi. Hamma narsa til rangida, xira, ekranning
// pastki qismida — matnga xalaqit bermaydi.
// Tezlik: kichik o'lchamda chiziladi (CSS kattalashtiradi), 30 kadr/s, ilova yashirilganda to'xtaydi.
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type Scene = 'learn' | 'practice' | 'tutor' | 'profile';
const FRAME_MS = 1000 / 30;

function sceneOf(tab: string): Scene {
  if (tab === 'tutor') return 'tutor';
  if (tab === 'profile' || tab === 'about' || tab === 'shop') return 'profile';
  if (tab === 'practice' || tab === 'dict' || tab === 'phrases' || tab === 'help') return 'practice';
  return 'learn';
}

type Spin = { mesh: THREE.Object3D; base: THREE.Vector3; rs: THREE.Vector3; amp: number; ph: number; drift?: number };

function build(kind: Scene, mats: THREE.Material[]): { group: THREE.Group; items: Spin[] } {
  const group = new THREE.Group();
  const items: Spin[] = [];
  const add = (mesh: THREE.Object3D, x: number, y: number, z: number, amp = 0.25, drift?: number) => {
    mesh.position.set(x, y, z);
    group.add(mesh);
    items.push({
      mesh,
      base: new THREE.Vector3(x, y, z),
      rs: new THREE.Vector3((Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.4),
      amp,
      ph: Math.random() * Math.PI * 2,
      drift,
    });
  };
  const m = (i: number) => mats[i % mats.length];

  if (kind === 'learn') {
    // Past-past bulutlar (bir nechta shardan) chapdan o'ngga suzadi, pastda aylanuvchi chiziqli yer shari.
    const puff = new THREE.IcosahedronGeometry(0.5, 1);
    for (let i = 0; i < 6; i++) {
      const c = new THREE.Group();
      for (let k = 0; k < 4; k++) {
        const s = new THREE.Mesh(puff, mats[3]);
        s.position.set(k * 0.45 - 0.7, Math.sin(k * 1.7) * 0.15, 0);
        s.scale.setScalar(0.7 + ((k * 37) % 5) / 10);
        c.add(s);
      }
      c.scale.setScalar(0.6 + (i % 3) * 0.25);
      add(c, -6 + i * 2.4, -1.5 - (i % 3) * 1.4, -2 - (i % 2) * 2, 0.15, 0.25 + (i % 3) * 0.1);
    }
    const globe = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2, 2), new THREE.MeshBasicMaterial({ color: (mats[0] as THREE.MeshStandardMaterial).color, wireframe: true, transparent: true, opacity: 0.1 }));
    add(globe, 3.2, -6.2, -3, 0.1);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.03, 6, 80), m(0));
    ring.rotation.x = 1.2;
    add(ring, 3.2, -6.2, -3, 0.1);
  } else if (kind === 'practice') {
    // So'z kartochkalari: yupqa yumaloq to'rtburchaklar sekin aylanib suzadi.
    const card = new THREE.BoxGeometry(1.1, 1.5, 0.06);
    const pos: [number, number, number][] = [[-2.6, -1.2, -1], [2.5, -2, -2], [-1.4, -3.6, -2.5], [1.2, -4.4, -1.5], [-3.2, -5, -3], [3.1, -5.6, -3.5], [0.2, -2.6, -4], [-0.6, -6.4, -2]];
    pos.forEach(([x, y, z], i) => {
      const g = new THREE.Mesh(card, m(i));
      g.rotation.set(Math.random(), Math.random() * 2, Math.random());
      add(g, x, y, z, 0.3);
    });
  } else if (kind === 'tutor') {
    // Gap pufakchalari: shar + kichik dumcha, yuqoriga-pastga tebranadi.
    const ball = new THREE.SphereGeometry(0.7, 18, 14);
    const tail = new THREE.ConeGeometry(0.22, 0.5, 10);
    const pos: [number, number, number][] = [[-2.4, -1.6, -1], [2.3, -2.6, -2], [-1, -4.2, -2.5], [1.9, -5.2, -1.5], [-3, -5.8, -3]];
    pos.forEach(([x, y, z], i) => {
      const b = new THREE.Group();
      const s = new THREE.Mesh(ball, m(i));
      s.scale.set(1.25, 0.9, 0.9);
      const t = new THREE.Mesh(tail, m(i));
      t.position.set(i % 2 ? 0.55 : -0.55, -0.62, 0);
      t.rotation.z = i % 2 ? 0.5 : -0.5;
      b.add(s, t);
      const dots = new THREE.SphereGeometry(0.08, 8, 6);
      for (let k = -1; k <= 1; k++) {
        const d = new THREE.Mesh(dots, mats[4]);
        d.position.set(k * 0.28, 0, 0.62);
        b.add(d);
      }
      add(b, x, y, z, 0.35);
    });
  } else {
    // Yutuqlar: yulduzlar (sakkiz yoqli) va medal halqalari aylanadi.
    const star = new THREE.OctahedronGeometry(0.6, 0);
    const medal = new THREE.TorusGeometry(0.55, 0.16, 10, 28);
    const pos: [number, number, number][] = [[-2.5, -1.4, -1], [2.6, -2.2, -2], [-1.2, -3.8, -2.5], [1.6, -4.8, -1.2], [-3, -5.6, -3], [3, -6, -3.2], [0, -6.6, -2]];
    pos.forEach(([x, y, z], i) => add(new THREE.Mesh(i % 2 ? medal : star, m(i)), x, y, z, 0.3));
  }
  return { group, items };
}

export function Bg3D({ tab }: { tab: string }) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ show: (s: Scene) => void } | null>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    renderer.setPixelRatio(0.75);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 60);
    cam.position.set(0, -2.6, 9);
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));
    const sun = new THREE.DirectionalLight(0xffffff, 1.4);
    sun.position.set(4, 6, 8);
    scene.add(sun);

    const color = () => new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue('--c-main').trim() || '#2F7BE5');
    const mk = (c: THREE.Color, o: number) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, flatShading: true, transparent: true, opacity: o });
    const base = color();
    const mats = [mk(base, 0.42), mk(base.clone().offsetHSL(0, -0.05, 0.16), 0.38), mk(base.clone().offsetHSL(0.06, 0, 0.06), 0.34), mk(new THREE.Color('#ffffff'), 0.85), mk(new THREE.Color('#ffffff'), 0.9)];
    const recolor = () => {
      const c = color();
      (mats[0] as THREE.MeshStandardMaterial).color.copy(c);
      (mats[1] as THREE.MeshStandardMaterial).color.copy(c.clone().offsetHSL(0, -0.05, 0.16));
      (mats[2] as THREE.MeshStandardMaterial).color.copy(c.clone().offsetHSL(0.06, 0, 0.06));
      scene.traverse((o) => {
        const mm = (o as THREE.Mesh).material as THREE.MeshBasicMaterial | undefined;
        if (mm && 'wireframe' in mm && mm.wireframe) mm.color.copy(c);
      });
      kick();
    };
    const mo = new MutationObserver(recolor);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-lang'] });

    const cache = new Map<Scene, { group: THREE.Group; items: Spin[] }>();
    let cur: Scene | null = null;
    let leaving: { group: THREE.Group; t0: number } | null = null;
    let enterT0 = 0;

    const size = () => {
      const w = el.clientWidth || innerWidth;
      const h = el.clientHeight || innerHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      kick();
    };
    let raf = 0;
    let last = 0;
    const t0 = performance.now();
    const frame = (now: number) => {
      raf = 0;
      if (document.hidden) return;
      if (now - last < FRAME_MS) { raf = requestAnimationFrame(frame); return; }
      last = now;
      const t = (now - t0) / 1000;
      const sy = Math.min(scrollY, 2400) * 0.0016;
      if (cur) {
        const { group, items } = cache.get(cur)!;
        const k = Math.min(1, (now - enterT0) / 650);
        const e = 1 - Math.pow(1 - k, 3);
        group.scale.setScalar(0.6 + 0.4 * e);
        group.position.y = sy + (1 - e) * -1.2;
        group.rotation.y = (1 - e) * 0.6;
        for (const it of items) {
          const o = it.mesh;
          o.rotation.x += it.rs.x * 0.03;
          o.rotation.y += it.rs.y * 0.03;
          o.rotation.z += it.rs.z * 0.03;
          o.position.y = it.base.y + Math.sin(t * 0.8 + it.ph) * it.amp;
          if (it.drift) {
            o.position.x = ((it.base.x + t * it.drift + 8) % 16) - 8;
          }
        }
      }
      if (leaving) {
        const k = Math.min(1, (now - leaving.t0) / 400);
        leaving.group.scale.setScalar(1 - 0.5 * k);
        leaving.group.position.y += 0.08;
        if (k >= 1) { scene.remove(leaving.group); leaving = null; }
      }
      renderer.render(scene, cam);
      if (!still) raf = requestAnimationFrame(frame);
    };
    function kick() { if (!raf) raf = requestAnimationFrame(frame); }
    size();
    addEventListener('resize', size);
    const onVis = () => kick();
    document.addEventListener('visibilitychange', onVis);
    const onScroll = () => { if (still) kick(); };
    addEventListener('scroll', onScroll, { passive: true });

    api.current = {
      show(s) {
        if (s === cur) return;
        if (cur) {
          const old = cache.get(cur)!.group;
          if (leaving) scene.remove(leaving.group);
          leaving = { group: old, t0: performance.now() };
        }
        if (!cache.has(s)) cache.set(s, build(s, mats));
        const next = cache.get(s)!;
        if (leaving?.group === next.group) leaving = null;
        scene.add(next.group);
        cur = s;
        enterT0 = performance.now();
        kick();
      },
    };
    api.current.show(sceneOf(tab));

    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      removeEventListener('resize', size);
      removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
      scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        mesh.geometry?.dispose?.();
      });
      mats.forEach((mm) => mm.dispose());
      renderer.dispose();
      renderer.domElement.remove();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { api.current?.show(sceneOf(tab)); }, [tab]);

  return <div ref={host} className="bg3d" aria-hidden="true" />;
}
