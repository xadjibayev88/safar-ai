// Safar AI'dagi «Safar» yordamchi (umumiy Ziyo maskoti, ilovada nomi «Safar» — egasi 2026-12-18): ekran burchagidagi maskot → AI ustoz, ish suhbati, tarjima va bugungi reja.
// Maskot va karta umumiy modul — src/shared/ziyo (Xojibayev Islomjon ilovalarining yagona maskoti).
import { ZiyoCard, type ZiyoSfx } from '../shared/ziyo/ZiyoCard';
import { handTutor } from '../engine/tutor-handoff';
import { playSfx } from '../engine/audio';
import { useStore } from '../state/store';
import { targetMeta } from '../langs';
import { Ic } from './Icons';

export function SafarAssistant({ hidden }: { hidden?: boolean }) {
  const { state } = useStore();
  const lang = targetMeta();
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
      placeholder="Safar'ga yozing…"
      sfx={sfx}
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
          api.close();
          if (location.hash !== '#/learn') location.hash = '#/learn';
          window.setTimeout(() => document.querySelector('.plan-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 260);
        }
      }}
      onSubmit={(text, api) => {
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
