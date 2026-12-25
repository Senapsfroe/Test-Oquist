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
    expect((comp.match(/\[-?\d+, -?\d+\]/g) || []).length).toBeGreaterThanOrEqual(5);
  });
});
