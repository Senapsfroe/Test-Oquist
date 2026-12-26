import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
const svg = readFileSync('src/components/Cylinder.astro', 'utf8');
const css = readFileSync('src/styles/global.css', 'utf8');

describe('realistic hydraulic cylinder', () => {
  it('has a chrome rod and shaded barrel (gradients)', () => {
    expect(svg).toContain('id="cyl-chrome"');
    expect(svg).toContain('id="cyl-barrel"');
  });
  it('has mounting eyes, end caps with bolts and hydraulic ports', () => {
    expect(svg).toContain('cyl__eye');
    expect((svg.match(/class="cyl__bolt"/g) || []).length).toBeGreaterThanOrEqual(4);
    expect((svg.match(/class="cyl__port"/g) || []).length).toBe(2);
  });
  it('rod still animates and CSS no longer flattens the fills', () => {
    expect(svg).toContain('class="cyl__rodgroup"');
    expect(css).not.toMatch(/\.cyl__barrel \{/);
    expect(css).not.toMatch(/\.cyl__rod \{/);
  });
});
