# NOTES – Maskin & Industriteknik (MITAB)

Pilot för skillen kundhemsidor. Spec: `docs/superpowers/specs/2026-12-26-mitab-sajt-design.md` · Plan: `docs/superpowers/plans/2026-12-26-mitab-sajt.md`

## Deploy (2026-12-30)
- Live på Cloudflare Workers: https://mitab-sajt.senapsfroe.workers.dev (konto Senapsfroe, worker `mitab-sajt`)
- Workers Builds: bygger automatiskt från GitHub-repot Senapsfroe/Test-Oquist, standardgrenen `mitab-sajt`. Bygge `npm run build`, deploy `npx wrangler deploy`.
- Egen domän (mit-ab.se) är inte kopplad än.

## Status (2026-12-26)
Alla sex uppgifter i planen är klara på grenen `mitab-sajt`. Inget är deployat ännu.

## Kvalitet (uppmätt lokalt, Lighthouse mobil)
- Start: Performance 100 · Accessibility 100 · Best Practices 96 · SEO 100 · CLS 0
- Om oss, Hydraulik och Kontakt ger samma resultat.
- Best Practices 96 beror bara på att bilder från Squarespace-CDN:n blockeras i byggmiljön. Kör om mot Cloudflares dev-URL.
- Ingen horisontell scroll vid 360 px eller 1440 px på någon sida.
- JS: inline, under 2 kB. CSS: 4,4 kB gzip, inline.

## Designbeslut (2026-12-26)
- Färgschema: ljust (vitt och ljusgrått). Bara heron och sidfoten är mörka grafit. Accentfärgen är den tegelröda #C53928 från kundens gamla sajt (ljusare #f07a62 för text på mörkt).
- Telefonnumret syns fyra gånger på startsidan: sidhuvudet eller den flytande knappen på mobil, heron, CTA-bandet och sidfoten. Akutbudskapet står i heron.
- Hydraulcylindern är ritad som SVG och följer scrollen med tröghet. Den tänder den tjänst kolvspetsen är vid och har manometer och slangar med oljeflöde i motsatta riktningar. På mobil är den liggande.

## Kvar att göra
1. **Bilder:** nio illustrationsbilder (hero, tjänster 01–03, lagret och miljö) är genererade med Copilot och ligger i `src/assets/img/`. Astro gör AVIF- och WebP-versioner av dem. Kundens egna foton av Jan och Åsa, utmärkelsen, verkstaden, spårrensaren och släpvagnen pekar fortfarande på images.squarespace-cdn.com. Byt tjänstebilderna mot kundens egna foton om de finns. Lägg kundens originalbilder i `incoming/`, så flyttar vi in dem i repot (astro:assets) innan Squarespace sägs upp.
2. **Offertformuläret:** sätt `OFFERT_WEBHOOK` (t.ex. en e-posttjänst) med `npx wrangler secret put OFFERT_WEBHOOK`. Utan den visas en sida som hänvisar till e-post (503). Ingen förfrågan tappas tyst.
3. **[PLATSHÅLLARE]:**
   - mer text om nybyggnation
   - länk till kundens miljöpolicy (PDF)
4. **Kunden bekräftar:** en riktig logga (nu en textlogga "MIT"), och om hero-fotot (en stockbild från nuvarande sajt) ska bytas mot ett eget foto från verkstaden.
5. **Deploy:** Cloudflare → Workers → Create → koppla GitHub-repot → build `npm run build`, deploy `npx wrangler deploy`. Lägg sedan till domänen, och en regel som skickar www till apex (eller tvärtom, enligt canonical `https://www.mit-ab.se`).
6. **Google-företagsprofil:** kontrollera att adress och telefon stämmer med sajten.
- Stäm av texterna mot nuvarande sajt en sista gång (granskaren kunde inte nå mit-ab.se).
