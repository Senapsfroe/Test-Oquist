// Allt innehåll kommer från kundens nuvarande sajt (mit-ab.se). Hitta inte på nytt.
const CDN = 'https://images.squarespace-cdn.com/content/v1/65997cf4718a871c96ecb8e6/';

export const img = (id: string, w: number) => `${CDN}${id}?format=${w}w`;
export const srcset = (id: string) => [750, 1500, 2500].map((w) => `${img(id, w)} ${w}w`).join(', ');

export interface Photo { id: string; alt: string; w: number; h: number }
export interface Service { slug: string; nr: string; title: string; short: string; body: string[]; points: string[]; image: Photo }
export interface CatalogItem { title: string; text: string; image: Photo; link?: string }

const P = {
  hero: { id: '1769682519450-1HKMPSVQYMAND2FJXJB2/unsplash-image-BW4Fp1_sorw.jpg', alt: 'Svetsare i arbete med gnistor', w: 2500, h: 1667 },
  skopa: { id: '328c9541-b908-4e1e-92fa-da7c3379dbe4/renovering_gravskopa.jpg', alt: 'Renovering av grävskopa i verkstaden', w: 1500, h: 1125 },
  verkstad: { id: 'ac6e22d0-e905-4846-900f-6f57f1ce9184/maskin%26industriteknik_rundvik.jpg', alt: 'Maskin & Industritekniks verkstad i Rundvik', w: 1500, h: 1000 },
  sparrens: { id: 'c045f6f0-6510-48c6-b076-4cc06272a088/spa%CC%8Arrens_maskin%26industriteknikinordmaling_2019.jpg', alt: 'Nybyggd spårrensare', w: 1500, h: 1125 },
  storindustri: { id: 'cc156748-b0fb-48a0-b476-f89a8572755f/repstopp.jpg', alt: 'Service under reparationsstopp hos storindustri', w: 1500, h: 1125 },
  aretsForetagare: { id: 'a4b6dae6-63e5-4ae8-9043-72df5abb84b9/a%CC%8Aretsfo%CC%88retagareinordmaling2019.jpg', alt: 'Utmärkelsen Årets Företagare i Nordmaling', w: 1500, h: 1125 },
  vagn: { id: '08e7018a-1572-4570-a6f5-8d7857425425/vagn.jpg', alt: 'Släpvagn byggd av Maskin & Industriteknik', w: 1500, h: 1125 },
  lager: { id: '1704663721795-YVLD1B9H0PB39UI6XI3P/image-asset.jpeg', alt: 'Lager med produkter', w: 2500, h: 1667 },
  tatningar: { id: '86337dbd-7ccc-491d-b642-e70e7b5daa57/motor.jpg', alt: 'Tätningar och O-ringar', w: 1500, h: 1000 },
  olja: { id: '5bd765e9-f3d1-4c85-ad80-6b830f5aa5e0/oil.jpg', alt: 'Oljor och smörjmedel', w: 1500, h: 1000 },
  hydroscand: { id: '3a137065-8496-43b7-808f-898161e9193e/rorhydroscan.jpg', alt: 'Hydraulslangar och kopplingar', w: 1500, h: 1000 },
  gasol: { id: 'd94f86d0-877d-4056-b440-08944a59d734/Gasol.jpg', alt: 'Gasolflaskor', w: 1500, h: 1000 },
  miljo: { id: '1704660974230-2ACT8QJYJCF5C0D39EG2/image-asset.jpeg', alt: 'Natur i Västerbotten', w: 2500, h: 1667 },
  omoss: { id: '1704661844954-HX867SVXVVJ5EG0XVIMM/image-asset.jpeg', alt: 'Maskin & Industriteknik', w: 2500, h: 1667 },
  vyUte: { id: '556a4aaf-b7f3-45bc-8591-c85f972bec52/VyUte.jpg', alt: 'Verkstaden utifrån', w: 1500, h: 1000 },
  agarna: { id: '3fd86f49-786f-445b-854b-f60b0e1f2c33/janasaboberg_maskinoindustriteknik.png', alt: 'Jan och Åsa Boberg', w: 1200, h: 1200 },
  kontakt: { id: '1704663350715-G0Q4FT2V9IZ5UFJ7ZOC8/image-asset.jpeg', alt: 'Maskin & Industriteknik', w: 2500, h: 1667 },
} satisfies Record<string, Photo>;

export const photos = P;

export const site = {
  name: 'Maskin & Industriteknik',
  short: 'MITAB',
  url: 'https://www.mit-ab.se',
  email: 'janne@mit-ab.se',
  phone: '0930-305 25',
  phoneHref: 'tel:+4693030525',
  street: 'Ramvägen 3',
  zip: '914 41',
  city: 'Rundvik',
  region: 'Västerbotten',
  orgnr: '556742-0566',
  area: 'Från Sundsvall i söder till Luleå i norr',
  facebook: 'https://www.facebook.com/maskinochindustriteknik/',
  intro:
    'Hos oss hittar du licensierade svetsare, erfarna mekaniker och hydraultekniker med bred erfarenhet. Med välutrustade lokaler och servicebilar tar vi hand om era maskiner, fordon och anläggningar.',
  services: [
    {
      slug: 'maskinunderhall', nr: '01', title: 'Maskinunderhåll och reparation',
      short: 'Underhåll och reparation av maskiner inom industrin, för optimal prestanda och driftsäkerhet.',
      body: [
        'Professionellt underhåll och reparationstjänster för olika maskiner inom industrisektorn, säkerställande optimal prestanda och driftsäkerhet.',
        'Med två fullt utrustade verkstäder och flera servicebilar tar vi hand om era maskiner, fordon och system med samma omsorg som om det vore våra egna – oavsett om det handlar om en akut åtgärd eller ett långsiktigt samarbete.',
      ],
      points: ['Fullt utrustade servicebilar', 'Service och underhåll av storindustri', 'Akuta åtgärder och långsiktiga avtal'],
      image: P.storindustri,
    },
    {
      slug: 'hydraulik', nr: '02', title: 'Hydraulik och underhåll',
      short: 'Skräddarsydd design och underhåll av hydrauliska system.',
      body: [
        'Skräddarsydd design och underhåll av hydrauliska system, säkerställande optimal prestanda och pålitlighet för dina industriella behov.',
        'Vi fokuserar på effektivitet och hållbarhet för att maximera livslängden och minska driftstopp.',
      ],
      points: ['Hydraultekniker med bred erfarenhet', 'Slangar och kopplingar från Hydroscand i lager', 'Minst 400 liter hydraulolja i lager'],
      image: P.verkstad,
    },
    {
      slug: 'svets-metallarbete', nr: '03', title: 'Svetsning och metallarbete',
      short: 'Skräddarsydda svetslösningar med hög kvalitet och precision.',
      body: [
        'Skräddarsydda svetsningslösningar för olika metaller och material, säkerställande hög kvalitet och precision i varje projekt.',
      ],
      points: ['Licensierade svetsare', 'Fullt utrustad svetsverkstad i Rundvik', 'Plåt i lager'],
      image: P.skopa,
    },
    {
      slug: 'nybyggnation', nr: '04', title: 'Nybyggnation',
      short: 'Vi bygger skopor, plogar, spårrensare och släpvagnar.',
      body: [
        'Vi bygger nya skopor, plogar och spårrensare och renoverar befintliga. Vi har även byggt släpvagnar.',
        '[PLATSHÅLLARE: kunden fyller i mer om vad som kan byggas på beställning]',
      ],
      points: ['Skopor', 'Plogar', 'Spårrensare', 'Släpvagnar'],
      image: P.sparrens,
    },
  ] satisfies Service[],
  // Från kundens sajt: "oljor, plåt, slang, hydraultillbehör och gasol", tätningar/skrapringar/o-ringar, Hydroscand (slangar till kopplingar)
  stock: ['Hydraulolja', 'Smörjmedel', 'Slangar', 'Kopplingar', 'Hydraultillbehör', 'Tätningar', 'Skrapringar', 'O-ringar', 'Gasol', 'Plåt'],
  testimonials: [
    { name: 'Leif Åke Holmlund', role: 'Underhållschef', company: 'Olofsfors AB',
      quote: 'Vi har ett mycket gott samarbete med MITAB som är en certifierad och mycket serviceinriktad leverantör som ställer upp på ett fantastiskt sätt när det krävs. Både som leverantör på reservdelar/teknisk hjälp.' },
    { name: 'Anders Tjernström', role: 'Underhållschef', company: 'SCA Timber AB',
      quote: 'Maskin & Industriteknik är ett Miljöcertifierat företag som med hög teknisk kompetens och erfarenhet, stort kunnande hög flexibilitet kan utföra service och reparationer inom det verkstadsmekaniska området.' },
  ],
  catalog: [
    { title: 'Tätningar och O-ringar', image: P.tatningar,
      text: 'Vi har ett stort lager av tätningar, skrapringar och o-ringar i våra lokaler. Oavsett om det gäller kolvar, stänger eller hydraulik täcker vårt sortiment i princip alla behov.' },
    { title: 'Oljor från Agrol', image: P.olja, link: 'https://www.agrol.se',
      text: 'Ett brett sortiment av oljor och smörjmedel från bl.a. Agrol. Vi har alltid minst 400 liter hydraulolja på lager.' },
    { title: 'Hydroscand', image: P.hydroscand, link: 'https://www.hydroscand.se',
      text: 'Ett stort sortiment av produkter från Hydroscand i lager – allt från slangar till kopplingar.' },
    { title: 'Gasol från AGA', image: P.gasol,
      text: 'Kom och fyll på ert förråd av gasol. Vi erbjuder gasol från AGA av högsta kvalitet.' },
  ] satisfies CatalogItem[],
};

export const nav = [
  { href: '/tjanster/', label: 'Tjänster' },
  { href: '/butik-lager/', label: 'Butik & Lager' },
  { href: '/om-oss/', label: 'Om oss' },
  { href: '/miljo/', label: 'Miljö' },
  { href: '/kontakt/', label: 'Kontakt' },
];
