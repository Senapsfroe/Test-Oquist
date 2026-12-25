import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
const css = readFileSync('src/styles/global.css', 'utf8');
const comp = readFileSync('src/components/WeldSeam.astro', 'utf8');

describe('weld flame', () => {
  it('starts when the seam is visible (.is-lit), not on page load', () => {
    expect(css).toContain('.is-lit .weld__arc');
    expect(css).not.toMatch(/\.js-motion \.weld__base/);
  });
  it('does not rely on offset-path (unsupported on SVG in Safari)', () => {
    expect(css).not.toContain('offset-path');
  });
  it('has a visible flame with sparks', () => {
    expect(comp).toContain('weld__arc');
    expect((comp.match(/\[-?\d+, -?\d+, \d+, \d+\]/g) || []).length).toBeGreaterThanOrEqual(12);
  });
});

describe('weld flame smoothness', () => {
  it('flicker does not run on the travelling element itself (it made the flame stutter)', () => {
    const rule = css.match(/\.is-lit \.weld__arc \{[^}]*\}/)?.[0] ?? '';
    expect(rule).toContain('weld-travel');
    expect(rule).not.toContain('weld-flicker');
    expect(css).toMatch(/\.is-lit \.weld__arc::after \{[^}]*weld-flicker/);
  });
});

describe('weld sparks', () => {
  it('sparks fall with gravity and glow', () => {
    const kf = css.slice(css.indexOf('@keyframes weld-spark'), css.indexOf('@keyframes weld-spark') + 300);
    expect(kf).toContain('calc(var(--dy) +');
    expect(css).toMatch(/\.weld__arc i \{[^}]*box-shadow/);
  });
});
