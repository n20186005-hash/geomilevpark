import { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { nearbyPath, places } from '@/lib/nearby';
import { SITE_URL, buildAlternates } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  
  const entries: MetadataRoute.Sitemap = [];

  const pages = [
    '',
    '/privacy-policy',
    '/terms-of-service',
    '/cookie-settings',
    nearbyPath(),
    ...places.map(({ slug }) => nearbyPath(slug)),
  ];

  for (const locale of routing.locales) {
    for (const page of pages) {
      entries.push({
        url: `${baseUrl}/${locale}${page}`,
        alternates: { languages: buildAlternates(locale, page).languages },
        changeFrequency: 'weekly',
        priority: page === '' ? 1 : 0.5,
      });
    }
  }

  return entries;
}
