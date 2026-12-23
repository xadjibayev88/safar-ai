// Seriya eslatmalari (Telegram). Alohida navbat yo'q: botning mavjud kunlik eslatmasi (tg-learn.ts, 19:00) ishlatiladi.
// Kechqurun seriyasi tirik va bugun hali dars qilmagan odamga viktorina taklifi o'rniga seriya haqida bitta xabar boradi.
// O'chirish: /daily, xabardagi tugma yoki ilovadagi Profil → «Seriya eslatmasi» — uchalasi bitta sozlama.
import { db } from './db.ts';
import { ensureFriends, friendDone, friendList, learnerOf } from './friends.ts';
import { firstName, helpText, saverText } from './saver.ts';
import { dailyOn, setDaily } from './tg-learn.ts';

const TZ_MS = 5 * 3600_000;
const D = 86_400_000;

let ready: unknown = null;
function ensure() {
  if (ready === db()) return;
  db().exec(`CREATE TABLE IF NOT EXISTS friend_tells (user_id TEXT PRIMARY KEY, at INTEGER NOT NULL)`);
  ready = db();
}

const chatOf = (userId: string) => (db().prepare("SELECT subject FROM identities WHERE provider = 'telegram' AND user_id = ? LIMIT 1").get(userId) as { subject: string } | undefined)?.subject;
const userOfChat = (chat: string) => (db().prepare("SELECT user_id AS id FROM identities WHERE provider = 'telegram' AND subject = ?").get(chat) as { id: string } | undefined)?.id;

/** Ilova sozlamasi uchun: Telegram ulanganmi va eslatma yoqilganmi. */
export function reminderState(userId: string): { linked: boolean; on: boolean } {
  const chat = chatOf(userId);
  return { linked: !!chat, on: !!chat && dailyOn(chat) };
}
export function setReminders(userId: string, on: boolean) {
  const chat = chatOf(userId);
  if (chat) setDaily(chat, on);
}
/** Xabar olishga rozi bo'lgan odamning Telegram chati (bo'lmasa null). */
export function reachable(userId: string): string | null {
  const chat = chatOf(userId);
  return chat && dailyOn(chat) ? chat : null;
}

/** Shu chat egasining seriyasi bugun davom etmagan bo'lsa — eslatma matni, aks holda null. */
export function saverFor(chat: string, now = Date.now()): string | null {
  const uid = userOfChat(chat);
  if (!uid) return null;
  const me = learnerOf(uid, now);
  if (me.today || me.streak < 1) return null;
  return saverText({ uid, first: firstName(me.name), streak: me.streak, day: Math.floor((now + TZ_MS) / D), mascot: 'Safar', friend: friendDone(uid, now) });
}

export interface FriendTell { chat: string; userId: string; text: string }
/** Bugun dars qilgan odamga — do'stining soyaboni tugagan bo'lsa. Bir odamga ko'pi bilan 3 kunda bir marta. */
export function dueFriendHelp(now = Date.now(), limit = 200): FriendTell[] {
  ensure();
  const hour = new Date(now + TZ_MS).getUTCHours();
  if (hour < 19 || hour >= 22) return [];
  const rows = ensureFriends().prepare(`SELECT DISTINCT i.user_id AS uid, i.subject AS chat FROM identities i
      JOIN friends f ON f.a = i.user_id OR f.b = i.user_id
      LEFT JOIN friend_tells t ON t.user_id = i.user_id
      WHERE i.provider = 'telegram' AND COALESCE(t.at, 0) < ? LIMIT ?`).all(now - 3 * D, limit) as { uid: string; chat: string }[];
  const out: FriendTell[] = [];
  for (const r of rows) {
    if (!dailyOn(r.chat)) continue;
    const me = learnerOf(r.uid, now);
    if (!me.today) continue;
    const f = friendList(r.uid, now).friends.find((x) => x.needsHelp && !x.gifted && x.streak >= 3);
    if (f) out.push({ chat: r.chat, userId: r.uid, text: helpText(firstName(me.name), f.name || "Do'stingiz", f.streak) });
  }
  return out;
}
export function markTold(userId: string, now = Date.now()) {
  ensure();
  db().prepare('INSERT INTO friend_tells (user_id, at) VALUES (?, ?) ON CONFLICT(user_id) DO UPDATE SET at = excluded.at').run(userId, now);
}
