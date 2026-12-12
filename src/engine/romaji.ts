// Yapon kana yozuvini lotincha (Hepburn uslubidagi romaji) o'qilishga aylantiradi.
// O'quvchi kanani hali o'qiy olmasa ham so'zni o'qiy oladi; javobni romaji bilan yozsa ham qabul qilinadi.

const BASE: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho', ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'n', ゔ: 'vu',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゃ: 'ya', ゅ: 'yu', ょ: 'yo', ゎ: 'wa',
};
const SMALL_Y: Record<string, string> = { ゃ: 'a', ゅ: 'u', ょ: 'o' };
const SMALL_V: Record<string, string> = { ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o' };
const MARKS: Record<string, string> = { '。': '. ', '、': ', ', '？': '? ', '！': '! ', '「': '"', '」': '"', '・': ' ', '　': ' ' };

const KANA = /[ぁ-ヿ]/;

export function hasKana(s: string): boolean {
  return KANA.test(s);
}

function toHiragana(s: string): string {
  return s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

function romajiWord(w: string): string {
  // Yuklama sifatida alohida turgan は va へ «wa» va «e» deb o'qiladi.
  if (w === 'は') return 'wa';
  if (w === 'へ') return 'e';
  const h = toHiragana(w);
  let out = '';
  let double = false;
  for (let i = 0; i < h.length; i++) {
    const c = h[i];
    const next = h[i + 1];
    if (c === 'っ') {
      double = true;
      continue;
    }
    if (c === 'ー') {
      const v = out.match(/[aeiou]$/);
      if (v) out += v[0];
      continue;
    }
    let r = BASE[c];
    if (r === undefined) {
      out += MARKS[c] ?? c;
      double = false;
      continue;
    }
    if (next && SMALL_Y[next] && r.length > 1 && r.endsWith('i')) {
      r = /^(shi|chi|ji)$/.test(r) ? r.slice(0, -1) + SMALL_Y[next] : r.slice(0, -1) + 'y' + SMALL_Y[next];
      i++;
    } else if (next && SMALL_V[next] && r.length > 1) {
      r = r.slice(0, -1) + SMALL_V[next];
      i++;
    } else if (next && SMALL_V[next] && r === 'u') {
      r = 'w' + SMALL_V[next];
      i++;
    }
    if (c === 'ん' && next && /^[aiueoy]/.test(BASE[next] ?? '')) r = "n'";
    if (double) {
      out += r.startsWith('ch') ? 't' : r[0];
      double = false;
    }
    out += r;
  }
  // Salomlashishdagi は ham «wa» o'qiladi.
  return out.replace(/^(konnichi|konban)ha/, '$1wa');
}

/** Kana matnni romajiga aylantiradi (kanasiz matn o'zgarmaydi). */
export function toRomaji(text: string): string {
  if (!hasKana(text)) return text;
  return text
    .split(/(\s+)/)
    .map((t) => (/^\s+$/.test(t) ? t : romajiWord(t)))
    .join('')
    .replace(/\s+([.,?!])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}
