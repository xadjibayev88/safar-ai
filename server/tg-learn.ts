// Telegram bot ichidagi o'qish: viktorina (quiz poll), kun so'zi, til tanlash, inline qidiruv va kunlik eslatma.
// So'zlar kasb lug'atidan (src/data/jobs-vocab.ts) olinadi — 6 til × 50 so'z, matnlar o'zimizniki.
import { db } from './db.ts';
import { JOB_FIELDS } from '../src/data/jobs-vocab.ts';
import { TARGETS, TARGET_ORDER, type TargetLang } from '../src/langs/index.ts';
import type { DayCard } from './wordcard.ts';

export interface Word { lang: TargetLang; t: string; r?: string; uz: string; field: string }

const pools = new Map<TargetLang, Word[]>();
export function wordPool(lang: TargetLang): Word[] {
  let p = pools.get(lang);
  if (!p) {
    p = JOB_FIELDS.flatMap((f) => f.words[lang].map(([t, r], i) => ({ lang, t, r, uz: f.uz[i], field: f.title })));
    pools.set(lang, p);
  }
  return p;
}

export const isLang = (x: string): x is TargetLang => (TARGET_ORDER as string[]).includes(x);
export const flagOf = (l: TargetLang) => TARGETS[l].flag;
export const nameOf = (l: TargetLang) => TARGETS[l].name;
const show = (w: Word) => (w.r ? `${w.t} (${w.r})` : w.t);

/** Toshkent vaqti bo'yicha kun (YYYY-MM-DD) va soat. */
export function tashkent(now = Date.now()): { day: string; hour: number } {
  const d = new Date(now + 5 * 3600_000);
  return { day: d.toISOString().slice(0, 10), hour: d.getUTCHours() };
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Kun so'zi — har kuni hamma uchun bir xil (til bo'yicha). */
export function dayWord(lang: TargetLang, day = tashkent().day): Word {
  const p = wordPool(lang);
  return p[hash(`${lang}:${day}`) % p.length];
}

export function dayWordText(lang: TargetLang, day?: string): string {
  const w = dayWord(lang, day);
  return [
    `☀️ <b>Kun so'zi</b> · ${flagOf(lang)} ${nameOf(lang)}`,
    '',
    `<b>${esc(show(w))}</b>`,
    `— ${esc(w.uz)}`,
    '',
    `<i>Soha: ${esc(w.field)}. Bugun shu so'zni 3 marta ishlating — esda qoladi.</i>`,
  ].join('\n');
}

/** Kun so'zining rasm-kartasi (wordcard.ts): rang va joylashuv har kuni almashadi. */
export function dayCard(lang: TargetLang, day = tashkent().day): DayCard {
  const w = dayWord(lang, day);
  const font = lang === 'ja' ? 'CardJ' : lang === 'ru' ? 'CardR' : undefined;
  return { key: `${lang}:${day}`, n: Math.floor(Date.parse(day) / 86_400_000) + TARGET_ORDER.indexOf(lang), word: { w: w.t, r: w.r, m: w.uz, tag: `Soha: ${w.field}`, font } };
}

export interface Quiz { question: string; options: string[]; correct: number; explanation: string; word: Word }

/** 4 variantli viktorina: so'z → o'zbekcha ma'nosi (ba'zan teskari). */
export function makeQuiz(lang: TargetLang, rnd: () => number = Math.random): Quiz {
  const p = wordPool(lang);
  const w = p[Math.floor(rnd() * p.length)];
  const reverse = rnd() < 0.35;
  const others = p.filter((x) => (reverse ? x.t !== w.t : x.uz !== w.uz));
  const picks: Word[] = [];
  while (picks.length < 3 && others.length) picks.push(others.splice(Math.floor(rnd() * others.length), 1)[0]);
  const all = [w, ...picks].map((x) => (reverse ? show(x) : x.uz).slice(0, 100));
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  const answer = (reverse ? show(w) : w.uz).slice(0, 100);
  return {
    question: reverse ? `${flagOf(lang)} «${w.uz}» — ${nameOf(lang).toLowerCase()}da qanday?` : `${flagOf(lang)} «${show(w)}» — o'zbekcha nima?`,
    options: all,
    correct: all.indexOf(answer),
    explanation: `${show(w)} — ${w.uz}`.slice(0, 200),
    word: w,
  };
}

/** Inline qidiruv: istalgan tilda yoki o'zbekcha yozilgan so'z bo'yicha. */
export function searchWords(q: string, limit = 20): Word[] {
  const s = q.trim().toLowerCase();
  if (s.length < 2) return [];
  const out: Word[] = [];
  for (const l of TARGET_ORDER) for (const w of wordPool(l)) {
    if (w.t.toLowerCase().includes(s) || w.uz.toLowerCase().includes(s) || (w.r ?? '').toLowerCase().includes(s)) out.push(w);
    if (out.length >= limit) return out;
  }
  return out;
}

export const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------- saqlash ----------
const ready = new WeakSet<object>();
function table() {
  const d0 = db();
  if (ready.has(d0)) return d0;
  d0.exec(`CREATE TABLE IF NOT EXISTS tg_learn (
    chat TEXT PRIMARY KEY, lang TEXT NOT NULL DEFAULT 'de', daily INTEGER NOT NULL DEFAULT 1,
    last_am TEXT, last_pm TEXT, ok INTEGER NOT NULL DEFAULT 0, total INTEGER NOT NULL DEFAULT 0,
    blocked INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL)`);
  ready.add(d0);
  return d0;
}

export interface Learner { chat: string; lang: TargetLang; daily: boolean; ok: number; total: number }

export function learner(chat: string): Learner {
  const d = table();
  d.prepare('INSERT OR IGNORE INTO tg_learn (chat, created_at) VALUES (?, ?)').run(chat, Date.now());
  d.prepare('UPDATE tg_learn SET blocked = 0 WHERE chat = ? AND blocked = 1').run(chat);
  const r = d.prepare('SELECT lang, daily, ok, total FROM tg_learn WHERE chat = ?').get(chat) as { lang: string; daily: number; ok: number; total: number };
  return { chat, lang: isLang(r.lang) ? r.lang : 'de', daily: !!r.daily, ok: r.ok, total: r.total };
}
export const setLang = (chat: string, lang: TargetLang) => { learner(chat); table().prepare('UPDATE tg_learn SET lang = ? WHERE chat = ?').run(lang, chat); };
export const setDaily = (chat: string, on: boolean) => { learner(chat); table().prepare('UPDATE tg_learn SET daily = ? WHERE chat = ?').run(on ? 1 : 0, chat); };
/** Kunlik eslatma yoqilganmi (botni hali ochmagan yoki bloklagan odamda — yo'q). */
export const dailyOn = (chat: string) => !!table().prepare('SELECT 1 FROM tg_learn WHERE chat = ? AND daily = 1 AND blocked = 0').get(chat);
export const markBlocked = (chat: string) => table().prepare('UPDATE tg_learn SET blocked = 1 WHERE chat = ?').run(chat);
export function score(chat: string, ok: boolean): { ok: number; total: number } {
  learner(chat);
  table().prepare('UPDATE tg_learn SET total = total + 1, ok = ok + ? WHERE chat = ?').run(ok ? 1 : 0, chat);
  const r = table().prepare('SELECT ok, total FROM tg_learn WHERE chat = ?').get(chat) as { ok: number; total: number };
  return r;
}

/** Kunlik eslatma navbati: ertalab 10:00 dan kun so'zi, kechqurun 19:00 dan viktorina (har biri kuniga bir marta). */
export function dueReminders(slot: 'am' | 'pm', day: string, limit = 200): { chat: string; lang: TargetLang }[] {
  const col = slot === 'am' ? 'last_am' : 'last_pm';
  const rows = table().prepare(`SELECT chat, lang FROM tg_learn WHERE daily = 1 AND blocked = 0 AND (${col} IS NULL OR ${col} <> ?) LIMIT ?`).all(day, limit) as { chat: string; lang: string }[];
  return rows.map((r) => ({ chat: r.chat, lang: isLang(r.lang) ? r.lang : 'de' }));
}
export const markReminded = (chat: string, slot: 'am' | 'pm', day: string) =>
  table().prepare(`UPDATE tg_learn SET ${slot === 'am' ? 'last_am' : 'last_pm'} = ? WHERE chat = ?`).run(day, chat);

/** Til tanlash tugmalari (2 ustun), tanlangani ✓ bilan. */
export function langKb(current: TargetLang) {
  const btn = (l: TargetLang) => ({ text: `${l === current ? '✓ ' : ''}${flagOf(l)} ${nameOf(l)}`, callback_data: `lang:${l}` });
  const rows = [];
  for (let i = 0; i < TARGET_ORDER.length; i += 2) rows.push(TARGET_ORDER.slice(i, i + 2).map(btn));
  return { inline_keyboard: rows };
}
