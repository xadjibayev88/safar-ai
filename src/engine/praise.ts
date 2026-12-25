// Dars tugaganda maskot o'rganilayotgan tilda maqtaydi — so'zlarni o'qiydigan o'sha ovoz bilan (engine/audio.ts speak).
import { useEffect } from 'react';
import { speak, stopSpeaking, ttsSupported } from './audio';
import { targetLang, type TargetLang } from '../langs';

const WORDS: Record<TargetLang, { perfect: readonly string[]; done: readonly string[] }> = {
  de: { perfect: ['Perfekt!', 'Ausgezeichnet!', 'Hervorragend!'], done: ['Sehr gut!', 'Gut gemacht!', 'Super!'] },
  en: { perfect: ['Perfect!', 'Excellent!', 'Amazing!'], done: ['Well done!', 'Great job!', 'Good work!'] },
  fr: { perfect: ['Parfait !', 'Excellent !', 'Félicitations !'], done: ['Bravo !', 'Bien joué !', 'Super !'] },
  ru: { perfect: ['Отлично!', 'Превосходно!', 'Идеально!'], done: ['Молодец!', 'Хорошая работа!', 'Так держать!'] },
  ja: { perfect: ['完璧です！', '素晴らしい！', '最高です！'], done: ['よくできました！', 'いいですね！', 'その調子！'] },
  pl: { perfect: ['Doskonale!', 'Znakomicie!', 'Perfekcyjnie!'], done: ['Brawo!', 'Świetnie!', 'Dobra robota!'] },
};

/** Navbat bilan almashadi (o'tilgan darslar soniga qarab), tasodifiy emas. */
export function praiseWord(perfect: boolean, n: number, lang: TargetLang = targetLang()): string {
  const list = WORDS[lang][perfect ? 'perfect' : 'done'];
  return list[Math.max(0, Math.floor(n)) % list.length];
}

const AFTER_FANFARE_MS = 1600; // avval tantana ovozi tugaydi
/** Natija sahnasida bir marta aytadi; foydalanuvchi o'tib ketsa — aytilmaydi. */
export function usePraise(on: boolean, perfect: boolean, n: number, rate: number): void {
  useEffect(() => {
    if (!on || !ttsSupported()) return;
    let said = false;
    const t = window.setTimeout(() => { said = true; speak(praiseWord(perfect, n), rate); }, AFTER_FANFARE_MS);
    return () => { clearTimeout(t); if (said) stopSpeaking(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
