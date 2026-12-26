import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';

describe('award badge (temporary, until the client photo arrives)', () => {
  it('home shows the badge instead of the empty photo', () => {
    const idx = readFileSync('src/pages/index.astro', 'utf8');
    expect(idx).toContain('<AwardBadge />');
    expect(idx).not.toContain('photos.aretsForetagare');
  });
  it('badge is a labelled graphic with the award name and no invented year', () => {
    expect(existsSync('src/components/AwardBadge.astro')).toBe(true);
    const c = readFileSync('src/components/AwardBadge.astro', 'utf8');
    expect(c).toMatch(/role="img" aria-label="Utmärkelsen Årets Företagare i Nordmaling"/);
    expect(c).not.toMatch(/\b(19|20)\d\d\b/);
  });
});
