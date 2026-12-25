import { site } from './site';
export const breadcrumb = (items: { href: string; label: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [{ href: '/', label: 'Start' }, ...items].map((i, n) => ({ '@type': 'ListItem', position: n + 1, name: i.label, item: new URL(i.href, site.url).href })),
});
export const service = (name: string, description: string, path: string) => ({
  '@context': 'https://schema.org', '@type': 'Service', name, description, url: new URL(path, site.url).href,
  provider: { '@id': `${site.url}/#foretag` }, areaServed: site.area,
});
