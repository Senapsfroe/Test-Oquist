# MITAB-sajt Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** En statisk Astro-sajt för Maskin & Industriteknik, med tjänstehubbar, en lagerkatalog, ett offertformulär, lokal SEO och en signaturanimering (svetssöm + hydraulcylinder).

**Architecture:** Astro 5 ger statisk output och deployas som Cloudflare Worker med static assets. En liten Worker-funktion tar emot `/api/offert`. Allt innehåll ligger i `src/data/site.ts`, och allt utseende i `src/styles/tokens.css` + `global.css`. Det finns inget UI-ramverk, och sidans JS är under 5 kB.

**Tech Stack:** Astro 5, TypeScript, Vitest, @fontsource/barlow och @fontsource/barlow-condensed, Wrangler.

**Spec:** `docs/superpowers/specs/2026-12-26-mitab-sajt-design.md`

## Global Constraints
- Inget innehåll hittas på. Kundens egna formuleringar används, och det som saknas märks `[PLATSHÅLLARE]`.
- Kontakt: janne@mit-ab.se · 0930-305 25 (tel:+4693030525) · Ramvägen 3, 914 41 Rundvik · org.nr 556742-0566 · F-skatt.
- Omdömen bara de två riktiga: Leif Åke Holmlund (Underhållschef, Olofsfors AB) och Anders Tjernström (Underhållschef, SCA Timber AB).
- Exakt en H1 per sida. Animera bara transform/opacity. Allt innehåll syns utan JS och vid `prefers-reduced-motion`.
- Bilder: Squarespace-CDN med `?format=750w|1500w|2500w` i `srcset`, och alltid `width`/`height` + `alt`.
- Färg: grafit `oklch(0.22 0.01 250)`, stål `oklch(0.42 0.015 250)`, hydraulgult `oklch(0.84 0.17 90)`. Kontrast AA.

## Review Focus
1. Besökare utan JS ser allt innehåll (inga element som döljs i väntan på animation). Testas i Task 2.
2. `prefers-reduced-motion: reduce` gör att animeringarna inte körs. Testas i Task 2.
3. Formulär med tomma fält, ogiltig e-post eller ifylld honeypot avvisas med 400 och tydligt fel. Testas i Task 4.
4. Gamla adresser (`/omoss`, `/butik`, `/kontakta-oss`, `/cart`, `/miljo`) leder rätt med 301. Testas i Task 5.
5. Långa rubriker på 360 px bryts utan horisontell scroll (`overflow-wrap`, `clamp`). Kontrolleras i Task 6.

---

### Task 1: Grund, innehållsdata och designtokens

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `wrangler.jsonc`, `src/data/site.ts`, `src/styles/tokens.css`, `src/styles/global.css`, `tests/site.test.ts`, `.gitignore`, `NOTES.md`

**Interfaces:**
- Produces: `site` (kontakt, `services: Service[]`, `testimonials`, `catalog: CatalogItem[]`, `img(id: string, w: number): string`), där `Service = {slug, title, short, body: string[], image}`

- [ ] Test: `tests/site.test.ts` kontrollerar att `site.phoneHref === 'tel:+4693030525'`, att det finns fyra tjänster med unika slugs, exakt två omdömen, och att `img()` returnerar en URL med `?format=1500w`
- [ ] Kör `npx vitest run`. Det ska faila.
- [ ] Implementera data + tokens. Kör `npx vitest run` (PASS) och `npm run build` (PASS)
- [ ] Commit

### Task 2: Layout, komponenter och animering

**Files:**
- Create: `src/layouts/Base.astro` (head/SEO/schema), `src/components/Header.astro`, `Footer.astro`, `CallButton.astro`, `WeldSeam.astro`, `Cylinder.astro`, `src/scripts/motion.ts`, `tests/motion.test.ts`

**Interfaces:**
- `Base` props: `{title: string; description: string; path: string; schema?: object[]}`
- `motion.ts`: `shouldAnimate(mq: {matches: boolean}): boolean` och `initMotion(): void`, som sätter klassen `js-motion` på `<html>` bara när det ska animeras

- [ ] Test: `shouldAnimate({matches:true}) === false`, `shouldAnimate({matches:false}) === true`
- [ ] Kör testet. Det ska faila. Implementera och kör igen (PASS)
- [ ] Gömma/visa-CSS ligger bara under `.js-motion`. Kontrollera att `dist/index.html` inte har `opacity:0` utanför `.js-motion`-regler: `grep -c "js-motion" dist/_astro/*.css` > 0
- [ ] Commit

### Task 3: Sidor

**Files:**
- Create: `src/pages/index.astro`, `tjanster/index.astro`, `tjanster/[slug].astro`, `butik-lager.astro`, `om-oss.astro`, `miljo.astro`, `kontakt.astro`, `404.astro`

- [ ] Varje sida får ett AI-stycke (`<p class="lede">`) direkt efter H1, och tjänstesidorna får schema för Service + BreadcrumbList
- [ ] `npm run build`. Förväntat: 11 sidor
- [ ] Kontroll: `for f in $(find dist -name '*.html'); do grep -o '<h1' $f | wc -l; done` ger 1 överallt
- [ ] Commit

### Task 4: Offertformulär + Worker

**Files:**
- Create: `src/worker/validate.ts`, `src/worker/index.ts`, `tests/validate.test.ts`

**Interfaces:**
- `validateOffert(f: Record<string,string>): {ok: true, data} | {ok: false, errors: string[]}`
- Worker: `POST /api/offert` ger 400 + JSON med errors vid fel, och 303 till `/kontakt/?skickat=1` när det gått bra. Allt annat går till `env.ASSETS.fetch`

- [ ] Test: tomt namn ger fel, `e-post: "abc"` ger fel, ifylld honeypot `foretag_webb` ger fel, och giltig data ger ok
- [ ] Kör testet. Det ska faila. Implementera och kör igen (PASS)
- [ ] E-postleveransen är kvar att göra (`[PLATSHÅLLARE]`, se NOTES.md). Formuläret visar en mailto-fallback
- [ ] Commit

### Task 5: Omdirigeringar, sitemap, robots

**Files:**
- Create: `public/_redirects`, `public/robots.txt`, `src/pages/sitemap.xml.ts`, `tests/redirects.test.ts`

- [ ] Test: `_redirects` innehåller `/omoss /om-oss/ 301`, `/butik /butik-lager/ 301`, `/kontakta-oss /kontakt/ 301`, `/cart /butik-lager/ 301` och `/miljo /miljo/ 301`
- [ ] Kör testet: FAIL, sedan implementera och kör igen: PASS. Commit

### Task 6: Kvalitetskontroller

- [ ] `npm run build && npx vitest run`, med utdata redovisad
- [ ] JS-budget: `du -b dist/_astro/*.js` < 51200 totalt
- [ ] Lighthouse och visuell kontroll vid 360/1440 körs på Cloudflares dev-URL efter deploy (inte möjligt i arbetsmiljön). Det noteras i NOTES.md
- [ ] Uppdatera `NOTES.md` och `outgoing/sajtregister-post.json`. Commit + push till en gren (inte main utan ja)
