// Three.js globus: nuqtalardan iborat yer shari, O'zbekistondan o'rganilayotgan til mamlakatigacha yoy chizig'i va
// uning bo'ylab sirpanadigan kichik nuqta. Aylantirilganda (GSAP ScrollTrigger) globus qo'shimcha buriladi.
// Ekrandan chiqsa yoki ilova yashirinsa — chizish to'xtaydi; three kutubxonasi faqat kerak bo'lganda yuklanadi.
import { useEffect, useRef } from 'react';
import { targetLang, type TargetLang } from '../langs';
import { motionAllowed } from '../engine/motion';

const HOME: [number, number] = [41.3, 64.5]; // O'zbekiston
const DEST: Record<TargetLang, [number, number]> = {
  de: [51.2, 10.4], en: [52.4, -1.5], fr: [46.6, 2.4], ru: [55.7, 37.6], ja: [36.2, 138.3], pl: [52.1, 19.4],
};

export function Globe3D({ height = 200 }: { height?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};

    void (async () => {
      const THREE = await import('three');
      const { scrubProgress } = await import('../engine/scroll-fx');
      if (disposed) return;
      const css = getComputedStyle(document.documentElement);
      const main = new THREE.Color(css.getPropertyValue('--c-main').trim() || '#2F7BE5');

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0, 6.2);
      const world = new THREE.Group();
      scene.add(world);

      const R = 1.55;
      const toVec = ([lat, lon]: [number, number], r = R) => {
        const phi = ((90 - lat) * Math.PI) / 180;
        const th = ((lon + 180) * Math.PI) / 180;
        return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
      };

      // Nuqtali shar (Fibonacci taqsimoti).
      const N = 1600;
      const pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const y = 1 - (i / (N - 1)) * 2;
        const rr = Math.sqrt(1 - y * y);
        const t = i * Math.PI * (3 - Math.sqrt(5));
        pos.set([Math.cos(t) * rr * R, y * R, Math.sin(t) * rr * R], i * 3);
      }
      const dotsGeo = new THREE.BufferGeometry();
      dotsGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const dotsMat = new THREE.PointsMaterial({ color: main, size: 0.028, transparent: true, opacity: 0.55, sizeAttenuation: true });
      world.add(new THREE.Points(dotsGeo, dotsMat));

      // Ichki yarim shaffof shar — orqa tomondagi nuqtalarni xiralashtiradi.
      const coreMat = new THREE.MeshBasicMaterial({ color: main, transparent: true, opacity: 0.07 });
      const core = new THREE.Mesh(new THREE.SphereGeometry(R * 0.985, 48, 32), coreMat);
      world.add(core);

      // Yoy: uydan manzilgacha.
      const a = toVec(HOME);
      const b = toVec(DEST[targetLang()]);
      const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(R * 1.45);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const arcGeo = new THREE.TubeGeometry(curve, 64, 0.012, 6, false);
      const arcMat = new THREE.MeshBasicMaterial({ color: main });
      world.add(new THREE.Mesh(arcGeo, arcMat));
      const pinMat = new THREE.MeshBasicMaterial({ color: main });
      const pinGeo = new THREE.SphereGeometry(0.045, 16, 12);
      for (const p of [a, b]) { const m = new THREE.Mesh(pinGeo, pinMat); m.position.copy(p); world.add(m); }
      const ringGeo = new THREE.RingGeometry(0.06, 0.085, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: main, transparent: true, opacity: 0.6, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(b);
      ring.lookAt(b.clone().multiplyScalar(2));
      world.add(ring);
      const runner = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      world.add(runner);

      // Yoy o'rtasi kameraga qaraydigan qilib boshlang'ich burilish.
      const midDir = a.clone().add(b).normalize();
      const baseY = Math.atan2(midDir.x, midDir.z);
      world.rotation.set(0.75, -baseY, 0);

      const size = () => {
        const w = canvas.clientWidth || 300;
        const h = canvas.clientHeight || height;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(canvas);

      // Barmoq bilan aylantirish (inersiya bilan) va bosish — til menyusini ochadi.
      let dragX = 0, dragY = 0, velX = 0, velY = 0, down: { x: number; y: number; t: number; lx: number; ly: number } | null = null;
      const onDown = (e: PointerEvent) => { down = { x: e.clientX, y: e.clientY, t: performance.now(), lx: e.clientX, ly: e.clientY }; canvas.setPointerCapture?.(e.pointerId); kickLoop(); };
      const onMove = (e: PointerEvent) => {
        if (!down) return;
        const dx = e.clientX - down.lx, dy = e.clientY - down.ly;
        down.lx = e.clientX; down.ly = e.clientY;
        velX = dx * 0.01; velY = dy * 0.006;
        dragX += velX; dragY = Math.max(-0.6, Math.min(0.6, dragY + velY));
      };
      const onUp = (e: PointerEvent) => {
        if (!down) return;
        const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
        if (moved < 8 && performance.now() - down.t < 400) {
          velX = 0.25; // bosilganda tez aylanib, menyu ochiladi
          window.dispatchEvent(new Event('safar:lang-menu'));
        }
        down = null;
      };
      canvas.addEventListener('pointerdown', onDown);
      canvas.addEventListener('pointermove', onMove);
      canvas.addEventListener('pointerup', onUp);
      canvas.addEventListener('pointercancel', onUp);

      let scroll = 0;
      const stopScrub = scrubProgress(canvas, (p) => { scroll = p; });
      const animate = motionAllowed();
      let visible = true;
      let raf = 0;
      let last = 0;
      const t0 = performance.now();
      const kickLoop = () => { if (!raf) raf = requestAnimationFrame(frame); };
      const frame = (now = performance.now()) => {
        raf = 0;
        // 30 kadr/s — telefonda silliq, protsessorni kam band qiladi.
        if (now - last < 31 && animate && visible) { raf = requestAnimationFrame(frame); return; }
        last = now;
        if (!down) { dragX += velX; dragY *= 0.96; velX *= 0.93; }
        const t = (performance.now() - t0) / 1000;
        world.rotation.y = -baseY + Math.sin(t * 0.25) * 0.25 + scroll * 1.2 + dragX;
        world.rotation.x = 0.75 - scroll * 0.3 + dragY;
        const k = (t * 0.22) % 1;
        runner.position.copy(curve.getPoint(k));
        const pulse = (t * 0.8) % 1;
        ring.scale.setScalar(1 + pulse * 1.6);
        ringMat.opacity = 0.6 * (1 - pulse);
        renderer.render(scene, camera);
        if (animate && visible && !document.hidden) raf = requestAnimationFrame(frame);
      };
      frame();
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf && animate) raf = requestAnimationFrame(frame);
      });
      io.observe(canvas);
      const onVis = () => { if (!document.hidden && visible && !raf && animate) raf = requestAnimationFrame(frame); };
      document.addEventListener('visibilitychange', onVis);

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect(); ro.disconnect(); stopScrub();
        canvas.removeEventListener('pointerdown', onDown); canvas.removeEventListener('pointermove', onMove);
        canvas.removeEventListener('pointerup', onUp); canvas.removeEventListener('pointercancel', onUp);
        document.removeEventListener('visibilitychange', onVis);
        dotsGeo.dispose(); dotsMat.dispose(); coreMat.dispose(); arcGeo.dispose(); arcMat.dispose(); pinGeo.dispose(); pinMat.dispose(); ringGeo.dispose(); ringMat.dispose();
        renderer.dispose();
      };
    })().catch(() => { /* WebGL yo'q — globus ko'rsatilmaydi */ });

    return () => { disposed = true; cleanup(); };
  }, [height]);

  return (
    <div className="globe3d-wrap">
      <canvas ref={ref} className="globe3d" style={{ width: '100%', height }} aria-label="Globus — aylantiring yoki bosib tilni almashtiring" role="button" />
      <span className="globe3d-hint">Barmoq bilan aylantiring · bosing — til tanlash</span>
    </div>
  );
}
