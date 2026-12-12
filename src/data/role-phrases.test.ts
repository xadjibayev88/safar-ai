import { describe, expect, it } from 'vitest';
import { ROLE_PHRASES } from './role-phrases';
import { ROLES } from './characters';
import { SCENARIOS } from '../engine/tutor';
import { TARGET_ORDER } from '../langs';

describe('Ustoz rollari har tilda', () => {
  it("har bir til uchun barcha iboralar to'liq", () => {
    for (const lang of TARGET_ORDER) {
      const r = ROLE_PHRASES[lang];
      for (const [k, v] of Object.entries(r)) {
        if (typeof v === 'string') expect(v.trim(), `${lang}.${k}`).not.toBe('');
        else if (Array.isArray(v)) expect(v.length, `${lang}.${k}`).toBeGreaterThan(0);
        else expect(v.t.trim() && v.uz.trim(), `${lang}.${k}`).toBeTruthy();
      }
    }
  });

  it("standart (nemis) tilida fransuzcha va mushuk qoldig'i yo'q", () => {
    for (const role of ROLES) {
      const all = [role.title, role.greet('Ali'), role.voiceGreet('Ali'), ...role.suggestions].join(' ');
      expect(all, role.id).not.toMatch(/Parij|fransuz|mushuk|Bonjour|Salut/i);
    }
    expect(ROLES.find((r) => r.id === 'free')!.greet('Ali')).toContain('[fr]Hallo![/fr]');
    expect(ROLES.find((r) => r.id === 'cafe')!.title).toBe('Berlin kafesi');
    expect(ROLES.find((r) => r.id === 'exam')!.title).toBe('Goethe A1 mashqi');
  });

  it('matnli suhbat sahnalari ovozli rollar bilan bir xil', () => {
    for (const s of SCENARIOS) {
      const r = ROLES.find((x) => x.id === s.id)!;
      expect(s.greet('Ali')).toBe(r.greet('Ali'));
      expect(s.title).toBe(r.title);
    }
  });
});
