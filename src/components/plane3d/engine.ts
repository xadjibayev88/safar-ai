// Samolyotcha — Safar AI maskoti: ko'zli, qanotli qog'oz samolyot (Three.js, jonli 3D).
// Bitta umumiy WebGL renderer barcha maskotlarni chizadi va har birini o'z <canvas> (2D) iga ko'chiradi —
// shu sabab ekranda nechta maskot bo'lsa ham bitta WebGL konteksti ishlatiladi.
import * as THREE from 'three';

export type PlaneMood = 'happy' | 'sad' | 'cheer' | 'think' | 'sleep';

export interface PlaneInstance {
  canvas: HTMLCanvasElement;
  size: number;
  mood: PlaneMood;
  /** Gapirish kuchi 0..1 (ovozli suhbatda). */
  level: number;
  /** Qanot uchlaridagi rang (til bayrog'i ranglari). */
  stripes: [string, string];
  seed: number;
}

const PAPER = 0xf4fbff;
const PAPER_SHADE = 0xc9d6ff;
const OUTLINE = 0x4c3f8f;
const INK = 0x1e1b4b;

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
  wingL: THREE.Group;
  wingR: THREE.Group;
  eyeL: THREE.Group;
  eyeR: THREE.Group;
  pupils: THREE.Mesh[];
  cheeks: THREE.Mesh[];
  stripeMats: THREE.MeshStandardMaterial[];
  trail: THREE.Points;
  trailPos: Float32Array;
  trailLife: Float32Array;
}
const rigs = new WeakMap<PlaneInstance, Rig>();

function tri(a: number[], b: number[], c: number[]): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c], 3));
  g.computeVertexNormals();
  return g;
}

const outlineMat = new THREE.LineBasicMaterial({ color: OUTLINE, transparent: true, opacity: 0.85 });
/** Multfilm uslubidagi kontur: qog'oz qirralari ko'rinadi. */
function outlined(geo: THREE.BufferGeometry, mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, mat), new THREE.LineSegments(new THREE.EdgesGeometry(geo), outlineMat));
  return g;
}

function eye(x: number): { g: THREE.Group; pupil: THREE.Mesh } {
  const g = new THREE.Group();
  const white = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 }));
  white.scale.set(1, 1.15, 0.55);
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.072, 20, 14), new THREE.MeshStandardMaterial({ color: INK, roughness: 0.2 }));
  pupil.position.set(0, -0.01, 0.06);
  pupil.scale.set(1, 1.1, 0.5);
  const shine = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  shine.position.set(0.03, 0.035, 0.04);
  pupil.add(shine);
  g.add(white, pupil);
  g.position.set(x, 0.21, 0.38);
  return { g, pupil };
}

function buildRig(inst: PlaneInstance): Rig {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
  camera.position.set(1.3, 1.1, 3.4);
  camera.lookAt(0, -0.02, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xb9a8ff, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(2, 3, 2.5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x7fe3ff, 1.4);
  rim.position.set(-2.5, 1, -2);
  scene.add(rim);

  const paper = new THREE.MeshStandardMaterial({ color: PAPER, roughness: 0.75, side: THREE.DoubleSide, flatShading: true });
  const paperShade = new THREE.MeshStandardMaterial({ color: PAPER_SHADE, roughness: 0.8, side: THREE.DoubleSide, flatShading: true });

  // Burun +z tomonda. Qanotlar o'z menteşasi (markaziy chiziq) atrofida buklanadi.
  const N = [0, 0, 1.1];
  const C = [0, 0, -0.85];
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const TL = [-1.0, 0.3, -0.9];
  const TR = [1.0, 0.3, -0.9];
  const wingL = new THREE.Group();
  wingL.add(outlined(tri(N, C, TL), paper));
  const wingR = new THREE.Group();
  wingR.add(outlined(tri(N, TR, C), paper));

  // Qanot uchlaridagi ikki rangli tasma — til bayrog'i ranglari.
  const stripeMats = inst.stripes.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  const lerp = (p: number[], q: number[], t: number) => p.map((v, i) => v + (q[i] - v) * t);
  const band = (tip: number[], t0: number, t1: number, mat: THREE.Material) => {
    const a0 = lerp(N, tip, t0), a1 = lerp(N, tip, t1), b0 = lerp(C, tip, t0), b1 = lerp(C, tip, t1);
    const g = new THREE.Group();
    g.add(new THREE.Mesh(tri(a0, b0, a1), mat), new THREE.Mesh(tri(a1, b0, b1), mat));
    return g;
  };
  wingL.add(band(TL, 0.62, 0.74, stripeMats[0]), band(TL, 0.8, 0.92, stripeMats[1]));
  wingR.add(band(TR, 0.62, 0.74, stripeMats[0]), band(TR, 0.8, 0.92, stripeMats[1]));

  // Pastki «kil» — samolyot tanasi.
  const keel = new THREE.Group();
  keel.add(outlined(tri(N, [0, -0.5, -0.85], C), paperShade));
  body.add(wingL, wingR, keel);

  const L = eye(-0.15);
  const R = eye(0.15);
  body.add(L.g, R.g);

  const cheekMat = new THREE.MeshBasicMaterial({ color: 0xf9a8d4, transparent: true, opacity: 0.75 });
  const cheeks = [-0.33, 0.33].map((x) => {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.06, 18), cheekMat);
    m.position.set(x * 0.8, 0.04, 0.4);
    m.rotation.x = -Math.PI / 2 + 0.25;
    body.add(m);
    return m;
  });

  // Kontrail: dumdan uchayotgan mayda bulutchalar.
  const COUNT = 28;
  const trailPos = new Float32Array(COUNT * 3);
  const trailLife = new Float32Array(COUNT);
  const tg = new THREE.BufferGeometry();
  tg.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
  const trail = new THREE.Points(tg, new THREE.PointsMaterial({ color: 0xc8f3ff, size: 0.09, transparent: true, opacity: 0.8, depthWrite: false }));
  scene.add(trail);

  root.rotation.y = -0.55;
  root.scale.setScalar(0.82);
  scene.add(root);
  return { scene, camera, root, body, wingL, wingR, eyeL: L.g, eyeR: R.g, pupils: [L.pupil, R.pupil], cheeks, stripeMats, trail, trailPos, trailLife };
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

function pose(rig: Rig, inst: PlaneInstance, t: number) {
  const s = t + inst.seed * 7.3;
  const { root, body, wingL, wingR, eyeL, eyeR, pupils, cheeks } = rig;
  let bob = Math.sin(s * 2.1) * 0.06;
  let bank = Math.sin(s * 1.3) * 0.12;
  let pitch = Math.sin(s * 1.7) * 0.05;
  let roll = 0;
  let flap = Math.sin(s * 3.2) * 0.04;
  let look = [Math.sin(s * 0.7) * 0.02, 0];
  let open = 1;

  // Ko'z qisish: har ~3,5 s da.
  const bl = (s % 3.7) / 3.7;
  if (bl > 0.96) open = Math.abs(bl - 0.98) / 0.02;

  switch (inst.mood) {
    case 'cheer': {
      bob = Math.abs(Math.sin(s * 3.4)) * 0.16;
      const cyc = (s % 2.6) / 2.6; // barrel roll
      if (cyc > 0.55 && cyc < 0.95) roll = ease((cyc - 0.55) / 0.4) * Math.PI * 2;
      flap = Math.sin(s * 9) * 0.12;
      break;
    }
    case 'sad':
      bob = Math.sin(s * 1.1) * 0.03 - 0.06;
      pitch = 0.32;
      bank = Math.sin(s * 0.8) * 0.05;
      flap = -0.22;
      look = [0, -0.03];
      break;
    case 'think':
      bank = 0.18 + Math.sin(s * 0.9) * 0.05;
      pitch = -0.12;
      look = [0.035, 0.03];
      break;
    case 'sleep':
      bob = Math.sin(s * 1.0) * 0.05;
      bank = Math.sin(s * 0.6) * 0.06;
      pitch = 0.12;
      open = 0.08;
      flap = -0.08;
      break;
  }
  // Gapirganda burun ovoz kuchiga qarab «bosh irg'aydi».
  pitch -= inst.level * 0.18 * Math.abs(Math.sin(s * 14));

  root.position.y = bob;
  body.rotation.set(pitch, 0, bank + roll);
  wingL.rotation.z = flap;
  wingR.rotation.z = -flap;
  eyeL.scale.y = eyeR.scale.y = Math.max(0.06, open);
  for (const p of pupils) p.position.set(look[0], -0.01 + look[1], 0.06);
  for (const c of cheeks) c.visible = inst.mood === 'happy' || inst.mood === 'cheer';

  // Kontrail
  const { trailPos: P, trailLife: life } = rig;
  const tail = new THREE.Vector3(0, 0, -0.85).applyEuler(body.rotation).applyEuler(root.rotation);
  tail.y += bob;
  for (let i = 0; i < life.length; i++) {
    life[i] -= 0.022;
    if (life[i] <= 0 && inst.mood !== 'sleep' && Math.random() < 0.35) {
      life[i] = 1;
      P[i * 3] = tail.x + (Math.random() - 0.5) * 0.08;
      P[i * 3 + 1] = tail.y + (Math.random() - 0.5) * 0.08;
      P[i * 3 + 2] = tail.z;
    } else if (life[i] > 0) {
      P[i * 3] += 0.012;
      P[i * 3 + 2] -= 0.03;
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
  rig.stripeMats[0].color.set(inst.stripes[0]);
  rig.stripeMats[1].color.set(inst.stripes[1]);
  pose(rig, inst, t);
  const dpr = Math.min(2, typeof devicePixelRatio === 'number' ? devicePixelRatio : 1);
  const px = Math.max(1, Math.round(inst.size * dpr));
  if (inst.canvas.width !== px) inst.canvas.width = px;
  if (inst.canvas.height !== px) inst.canvas.height = px;
  r.setPixelRatio(1);
  r.setSize(px, px, false);
  r.render(rig.scene, rig.camera);
  const ctx = inst.canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, px, px);
  ctx.drawImage(r.domElement, 0, 0, px, px);
}

function loop(now: number) {
  raf = 0;
  const t = now / 1000;
  for (const inst of instances) draw(inst, reduced ? 0.4 : t);
  if (instances.size && !reduced && !document.hidden) raf = requestAnimationFrame(loop);
}

function kick() {
  if (!raf) raf = requestAnimationFrame(loop);
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => !document.hidden && kick());

export function addPlane(inst: PlaneInstance): () => void {
  instances.add(inst);
  kick();
  return () => {
    instances.delete(inst);
    const rig = rigs.get(inst);
    if (rig) {
      rig.scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (mat === outlineMat) return;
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
