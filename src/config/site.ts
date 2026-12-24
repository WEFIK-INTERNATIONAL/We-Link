/**
 * Everything on links.wefik.in lives here. Edit this file and push.
 *
 * The page, the short links, the QR codes and the contact card all read
 * from it.
 */
import type { IconName } from '../lib/icons';

export const site = {
  /** The one place the address is written. */
  url: 'https://links.wefik.in',
  name: 'WEFIK',
  legalName: 'WEFIK International Ltd',
  tagline: 'Real Life Genie for Your Idea',
  title: 'WEFIK links: every official profile and handle',
  description:
    'Every official WEFIK link and handle in one place: website, store, products, social profiles, WhatsApp and email. Open, copy or share any of them in one tap.',
  home: 'https://www.wefik.in/',
  email: 'info@wefik.in',
  phone: '+91 96096 53522',
};

export interface Link {
  name: string;
  href: string;
  /** What people type or paste to find it. Leave out if it has none. */
  handle?: string;
  /** A few words shown with the name when there is no handle. */
  note?: string;
  /** Products have no icon: their logo is src/assets/product-<first slug>. */
  icon?: IconName;
  /**
   * links.wefik.in/<slug>. Add as many as people might guess. The first one
   * goes in the QR code, which has room for nine letters.
   */
  slugs: string[];
}

export const bookACall: Link = {
  name: 'Book a free call',
  href: 'https://www.wefik.in/contact',
  slugs: ['call', 'book', 'contact', 'email', 'mail'],
};

export const groups: { id: string; title: string; links: Link[] }[] = [
  {
    id: 'contact',
    title: 'Website and contact',
    links: [
      { name: 'Website', handle: 'wefik.in', href: site.home, icon: 'globe', slugs: ['website', 'site', 'web'] },
      { name: 'Store', handle: 'wefik.world', href: 'https://www.wefik.world/', icon: 'store', slugs: ['store', 'shop'] },
      { name: 'WhatsApp', handle: site.phone, href: 'https://wa.me/919609653522', icon: 'whatsapp', slugs: ['whatsapp', 'wa'] },
      { name: 'Email', handle: site.email, href: `mailto:${site.email}`, icon: 'mail', slugs: [] },
    ],
  },
  {
    id: 'follow',
    title: 'Follow us',
    links: [
      { name: 'Instagram', handle: '@wefik.in', href: 'https://www.instagram.com/wefik.in/', icon: 'instagram', slugs: ['instagram', 'ig', 'insta'] },
      { name: 'LinkedIn', handle: 'wefik', href: 'https://www.linkedin.com/company/wefik/', icon: 'linkedin', slugs: ['linkedin', 'in'] },
      { name: 'X', handle: '@wefikindia', href: 'https://x.com/wefikindia', icon: 'x', slugs: ['x', 'twitter'] },
      { name: 'YouTube', handle: '@wefikinternational', href: 'https://www.youtube.com/@wefikinternational', icon: 'youtube', slugs: ['youtube', 'yt'] },
      { name: 'Facebook', handle: '@wefikinternational', href: 'https://www.facebook.com/wefikinternational/', icon: 'facebook', slugs: ['facebook', 'fb'] },
      { name: 'Threads', handle: '@wefik.in', href: 'https://www.threads.com/@wefik.in', icon: 'threads', slugs: ['threads', 'th'] },
      { name: 'Telegram', handle: '@wefikofficial', href: 'https://t.me/wefikofficial', icon: 'telegram', slugs: ['telegram', 'tg'] },
      { name: 'Discord', handle: 'discord.gg/SWCdZ3ZKHd', href: 'https://discord.gg/SWCdZ3ZKHd', icon: 'discord', slugs: ['discord', 'dc'] },
    ],
  },
  {
    id: 'products',
    title: 'Our products',
    links: [
      { name: 'WeClip', note: 'AI video editing', href: 'https://www.wefik.in/products/weclip', slugs: ['weclip'] },
      { name: 'Tillivo', note: 'Inventory and billing', href: 'https://www.wefik.in/products/tillivo', slugs: ['tillivo'] },
      { name: 'WEFIK HRMS', note: 'HR management', href: 'https://www.wefik.in/products/wefik-hrms', slugs: ['hrms'] },
      { name: 'ZuEat', note: 'Restaurant management', href: 'https://www.wefik.in/products/zueat', slugs: ['zueat'] },
      { name: 'WeFu', note: 'AI chatbot and support', href: 'https://www.wefik.in/products/wefu', slugs: ['wefu'] },
      { name: 'Kuracode', note: 'Productivity tools', href: 'https://www.wefik.in/products/kuracode', slugs: ['kuracode'] },
    ],
  },
  {
    id: 'pages',
    title: 'On wefik.in',
    links: [
      { name: 'Our work', note: 'Projects and case studies', href: 'https://www.wefik.in/works', icon: 'briefcase', slugs: ['work'] },
      { name: 'All products', note: 'Everything we build', href: 'https://www.wefik.in/products', icon: 'grid', slugs: ['products'] },
      { name: 'Blog', note: 'Articles', href: 'https://www.wefik.in/blogs', icon: 'pen', slugs: ['blog'] },
      { name: 'Careers', note: 'Work with us', href: 'https://www.wefik.in/careers', icon: 'users', slugs: ['careers', 'jobs'] },
    ],
  },
  {
    id: 'also',
    title: 'Also on',
    links: [
      { name: 'Medium', handle: '@wefikindia', href: 'https://wefikindia.medium.com/', icon: 'medium', slugs: ['medium'] },
      { name: 'Behance', handle: 'wefik', href: 'https://www.behance.net/wefik', icon: 'behance', slugs: ['behance'] },
      { name: 'Pinterest', handle: '@wefikinternational', href: 'https://www.pinterest.com/wefikinternational/', icon: 'pinterest', slugs: ['pinterest', 'pin'] },
      { name: 'Reddit', handle: 'u/Wefikinternational', href: 'https://www.reddit.com/user/Wefikinternational/', icon: 'reddit', slugs: ['reddit'] },
      { name: 'Quora', handle: 'WEFIK', href: 'https://www.quora.com/profile/WEFIK', icon: 'quora', slugs: ['quora'] },
      { name: 'Crunchbase', handle: 'wefik', href: 'https://www.crunchbase.com/organization/wefik', icon: 'crunchbase', slugs: ['cb', 'crunchbase'] },
      { name: 'WordPress', handle: '@wefikofficial', href: 'https://profiles.wordpress.org/wefikofficial/', icon: 'wordpress', slugs: ['wordpress', 'wp'] },
      { name: 'Gravatar', handle: 'wefikofficial', href: 'https://gravatar.com/wefikofficial', icon: 'gravatar', slugs: ['gravatar'] },
    ],
  },
];

/**
 * Every short address and where it goes. 307 means temporary: browsers
 * remember permanent redirects, and handles change.
 */
export const redirects: Record<string, { status: 307; destination: string }> = {};

for (const { slugs, href } of [bookACall, ...groups.flatMap((g) => g.links)]) {
  for (const slug of slugs) {
    if (redirects[`/${slug}`]) throw new Error(`Two links use /${slug}`);
    redirects[`/${slug}`] = { status: 307, destination: href };
  }
}

/** The short address of a link, or the link itself if it has no slug. */
export const short = ({ slugs, href }: Link) =>
  slugs[0] ? `${site.url}/${slugs[0]}` : href;
