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
   * goes in the QR code; the shortest one in addresses like /ig+yt. Never
   * change or remove one: it may be printed, or in somebody's chat.
   */
  slugs: string[];
  /** Other words people may use when they look for it. Never shown. */
  about?: string;
}

export const bookACall: Link = {
  name: 'Book a free call',
  note: 'Tell us your idea',
  href: 'https://www.wefik.in/contact',
  icon: 'phone',
  slugs: ['call', 'book', 'contact', 'email', 'mail'],
  about: 'idea talk meeting quote price cost hire project build make website app design branding shopify marketing help sell online',
};

export const groups: { id: string; title: string; links: Link[] }[] = [
  {
    id: 'contact',
    title: 'Website and contact',
    links: [
      bookACall,
      { name: 'Website', handle: 'wefik.in', href: site.home, icon: 'globe', slugs: ['website', 'site', 'web'], about: 'home company agency' },
      { name: 'Store', handle: 'wefik.world', href: 'https://www.wefik.world/', icon: 'store', slugs: ['store', 'shop'], about: 'buy purchase order' },
      { name: 'WhatsApp', handle: site.phone, href: 'https://wa.me/919609653522', icon: 'whatsapp', slugs: ['whatsapp', 'wa'], about: 'chat message phone number' },
      { name: 'Email', handle: site.email, href: `mailto:${site.email}`, icon: 'mail', slugs: [], about: 'mail id address write' },
    ],
  },
  {
    id: 'follow',
    title: 'Follow us',
    links: [
      { name: 'Instagram', handle: '@wefik.in', href: 'https://www.instagram.com/wefik.in/', icon: 'instagram', slugs: ['instagram', 'ig', 'insta'], about: 'photos reels social follow' },
      { name: 'LinkedIn', handle: 'wefik', href: 'https://www.linkedin.com/company/wefik/', icon: 'linkedin', slugs: ['linkedin', 'in'], about: 'social follow' },
      { name: 'X', handle: '@wefikindia', href: 'https://x.com/wefikindia', icon: 'x', slugs: ['x', 'twitter'], about: 'tweets social follow' },
      { name: 'YouTube', handle: '@wefikinternational', href: 'https://www.youtube.com/@wefikinternational', icon: 'youtube', slugs: ['youtube', 'yt'], about: 'videos watch social follow' },
      { name: 'Facebook', handle: '@wefikinternational', href: 'https://www.facebook.com/wefikinternational/', icon: 'facebook', slugs: ['facebook', 'fb'], about: 'social follow' },
      { name: 'Threads', handle: '@wefik.in', href: 'https://www.threads.com/@wefik.in', icon: 'threads', slugs: ['threads', 'th'] },
      { name: 'Telegram', handle: '@wefikofficial', href: 'https://t.me/wefikofficial', icon: 'telegram', slugs: ['telegram', 'tg'], about: 'chat channel' },
      { name: 'Discord', handle: 'discord.gg/SWCdZ3ZKHd', href: 'https://discord.gg/SWCdZ3ZKHd', icon: 'discord', slugs: ['discord', 'dc'], about: 'chat community' },
    ],
  },
  {
    id: 'products',
    title: 'Our products',
    links: [
      { name: 'WeClip', note: 'AI video editing', href: 'https://www.wefik.in/products/weclip', slugs: ['weclip'], about: 'clips shorts reels creator' },
      { name: 'Tillivo', note: 'Inventory and billing', href: 'https://www.wefik.in/products/tillivo', slugs: ['tillivo'], about: 'stock shop store retail sales pos' },
      { name: 'WEFIK HRMS', note: 'HR management', href: 'https://www.wefik.in/products/wefik-hrms', slugs: ['hrms'], about: 'employees staff attendance leave' },
      { name: 'ZuEat', note: 'Restaurant management', href: 'https://www.wefik.in/products/zueat', slugs: ['zueat'], about: 'cafe kitchen food table booking billing' },
      { name: 'WeFu', note: 'AI chatbot and support', href: 'https://www.wefik.in/products/wefu', slugs: ['wefu'], about: 'customer help' },
      { name: 'Kuracode', note: 'Productivity tools', href: 'https://www.wefik.in/products/kuracode', slugs: ['kuracode'], about: 'browser extensions chrome' },
    ],
  },
  {
    id: 'pages',
    title: 'On wefik.in',
    links: [
      { name: 'Our work', note: 'Projects and case studies', href: 'https://www.wefik.in/works', icon: 'briefcase', slugs: ['work'], about: 'portfolio examples clients' },
      { name: 'All products', note: 'Everything we build', href: 'https://www.wefik.in/products', icon: 'grid', slugs: ['products'], about: 'software' },
      { name: 'Blog', note: 'Articles', href: 'https://www.wefik.in/blogs', icon: 'pen', slugs: ['blog'], about: 'read news tips' },
      { name: 'Careers', note: 'Work with us', href: 'https://www.wefik.in/careers', icon: 'users', slugs: ['careers', 'jobs'], about: 'hiring vacancy join team internship' },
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

for (const { slugs, href } of groups.flatMap((g) => g.links)) {
  for (const slug of slugs) {
    if (redirects[`/${slug}`]) throw new Error(`Two links use /${slug}`);
    redirects[`/${slug}`] = { status: 307, destination: href };
  }
}

/** The short address of a link, or the link itself if it has no slug. */
export const short = ({ slugs, href }: Link) =>
  slugs[0] ? `${site.url}/${slugs[0]}` : href;

/** Its name in addresses that hold several links, like /ig+yt. */
export const key = ({ name, slugs }: Link) =>
  slugs.toSorted((a, b) => a.length - b.length)[0] ?? name.toLowerCase();

/** Wishes to tap before anything is typed. Each one must find a link. */
export const examples = [
  'I have an idea',
  'Show me your work',
  'Software for my restaurant',
  'Edit my videos',
  'I want a job',
];

/** Every word that should find a link: what it is called, and what it is for. */
export const words = ({ name, note = '', slugs, about = '' }: Link) => ({
  names: `${name} ${slugs[0] ?? ''}`.trim(),
  about: [note, ...slugs.slice(1), about].join(' ').trim(),
});
