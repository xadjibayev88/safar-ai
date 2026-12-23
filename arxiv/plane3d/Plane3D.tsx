// Samolyotcha — jonli 3D maskot. WebGL bo'lmasa — oddiy emoji.
import { useEffect, useRef } from 'react';
import { targetLang, type TargetLang } from '../../langs';
import { addPlane, wakePlane, webglAvailable, type PlaneInstance, type PlaneMood } from './engine';

/** Qanot chiziqlari — o'rganilayotgan til bayrog'i ranglari. */
const STRIPES: Record<TargetLang, [string, string]> = {
  de: ['#DD0000', '#FFCE00'],
  en: ['#C8102E', '#012169'],
  fr: ['#0055A4', '#EF4135'],
  ru: ['#0039A6', '#D52B1E'],
  ja: ['#BC002D', '#F9A8D4'],
  pl: ['#DC143C', '#C9CED8'],
};

let seq = 0;

export function Plane3D({ mood = 'happy', size = 120, level = 0, className = '' }: { mood?: PlaneMood; size?: number; level?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const inst = useRef<PlaneInstance | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !webglAvailable()) return;
    const i: PlaneInstance = { canvas, size, mood, level, stripes: STRIPES[targetLang()], seed: ++seq * 0.37 };
    inst.current = i;
    const off = addPlane(i);
    return () => {
      off();
      inst.current = null;
    };
    // size o'zgarsa qayta yaratiladi; mood va level quyida yangilanadi.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size]);

  useEffect(() => {
    if (inst.current) {
      const changed = inst.current.mood !== mood;
      inst.current.mood = mood;
      inst.current.level = Number.isFinite(level) ? Math.max(0, Math.min(1, level)) : 0;
      // Kayfiyat o'zgarsa yoki gapirayotgan bo'lsa — maskot jonlanadi.
      if (changed || inst.current.level > 0.02) wakePlane(inst.current, changed ? 4000 : 600);
    }
  }, [mood, level]);

  if (typeof window !== 'undefined' && !webglAvailable()) {
    return (
      <span className={`plane3d plane3d-fallback ${className}`} style={{ fontSize: size * 0.7, width: size, height: size }} role="img" aria-label="Samolyotcha">
        ✈️
      </span>
    );
  }
  return <canvas ref={ref} className={`plane3d plane3d-${mood} ${className}`} style={{ width: size, height: size }} role="img" aria-label="Samolyotcha" />;
}
