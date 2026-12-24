import type { Metadata } from 'next';
import { mdPath } from '@/lib/markdown';
import { answers, cases, facts, me, services, site, talk, type CaseStudy } from '@/content';

const PERSON = `${site.url}#person`;

type Page = { title: string; description: string; path?: string; ogTitle?: string; ogDescription?: string; type?: 'website' | 'article' | 'profile' };
export function pageMeta({ title, description, path = '', ogTitle = title, ogDescription = description, type = 'website' }: Page): Metadata {
  const url = site.url + path;
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    authors: [{ name: me.name, url: site.url }],
    alternates: { canonical: url, types: { 'text/markdown': site.url + mdPath(path) } },
    verification: { google: site.searchConsole },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: { type, siteName: me.name, title: ogTitle, description: ogDescription, url, images: [{ url: `${site.url}og.jpg`, width: 1200, height: 630, alt: 'Sawon Saha, SEO / AEO enthusiast in Dhaka, Bangladesh' }] },
    twitter: { card: 'summary_large_image' },
    icons: { icon: [{ url: '/icon-32.png', type: 'image/png', sizes: '32x32' }, { url: '/icon-192.png', type: 'image/png', sizes: '192x192' }], apple: '/apple-touch-icon.png' },
  };
}

/* structured data: only what the pages show */
const address = { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' };
const certificates: [string, string][] = [
  ['Google Analytics Individual Qualification', 'Google'],
  ['Semrush SEO Toolkit Certification, Advanced', 'Semrush'],
  ['Foundations of Digital Marketing and E-commerce', 'Google, through Coursera'],
  ['Introduction to Search Engine Optimization', 'Coursera'],
];
const person = {
  '@type': 'Person', '@id': PERSON, name: me.name, url: site.url, image: `${site.url}media/faces/sawon-saha.jpg`,
  jobTitle: 'SEO Team Lead, SEO / AEO Enthusiast', email: `mailto:${me.email}`, telephone: me.phone, description: facts.intro, address,
  worksFor: { '@type': 'Organization', name: 'Algomindz' },
  knowsAbout: ['Search engine optimization', 'Answer engine optimization', 'Technical SEO', 'On-page SEO', 'Link building', 'Local SEO', 'Keyword research', 'Structured data', 'Google AI Overviews'],
  hasCredential: certificates.map(([name, by]) => ({ '@type': 'EducationalOccupationalCredential', name, credentialCategory: 'certificate', recognizedBy: { '@type': 'Organization', name: by } })),
  subjectOf: { '@type': 'WebPage', name: `${talk.event} speakers`, url: talk.url },
  sameAs: [me.linkedin, me.twitter, me.quora, me.medium],
};
const crumbs = (...list: [string, string][]) => ({ '@type': 'BreadcrumbList', itemListElement: [['Home', site.url], ...list].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) });

export const homeData = [
  { '@type': 'WebSite', '@id': `${site.url}#website`, url: site.url, name: me.name, inLanguage: 'en', publisher: { '@id': PERSON } },
  person,
  {
    '@type': 'ProfessionalService', '@id': `${site.url}#service`, name: `${me.name}, SEO and AEO services`, url: site.url, image: `${site.url}og.jpg`, telephone: me.phone, email: me.email, founder: { '@id': PERSON }, address,
    areaServed: ['Bangladesh', 'United States', 'United Kingdom', 'Canada', 'Australia', 'United Arab Emirates'],
    makesOffer: services.list.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.t.split(':')[0], description: s.t } })),
  },
  { '@type': 'ItemList', name: 'SEO case studies', itemListElement: cases.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: `${site.url}${c.slug}/` })) },
  { '@type': 'FAQPage', '@id': `${site.url}#faq`, mainEntity: answers.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];
export const caseData = (c: CaseStudy) => {
  const url = `${site.url}${c.slug}/`;
  return [
    { '@type': 'Article', '@id': `${url}#article`, headline: c.seo.title, description: c.seo.description, url, mainEntityOfPage: url, image: `${site.url}media/cases/${c.slug}/01.webp`, dateModified: site.updated, inLanguage: 'en', author: { '@type': 'Person', '@id': PERSON, name: me.name, url: site.url }, publisher: { '@id': PERSON }, about: c.seo.about.map((name) => ({ '@type': 'Thing', name })) },
    person,
    crumbs(['Work', `${site.url}#work`], [c.name, url]),
  ];
};
/** Portfolio, contact, blog and LLM info. */
export const pageData = (type: 'CollectionPage' | 'ContactPage' | 'WebPage', name: string, path: string, title: string) => [
  { '@type': type, '@id': `${site.url}${path}#page`, url: site.url + path, name: title, inLanguage: 'en', about: { '@id': PERSON }, ...(type === 'CollectionPage' && { hasPart: cases.map((c) => ({ '@id': `${site.url}${c.slug}/#article` })) }) },
  person,
  crumbs([name, site.url + path]),
];
export const aboutData = [
  { '@type': 'ProfilePage', '@id': `${site.url}about-me/#page`, url: `${site.url}about-me/`, name: facts.title, dateModified: site.updated, inLanguage: 'en', mainEntity: { '@id': PERSON } },
  person,
  crumbs(['About', `${site.url}about-me/`]),
];
