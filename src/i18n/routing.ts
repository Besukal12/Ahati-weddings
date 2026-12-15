import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'am'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  localeCookie: {name: 'AHATI_LOCALE', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax'},
});
