import createMiddleware from 'next-intl/middleware';
import { locales, localePrefix } from './src/navigation';

export default createMiddleware({
  defaultLocale: 'en',
  locales: ['en'],
  localePrefix,
  // English only configuration
  localeDetection: false
});

export const config = {
  // Matcher entries that cover all pages
  matcher: [
    // Match all pathnames except static assets
    '/((?!api|_next|_vercel|.*\\..*).*)',
    // Include root path
    '/',
    // Include role-specific paths
    '/buyer',
    '/seller',
    // Match locale prefix
    '/en/:path*'
  ]
};