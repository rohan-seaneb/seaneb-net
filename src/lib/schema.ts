import { abs, PARENT_URL, SITE } from './i18n';

export const faqLd = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const breadcrumbLd = (crumbs: { name: string; href?: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, ...(c.href ? { item: abs(c.href) } : {}) })),
});

export const serviceLd = (name: string, description: string, path: string, lang: string) => ({
  '@type': 'Service',
  name,
  description,
  url: abs(path),
  inLanguage: lang,
  serviceType: name,
  areaServed: 'Worldwide',
  provider: { '@id': `${SITE}/#organization` },
  brand: { '@type': 'Brand', name: 'Seaneb', url: PARENT_URL },
});
