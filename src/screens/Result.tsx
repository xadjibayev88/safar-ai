import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Ic } from '../components/Icons';
import { CoinIcon } from '../components/TopBarIcons';
import { FishIcon } from '../components/TopBarIcons';
import { ACHIEVEMENTS, type Reward } from '../engine/game';
import { WeekStrip } from '../components/WeekStrip';
import { useStore } from '../state/store';
import { Mascot } from '../components/Mascot';
import { Celebrate, type CelebrateProps } from '../components/Celebrate';
import { Burst3D } from '../components/Burst3D';
import { Confetti } from '../components/Confetti';
import type { SessionConfig } from './Session';

type Step = 'summary' | 'streak' | 'achievements';

function useCountUp(target: number, ms = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

export function Result({ reward, config, onDone }: { reward: Reward; config: SessionConfig; onDone: () => void }) {
  const { state } = useStore();
  const steps: Step[] = ['summary'];
  if (reward.streakExtended) steps.push('streak');
  if (reward.newAchievements.length) steps.push('achievements');
  const [i, setI] = useState(0);
  const step = steps[i];
  const xp = useCountUp(reward.xp);
  // Maskot sahnalari navbati: dars → kunlik maqsad → seriya bosqichi → yangi yutuqlar.
  const [scenes] = useState<CelebrateProps[]>(() => {
    const list: CelebrateProps[] = [{
      kind: 'lesson',
      badge: reward.perfect ? 'MUKAMMAL!' : "ZO'R!",
      title: reward.perfect ? 'Birorta ham xato yo‘q!' : (config.kind === 'lesson' ? 'Dars tugadi!' : config.kind === 'review' ? "Bo'lim takrorlandi!" : 'Mashq tugadi!'),
      sub: reward.perfect ? 'Barcha javoblar birinchi urinishda to‘g‘ri. Shunday davom eting!' : 'Har bir dars sizni maqsadingizga bir qadam yaqinlashtiradi.',
      stats: [
        { label: 'BALL', value: `+${reward.xp}`, color: '#FFC83D' },
        { label: 'ANIQLIK', value: `${reward.accuracy}%`, color: '#34D399' },
        ...(reward.bonus.length ? [{ label: 'BONUS', value: `+${reward.bonus.reduce((n, b) => n + b.xp, 0)}`, color: '#60A5FA' }] : []),
      ],
    }];
    if (reward.goalReachedNow) list.push({ kind: 'win', badge: 'MAQSAD!', title: 'Kunlik maqsad bajarildi!', sub: 'Bugungi rejangiz to‘liq bajarildi. Ertaga ham shu sur’atda davom etamiz.', stats: [{ label: 'BUGUN', value: `${state.dailyGoal} ball`, color: '#FFC83D' }] });
    if (reward.streakExtended && [3, 7, 14, 30, 50, 100, 200, 365].includes(state.streak)) list.push({ kind: 'league', badge: '', title: `${state.streak} kunlik seriya!`, sub: `Ketma-ket ${state.streak} kun o‘qidingiz. Odat shakllandi — uzmang!`, stats: [{ label: 'SERIYA', value: `${state.streak} kun`, color: '#FB923C' }] });
    for (const id of reward.newAchievements.slice(0, 2)) {
      const a = ACHIEVEMENTS.find((x) => x.id === id);
      if (a) list.push({ kind: 'win', badge: 'YUTUQ!', title: a.title, sub: a.desc, stats: [] });
    }
    return list;
  });
  const [si, setSi] = useState(0);
  const scene = scenes[si];
  useEffect(() => { if (!scene) onDone(); }, [scene]); // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => (i + 1 < steps.length ? setI(i + 1) : onDone());

  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === 'Enter' && next();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  // Bitta yaxlit harakat (choreograph): sarlavha → izoh → kartalar navbat bilan → bonuslar. Faqat transform/opacity.
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!root.current) return;
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.timeline({ defaults: { ease: 'expo.out', duration: 0.7 } })
          .from('.result-hero h1', { y: 18, autoAlpha: 0 }, 0.15)
          .from('.result-hero p', { y: 12, autoAlpha: 0 }, 0.27)
          .from('.rcard', { y: 24, scale: 0.94, autoAlpha: 0, stagger: 0.08 }, 0.38)
          .from('.bonus-list li', { x: -12, autoAlpha: 0, stagger: 0.06, duration: 0.5 }, 0.62);
      });
    }, root);
    return () => ctx.revert();
  }, [step]);

  const title = config.kind === 'lesson' ? 'Dars tugadi!' : config.kind === 'review' ? "Bo'lim takrorlandi!" : 'Mashq tugadi!';

  if (scene) return <div className="result"><Celebrate key={si} {...scene} variant="safar" onClose={() => setSi((n) => n + 1)} /></div>;
  if (!scene) return null;
  return (
    <div className="result" ref={root}>
      {step === 'summary' && (
        <>
          <div className="result-hero">
            <Burst3D height={reward.perfect ? 300 : 240} />
            <Mascot mood="cheer" size={170} className="bounce-in" />
            <h1>{reward.perfect ? 'Mukammal!' : title}</h1>
            <p className="muted">{reward.perfect ? "Birorta ham xato qilmadingiz. Ajoyib natija!" : "Har bir dars sizni maqsadingizga yaqinlashtiradi."}</p>
          </div>
          <div className="result-cards">
            <div className="rcard" style={{ ['--c' as string]: '#F5B400' }}>
              <div className="rcard-h">Jami ball</div>
              <div className="rcard-v"><Ic name="star" size={20} /> {xp}</div>
            </div>
            <div className="rcard" style={{ ['--c' as string]: '#22C55E' }}>
              <div className="rcard-h">Aniqlik</div>
              <div className="rcard-v"><Ic name="target" size={20} /> {reward.accuracy}%</div>
            </div>
            <div className="rcard" style={{ ['--c' as string]: '#2B3A9B' }}>
              <div className="rcard-h">Tanga</div>
              <div className="rcard-v"><CoinIcon /> +{reward.gems}</div>
            </div>
          </div>
          {(reward.bonus.length > 0 || reward.heartBack || reward.goalReachedNow) && (
            <ul className="bonus-list">
              {reward.bonus.map((b) => (
                <li key={b.label}>
                  <Ic name="sparkle" size={16} /> {b.label} <b>+{b.xp} XP</b>
                </li>
              ))}
              {reward.heartBack && <li><FishIcon /> Mashq uchun +1 baliqcha</li>}
              {reward.goalReachedNow && <li><Ic name="target" size={16} /> Kunlik maqsad bajarildi!</li>}
            </ul>
          )}
        </>
      )}

      {step === 'streak' && (
        <div className="result-hero">
          <div className="flame-big"><Ic name="flame" size={64} /></div>
          <div className="streak-num">{state.streak}</div>
          <h1>kunlik seriya!</h1>
          <WeekStrip />
          <p className="muted">{state.streak === 1 ? "Ajoyib boshlanish! Ertaga ham qaytib keling." : `Ketma-ket ${state.streak} kun o'qiyapsiz. To'xtamang!`}</p>
        </div>
      )}

      {step === 'achievements' && (
        <div className="result-hero">
          <Confetti />
          <h1>Yangi yutuq!</h1>
          <div className="ach-unlocked">
            {reward.newAchievements.map((id) => {
              const a = ACHIEVEMENTS.find((x) => x.id === id)!;
              return (
                <div key={id} className="ach-big bounce-in">
                  <div className="ach-icon">{a.icon}</div>
                  <b>{a.title}</b>
                  <span className="muted">{a.desc}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="result-foot">
        <button type="button" className="btn btn-success btn-lg" onClick={next}>
          Davom etish
        </button>
      </div>
    </div>
  );
}

/** Hafta kunlari qisqa nomi: o'zbekcha — o'zimizniki, boshqa tillar — brauzer Intl (dushanbadan). */

export { WeekStrip };
