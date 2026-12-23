import type { APIRoute } from 'astro';
import { profile, contact, socials } from '~/config/site';

export const prerender = true;

/**
 * Downloadable contact card.
 *
 * Built from the same config as the page, so the details can never drift.
 * vCard 3.0 is the version iOS and Android both import without complaint.
 *
 * Lines are joined with CRLF because RFC 6350 requires it, and some
 * Android importers genuinely reject bare newlines.
 */
export const GET: APIRoute = () => {
  const phone = contact.whatsappNumber.replace(/[^\d+]/g, '');

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:;${profile.name};;;`,
    `FN:${profile.name}`,
    `ORG:${profile.legalName}`,
    `TITLE:${profile.tagline}`,
    `NOTE:${profile.intro}`,
    `EMAIL;TYPE=INTERNET,WORK:${contact.email}`,
    `TEL;TYPE=WORK,VOICE:${phone}`,
    `ADR;TYPE=WORK:;;;Kolkata;;;India`,
    `URL:${profile.primaryUrl}`,
    `URL;TYPE=Links:${profile.url}`,
    ...socials.map((s) => `X-SOCIALPROFILE;TYPE=${s.label}:${s.href}`),
    `REV:${new Date().toISOString()}`,
    'END:VCARD',
  ];

  return new Response(lines.join('\r\n'), {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="WEFIK.vcf"',
    },
  });
};
