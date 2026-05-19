import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  matcher: [
    // Match root route
    '/',
    // Match locales en and ja
    '/(en|ja)/:path*',
    // Match non-static paths but exclude files with extensions (e.g., icons, images)
    '/((?!_next|assets|favicon.ico|.*\\..*).*)',
  ]
};
