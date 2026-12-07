import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://oddknack.com',
  i18n: {
    defaultLocale: 'zh-cn',
    locales: ['zh-cn', 'en', 'zh-tw', 'ja', 'ko', 'fr', 'es'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    build: {
      target: 'esnext',
    },
  },
});
