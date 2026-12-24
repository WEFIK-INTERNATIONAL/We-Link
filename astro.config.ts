import { defineConfig } from 'astro/config';
import { redirects, site } from './src/config/site';

export default defineConfig({
  site: site.url,
  trailingSlash: 'never',
  // Plain redirect pages, for local use and any host other than Vercel.
  // On Vercel, vercel.ts answers first with real HTTP redirects.
  redirects,
  build: { inlineStylesheets: 'always', assets: '_a' },
});
