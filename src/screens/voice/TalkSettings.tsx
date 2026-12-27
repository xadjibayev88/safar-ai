// Suhbat ichidagi sozlamalar: xarakter, mavzu, ovoz, jonli rejim va gapirish usuli — suhbatni to'xtatmasdan almashadi.
import type { ReactNode } from 'react';
import { Seg } from '../../components/ui';
import { Ic } from '../../components/Icons';
import { Art3D } from '../../nx/Art3D';
import { RangeValue } from '../../components/Micro';
import { CHARACTERS, ROLES, type CharacterId, type RoleId } from '../../data/characters';
import type { VoiceConfig } from '../../engine/voice/call';
import type { VoicePrefs } from '../../engine/voice/prefs';
import { MIN_VOLUME } from '../../engine/voice/volume';
import { percent } from './VolumeKey';

/** Jonli rejimning hozirgi holati: ishlaydi, Super kerak yoki server tayyor emas. */
export type LiveState = 'ready' | 'locked' | 'out' | 'off';
export const liveStateOf = (c: VoiceConfig | null): LiveState =>
  !c ? 'off' : c.live ? (!c.premium && (c.liveMinutes ?? 1) < 1 ? 'out' : 'ready') : c.premium === false ? 'locked' : 'off';
export const LIVE_HINT: Record<LiveState, string> = {
  ready: 'Kutmasdan, tirik ovozda',
  locked: 'Super obuna bilan ochiladi',
  out: 'Bugungi jonli daqiqalar tugadi',
  off: 'Hozircha mavjud emas — oddiy rejim ishlaydi',
};

/** Bosh kartadagi ixcham yoqish-o'chirish: holati doim ko'rinib turadi. */
export function LivePill({ state, on, onChange, onLocked }: { state: LiveState; on: boolean; onChange: (v: boolean) => void; onLocked: () => void }) {
  const active = on && state === 'ready';
  return (
    <button type="button" role="switch" aria-checked={active} aria-label={`Jonli rejim: ${LIVE_HINT[state]}`} className={`tk-pill ${active ? 'on' : ''}`} disabled={state === 'off'}
      onClick={() => (state === 'ready' ? onChange(!on) : onLocked())}>
      <Ic name={state === 'locked' ? 'lock' : 'bolt'} size={18} /> <b>Jonli</b> <span className={`sw ${active ? 'on' : ''}`} aria-hidden="true" />
    </button>
  );
}

/** Suhbat sozlamalaridagi yoqish-o'chirish qatori. */
export function LiveRow({ state, on, onChange, onLocked }: { state: LiveState; on: boolean; onChange: (v: boolean) => void; onLocked: () => void }) {
  const active = on && state === 'ready';
  return (
    <button type="button" role="switch" aria-checked={active} className={`tk-live ${active ? 'on' : ''} is-${state}`} disabled={state === 'off'}
      onClick={() => (state === 'ready' ? onChange(!on) : onLocked())}>
      <span className="tk-live-ic"><Ic name={state === 'locked' ? 'lock' : 'bolt'} size={20} /></span>
      <span className="tk-live-t"><b>Jonli rejim</b><small>{LIVE_HINT[state]}</small></span>
      <span className={`sw ${active ? 'on' : ''}`} aria-hidden="true" />
    </button>
  );
}

const Block = ({ title, children }: { title: string; children: ReactNode }) => <section className="tk-set"><h4>{title}</h4>{children}</section>;

export function TalkSettings({ prefs, config, live, liveState, onPrefs, onCharacter, onLive, onLocked, onHub, onClose }: {
  prefs: VoicePrefs; config: VoiceConfig; live: boolean; liveState: LiveState;
  onPrefs: (p: Partial<VoicePrefs>) => void; onCharacter: (id: CharacterId) => void; onLive: (v: boolean) => void; onLocked: () => void; onHub?: () => void; onClose: () => void;
}) {
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="sheet tk-sheet" role="dialog" aria-label="Suhbat sozlamalari" onClick={(e) => e.stopPropagation()}>
        <div className="tk-sheet-h">
          <h3>Suhbat sozlamalari</h3>
          <Art3D kind="gears" size={72} className="in-h" />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Yopish"><Ic name="close" size={18} /></button>
        </div>
        <LiveRow state={liveState} on={live} onChange={onLive} onLocked={onLocked} />
        <Block title="Ovoz balandligi">
          <RangeValue min={MIN_VOLUME} max={1} step={0.05} value={prefs.volume} format={percent} ariaLabel="Ovoz balandligi" onChange={(volume) => onPrefs({ volume })} />
          <small className="tk-hint">Suhbat paytida telefon tugmasi ovozni pasaytirmasa, shu yerdan sozlang.</small>
        </Block>
        <Block title="Xarakter">
          <div className="tk-people">
            {CHARACTERS.map((c) => (
              <button key={c.id} type="button" className={c.id === prefs.character ? 'on' : ''} aria-pressed={c.id === prefs.character} onClick={() => onCharacter(c.id)}>
                <span><Ic name={c.icon} size={20} /></span><b>{c.name}</b><small>{c.tagline}</small>
              </button>
            ))}
          </div>
        </Block>
        <Block title="Mavzu">
          <div className="tk-chips">
            {ROLES.filter((r) => r.id !== 'custom' || prefs.customRole.trim()).map((r) => (
              <button key={r.id} type="button" className={r.id === prefs.role ? 'on' : ''} aria-pressed={r.id === prefs.role} onClick={() => onPrefs({ role: r.id as RoleId })}><span><Ic name={r.icon} size={18} /></span> {r.title}</button>
            ))}
          </div>
        </Block>
        {config.voices.length > 1 && (
          <Block title="Ovoz">
            <div className="tk-chips">
              {config.voices.map((v) => (
                <button key={v.id || 'auto'} type="button" className={v.id === prefs.voiceId ? 'on' : ''} aria-pressed={v.id === prefs.voiceId} onClick={() => onPrefs({ voiceId: v.id })}>{v.name}</button>
              ))}
            </div>
          </Block>
        )}
        <Block title="Gapirish usuli">
          <Seg at={prefs.inputMode === 'ptt' ? 0 : 1}>
            <button type="button" className={prefs.inputMode === 'ptt' ? 'on' : ''} onClick={() => onPrefs({ inputMode: 'ptt' })}>Tugma bilan</button>
            <button type="button" className={prefs.inputMode === 'handsfree' ? 'on' : ''} onClick={() => onPrefs({ inputMode: 'handsfree' })}>Qo'lsiz</button>
          </Seg>
          <small className="tk-hint">{prefs.inputMode === 'ptt' ? 'Tugmani bosib turing yoki bir marta bosing — Ustoz tinglaydi.' : 'Hech narsa bosmasdan gapirasiz. Shovqinli joyda «Tugma bilan» qulayroq.'}</small>
        </Block>
        {!live && (
          <Block title="Gapirish tezligi">
            <RangeValue min={0.75} max={1.2} step={0.05} value={prefs.rate} ariaLabel="Gapirish tezligi" onChange={(v) => onPrefs({ rate: v })} />
          </Block>
        )}
        <div className="tk-toggles">
          <button type="button" role="switch" aria-checked={prefs.subtitles} onClick={() => onPrefs({ subtitles: !prefs.subtitles })}><b>Subtitrlar</b><span className={`sw ${prefs.subtitles ? 'on' : ''}`} aria-hidden="true" /></button>
        </div>
        {onHub && <button type="button" className="btn btn-ghost tk-hub" onClick={onHub}><Ic name="chat" size={18} /> Ustoz sahifasi: matnli suhbat, tarix va xotira</button>}
      </div>
    </div>
  );
}
