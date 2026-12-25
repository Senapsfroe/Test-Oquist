import { describe, it, expect } from 'vitest';
import { validateOffert } from '../src/worker/validate';

const ok = { namn: 'Anna', epost: 'anna@exempel.se', meddelande: 'Läckande cylinder', foretag_webb: '' };

describe('validateOffert', () => {
  it('rejects empty name', () => {
    const r = validateOffert({ ...ok, namn: '  ' });
    expect(r.ok).toBe(false);
  });
  it('rejects invalid email', () => {
    const r = validateOffert({ ...ok, epost: 'abc' });
    expect(r.ok).toBe(false);
  });
  it('rejects filled honeypot', () => {
    const r = validateOffert({ ...ok, foretag_webb: 'http://spam' });
    expect(r.ok).toBe(false);
  });
  it('rejects empty message', () => {
    expect(validateOffert({ ...ok, meddelande: '' }).ok).toBe(false);
  });
  it('accepts valid data', () => {
    const r = validateOffert(ok);
    expect(r.ok).toBe(true);
  });
});
