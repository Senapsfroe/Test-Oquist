import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://www.mit-ab.se',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
});
