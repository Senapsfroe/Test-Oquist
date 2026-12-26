import { validateOffert, type Offert } from './validate';

interface Env { ASSETS: { fetch: (r: Request) => Promise<Response> }; OFFERT_WEBHOOK?: string }

const page = (title: string, body: string, status: number) =>
  new Response(`<!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
<body style="font-family:system-ui;background:#1e2228;color:#eceef1;padding:2rem;line-height:1.6"><h1>${title}</h1>${body}
<p><a style="color:#f07a62" href="/kontakt/">← Tillbaka till kontaktsidan</a> · Ring <a style="color:#f07a62" href="tel:+4693030525">0930-305 25</a></p></body></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8' } });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Leverans: skickas till en webhook (t.ex. e-posttjänst) om OFFERT_WEBHOOK är satt. */
async function deliver(env: Env, d: Offert): Promise<'sent' | 'off' | 'failed'> {
  if (!env.OFFERT_WEBHOOK) return 'off';
  try {
    const r = await fetch(env.OFFERT_WEBHOOK, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) });
    return r.ok ? 'sent' : 'failed';
  } catch { return 'failed'; }
}
const mailto = '<p>Mejla oss i stället på <a style="color:#f07a62" href="mailto:janne@mit-ab.se">janne@mit-ab.se</a>.</p>';

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === '/api/offert' || url.pathname === '/api/offert/') {
      if (req.method !== 'POST') return new Response('Method Not Allowed', { status: 405, headers: { allow: 'POST' } });
      let form: Record<string, string>;
      try { form = Object.fromEntries([...(await req.formData()).entries()].map(([k, v]) => [k, String(v)])); }
      catch { return page('Något gick fel', '<p>Förfrågan kunde inte läsas.</p>', 400); }
      const r = validateOffert(form);
      if (!r.ok) return page('Något saknas', `<ul>${r.errors.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>`, 400);
      const sent = await deliver(env, r.data);
      if (sent === 'off') return page('Formuläret är inte aktiverat ännu', mailto, 503);
      if (sent === 'failed') return page('Förfrågan kunde inte skickas just nu', mailto, 502);
      return Response.redirect(new URL('/kontakt/?skickat=1', url).href, 303);
    }
    return env.ASSETS.fetch(req);
  },
};
