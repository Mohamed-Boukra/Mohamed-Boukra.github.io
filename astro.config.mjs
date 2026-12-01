import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://mohamed-boukra.github.io',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
