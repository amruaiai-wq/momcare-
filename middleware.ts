import createMiddleware from 'next-intl/middleware';

const locales = ['th', 'en'];
const defaultLocale = 'th';

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always'
});

export const config = {
  matcher: [
    // Match all pathnames except for
    // - API routes
    // - Next.js internals
    // - Static files
    '/((?!api|_next|_vercel|.*\\.[\\w]+$).*)',
  ]
};
