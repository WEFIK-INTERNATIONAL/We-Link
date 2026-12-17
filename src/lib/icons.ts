/**
 * Icon registry.
 *
 * Brand marks come from `simple-icons` and are resolved at build time, so
 * nothing from that package reaches the browser — only the single path
 * string each icon needs. LinkedIn is inlined because simple-icons removed
 * it over a trademark request.
 *
 * Brand icons are solid fills; interface icons are strokes. They never
 * appear side by side, so each context stays internally consistent.
 */
import {
  siBehance,
  siCrunchbase,
  siDiscord,
  siFacebook,
  siGravatar,
  siInstagram,
  siMedium,
  siPinterest,
  siQuora,
  siReddit,
  siTelegram,
  siThreads,
  siWhatsapp,
  siWordpress,
  siX,
  siYoutube,
} from 'simple-icons';

import type { IconName } from '~/config/site';

export interface IconDef {
  /** SVG path data, drawn in a 24×24 viewBox. */
  d: string;
  /** Solid icons fill; interface icons stroke. */
  kind: 'fill' | 'stroke';
}

const LINKEDIN_PATH =
  'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

const brand = (d: string): IconDef => ({ d, kind: 'fill' });
const ui = (d: string): IconDef => ({ d, kind: 'stroke' });

export const icons: Record<IconName, IconDef> = {
  // Brand marks
  instagram: brand(siInstagram.path),
  linkedin: brand(LINKEDIN_PATH),
  x: brand(siX.path),
  youtube: brand(siYoutube.path),
  telegram: brand(siTelegram.path),
  discord: brand(siDiscord.path),
  facebook: brand(siFacebook.path),
  threads: brand(siThreads.path),
  reddit: brand(siReddit.path),
  pinterest: brand(siPinterest.path),
  behance: brand(siBehance.path),
  medium: brand(siMedium.path),
  quora: brand(siQuora.path),
  wordpress: brand(siWordpress.path),
  gravatar: brand(siGravatar.path),
  crunchbase: brand(siCrunchbase.path),
  whatsapp: brand(siWhatsapp.path),

  // Interface icons
  globe: ui(
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0c2.5 2.3 3.8 5.5 3.8 9s-1.3 6.7-3.8 9m0-18C9.5 5.3 8.2 8.5 8.2 12s1.3 6.7 3.8 9M3.5 9h17M3.5 15h17',
  ),
  store: ui(
    'M4 9.5V19a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9.5M3 7.2 4.6 4.5A1 1 0 0 1 5.5 4h13a1 1 0 0 1 .9.5L21 7.2a2.6 2.6 0 0 1-4.5 2.4 2.6 2.6 0 0 1-4.5 0 2.6 2.6 0 0 1-4.5 0A2.6 2.6 0 0 1 3 7.2ZM9.5 20v-5h5v5',
  ),
  mail: ui(
    'M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5v-9Zm0 .5 9 6 9-6',
  ),
  briefcase: ui(
    'M3.5 8.5h17a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Zm5 0V6a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 6v2.5M2.5 13h19',
  ),
  grid: ui(
    'M4 4.5h6v6H4v-6Zm10 0h6v6h-6v-6Zm-10 9h6v6H4v-6Zm10 0h6v6h-6v-6Z',
  ),
  pen: ui(
    'M4 20h4l10.5-10.5a2.83 2.83 0 0 0-4-4L4 16v4ZM14.5 5.5l4 4',
  ),
  users: ui(
    'M15.5 20v-1.8a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 18.2V20M9.25 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM21 20v-1.8a3.6 3.6 0 0 0-2.7-3.48M15.5 4.72a3.6 3.6 0 0 1 0 6.96',
  ),
};

/** Standalone arrow used on link rows and cards. */
export const ARROW_PATH = 'M5 12h13M12.5 5.5 19 12l-6.5 6.5';
