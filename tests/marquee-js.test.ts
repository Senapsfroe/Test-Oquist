import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { marqueeStep, MARQUEE_SPEED } from '../src/scripts/motion';
const css = readFileSync('src/styles/global.css', 'utf8');

describe('script-driven marquee', () => {
  it('moves left at the base speed when not scrolling', () => {
    expect(marqueeStep(0, 0.1, 0, 1000)).toBeCloseTo(-MARQUEE_SPEED * 0.1);
  });
  it('speeds up while scrolling down', () => {
    expect(marqueeStep(0, 0.1, 400, 1000)).toBeLessThan(marqueeStep(0, 0.1, 0, 1000));
  });
  it('wraps seamlessly within one half of the doubled strip', () => {
    const x = marqueeStep(-995, 0.1, 0, 1000);
    expect(x).toBeLessThanOrEqual(0);
    expect(x).toBeGreaterThan(-1000);
  });
  it('wraps the other way when scrolling up hard', () => {
    const x = marqueeStep(-2, 0.1, -3000, 1000);
    expect(x).toBeLessThanOrEqual(0);
    expect(x).toBeGreaterThan(-1000);
  });
  it('no longer relies on a CSS keyframe animation for the strip', () => {
    expect(css).not.toMatch(/\.marquee[^{]*ul \{[^}]*animation: marquee/);
  });
});
