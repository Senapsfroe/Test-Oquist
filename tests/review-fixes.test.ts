import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { CYL_TRAVEL } from '../src/scripts/motion';
import worker from '../src/worker/index';

const env = (hook?: string) => ({ ASSETS: { fetch: async () => new Response('asset') }, OFFERT_WEBHOOK: hook });
const post = () => {
  const f = new FormData();
  f.set('namn', 'Anna'); f.set('epost', 'anna@exempel.se'); f.set('meddelande', 'Hej'); f.set('foretag_webb', '');
  return new Request('https://x.se/api/offert', { method: 'POST', body: f });
};
afterEach(() => vi.unstubAllGlobals());

describe('review fixes', () => {
  it('cylinder rod stays inside barrel (travel ≤ 140) in JS and CSS', () => {
    expect(CYL_TRAVEL).toBeLessThanOrEqual(140);
    expect(readFileSync('src/styles/global.css', 'utf8')).toContain(`translateY(calc(var(--cylp, 0) * ${CYL_TRAVEL}px))`);
  });
  it('no withdrawn ISO 14001:2004 wording in pages', () => {
    const files = ['src/pages/miljo.astro', 'src/pages/index.astro', 'src/components/Footer.astro'];
    for (const f of files) expect(readFileSync(f, 'utf8')).not.toContain('14001:2004');
  });
  it('webhook network error gives a send-failed page, not a crash', async () => {
    vi.stubGlobal('fetch', async () => { throw new Error('down'); });
    const r = await worker.fetch(post(), env('https://hook'));
    expect(r.status).toBe(502);
    expect(await r.text()).toContain('kunde inte skickas');
  });
  it('webhook non-OK response gives send-failed page', async () => {
    vi.stubGlobal('fetch', async () => new Response('no', { status: 500 }));
    const r = await worker.fetch(post(), env('https://hook'));
    expect(r.status).toBe(502);
  });
  it('non-form POST body gives 400, not 500', async () => {
    const r = await worker.fetch(new Request('https://x.se/api/offert', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }), env());
    expect(r.status).toBe(400);
  });
});
