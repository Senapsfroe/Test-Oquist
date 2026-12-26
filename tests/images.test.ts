import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
const site = readFileSync('src/data/site.ts', 'utf8');
const photo = readFileSync('src/components/Photo.astro', 'utf8');
const files = ['hero-svets', 'miljo', 'lager-gasol', 'lager-slang', 'lager-olja', 'lager-tatningar', 'tjanst-hydraulik', 'tjanst-svets', 'tjanst-maskinunderhall', 'lager-oversikt', 'tjanst-nybyggnation'];

describe('generated images are self-hosted and optimised', () => {
  it('all nine image files exist in the project', () => {
    for (const f of files) expect(existsSync(`src/assets/img/${f}.jpg`), f).toBe(true);
  });
  it('site data imports each of them', () => {
    for (const f of files) expect(site, f).toContain(`../assets/img/${f}.jpg`);
  });
  it('Photo renders local images through astro:assets Picture (avif/webp, srcset)', () => {
    expect(photo).toContain("from 'astro:assets'");
    expect(photo).toMatch(/<Picture[\s\S]*formats=\{\['avif', 'webp'\]\}/);
  });
  it("the client's own photos of people, award, workshop and products stay", () => {
    for (const id of ['janasaboberg', 'a%CC%8Aretsfo', 'spa%CC%8Arrens', 'VyUte', 'maskin%26industriteknik_rundvik']) expect(site, id).toContain(id);
  });
});

describe('no repeated images', () => {
  it('home lager section uses the stock-room overview, used nowhere else', () => {
    const idx = readFileSync('src/pages/index.astro', 'utf8');
    expect(idx).toContain('photos.lagerOversikt');
    expect(readFileSync('src/pages/butik-lager.astro', 'utf8')).not.toContain('lagerOversikt');
  });
});

describe('service 04 image', () => {
  it('nybyggnation uses the generated fabrication image', async () => {
    expect(site).toMatch(/slug: 'nybyggnation'[\s\S]*?image: P\.nybyggnation/);
  });
});
