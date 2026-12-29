import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
const base = readFileSync('src/layouts/Base.astro', 'utf8');
const css = readFileSync('src/styles/global.css', 'utf8');

describe('site opts out of forced dark mode', () => {
  it('declares a light-only colour scheme for the browser', () => {
    expect(base).toContain('<meta name="color-scheme" content="only light" />');
    expect(css).toMatch(/:root \{ color-scheme: only light; \}/);
  });
  it('tells the Dark Reader extension not to recolour the page', () => {
    expect(base).toContain('<meta name="darkreader-lock" />');
  });
});
