import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { wcagContrast } from 'culori';
const tokens = readFileSync('src/styles/tokens.css', 'utf8');
const css = readFileSync('src/styles/global.css', 'utf8');
const tok = (name: string, scope = ':root') => {
  const block = tokens.slice(tokens.indexOf(scope + ' {'));
  return block.match(new RegExp(`--${name}: ([^;]+);`))![1].trim();
};

describe('lighter look (less dark and murky)', () => {
  it('page background is light', () => {
    expect(wcagContrast(tok('bg'), '#ffffff')).toBeLessThan(1.1);
    expect(css).toMatch(/body \{[^}]*background: var\(--bg\)/);
  });
  it('only hero and footer use the dark scope', () => {
    expect(css).toMatch(/\.hero, \.site-footer \{[^}]*--bg: var\(--graphite\)/);
  });
  it('text, muted text and accent text pass AA on the light background', () => {
    expect(wcagContrast(tok('fg'), tok('bg'))).toBeGreaterThanOrEqual(7);
    expect(wcagContrast(tok('fg-muted'), tok('bg'))).toBeGreaterThanOrEqual(4.5);
    expect(wcagContrast(tok('accent-text'), tok('bg'))).toBeGreaterThanOrEqual(4.5);
    expect(wcagContrast(tok('accent-text'), tok('surface'))).toBeGreaterThanOrEqual(4.5);
  });
});

describe('no dark-only grey in page markup', () => {
  it('pages and components do not use --muted (only valid on dark)', async () => {
    const { readdirSync } = await import('node:fs');
    const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]);
    for (const f of [...walk('src/pages'), ...walk('src/components')]) expect(readFileSync(f, 'utf8'), f).not.toContain('var(--muted)');
  });
});
