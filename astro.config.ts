import vercel from '@astrojs/vercel';
import { defineConfig } from 'astro/config';
import { redirects, site } from './src/config/site';

export default defineConfig({
  site: site.url,
  trailingSlash: 'never',
  redirects,
  // The page is plain files. The adapter only turns the redirects into real
  // ones on Vercel; without it they would be pages that forward the visitor.
  adapter: vercel(),
  build: { inlineStylesheets: 'always', assets: '_a' },
});
