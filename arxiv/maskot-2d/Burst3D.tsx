// Dars tugaganda: til rangidagi 3D bo'laklar markazdan otilib chiqadi, aylanib tushadi va ~3.5 soniyada tinadi.
// Cheksiz animatsiya yo'q; «harakatni kamaytirish» yoqilgan bo'lsa chizilmaydi.
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { reducedMotion } from '../engine/reduce-motion';

const N = 46;
const LIFE = 3.6;

export function Burst3D({ height = 260 }: { height?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host || reducedMotion()) return;
    const w = host.clientWidth || 360;
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setSize(w, height);
    host.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(40, w / height, 0.1, 100);
    cam.position.set(0, 0, 12);
    scene.add(new THREE.AmbientLight(0xffffff, 1.4));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(3, 5, 6);
    scene.add(sun);

    const main = getComputedStyle(document.documentElement).getPropertyValue('--c-main').trim() || '#2F7BE5';
    const base = new THREE.Color(main);
    const palette = [base, base.clone().offsetHSL(0, 0, 0.18), base.clone().offsetHSL(0.08, 0, 0.05), new THREE.Color('#F5B400'), new THREE.Color('#ffffff')];
    const geos = [new THREE.TetrahedronGeometry(0.28), new THREE.BoxGeometry(0.34, 0.34, 0.06), new THREE.TorusGeometry(0.2, 0.07, 6, 14), new THREE.OctahedronGeometry(0.24)];
    const mats = palette.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.1 }));
    const parts = Array.from({ length: N }, (_, i) => {
      const m = new THREE.Mesh(geos[i % geos.length], mats[i % mats.length]);
      const a = Math.random() * Math.PI * 2;
      const up = 0.6 + Math.random() * 0.9;
      const sp = 4 + Math.random() * 5;
      m.userData = {
        v: new THREE.Vector3(Math.cos(a) * sp * 0.8, Math.sin(a) * sp * 0.55 + up * 3, (Math.random() - 0.5) * 4),
        r: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
        d: Math.random() * 0.25,
      };
      m.scale.setScalar(0.001);
      scene.add(m);
      return m;
    });

    let raf = 0;
    const t0 = performance.now();
    let last = t0;
    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      for (const m of parts) {
        const u = m.userData as { v: THREE.Vector3; r: THREE.Vector3; d: number };
        if (t < u.d) continue;
        u.v.y -= 7.5 * dt;
        u.v.multiplyScalar(1 - 0.9 * dt);
        m.position.addScaledVector(u.v, dt);
        m.rotation.x += u.r.x * dt;
        m.rotation.y += u.r.y * dt;
        const life = (t - u.d) / LIFE;
        m.scale.setScalar(life < 0.08 ? life / 0.08 : Math.max(0.001, 1 - Math.max(0, life - 0.6) / 0.4));
      }
      renderer.render(scene, cam);
      if (t < LIFE + 0.4) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [height]);
  return <div ref={ref} className="burst3d" style={{ height }} aria-hidden="true" />;
}
