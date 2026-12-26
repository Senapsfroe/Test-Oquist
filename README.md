# Maskin & Industriteknik – webbplats

Byggd med Astro och deployad som Cloudflare Worker.

- `npm install` och sedan `npm run dev` startar förhandsvisning på http://localhost:4321
- `npm test` kör testerna
- `npm run deploy` bygger och deployar (kräver inloggning med `npx wrangler login`)

**Ändra innehåll:** texter, tjänster, omdömen och lagerkatalog finns i `src/data/site.ts`. Färger och typografi finns i `src/styles/tokens.css`.

**Typsnitt:** Barlow och Barlow Condensed (SIL Open Font License), via Fontsource. Bilderna är kundens egna, från den tidigare sajten.

**Effekter:** Spotlight, lagerbandet och Card Spotlight bygger på gratiskomponenter från Aceternity UI (ui.aceternity.com), som får användas kommersiellt. De är omskrivna utan React.

**Bilder:** illustrationsbilderna i `src/assets/img/` är AI-genererade med Microsoft Copilot (2026-12-26) för den här sajten. Övriga foton är kundens egna.
