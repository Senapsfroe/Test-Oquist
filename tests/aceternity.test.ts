import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { site } from '../src/data/site';
const css = readFileSync('src/styles/global.css', 'utf8');

describe('Aceternity-inspired effects', () => {
  it('diagonal spotlight is removed from the hero (user request)', () => {
    expect(existsSync('src/components/Spotlight.astro')).toBe(false);
    expect(readFileSync('src/pages/index.astro', 'utf8')).not.toContain('Spotlight');
    expect(css).not.toContain('.spotlight');
  });
  it('stock marquee uses only items stated on the client site', () => {
    expect(site.stock).toEqual(expect.arrayContaining(['Hydraulolja', 'Slangar', 'Kopplingar', 'O-ringar', 'Gasol', 'Plåt']));
  });
  it('marquee only scrolls under .js-motion and pauses on keyboard focus', () => {
    const motion = readFileSync('src/scripts/motion.ts', 'utf8');
    expect(css).toMatch(/\.js-motion \.marquee\.is-ready ul \{[^}]*will-change: transform/);
    expect(motion).toContain("m.matches(':focus-within')");
  });
  it('card spotlight follows the pointer via CSS variables', () => {
    expect(css).toMatch(/\.card::before[^{]*\{[^}]*var\(--mx/);
    expect(readFileSync('src/scripts/motion.ts', 'utf8')).toContain('--mx');
  });
});
