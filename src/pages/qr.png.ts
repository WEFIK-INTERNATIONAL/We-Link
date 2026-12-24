import type { APIRoute } from 'astro';
import QRCode from 'qrcode';
import { site } from '~/config/site';

/** For print, up to about 8 cm wide. Use /qr.svg for anything bigger. */
export const GET: APIRoute = async () =>
  new Response(
    new Uint8Array(await QRCode.toBuffer(site.url, { errorCorrectionLevel: 'Q', margin: 4, width: 1024 })),
    { headers: { 'Content-Type': 'image/png' } },
  );
