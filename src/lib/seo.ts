// Centralized SEO constants and helpers.
// The canonical domain uses the www host (Google Search Console shows
// www.geomilevpark.com as the primary ranking host).

export const SITE_URL = 'https://www.geomilevpark.com';

// next-intl locales that are actually published. (Dead 'el'/'tr' variants
// referenced in older metadata have been removed.)
export const PUBLISHED_LOCALES = ['zh', 'en', 'bg'] as const;

export type PublishedLocale = (typeof PUBLISHED_LOCALES)[number];

/**
 * Build canonical + hreflang alternates for a given locale and in-locale path.
 * `path` should be the sub-path WITHOUT the locale prefix and WITHOUT a leading
 * slash (e.g. '' for home, 'privacy-policy' for the privacy page).
 */
export function buildAlternates(locale: string, path = '') {
  const clean = path && !path.startsWith('/') ? `/${path}` : path;
  const xDefault = 'bg'; // bg is the default locale
  return {
    canonical: `${SITE_URL}/${locale}${clean}`,
    languages: {
      zh: `${SITE_URL}/zh${clean}`,
      en: `${SITE_URL}/en${clean}`,
      bg: `${SITE_URL}/bg${clean}`,
      'x-default': `${SITE_URL}/${xDefault}${clean}`,
    },
  };
}

/** OpenGraph / hreflang BCP-47 locale codes per published locale. */
export function ogLocale(locale: string): string {
  switch (locale) {
    case 'zh':
      return 'zh_CN';
    case 'bg':
      return 'bg_BG';
    case 'en':
    default:
      return 'en_US';
  }
}

/** HTML lang attribute per published locale. */
export function htmlLang(locale: string): string {
  switch (locale) {
    case 'zh':
      return 'zh-CN';
    case 'bg':
      return 'bg';
    case 'en':
    default:
      return 'en';
  }
}
