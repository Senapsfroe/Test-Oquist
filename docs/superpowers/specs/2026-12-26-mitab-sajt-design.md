# Design: ny sajt för Maskin & Industriteknik (MITAB)

Godkänd i chatten 2026-12-26 ("Kör på det du tänkt ut").

## Syfte
Det här är piloten för skillen kundhemsidor. MITAB:s nuvarande Squarespace-sajt flyttas till Astro. Allt innehåll följer med, sajten blir snyggare och snabbare och syns bättre lokalt, och den får en animering som passar företaget. Besökarna är industriföretag, åkerier och mindre aktörer mellan Sundsvall och Luleå. De ska **ringa, mejla eller skicka en offertförfrågan**.

## Mål / icke-mål / anti-mål
- **Mål:**
  - allt nuvarande innehåll följer med
  - tjänstehubbar
  - katalog för butik och lager
  - offertformulär
  - lokal SEO och schema
  - signaturanimering
  - Lighthouse mobil ≥ 95
- **Icke-mål:** e-handel och varukorg. Kunden säljer inte via varukorgen.
- **Anti-mål:** sajten får inte se ut som en mall (WordPress/Squarespace). Den får inte ha tunga skript, och inget innehåll får hittas på.

## Approaches
1. **Lyfta designen och flytta till Astro (vald).** Innehållet behålls och omstruktureras, med ny visuell identitet och statiska sidor. Det ger snabb leverans och full kontroll.
2. **Behålla Squarespace och bara restyla.** Bortvald: den ger låsning och sämre prestanda, och skillens princip är ingen mallplattform.
3. **Headless CMS från start.** Bortvald i piloten: onödigt komplext. Keystatic kan läggas till senare om kunden vill redigera själv.

## Designriktning (B: oväntad men passande)
| Axel | Val |
|---|---|
| Layout | redaktionell, asymmetrisk grid |
| Typografi | kondenserad versal (Barlow Condensed) + humanist brödtext (Barlow) |
| Färg | mörk grafit/stål + hydraulgul signalfärg (OKLCH ~ hue 90) |
| Hero | stor typografi + foto, med svetssöm som glöder upp längs rubriken |
| Navigation | klassisk toppmeny + sticky ringknapp på mobil |
| Rörelse | precis/mekanisk |
| Bildbehandling | fullbleed-foto med mörk tonad overlay |
| Formspråk | skarpa hörn, linjer/ramar (ritningskänsla) |
| Sektionsrytm | kapitelindelad (01, 02, 03 …) |

**Signaturanimering:** en hydraulcylinder med kolvstång som fälls ut när man scrollar genom tjänsterna (SVG + CSS scroll-driven animation, med IntersectionObserver som fallback). I heron finns ett glödande svetssömsstreck under rubriken. Vid `prefers-reduced-motion` visas allt statiskt.

## Sidor
- `/` startsida
- `/tjanster/` hubb, med undersidorna:
  - `/tjanster/maskinunderhall`
  - `/tjanster/hydraulik`
  - `/tjanster/svets-metallarbete`
  - `/tjanster/nybyggnation` (skopor, plogar, spårrensare)
- `/butik-lager/` katalog: tätningar, Agrol-oljor, Hydroscand, AGA-gasol
- `/om-oss/` och `/miljo/`
- `/kontakt/` med offertformulär
- 301-omdirigeringar: `/butik`, `/omoss`, `/kontakta-oss`, `/cart`

## Teknik (mina val)
- Astro, statisk output, utan UI-ramverk.
- Egen CSS med tokens. Typsnitten kommer via Fontsource.
- Bilderna länkas tills vidare från Squarespace-CDN:n med `?format=`-storlekar. Att flytta dem till repot är kvar att göra (se NOTES.md).
- Formuläret postas till en Cloudflare Worker-route `/api/offert`. E-postleveransen är kvar att göra och behöver en tjänst som kunden väljer. Fallback är en mailto-länk.
- Deploy: Cloudflare Workers (static assets), `wrangler.jsonc`.

## SEO
- unik title + meta per sida
- schema: LocalBusiness (HomeAndConstructionBusiness/AutoRepair, närmaste typ) med adress, telefon, område och org.nr, plus Service och BreadcrumbList
- AI-stycke direkt efter H1
- sitemap och robots.txt

## Kvar för byggaren
Exakta texter på tjänstesidorna, som utvecklas från kundens egna formuleringar utan nya påståenden. Det som inte går att belägga markeras `[PLATSHÅLLARE]`.
