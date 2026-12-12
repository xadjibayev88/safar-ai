// Yapon matni ostida kichik lotincha o'qilishi (romaji). Boshqa tillarda hech narsa ko'rsatmaydi.
import { hasKana, toRomaji } from '../engine/romaji';

export function Romaji({ text }: { text: string }) {
  if (!hasKana(text)) return null;
  return <small className="romaji">{toRomaji(text)}</small>;
}
