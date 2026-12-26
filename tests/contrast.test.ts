import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { wcagContrast } from 'culori';

const tokens = readFileSync('src/styles/tokens.css', 'utf8');
const tok = (name: string) => tokens.match(new RegExp(`--${name}: ([^;]+);`))![1];

describe('old-site red accent keeps AA contrast on the dark background', () => {
  it('accent fill is the old site red #C53928', () => {
    expect(tok('yellow')).toBe('#c53928');
  });
  it('white text on the red buttons ≥ 4.5', () => {
    expect(wcagContrast('#ffffff', tok('yellow'))).toBeGreaterThanOrEqual(4.5);
  });
  it('red accent text on graphite ≥ 4.5', () => {
    expect(wcagContrast(tok('accent-text'), tok('graphite'))).toBeGreaterThanOrEqual(4.5);
    expect(wcagContrast(tok('accent-text'), tok('graphite-2'))).toBeGreaterThanOrEqual(4.5);
  });
  it('button text is not dark ink on red', () => {
    const css = readFileSync('src/styles/global.css', 'utf8');
    expect(css).toMatch(/\.btn \{[^}]*color: var\(--on-accent\)/);
  });
});
