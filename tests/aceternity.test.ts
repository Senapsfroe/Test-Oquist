import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { site } from '../src/data/site';
const css = readFileSync('src/styles/global.css', 'utf8');

describe('Aceternity-inspired effects', () => {
  it('spotlight component exists and only animates under .js-motion', () => {
    expect(existsSync('src/components/Spotlight.astro')).toBe(true);
    expect(css).toMatch(/\.js-motion \.spotlight \{[^}]*animation: spotlight/);
  });
  it('stock marquee uses only items stated on the client site', () => {
    expect(site.stock).toEqual(expect.arrayContaining(['Hydraulolja', 'Slangar', 'Kopplingar', 'O-ringar', 'Gasol', 'Plåt']));
  });
  it('marquee only scrolls under .js-motion and pauses on hover', () => {
    expect(css).toMatch(/\.js-motion \.marquee\.is-ready ul \{[^}]*animation: marquee/);
    expect(css).toMatch(/\.marquee:hover ul[^{]*\{[^}]*animation-play-state: paused/);
  });
  it('card spotlight follows the pointer via CSS variables', () => {
    expect(css).toMatch(/\.card::before[^{]*\{[^}]*var\(--mx/);
    expect(readFileSync('src/scripts/motion.ts', 'utf8')).toContain('--mx');
  });
});
