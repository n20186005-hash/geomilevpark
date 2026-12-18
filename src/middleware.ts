import createMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const handleRouting = createMiddleware({
  ...routing,
  localePrefix: 'always'
});

export default function middleware(request: NextRequest) {
  const response = handleRouting(request);
  const pathname = request.nextUrl.pathname.replace(/\/$/, '');

  if (routing.locales.some(locale => pathname === `/${locale}`)) {
    // The park homepage publishes its alternates in both the HTML and sitemap.
    response.headers.delete('link');
  }

  return response;
}

export const config = {
  // Skip all paths that should not be internationalized
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
