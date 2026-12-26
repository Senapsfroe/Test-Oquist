import { site, img, photos } from './site';

export const business = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${site.url}/#foretag`,
  name: site.name,
  alternateName: site.short,
  url: site.url + '/',
  email: site.email,
  telephone: '+46-930-305 25',
  image: img(photos.verkstad.id, 1500),
  taxID: site.orgnr,
  address: { '@type': 'PostalAddress', streetAddress: site.street, postalCode: site.zip.replace(' ', ''), addressLocality: site.city, addressRegion: site.region, addressCountry: 'SE' },
  areaServed: ['Västerbotten', 'Västernorrland', 'Norrbotten'],
  knowsAbout: ['Hydraulik', 'Svetsning', 'Maskinunderhåll', 'Metallbearbetning'],
  award: 'Årets Företagare i Nordmaling',
  sameAs: [site.facebook].filter(Boolean),
  hasCredential: { '@type': 'EducationalOccupationalCredential', name: 'ISO 14001', credentialCategory: 'certification', about: 'Miljöledningssystem' },
};
export const breadcrumb = (items: { href: string; label: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [{ href: '/', label: 'Start' }, ...items].map((i, n) => ({ '@type': 'ListItem', position: n + 1, name: i.label, item: new URL(i.href, site.url).href })),
});
export const service = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org', '@type': 'Service', name, description, url: new URL(path, site.url).href,
  provider: { '@id': `${site.url}/#foretag` }, areaServed: site.area,
});
