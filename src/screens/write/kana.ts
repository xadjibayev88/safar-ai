// Kana chiziqlari: KanjiVG (Ulrich Apel, CC BY-SA 3.0, kanjivg.tagaini.net) nuqtalarga aylantirilgan — kana.json.
import raw from './kana.json';
import { toData, type CharData, type Pt, type Stroke } from './strokes';

const DATA = raw as Record<string, number[][]>;
const pts = (a: number[]): Stroke => Array.from({ length: a.length / 2 }, (_, i): Pt => [a[i * 2] / 1000, a[i * 2 + 1] / 1000]);

export const strokesOf = (ch: string): Stroke[] | null => DATA[ch]?.map(pts) ?? null;
export function charData(ch: string): CharData | null {
  const s = strokesOf(ch);
  return s && toData(s, 0.06);
}
