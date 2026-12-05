// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const locales = { en: 'en', ru: 'ru', de: 'de', fr: 'fr', it: 'it', es: 'es', pl: 'pl', ro: 'ro', nl: 'nl', ar: 'ar' };

export default defineConfig({
  site: 'https://www.seaneb.net',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales },
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
