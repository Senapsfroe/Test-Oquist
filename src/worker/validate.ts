export interface Offert { namn: string; foretag: string; epost: string; telefon: string; tjanst: string; meddelande: string }
export type Result = { ok: true; data: Offert } | { ok: false; errors: string[] };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const clip = (v: unknown, n: number) => String(v ?? '').trim().slice(0, n);

export function validateOffert(f: Record<string, string>): Result {
  const errors: string[] = [];
  if (clip(f.foretag_webb, 200)) errors.push('Förfrågan kunde inte skickas.');
  const data: Offert = {
    namn: clip(f.namn, 120), foretag: clip(f.foretag, 120), epost: clip(f.epost, 200),
    telefon: clip(f.telefon, 40), tjanst: clip(f.tjanst, 80), meddelande: clip(f.meddelande, 5000),
  };
  if (!data.namn) errors.push('Fyll i ditt namn.');
  if (!EMAIL.test(data.epost)) errors.push('Fyll i en giltig e-postadress.');
  if (!data.meddelande) errors.push('Beskriv jobbet.');
  return errors.length ? { ok: false, errors } : { ok: true, data };
}
