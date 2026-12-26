// Allt innehåll kommer från kundens nuvarande sajt (mit-ab.se). Hitta inte på nytt.
import type { ImageMetadata } from 'astro';
// Illustrationsbilder genererade med Copilot (2026-12-26). Kundens egna foton av personer,
// utmärkelse, verkstad och egna produkter ligger kvar som riktiga foton nedan.
import imgHero from '../assets/img/hero-svets.jpg';
import imgMiljo from '../assets/img/miljo.jpg';
import imgGasol from '../assets/img/lager-gasol.jpg';
import imgSlang from '../assets/img/lager-slang.jpg';
import imgOlja from '../assets/img/lager-olja.jpg';
import imgTatningar from '../assets/img/lager-tatningar.jpg';
import imgHydraulik from '../assets/img/tjanst-hydraulik.jpg';
import imgSvets from '../assets/img/tjanst-svets.jpg';
import imgMaskin from '../assets/img/tjanst-maskinunderhall.jpg';
import imgLager from '../assets/img/lager-oversikt.jpg';
import imgNybygg from '../assets/img/tjanst-nybyggnation.jpg';
const CDN = 'https://images.squarespace-cdn.com/content/v1/65997cf4718a871c96ecb8e6/';

export const img = (id: string | undefined, w: number) => `${CDN}${id}?format=${w}w`;
export const srcset = (id: string | undefined) => [750, 1500, 2500].map((w) => `${img(id, w)} ${w}w`).join(', ');

export interface Photo { id?: string; src?: ImageMetadata; alt: string; w: number; h: number }
export interface Service { slug: string; nr: string; title: string; short: string; body: string[]; points: string[]; image: Photo }
export interface CatalogItem { title: string; text: string; image: Photo; link?: string }

const P = {
  hero: { src: imgHero, alt: 'Svetsare i skyddshjälm svetsar ihop en stålbalk i verkstaden', w: 1536, h: 1024 },
  maskin: { src: imgMaskin, alt: 'Mekaniker drar åt en bult på en industrimaskin', w: 1536, h: 1024 },
  hydraulik: { src: imgHydraulik, alt: 'Hydraulslangar och kopplingar på en tung maskin', w: 1536, h: 1024 },
  nybyggnation: { src: imgNybygg, alt: 'Nysvetsat plogblad i stål under tillverkning i verkstaden', w: 1536, h: 1024 },
  svets: { src: imgSvets, alt: 'Svetsare reparerar en grävskopa', w: 1536, h: 1024 },
  skopa: { id: '328c9541-b908-4e1e-92fa-da7c3379dbe4/renovering_gravskopa.jpg', alt: 'Renovering av grävskopa i verkstaden', w: 1500, h: 1125 },
  verkstad: { id: 'ac6e22d0-e905-4846-900f-6f57f1ce9184/maskin%26industriteknik_rundvik.jpg', alt: 'Maskin & Industritekniks verkstad i Rundvik', w: 1500, h: 1000 },
  sparrens: { id: 'c045f6f0-6510-48c6-b076-4cc06272a088/spa%CC%8Arrens_maskin%26industriteknikinordmaling_2019.jpg', alt: 'Nybyggd spårrensare', w: 1500, h: 1125 },
  storindustri: { id: 'cc156748-b0fb-48a0-b476-f89a8572755f/repstopp.jpg', alt: 'Service under reparationsstopp hos storindustri', w: 1500, h: 1125 },
  aretsForetagare: { id: 'a4b6dae6-63e5-4ae8-9043-72df5abb84b9/a%CC%8Aretsfo%CC%88retagareinordmaling2019.jpg', alt: 'Utmärkelsen Årets Företagare i Nordmaling', w: 1500, h: 1125 },
  vagn: { id: '08e7018a-1572-4570-a6f5-8d7857425425/vagn.jpg', alt: 'Släpvagn byggd av Maskin & Industriteknik', w: 1500, h: 1125 },
  lager: { id: '1704663721795-YVLD1B9H0PB39UI6XI3P/image-asset.jpeg', alt: 'Lager med produkter', w: 2500, h: 1667 },
  tatningar: { src: imgTatningar, alt: 'Tätningar, skrapringar och O-ringar sorterade i en låda', w: 1536, h: 1024 },
  olja: { src: imgOlja, alt: 'Oljefat och dunkar på en pall', w: 1536, h: 1024 },
  hydroscand: { src: imgSlang, alt: 'Hydraulslang och kopplingar på lagerhyllor', w: 1536, h: 1024 },
  gasol: { src: imgGasol, alt: 'Gasolflaskor i rad utanför verkstaden', w: 1536, h: 1024 },
  lagerOversikt: { src: imgLager, alt: 'Lagret med oljedunkar, hydraulslang, tätningar, kopplingar och gasol', w: 1536, h: 1024 },
  miljo: { src: imgMiljo, alt: 'Tallskog vid havet längs Västerbottenskusten', w: 1536, h: 1024 },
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
      image: P.maskin,
    },
    {
      slug: 'hydraulik', nr: '02', title: 'Hydraulik och underhåll',
      short: 'Skräddarsydd design och underhåll av hydrauliska system.',
      body: [
        'Skräddarsydd design och underhåll av hydrauliska system, säkerställande optimal prestanda och pålitlighet för dina industriella behov.',
        'Vi fokuserar på effektivitet och hållbarhet för att maximera livslängden och minska driftstopp.',
      ],
      points: ['Hydraultekniker med bred erfarenhet', 'Slangar och kopplingar från Hydroscand i lager', 'Minst 400 liter hydraulolja i lager'],
      image: P.hydraulik,
    },
    {
      slug: 'svets-metallarbete', nr: '03', title: 'Svetsning och metallarbete',
      short: 'Skräddarsydda svetslösningar med hög kvalitet och precision.',
      body: [
        'Skräddarsydda svetsningslösningar för olika metaller och material, säkerställande hög kvalitet och precision i varje projekt.',
      ],
      points: ['Licensierade svetsare', 'Fullt utrustad svetsverkstad i Rundvik', 'Plåt i lager'],
      image: P.svets,
    },
    {
      slug: 'nybyggnation', nr: '04', title: 'Nybyggnation',
      short: 'Vi bygger skopor, plogar, spårrensare och släpvagnar.',
      body: [
        'Vi bygger nya skopor, plogar och spårrensare och renoverar befintliga. Vi har även byggt släpvagnar.',
        '[PLATSHÅLLARE: kunden fyller i mer om vad som kan byggas på beställning]',
      ],
      points: ['Skopor', 'Plogar', 'Spårrensare', 'Släpvagnar'],
      image: P.nybyggnation,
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
