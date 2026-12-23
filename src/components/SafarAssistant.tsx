// Safar AI'dagi «Safar» yordamchi (umumiy Ziyo maskoti, ilovada nomi «Safar» — egasi 2026-12-18): ekran burchagidagi maskot → AI ustoz, ish suhbati, tarjima va bugungi reja.
// Aql va xotira (egasi 2026-12-18): yozilgan har qanday savolga karta ichida javob beradi (/api/tutor, «assistant» sahnasi).
// Suhbat qurilmada saqlanadi va har savolda tarix bo'lib boradi; Ustozning uzoq muddatli xotirasi ham kontekstga qo'shiladi.
// Maskot va karta umumiy modul — src/shared/ziyo (Xojibayev Islomjon ilovalarining yagona maskoti).
import { ZiyoCard, type ZiyoApi, type ZiyoAsk, type ZiyoSfx } from '../shared/ziyo/ZiyoCard';
import { handTutor } from '../engine/tutor-handoff';
import { askTutor, learnerContext, parseRich, TutorError } from '../engine/tutor';
import { loadPrefs } from '../engine/voice/prefs';
import { playSfx } from '../engine/audio';
import { useStore } from '../state/store';
import { targetMeta } from '../langs';
import { Ic } from './Icons';

export function SafarAssistant({ hidden }: { hidden?: boolean }) {
  const { state } = useStore();
  const lang = targetMeta();
  const ask: ZiyoAsk = async (q, history, onDelta, signal) => {
    try {
      await askTutor(
        {
          scenario: 'assistant',
          message: q,
          history: history.map((t) => ({ role: t.role === 'user' ? ('user' as const) : ('tutor' as const), text: t.text })),
          context: learnerContext(state),
          lang: loadPrefs().lang,
        },
        onDelta,
        signal,
      );
    } catch (e) {
      if (e instanceof TutorError && e.code === 'ai_consent_required') {
        window.dispatchEvent(new CustomEvent('ai-consent-needed'));
        throw new Error('Javob berishim uchun AI’dan foydalanishga rozilik kerak. Ochilgan oynada ruxsat bering va savolni qayta yuboring.');
      }
      throw e;
    }
  };
  const go = (fn: () => void) => (api: ZiyoApi) => {
    api.close();
    fn();
  };
  const openPlan = () => {
    if (location.hash !== '#/learn') location.hash = '#/learn';
    window.setTimeout(() => document.querySelector('.trip-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 260);
  };
  const sfx = (k: ZiyoSfx) => {
    if (k === 'open') playSfx('pop', state.settings.sound);
    else if (k === 'tap') playSfx('tap', state.settings.sound);
    else if (k === 'error') playSfx('wrong', state.settings.sound);
  };
  return (
    <ZiyoCard
      name="Safar"
      variant="safar"
      theme="zy-theme-safar"
      storageKey="safar.ziyo"
      hidden={hidden}
      tagline={`${lang.name} bo'yicha yordamchingiz`}
      cta="Boshladik"
      question="Bugun nima qilamiz?"
      placeholder="Safar'dan istalgan narsani so'rang…"
      sfx={sfx}
      ask={ask}
      actions={{
        speak: { label: 'Gapirib mashq qilish', run: go(() => handTutor({ mode: 'voice' })) },
        interview: { label: 'Ish suhbati mashqi', run: go(() => handTutor({ mode: 'text', scenario: 'interview' })) },
        plan: { label: 'Bugungi reja', run: go(openPlan) },
        tutor: { label: 'Ustoz bilan dars', run: go(() => handTutor({ mode: 'text', scenario: 'free' })) },
      }}
      renderText={(t) =>
        parseRich(t).map((s, i) =>
          s.kind === 'fr' ? (
            <span key={i} className="zy-fr">
              {s.text}
            </span>
          ) : s.kind === 'bold' ? (
            <b key={i}>{s.text}</b>
          ) : (
            <span key={i}>{s.text}</span>
          ),
        )
      }
      chips={[
        { id: 'speak', label: 'Gapirib mashq qilay', icon: <Ic name="mic" size={16} /> },
        { id: 'interview', label: 'Ish suhbatiga tayyorlanay', icon: <Ic name="target" size={16} /> },
        { id: 'translate', label: 'Iborani tarjima qil', icon: <Ic name="globe" size={16} /> },
        { id: 'plan', label: 'Bugungi rejam', icon: <Ic name="calendar" size={16} /> },
      ]}
      onChip={(id, api) => {
        if (id === 'speak') {
          api.close();
          handTutor({ mode: 'voice' });
        } else if (id === 'interview') {
          api.close();
          handTutor({ mode: 'text', scenario: 'interview' });
        } else if (id === 'translate') {
          api.say(`Iborani yozing — ${lang.name.replace(' tili', 'cha').toLowerCase()}ga o'girib, talaffuzini ham aytaman.`);
          api.setText('Tarjima qil: ');
          api.focus();
        } else if (id === 'plan') {
          go(openPlan)(api);
        }
      }}
      onSubmit={(text, api) => {
        // «ask» berilgani uchun yozilgan savollar karta ichida javob oladi; bu faqat zaxira yo'l.
        api.close();
        handTutor({ mode: 'text', scenario: 'free', text });
      }}
      onMic={(api) => {
        api.close();
        handTutor({ mode: 'voice' });
      }}
    />
  );
}
