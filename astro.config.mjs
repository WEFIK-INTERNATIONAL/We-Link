// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://link.wefik.in',
  trailingSlash: 'never',
  compressHTML: true,
  prefetch: false,
  build: { inlineStylesheets: 'always', assets: '_a' },
  vite: {
    plugins: [tailwindcss()],
    build: { cssMinify: 'lightningcss', assetsInlineLimit: 2048 },
  },
  image: { responsiveStyles: true },
});
