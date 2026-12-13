// Samolyotcha — Safar AI maskoti: haqiqiy yo'lovchi samolyoti (Three.js, jonli 3D). Ko'z-quloq yo'q —
// kayfiyat parvoz bilan ko'rsatiladi: tekis uchish, aylanib ko'tarilish, pastlash, burilish, «dam olish».
// Bitta umumiy WebGL renderer barcha maskotlarni chizadi va har birini o'z <canvas> (2D) iga ko'chiradi —
// shu sabab ekranda nechta maskot bo'lsa ham bitta WebGL konteksti ishlatiladi.
import * as THREE from 'three';
import { planePause } from './pause';

export type PlaneMood = 'happy' | 'sad' | 'cheer' | 'think' | 'sleep';

export interface PlaneInstance {
  canvas: HTMLCanvasElement;
  size: number;
  mood: PlaneMood;
  /** Gapirish kuchi 0..1 (ovozli suhbatda). */
  level: number;
  /** Livreya ranglari (til bayrog'i): [dum, dvigatel va qanot uchlari]. */
  stripes: [string, string];
  seed: number;
  /** Ekranda ko'rinadimi (yashirin tab yoki ekrandan tashqarida bo'lsa — chizilmaydi). */
  visible?: boolean;
  /** Shu vaqtgacha uzluksiz harakatlanadi (ko'ringanda, kayfiyat o'zgarganda). */
  wakeUntil?: number;
  /** Kamida bir kadr chizilganmi. */
  drawn?: boolean;
  /** Animatsiya soati (s) — faqat harakat paytida yuradi, tinchlikdan keyin poza sakramaydi. */
  clock?: number;
  lastNow?: number;
}

const WHITE = 0xf7f8fc;
const BELLY = 0xd9dde8;
const METAL = 0xb8c0cf;
const GLASS = 0x1b2340;

let renderer: THREE.WebGLRenderer | null = null;
let failed = false;
const instances = new Set<PlaneInstance>();
let raf = 0;
const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Rig {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  root: THREE.Group;
  body: THREE.Group;
  liveryA: THREE.MeshStandardMaterial;
  liveryB: THREE.MeshStandardMaterial;
  fans: THREE.Mesh[];
  trail: THREE.Points;
  trailPos: Float32Array;
  trailLife: Float32Array;
}
const rigs = new WeakMap<PlaneInstance, Rig>();

const std = (color: number | string, rough = 0.45, metal = 0.05) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });

/** Tekis (x, z) konturdan yupqa plastinka (qanot, stabilizator). Kontur z bo'yicha: + — burun tomoni. */
function plate(points: [number, number][], thick: number, mat: THREE.Material): THREE.Mesh {
  const shape = new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, z)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: true, bevelThickness: thick * 0.4, bevelSize: thick * 0.4, bevelSegments: 2 });
  g.rotateX(Math.PI / 2); // shakl y → z, ekstruziya → -y
  g.translate(0, thick / 2, 0);
  return new THREE.Mesh(g, mat);
}

/** Vertikal (z, y) konturdan plastinka (dum qanoti). */
function fin(points: [number, number][], thick: number, mat: THREE.Material): THREE.Mesh {
  const shape = new THREE.Shape(points.map(([z, y]) => new THREE.Vector2(z, y)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: true, bevelThickness: thick * 0.4, bevelSize: thick * 0.4, bevelSegments: 2 });
  g.translate(0, 0, -thick / 2);
  g.rotateY(-Math.PI / 2); // shakl x → z
  return new THREE.Mesh(g, mat);
}

function engine(x: number, livery: THREE.Material): { g: THREE.Group; fan: THREE.Mesh } {
  const g = new THREE.Group();
  const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.07, 0.34, 28, 1, true), livery);
  nacelle.material = livery;
  (nacelle.material as THREE.Material).side = THREE.DoubleSide;
  nacelle.rotation.x = Math.PI / 2;
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.014, 10, 28), std(METAL, 0.3, 0.6));
  lip.position.z = 0.17;
  const fan = new THREE.Mesh(new THREE.CircleGeometry(0.078, 12), std(0x3a4150, 0.5, 0.4));
  fan.position.z = 0.15;
  const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.05, 16), std(METAL, 0.3, 0.6));
  spinner.rotation.x = Math.PI / 2;
  spinner.position.z = 0.17;
  const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.07, 0.18), std(WHITE));
  pylon.position.set(0, 0.07, -0.02);
  g.add(nacelle, lip, fan, spinner, pylon);
  g.position.set(x, -0.13, 0.12);
  return { g, fan };
}

function buildRig(inst: PlaneInstance): Rig {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 30);
  camera.position.set(2.3, 1.35, 3.6);
  camera.lookAt(0, -0.05, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x9fb3ff, 1.6));
  const sun = new THREE.DirectionalLight(0xffffff, 2.6);
  sun.position.set(3, 4, 3);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x9ee8ff, 1.2);
  rim.position.set(-3, 1, -2);
  scene.add(rim);

  const white = std(WHITE, 0.35, 0.1);
  const liveryA = std(inst.stripes[0], 0.4, 0.1);
  const liveryB = std(inst.stripes[1], 0.4, 0.1);

  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  // Fyuzelyaj: aylanish jismi (dumi ingichkalashadi, burni yumaloq).
  const profile: [number, number][] = [
    [0.0, -1.02], [0.035, -1.0], [0.07, -0.9], [0.12, -0.7], [0.155, -0.45], [0.165, -0.2],
    [0.165, 0.45], [0.155, 0.62], [0.13, 0.76], [0.09, 0.86], [0.045, 0.92], [0.0, 0.94],
  ];
  const fus = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 40);
  fus.rotateX(Math.PI / 2); // y → z (burun +z)
  const fuselage = new THREE.Mesh(fus, white);
  fuselage.scale.y = 1.08;
  body.add(fuselage);

  // Qorin qismi biroz kulrang.
  const belly = new THREE.Mesh(new THREE.CylinderGeometry(0.166, 0.166, 1.0, 40, 1, true, Math.PI * 0.62, Math.PI * 0.76), std(BELLY, 0.5));
  belly.rotation.x = Math.PI / 2;
  belly.position.z = 0.15;
  belly.scale.set(1.005, 1, 1.09);
  body.add(belly);

  // Uchuvchi oynalari va illyuminatorlar qatori.
  const glass = std(GLASS, 0.15, 0.3);
  const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 12, -Math.PI * 0.32, Math.PI * 0.64, Math.PI * 0.28, Math.PI * 0.16), glass);
  cockpit.rotation.x = Math.PI / 2;
  cockpit.rotation.z = Math.PI;
  cockpit.position.set(0, 0.035, 0.74);
  cockpit.scale.set(1.12, 1.4, 1.2);
  body.add(cockpit);
  const win = new THREE.SphereGeometry(0.014, 8, 6);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 14; i++) {
      const w = new THREE.Mesh(win, glass);
      w.position.set(side * 0.163, 0.055, 0.55 - i * 0.075);
      w.scale.set(0.5, 1.2, 1);
      body.add(w);
    }
  }
  // Yon tasma — livreya rangida.
  for (const side of [-1, 1]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.022, 1.05), liveryB);
    band.position.set(side * 0.164, 0.01, 0.0);
    body.add(band);
  }

  // Asosiy qanotlar (orqaga qayrilgan, biroz yuqoriga — dihedral) va vingletlar.
  const wingPts: [number, number][] = [[0.12, 0.28], [1.08, -0.2], [1.08, -0.33], [0.12, -0.12]];
  for (const side of [-1, 1]) {
    const w = plate(wingPts, 0.03, white);
    w.scale.x = side;
    if (side < 0) (w.material as THREE.Material).side = THREE.DoubleSide;
    w.rotation.z = side * 0.09;
    w.position.y = -0.07;
    const tip = fin([[-0.2, 0], [-0.32, 0], [-0.36, 0.14], [-0.29, 0.14]], 0.014, liveryA);
    tip.position.set(side * 1.08, -0.07 + 0.09, 0);
    body.add(w, tip);
  }
  // Dvigatellar
  const fans: THREE.Mesh[] = [];
  for (const x of [-0.42, 0.42]) {
    const e = engine(x, liveryB);
    fans.push(e.fan);
    body.add(e.g);
  }
  // Dum: vertikal kil (livreya rangida) va gorizontal stabilizatorlar.
  const tail = fin([[-0.62, 0.08], [-1.0, 0.08], [-1.06, 0.52], [-0.88, 0.52]], 0.025, liveryA);
  body.add(tail);
  const stabPts: [number, number][] = [[0.03, -0.72], [0.42, -0.98], [0.42, -1.05], [0.03, -0.95]];
  for (const side of [-1, 1]) {
    const s = plate(stabPts, 0.02, white);
    s.scale.x = side;
    if (side < 0) (s.material as THREE.Material).side = THREE.DoubleSide;
    s.position.y = 0.04;
    s.rotation.z = side * 0.06;
    body.add(s);
  }

  // Kontrail: ikki dvigatel ortidan oq iz.
  const COUNT = 48;
  const trailPos = new Float32Array(COUNT * 3).fill(-99);
  const trailLife = new Float32Array(COUNT);
  const tg = new THREE.BufferGeometry();
  tg.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
  const trail = new THREE.Points(tg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.07, transparent: true, opacity: 0.85, depthWrite: false }));
  scene.add(trail);

  root.rotation.y = -0.62;
  root.scale.setScalar(0.92);
  scene.add(root);
  return { scene, camera, root, body, liveryA, liveryB, fans, trail, trailPos, trailLife };
}

function getRenderer(): THREE.WebGLRenderer | null {
  if (renderer || failed) return renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  } catch {
    failed = true;
  }
  return renderer;
}

export function webglAvailable(): boolean {
  return !!getRenderer();
}

const ease = (x: number) => 0.5 - Math.cos(Math.min(1, Math.max(0, x)) * Math.PI) / 2;
const tmp = new THREE.Vector3();

function pose(rig: Rig, inst: PlaneInstance, t: number) {
  const s = t + inst.seed * 7.3;
  const { root, body } = rig;
  let bob = Math.sin(s * 1.6) * 0.05;
  let bank = Math.sin(s * 0.9) * 0.14;
  let pitch = Math.sin(s * 1.2) * 0.03;
  let yaw = 0;
  let roll = 0;
  let trailOn = true;

  switch (inst.mood) {
    case 'cheer': {
      // Ko'tarilib, to'liq aylanib (barrel roll) uchadi.
      const cyc = (s % 3.2) / 3.2;
      pitch = -0.22;
      bob = Math.sin(s * 2.4) * 0.07 + 0.04;
      if (cyc > 0.45 && cyc < 0.9) roll = ease((cyc - 0.45) / 0.45) * Math.PI * 2;
      break;
    }
    case 'sad':
      // Burni pastga, sekin tebranib pastlaydi.
      pitch = 0.2;
      bob = Math.sin(s * 0.9) * 0.025 - 0.05;
      bank = Math.sin(s * 2.2) * 0.07;
      break;
    case 'think':
      // Sekin aylanma burilish.
      bank = -0.42;
      yaw = Math.sin(s * 0.5) * 0.35;
      pitch = -0.04;
      break;
    case 'sleep':
      // Ohista suzadi, iz qoldirmaydi.
      bob = Math.sin(s * 0.8) * 0.03;
      bank = Math.sin(s * 0.5) * 0.05;
      pitch = 0.05;
      trailOn = false;
      break;
  }
  // Gapirganda qanotlarini ovoz kuchiga qarab chayqaydi.
  bank += inst.level * 0.22 * Math.sin(s * 11);

  root.position.y = bob;
  body.rotation.set(pitch, yaw, bank + roll);
  for (const f of rig.fans) f.rotation.z = s * 40;

  // Kontrail
  const { trailPos: P, trailLife: life } = rig;
  body.updateMatrixWorld(true);
  for (let i = 0; i < life.length; i++) {
    life[i] -= 0.02;
    if (life[i] <= 0 && trailOn && Math.random() < 0.45) {
      life[i] = 1;
      tmp.set(i % 2 ? 0.42 : -0.42, -0.13, -0.08).applyMatrix4(body.matrixWorld);
      P[i * 3] = tmp.x;
      P[i * 3 + 1] = tmp.y;
      P[i * 3 + 2] = tmp.z;
    } else if (life[i] > 0) {
      // Iz samolyotning orqasiga (dunyo koordinatasida) qarab cho'ziladi.
      P[i * 3] += Math.sin(root.rotation.y) * -0.035;
      P[i * 3 + 2] += Math.cos(root.rotation.y) * -0.035;
    } else {
      P[i * 3 + 1] = -99;
    }
  }
  (rig.trail.geometry.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true;
}

function draw(inst: PlaneInstance, t: number) {
  const r = getRenderer();
  if (!r) return;
  let rig = rigs.get(inst);
  if (!rig) {
    rig = buildRig(inst);
    rigs.set(inst, rig);
  }
  rig.liveryA.color.set(inst.stripes[0]);
  rig.liveryB.color.set(inst.stripes[1]);
  pose(rig, inst, t);
  const dpr = Math.min(1.5, typeof devicePixelRatio === 'number' ? devicePixelRatio : 1);
  const px = Math.max(1, Math.round(inst.size * dpr));
  if (inst.canvas.width !== px) inst.canvas.width = px;
  if (inst.canvas.height !== px) inst.canvas.height = px;
  // Bufer o'lchami faqat kattaroq kerak bo'lganda o'zgaradi (har kadrda qayta ajratish juda qimmat edi);
  // har samolyot bufer burchagiga (viewport) chiziladi va o'sha bo'lak ko'chiriladi.
  if (bufPx < px) {
    bufPx = px;
    r.setPixelRatio(1);
    r.setSize(px, px, false);
  }
  r.setViewport(0, 0, px, px);
  r.setScissor(0, 0, px, px);
  r.setScissorTest(true);
  r.clear();
  r.render(rig.scene, rig.camera);
  const ctx = inst.canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, px, px);
  ctx.drawImage(r.domElement, 0, bufPx - px, px, px, 0, 0, px, px);
}

let bufPx = 0;
let lastDraw = 0;
const FRAME_MS = 1000 / 30; // maskot fon harakati — 30 kadr/s yetarli, protsessor ikki barobar kam band bo'ladi

export { pausePlanes } from './pause';

// Protsessorni tejash: maskot doim emas, «nafas olib» harakatlanadi — ko'ringanda 4 s uzluksiz,
// keyin 9 s tinch (oxirgi kadr turadi), 2.5 s yengil harakat va hokazo. Avval doimiy 30 kadr/s
// chizish telefonda protsessorni 15–20% band qilardi; endi o'rtacha ~4%.
const BURST_MS = 4000;
const REST_MS = 9000;
const BREATH_MS = 2500;
let timer = 0;

function wakeState(inst: PlaneInstance, now: number): { awake: boolean; next: number } {
  inst.wakeUntil ??= now + BURST_MS;
  if (now < inst.wakeUntil) return { awake: true, next: now };
  const cyc = (now - inst.wakeUntil) % (REST_MS + BREATH_MS);
  return cyc >= REST_MS ? { awake: true, next: now } : { awake: false, next: now + (REST_MS - cyc) };
}

function loop(now: number) {
  raf = 0;
  if (now < planePause.until) {
    raf = requestAnimationFrame(loop);
    return;
  }
  const due = now - lastDraw >= FRAME_MS - 2 || reduced;
  let anyAwake = false;
  let nextWake = Infinity;
  for (const inst of instances) {
    if (inst.visible === false) continue;
    const w = reduced ? { awake: false, next: Infinity } : wakeState(inst, now);
    if (w.awake || !inst.drawn) {
      if (w.awake) anyAwake = true;
      if (due || !inst.drawn) {
        const dt = inst.lastNow === undefined ? 0 : Math.min(now - inst.lastNow, 60);
        inst.clock = (inst.clock ?? inst.seed * 7) + dt / 1000;
        inst.lastNow = w.awake ? now : undefined;
        draw(inst, reduced ? 0.4 : inst.clock);
        inst.drawn = true;
      }
    } else {
      inst.lastNow = undefined;
      nextWake = Math.min(nextWake, w.next);
    }
  }
  if (due) lastDraw = now;
  if (reduced || document.hidden) return;
  if (anyAwake) raf = requestAnimationFrame(loop);
  else if (nextWake < Infinity) timer = window.setTimeout(kick, Math.max(16, nextWake - now));
}

function kick() {
  if (raf) return;
  clearTimeout(timer);
  timer = 0;
  raf = requestAnimationFrame(loop);
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => !document.hidden && kick());

/** Maskotni bir necha soniya «uyg'otadi» (kayfiyat o'zgarganda, gapirganda). */
export function wakePlane(inst: PlaneInstance, ms = BURST_MS): void {
  inst.wakeUntil = Math.max(inst.wakeUntil ?? 0, performance.now() + ms);
  kick();
}

const io = typeof IntersectionObserver !== 'undefined'
  ? new IntersectionObserver((entries) => {
      for (const e of entries) {
        for (const inst of instances) {
          if (inst.canvas !== e.target) continue;
          // Qayta ko'ringanda qisqa harakat bilan «salomlashadi».
          if (e.isIntersecting && inst.visible === false) inst.wakeUntil = Math.max(inst.wakeUntil ?? 0, performance.now() + 2500);
          inst.visible = e.isIntersecting;
        }
      }
      kick();
    })
  : null;

export function addPlane(inst: PlaneInstance): () => void {
  instances.add(inst);
  io?.observe(inst.canvas);
  kick();
  return () => {
    io?.unobserve(inst.canvas);
    instances.delete(inst);
    const rig = rigs.get(inst);
    if (rig) {
      rig.scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      rigs.delete(inst);
    }
  };
}

export function refreshPlanes(): void {
  kick();
}
