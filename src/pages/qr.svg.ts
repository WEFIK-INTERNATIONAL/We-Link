import type { APIRoute } from 'astro';
import QRCode from 'qrcode';
import { site } from '~/config/site';

/** For print, at any size. Black on white scans best on paper. */
export const GET: APIRoute = async () =>
  new Response(
    await QRCode.toString(site.url, { type: 'svg', errorCorrectionLevel: 'Q', margin: 4 }),
    { headers: { 'Content-Type': 'image/svg+xml' } },
  );
