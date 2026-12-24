/**
 * Icon paths, drawn in a 24×24 box. Brand marks come from simple-icons at
 * build time, so none of that package reaches the browser. LinkedIn is
 * inlined because simple-icons had to remove it.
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

interface Icon {
  d: string;
  /** Brand colour. Black marks have none, so they follow the text colour. */
  color?: string;
  /** Outlined instead of filled. */
  line?: boolean;
}

const brand = ({ path, hex }: { path: string; hex: string }): Icon => ({
  d: path,
  color: hex === '000000' ? undefined : `#${hex}`,
});
const line = (d: string): Icon => ({ d, line: true });

export const icons = {
  instagram: brand(siInstagram),
  linkedin: {
    d: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
    color: '#0A66C2',
  } as Icon,
  x: brand(siX),
  youtube: brand(siYoutube),
  telegram: brand(siTelegram),
  discord: brand(siDiscord),
  facebook: brand(siFacebook),
  threads: brand(siThreads),
  reddit: brand(siReddit),
  pinterest: brand(siPinterest),
  behance: brand(siBehance),
  medium: brand(siMedium),
  quora: brand(siQuora),
  wordpress: brand(siWordpress),
  gravatar: brand(siGravatar),
  crunchbase: brand(siCrunchbase),
  whatsapp: brand(siWhatsapp),

  globe: line('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0c2.5 2.3 3.8 5.5 3.8 9s-1.3 6.7-3.8 9m0-18C9.5 5.3 8.2 8.5 8.2 12s1.3 6.7 3.8 9M3.5 9h17M3.5 15h17'),
  store: line('M4 9.5V19a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9.5M3 7.2 4.6 4.5A1 1 0 0 1 5.5 4h13a1 1 0 0 1 .9.5L21 7.2a2.6 2.6 0 0 1-4.5 2.4 2.6 2.6 0 0 1-4.5 0 2.6 2.6 0 0 1-4.5 0A2.6 2.6 0 0 1 3 7.2ZM9.5 20v-5h5v5'),
  mail: line('M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5v-9Zm0 .5 9 6 9-6'),
  briefcase: line('M3.5 8.5h17a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Zm5 0V6a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 15.5 6v2.5M2.5 13h19'),
  grid: line('M4 4.5h6v6H4v-6Zm10 0h6v6h-6v-6Zm-10 9h6v6H4v-6Zm10 0h6v6h-6v-6Z'),
  pen: line('M4 20h4l10.5-10.5a2.83 2.83 0 0 0-4-4L4 16v4ZM14.5 5.5l4 4'),
  users: line('M15.5 20v-1.8a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 18.2V20M9.25 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM21 20v-1.8a3.6 3.6 0 0 0-2.7-3.48M15.5 4.72a3.6 3.6 0 0 1 0 6.96'),
  copy: line('M11 9h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2ZM5.5 15A1.5 1.5 0 0 1 4 13.500V6a2 2 0 0 1 2-2h7.500A1.5 1.5 0 0 1 15 5.500'),
  check: line('m5 12.500 4.500 4.500L19 7.500'),
  share: line('M12 15V4m0 0L8 8m4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5'),
  arrow: line('M5 12h14m-6-6 6 6-6 6'),
  close: line('m6 6 12 12M18 6 6 18'),
  phone: line('M20.500 16.300v2.300a1.900 1.900 0 0 1-2.100 1.900A17 17 0 0 1 3.500 5.600a1.900 1.900 0 0 1 1.900-2.100h2.300a1.200 1.200 0 0 1 1.200 1c.1.800.3 1.600.6 2.300a1.200 1.200 0 0 1-.3 1.300l-1 1a13.500 13.500 0 0 0 6.700 6.700l1-1a1.200 1.200 0 0 1 1.300-.3c.7.3 1.500.5 2.300.6a1.200 1.200 0 0 1 1 1.200Z'),
  person: line('M12 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.500 20.500a7.500 7.500 0 0 1 15 0'),
  turn: line('M20 4v5h-5M4 20v-5h5M19.300 9A8 8 0 0 0 5.600 7.300M4.700 15a8 8 0 0 0 13.700 1.700'),
};

export type IconName = keyof typeof icons;
