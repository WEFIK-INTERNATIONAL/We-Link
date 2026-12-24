import { redirects } from './src/config/site.ts';

const forever = 'public, max-age=31536000, immutable';

/** Vercel settings. In TypeScript so short links come from the site config. */
export const config = {
  framework: 'astro',
  buildCommand: 'npm run build',
  outputDirectory: 'dist',
  trailingSlash: false,
  cleanUrls: true,
  // Temporary (307), because browsers remember permanent ones for good and
  // handles do change.
  redirects: Object.entries(redirects).map(([source, destination]) => ({
    source,
    destination,
    permanent: false,
  })),
  headers: [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      ],
    },
    { source: '/_a/(.*)', headers: [{ key: 'Cache-Control', value: forever }] },
    { source: '/fonts/(.*)', headers: [{ key: 'Cache-Control', value: forever }] },
    {
      source: '/(favicon.svg|favicon.ico|apple-touch-icon.png|icon-192.png|icon-512.png|icon-maskable-512.png|og.png|site.webmanifest)',
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
    },
  ],
};
