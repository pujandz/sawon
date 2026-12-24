import type { MetadataRoute } from 'next';
import { cases, site } from '@/content';

type Page = [path: string, changeFrequency: 'weekly' | 'monthly' | 'yearly', priority: number];

/** How often each page tends to change, and how much it matters next to the other pages of this site. */
const pages: Page[] = [
  ['', 'weekly', 1],
  ['about-me/', 'monthly', 0.8],
  ['portfolio/', 'weekly', 0.9],
  ['contact-us/', 'yearly', 0.6],
  ['blog/', 'weekly', 0.6],
  ['llm-info/', 'monthly', 0.5],
  ...cases.map((c): Page => [`${c.slug}/`, 'monthly', c.flagship ? 0.8 : 0.7]),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(([path, changeFrequency, priority]) => ({ url: site.url + path, lastModified: site.updated, changeFrequency, priority }));
}
