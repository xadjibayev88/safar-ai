// Qo'lda yozishning Safar AI'ga ulanishi (yapon kursi): kana, o'rganilgan so'zlar, ovoz, natija va XP.
import { useMemo, type ReactNode } from 'react';
import { ALL_LESSONS } from '../../data/course';
import { playSfx, speak } from '../../engine/audio';
import { grantOnce, wordRecall } from '../../engine/game';
import { haptic } from '../../engine/haptic';
import { dueToday } from '../../engine/memory';
import { reducedMotion } from '../../engine/reduce-motion';
import { toRomaji } from '../../engine/romaji';
import { useStore } from '../../state/store';
import { strokesOf } from './kana';

export { Seg } from '../../components/ui';
export { charData } from './kana';
export const LANG = 'ja';
export const CREDIT: string | null = 'KanjiVG © Ulrich Apel, CC BY-SA 3.0';

export interface Item { id: string; chars: string[]; hint: string; say: string }
export interface Group { id: string; label: string; items: Item[] }

const HIRA = 'あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん';
const KATA = [...HIRA].map((c) => String.fromCharCode(c.charCodeAt(0) + 0x60)).join('');
const letters = (s: string): Item[] => [...s].map((c) => ({ id: c, chars: [c], hint: toRomaji(c).trim(), say: c }));
const writable = (w: string) => w.length > 1 && w.length < 7 && [...w].every((c) => strokesOf(c));
const STARTERS = ALL_LESSONS.flatMap((l) => l.words).filter((w) => writable(w.fr)).slice(0, 10);
const MAX_WORDS = 30;
const LETTER_XP = 2;

export function useWriteHost() {
  const { state, update } = useStore();
  const wrote = state.wrote ?? {};
  const groups = useMemo<Group[]>(() => {
    const now = Date.now(), seen = new Set<string>();
    const learned = [...ALL_LESSONS.filter((l) => state.lessonsDone[l.id]).flatMap((l) => l.words), ...state.customWords]
      .filter((w) => writable(w.fr) && !seen.has(w.fr) && !!seen.add(w.fr))
      .map((w) => { const s = state.words[w.fr]; return { w, due: dueToday(s, now), r: s ? wordRecall(s, now) : 0 }; })
      .sort((a, b) => Number(b.due) - Number(a.due) || a.r - b.r).map((x) => x.w);
    const words = [...learned, ...(learned.length < 6 ? STARTERS.filter((w) => !seen.has(w.fr)) : [])].slice(0, MAX_WORDS);
    return [
      { id: 'h', label: 'Hiragana', items: letters(HIRA) },
      { id: 'k', label: 'Katakana', items: letters(KATA) },
      { id: 'w', label: "So'zlar", items: words.map((w) => ({ id: w.fr, chars: [...w.fr], hint: w.uz, say: w.fr })) },
    ];
    // Ro'yxat ochilganda tuziladi: mashq paytida tartibi o'zgarib ketmaydi.
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const { sound, ttsRate } = state.settings;
  return {
    groups,
    theme: document.documentElement.dataset.theme ?? '',
    level: (id: string) => wrote[id] ?? 0,
    save: (id: string, level: 1 | 2) => update((s) => {
      if ((s.wrote?.[id] ?? 0) >= level) return s;
      const next = { ...s, wrote: { ...s.wrote, [id]: level } };
      return level === 2 && id.length === 1 ? grantOnce(next, `write-${id}`, LETTER_XP).state : next;
    }),
    say: (t: string) => speak(t, ttsRate),
    tick: () => { playSfx('tap', sound); haptic('light'); },
    calm: reducedMotion,
    miss: () => haptic('error'),
    win: () => { playSfx('correct', sound); haptic('success'); },
  };
}

export function Page({ title, children }: { title: string; children: ReactNode }) {
  return <div className="page ui-stagger hw"><h1 className="page-title">{title}</h1>{children}</div>;
}
