import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
const css = readFileSync('src/styles/global.css', 'utf8');

describe('marquee stays smooth while scrolling', () => {
  it('does not use mask-image (repaints every frame in WebKit)', () => {
    expect(css).not.toMatch(/\.marquee[^{]*\{[^}]*mask-image/);
  });
  it('fades the edges with overlay pseudo-elements instead', () => {
    expect(css).toMatch(/\.js-motion \.marquee\.is-ready::before, \.js-motion \.marquee\.is-ready::after \{/);
  });
  it('promotes the moving strip to its own layer', () => {
    expect(css).toMatch(/\.js-motion \.marquee\.is-ready ul \{[^}]*will-change: transform/);
  });
  it('does not pause when the pointer merely passes over it while scrolling', () => {
    expect(css).not.toMatch(/\.marquee:hover ul/);
  });
  it('pauses on keyboard focus with enough specificity to win over the animation shorthand', () => {
    expect(css).toMatch(/\.js-motion \.marquee\.is-ready:focus-within ul \{ animation-play-state: paused; \}/);
  });
});
