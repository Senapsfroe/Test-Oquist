import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { springStep, stickyProgress, nearestIndex } from '../src/scripts/motion';
const css = readFileSync('src/styles/global.css', 'utf8');
const svg = readFileSync('src/components/Cylinder.astro', 'utf8');

describe('cylinder motion maths', () => {
  it('springStep moves a fraction towards the target (inertia)', () => {
    expect(springStep(0, 1, 0.2)).toBeCloseTo(0.2);
    expect(springStep(0.5, 0.5, 0.2)).toBe(0.5);
  });
  it('stickyProgress runs 0→1 only while the cylinder is pinned on screen', () => {
    // sektion 2000 px hög, cylinder 540 px, fäst 112 px från toppen
    expect(stickyProgress(112, 2000, 112, 540)).toBe(0);
    expect(stickyProgress(112 + 540 - 2000, 2000, 112, 540)).toBe(1);
    expect(stickyProgress(500, 2000, 112, 540)).toBe(0);
    expect(stickyProgress(112 - 730, 2000, 112, 540)).toBeCloseTo(0.5);
  });
  it('nearestIndex picks the service closest to the rod tip', () => {
    expect(nearestIndex([100, 400, 700, 1000], 520)).toBe(1);
    expect(nearestIndex([100, 400, 700, 1000], 900)).toBe(3);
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

});

describe('cylinder review fixes', () => {
  it('hoses fade out instead of ending abruptly', () => {
    expect(svg).toContain('id="cyl-hosefade"');
    expect(svg).toMatch(/class="cyl__hose[^"]*"[^>]*stroke="url\(#cyl-hosefade\)"/);
  });
  it('gauge is enlarged and needle rotates around its own pivot', () => {
    expect(svg).toMatch(/class="cyl__gauge" transform="[^"]*scale\(1\.[4-9]/);
    expect(css).toMatch(/\.cyl__needle \{[^}]*transform-box: fill-box/);
  });
  it('hover or keyboard focus lights a service, and dimming is gentle', () => {
    expect(css).toMatch(/\.js-motion \.service:not\(\.is-active\):not\(:hover\):not\(:focus-within\) img \{[^}]*grayscale\(0\.[1-6]/);
  });
  it('progress is written on the cylinders only, not the whole section', () => {
    const js = readFileSync('src/scripts/motion.ts', 'utf8');
    expect(js).not.toContain("services.style.setProperty('--cylp'");
  });
});

describe('oil flows in opposite directions, like a real double-acting cylinder', () => {
  // Dashes move away from the port by default (out of the cylinder). reverse = into the cylinder.
  it('extending: oil enters the top port (a) and leaves the bottom port (b)', () => {
    expect(css).toMatch(/\.js-motion \.services\.is-flowing\[data-dir='out'\] \.cyl__flow--a,\s*\.js-motion \.services\.is-flowing\[data-dir='in'\] \.cyl__flow--b \{ animation-direction: reverse; \}/);
  });
  it('the old, overridden rule is gone', () => {
    expect(css).not.toContain(".services[data-dir='out'] .cyl__flow--b, .services[data-dir='in'] .cyl__flow--a");
  });
});
