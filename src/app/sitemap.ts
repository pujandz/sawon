import type { MetadataRoute } from 'next';
import { cases, site } from '@/content';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', 'about-me/', ...cases.map((c) => `works/${c.slug}/`)].map((p) => ({ url: site.url + p, lastModified: site.updated }));
}
