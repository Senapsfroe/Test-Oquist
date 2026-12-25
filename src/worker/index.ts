import { validateOffert, type Offert } from './validate';

interface Env { ASSETS: { fetch: (r: Request) => Promise<Response> }; OFFERT_WEBHOOK?: string }

const page = (title: string, body: string, status: number) =>
  new Response(`<!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<body style="font-family:system-ui;background:#1e2228;color:#eceef1;padding:2rem;line-height:1.6"><h1>${title}</h1>${body}
<p><a style="color:#f2c94c" href="/kontakt/">← Tillbaka till kontaktsidan</a> · Ring <a style="color:#f2c94c" href="tel:+4693030525">0930-305 25</a></p></body></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8' } });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Leverans: skickas till en webhook (t.ex. e-posttjänst) om OFFERT_WEBHOOK är satt. */
async function deliver(env: Env, d: Offert): Promise<boolean> {
  if (!env.OFFERT_WEBHOOK) return false;
  const r = await fetch(env.OFFERT_WEBHOOK, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) });
  return r.ok;
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === '/api/offert' || url.pathname === '/api/offert/') {
      if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { allow: 'POST' } });
      const form = Object.fromEntries([...(await req.formData()).entries()].map(([k, v]) => [k, String(v)]));
      const r = validateOffert(form);
      if (!r.ok) return page('Något saknas', `<ul>${r.errors.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>`, 400);
      if (!(await deliver(env, r.data)))
        return page('Formuläret är inte aktiverat ännu', '<p>Mejla oss i stället på <a style="color:#f2c94c" href="mailto:janne@mit-ab.se">janne@mit-ab.se</a>.</p>', 503);
      return Response.redirect(new URL('/kontakt/?skickat=1', url).href, 303);
    }
    return env.ASSETS.fetch(req);
  },
};
