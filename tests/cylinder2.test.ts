import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { springStep, activeIndex, progressFor } from '../src/scripts/motion';
const css = readFileSync('src/styles/global.css', 'utf8');
const svg = readFileSync('src/components/Cylinder.astro', 'utf8');

describe('cylinder motion maths', () => {
  it('springStep moves a fraction towards the target (inertia)', () => {
    expect(springStep(0, 1, 0.2)).toBeCloseTo(0.2);
    expect(springStep(0.5, 0.5, 0.2)).toBe(0.5);
  });
  it('progressFor is 0 before the section, 1 after, clamped', () => {
    expect(progressFor(900, 1000, 800)).toBe(0);
    expect(progressFor(-2000, 1000, 800)).toBe(1);
    const mid = progressFor(-100, 1000, 800);
    expect(mid).toBeGreaterThan(0); expect(mid).toBeLessThan(1);
  });
  it('activeIndex maps progress to one of the services', () => {
    expect(activeIndex(0, 4)).toBe(0);
    expect(activeIndex(0.3, 4)).toBe(1);
    expect(activeIndex(0.99, 4)).toBe(3);
    expect(activeIndex(1, 4)).toBe(3);
  });
});

describe('cylinder details', () => {
  it('has a pressure gauge with a needle', () => {
    expect(svg).toContain('class="cyl__gauge"');
    expect(svg).toContain('class="cyl__needle"');
  });
  it('has two hoses with oil-flow overlays', () => {
    expect((svg.match(/class="cyl__hose /g) || []).length).toBe(2);
    expect((svg.match(/class="cyl__flow /g) || []).length).toBe(2);
  });
  it('rod, needle and mobile rod follow --cylp (no scroll-timeline)', () => {
    expect(css).toMatch(/\.cyl__rodgroup \{[^}]*var\(--cylp/);
    expect(css).toMatch(/\.cyl__needle \{[^}]*var\(--cylp/);
    expect(css).not.toContain('animation-timeline');
  });
  it('mobile gets a horizontal cylinder', () => {
    expect(existsSync('src/components/CylinderH.astro')).toBe(true);
    expect(css).toMatch(/\.cylinder-h \{/);
  });
  it('inactive services are dimmed only when motion is on', () => {
    expect(css).toMatch(/\.js-motion \.service:not\(\.is-active\) img \{[^}]*filter/);
  });
});
