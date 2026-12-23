import type { APIRoute } from 'astro';
import QRCode from 'qrcode';
import { profile } from '~/config/site';

export const prerender = true;

/**
 * Print-ready QR code, vector.
 *
 * Points at the same URL as the one in the share sheet, generated from
 * config so it cannot drift. Vector means it stays sharp at any size,
 * from a business card to a pull-up banner.
 *
 * Error correction is set to Q (25%), higher than the on-screen code,
 * because print gets scuffed, folded and photographed at an angle.
 */
export const GET: APIRoute = async () => {
  const svg = await QRCode.toString(profile.url, {
    type: 'svg',
    errorCorrectionLevel: 'Q',
    margin: 2,
    color: { dark: '#06070aff', light: '#ffffffff' },
  });

  return new Response(svg, {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
};
