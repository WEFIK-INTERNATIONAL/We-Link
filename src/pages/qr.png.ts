import type { APIRoute } from 'astro';
import QRCode from 'qrcode';
import { profile } from '~/config/site';

export const prerender = true;

/**
 * Print-ready QR code, raster.
 *
 * 1024px so it stays crisp at roughly 85mm at 300dpi — larger than any
 * business card or flyer needs. For anything bigger, use `/qr.svg`.
 *
 * Deliberately plain black-on-white: the most reliably scannable
 * combination across cheap printers, dim light and old phone cameras.
 */
export const GET: APIRoute = async () => {
  const buffer = await QRCode.toBuffer(profile.url, {
    type: 'png',
    errorCorrectionLevel: 'Q',
    margin: 2,
    width: 1024,
    color: { dark: '#06070aff', light: '#ffffffff' },
  });

  return new Response(new Uint8Array(buffer), {
    headers: { 'Content-Type': 'image/png' },
  });
};
