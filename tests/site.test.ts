import { describe, it, expect } from 'vitest';
import { site, img } from '../src/data/site';

describe('site data', () => {
  it('has correct phone href', () => {
    expect(site.phoneHref).toBe('tel:+4693030525');
  });
  it('has four services with unique slugs', () => {
    expect(site.services).toHaveLength(4);
    expect(new Set(site.services.map((s) => s.slug)).size).toBe(4);
  });
  it('has exactly the two real testimonials', () => {
    expect(site.testimonials.map((t) => t.name)).toEqual(['Leif Åke Holmlund', 'Anders Tjernström']);
  });
  it('builds a Squarespace CDN url with width', () => {
    expect(img('abc/vagn.jpg', 1500)).toContain('?format=1500w');
  });
});
