import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { site } from '../src/data/site';
const css = readFileSync('src/styles/global.css', 'utf8');
const read = (f: string) => readFileSync(f, 'utf8');

describe('design improvements 2026-12-26', () => {
  it('marquee only fades its edges while it scrolls', () => {
    const base = css.match(/\n\.marquee \{[^}]*\}/)?.[0] ?? '';
    expect(base).not.toContain('mask-image');
    expect(css).toMatch(/\.js-motion \.marquee\.is-ready::before[^{]*\{[^}]*position: absolute/);
  });
  it('services are two columns around a centred cylinder on wide screens', () => {
    expect(css).toMatch(/@media \(min-width: 1000px\) \{[^@]*\.service-list \{[^}]*grid-template-columns: 1fr 1fr/);
    expect(css).toMatch(/\.cylinder \{[^}]*left: 50%/);
  });
  it('urgent message sits in the hero without a second phone number (fewer repeats)', () => {
    const idx = read('src/pages/index.astro');
    expect(idx).not.toContain('<Akut');
    const hero = idx.slice(idx.indexOf('<section class="hero">'), idx.indexOf('</section>'));
    expect(hero).toContain('Akut stopp?');
    expect((hero.match(/site\.phoneHref/g) || []).length).toBe(1);
  });
  it('bottom CTA leads with the quote request, phone second', () => {
    const cta = read('src/components/Cta.astro');
    expect(cta.indexOf('/kontakt/')).toBeLessThan(cta.indexOf('site.phoneHref'));
  });
  it('mobile reserves room so the call button never covers text', () => {
    expect(css).toMatch(/@media \(max-width: 860px\) \{\s*body \{ padding-bottom/);
  });
  it('my own copy has no dashes or the old slogan', () => {
    for (const f of ['src/pages/index.astro', 'src/pages/tjanster/index.astro', 'src/pages/kontakt.astro', 'src/pages/butik-lager.astro', 'src/components/Cta.astro']) {
      expect(read(f), f).not.toMatch(/ – /);
    }
    expect(read('src/pages/index.astro')).not.toContain('hjulen');
    expect(site.services.find((s) => s.slug === 'nybyggnation')!.body[0]).not.toContain('–');
  });
});
