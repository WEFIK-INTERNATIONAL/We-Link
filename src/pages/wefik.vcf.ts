import { readFileSync } from 'node:fs';
import type { APIRoute } from 'astro';
import { groups, site } from '~/config/site';

/** Contact card (vCard 3.0, which iPhone and Android both import). */
export const GET: APIRoute = () => {
  const photo = readFileSync('public/apple-touch-icon.png').toString('base64');
  const profiles = groups.find((g) => g.id === 'follow')!.links;

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:;${site.name};;;`,
    `FN:${site.name}`,
    `ORG:${site.legalName}`,
    'X-ABShowAs:COMPANY',
    `NOTE:${site.tagline}`,
    `EMAIL;TYPE=INTERNET,WORK:${site.email}`,
    `TEL;TYPE=WORK,CELL:${site.phone.replaceAll(' ', '')}`,
    'ADR;TYPE=WORK:;;;Kolkata;;;India',
    `URL:${site.home}`,
    `item1.URL:${site.url}`,
    'item1.X-ABLabel:All links',
    ...profiles.map((p) => `X-SOCIALPROFILE;TYPE=${p.name.toLowerCase()}:${p.href}`),
    // Long lines continue on the next one after a space.
    `PHOTO;ENCODING=b;TYPE=PNG:${photo}`.match(/.{1,74}/g)!.join('\r\n '),
    'END:VCARD',
    '',
  ];

  return new Response(lines.join('\r\n'), {
    headers: { 'Content-Type': 'text/vcard; charset=utf-8' },
  });
};
