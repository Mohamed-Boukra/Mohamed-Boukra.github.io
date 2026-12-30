import { defineConfig } from 'astro/config';
import csp from './scripts/csp-integration.ts';

export default defineConfig({
  output: 'static',
  site: 'https://mohamedboukra.cv',
  integrations: [csp()],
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
