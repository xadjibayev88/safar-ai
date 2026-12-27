// Ustozning gapida o'rganilayotgan tildagi so'zlarni topadi (jonli rejimda matn belgisiz keladi). Kuchli belgi — shu tilga xos harf yoki
// tanish so'z; kuchsiz so'zlar («le», «un», «et») faqat kuchli so'z yonida shu tilniki deb olinadi: o'zbekcha «un», «et» rangga kirmaydi.
import { targetLang, type TargetLang } from '../../langs';

export type Marker = (words: readonly string[]) => boolean[];

type Rule = { letters?: RegExp; strong?: string; weak?: string; start?: RegExp };
const RULES: Record<TargetLang, Rule> = {
  ru: { letters: /[а-яё]/i },
  ja: { letters: /[\u3040-\u30ff\u3400-\u9fff]/ },
  de: {
    letters: /[äöüß]/i,
    strong: "hallo guten tag morgen abend danke bitte ja nein ich du er wir ihr mich mir dich dir sich bin bist ist sind seid war habe hast hat haben hatte kann kannst können möchte möchten muss müssen will wollen heiße heißt heißen komme kommst kommt kommen aus wohne wohnst wohnt wohnen arbeite arbeitest arbeitet arbeiten arbeit spreche sprichst spricht sprechen verstehe verstehen gehe gehen geht mache machen macht deutsch deutschland berlin herr frau wie was wo wann warum wer welche welcher viel viele sehr gut gute schlecht kein keine nicht auch noch schon heute gestern jetzt hier dort stunde stunden woche monat jahr jahre arzt krankenhaus wohnung vertrag gehalt chef kollege uhr entschuldigung tschüss auf wiedersehen willkommen name helfen hilfe brauche brauchen",
    weak: 'der die das den dem des ein eine einen einem einer und oder aber mit für von zu zum zur im in an am auf bei nach vor über es sie mein meine dein deine sein seine so da wenn dass als um seit bis',
  },
  en: {
    strong: "hello hi good morning evening thank thanks you please yes i'm i am is are was were my your his her our their what where when why who how which would like want need have has had can could should will do does did don't doesn't speak speaking understand work working job name from live lives go going help doctor hospital hour hours week month year today tomorrow yesterday here there very much many english london sorry excuse nice meet appointment contract salary manager",
    weak: 'a an the and or but with for of to in on at it this that he she we they me not no be i as if so by up',
  },
  pl: {
    letters: /[ąćęłńóśźż]/i,
    strong: "dzień dobry dobra dobrze cześć tak nie dziękuję proszę przepraszam jestem jesteś jest są mam masz mamy macie mieszkam mieszkasz pracuję praca pracy pracować mówię mówisz rozumiem chcę chcesz chciałbym chciałabym mogę możesz może musi muszę nazywam nazywasz imię nazwisko polsce polska polski polsku warszawa warszawie gdzie kiedy dlaczego jak kto co ile bardzo dzisiaj jutro wczoraj teraz tutaj godzina godziny tydzień lekarz szpital mieszkanie umowa pan pani pana widzenia witaj pomoc pomocy potrzebuję",
    weak: 'i w z na do od za po o u się to ten ta te mi mnie ci cię go ich że czy ale lub dla przy bez',
  },
  fr: {
    letters: /[àâæçéèêëîïôœùûÿ]/i,
    start: /^(?:j|l|d|m|t|s|n|c|qu|jusqu|lorsqu|aujourd)['’][a-zà-ÿœ]/i,
    strong: "bonjour bonsoir bonne salut merci pardon oui je suis sont nous vous elle elles ils mon ton mes tes notre votre avec pour sans dans chez voudrais voudrait veux veut peux peut pouvez avez avoir être aller vais vas allez fais fait faire prends prendre mange manger bois boire parle parler parlez habite travaille travailler appelle comment combien pourquoi quand quel quelle quoi est-ce qu'est-ce rendez-vous s'il aussi très bien mal petit petite grand grande beaucoup jamais toujours aujourd'hui demain hier matin soir jour semaine mois année homme femme enfant famille maison ville rue gare train avion billet hôtel chambre pain eau lait vin thé fromage poulet poisson addition monsieur madame mademoiselle français française France Paris au revoir bientôt voici",
    weak: 'le la les un une des du de et est à au aux en on tu il ce cet cette ces ne pas plus que qui sur sous par mais ou où me te se y son sa ses ma ta bon heure heures euro euros café croissant menu table',
  },
};

const clean = (w: string) => w.toLowerCase().replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');

export function marker(rule: Rule, known: Iterable<string> = []): Marker {
  const strong = new Set([...(rule.strong ?? '').toLowerCase().split(' '), ...known]), weak = new Set((rule.weak ?? '').split(' ').filter(Boolean));
  return (words) => {
    const bare = words.map(clean);
    const on = bare.map((w) => !!w && (!!rule.letters?.test(w) || !!rule.start?.test(w) || strong.has(w)));
    // Kuchsiz so'z qo'shnisi orqali bo'yaladi: chapdan o'ngga, keyin o'ngdan chapga. Gap tugagan joydan nariga o'tmaydi.
    const ends = (i: number) => /[.!?:;—–]["»”)]*$/.test(words[i]);
    for (let i = 1; i < on.length; i++) if (!on[i] && weak.has(bare[i]) && on[i - 1] && !ends(i - 1)) on[i] = true;
    for (let i = on.length - 2; i >= 0; i--) if (!on[i] && weak.has(bare[i]) && on[i + 1] && !ends(i)) on[i] = true;
    return on;
  };
}

/** Kursdagi so'zlar ham taniladi: «Kaffee», «Arbeitsvertrag»… Tarjimalarda uchraydigan (demak o'zbekcha ham bo'la oladigan) so'z olinmaydi. */
export function courseWords(course: readonly { lessons: readonly { words: readonly { fr: string; uz: string }[]; sentences: readonly { fr: string; uz: string }[] }[] }[]): Set<string> {
  const own = new Set<string>(), uz = new Set<string>();
  const add = (to: Set<string>, text: string) => { for (const w of text.split(/\s+/)) { const c = clean(w); if (c.length > 2) to.add(c); } };
  for (const u of course) for (const l of u.lessons) for (const x of [...l.words, ...l.sentences]) { add(own, x.fr); add(uz, x.uz); }
  for (const w of uz) own.delete(w);
  return own;
}

const made: Partial<Record<TargetLang, Marker>> = {};
/** O'rganilayotgan tildagi so'zlar (kurs tili almashsa, qoida ham almashadi). */
export const foreign = (words: readonly string[], lang: TargetLang = targetLang(), known?: () => Iterable<string>): boolean[] => (made[lang] ??= marker(RULES[lang], known?.()))(words);
