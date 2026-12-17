/**
 * WEFIK Link — single source of truth.
 *
 * Everything the page shows lives here. To change a link, a product, a
 * social account or the contact details, edit this file and redeploy.
 * No other file needs to be touched.
 */

export type IconName =
  | 'globe'
  | 'store'
  | 'mail'
  | 'whatsapp'
  | 'instagram'
  | 'linkedin'
  | 'x'
  | 'youtube'
  | 'telegram'
  | 'discord'
  | 'facebook'
  | 'threads'
  | 'reddit'
  | 'pinterest'
  | 'behance'
  | 'medium'
  | 'quora'
  | 'wordpress'
  | 'gravatar'
  | 'crunchbase'
  | 'briefcase'
  | 'grid'
  | 'pen'
  | 'users';

export interface FeaturedLink {
  label: string;
  description: string;
  href: string;
  icon: IconName;
  /** Shown as a small tag in the corner of the card. */
  tag?: string;
}

export interface Product {
  name: string;
  category: string;
  description: string;
  href: string;
  /** Accent colour taken from the product's own brand mark. */
  accent: string;
}

export interface SimpleLink {
  label: string;
  href: string;
  icon: IconName;
}

export interface LinkGroup {
  id: string;
  title: string;
  /** Short line under the group heading. */
  note?: string;
  links: SimpleLink[];
}

export const profile = {
  name: 'WEFIK',
  legalName: 'WEFIK International Ltd',
  tagline: 'Real Life Genie for Your Idea',
  /** Longer intro used under the name and in the page description. */
  intro:
    'A design and development studio in Kolkata building websites, apps, brands and our own software products.',
  location: 'Kolkata, India',
  verified: true,
  domain: 'link.wefik.in',
  url: 'https://link.wefik.in',
  primaryUrl: 'https://wefik.in',
} as const;

/** Headline numbers shown in the identity panel. */
export const stats = [
  { value: '50+', label: 'projects delivered' },
  { value: '30+', label: 'clients served' },
  { value: '3', label: 'products built' },
] as const;

/** The two destinations that get full hero treatment. */
export const featured: FeaturedLink[] = [
  {
    label: 'Official Website',
    description: 'Work, services and studio.',
    href: 'https://wefik.in',
    icon: 'globe',
    tag: 'Main',
  },
  {
    label: 'WEFIK Store',
    description: 'Products and digital goods.',
    href: 'https://www.wefik.world',
    icon: 'store',
    tag: 'Shop',
  },
];

/** WEFIK's own software. Accents come from each product's brand mark. */
export const products: Product[] = [
  {
    name: 'WeClip',
    category: 'AI Video Editing',
    description: 'AI-powered automatic video editing and clipping.',
    href: 'https://wefik.in/products/weclip',
    // Accents mirror how wefik.in itself colour-codes each product.
    accent: '#fb7185',
  },
  {
    name: 'Tillivo',
    category: 'Inventory & Billing',
    description: 'Easy inventory and billing software for retail.',
    href: 'https://wefik.in/products/tillivo',
    accent: '#22d3ee',
  },
  {
    name: 'WEFIK HRMS',
    category: 'HR Management',
    description: 'End-to-end HR management and employee portal.',
    href: 'https://wefik.in/products/wefik-hrms',
    accent: '#a3e635',
  },
];

/** Main social accounts — shown as a compact icon row. */
export const socials: SimpleLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/wefik.in', icon: 'instagram' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/wefik/', icon: 'linkedin' },
  { label: 'X', href: 'https://twitter.com/wefikindia', icon: 'x' },
  { label: 'YouTube', href: 'https://youtube.com/@WeFik-wi5kf', icon: 'youtube' },
  { label: 'Telegram', href: 'https://t.me/wefikofficial', icon: 'telegram' },
  { label: 'Discord', href: 'https://discord.gg/SWCdZ3ZKHd', icon: 'discord' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61552791548816', icon: 'facebook' },
  { label: 'Threads', href: 'https://www.threads.net/@wefikinternational', icon: 'threads' },
];

/** Secondary link groups, rendered as tighter rows. */
export const groups: LinkGroup[] = [
  {
    id: 'explore',
    title: 'Explore',
    note: 'Where to go next on wefik.in',
    links: [
      { label: 'Our Work', href: 'https://wefik.in/works', icon: 'briefcase' },
      { label: 'All Products', href: 'https://wefik.in/products', icon: 'grid' },
      { label: 'Blog', href: 'https://wefik.in/blogs', icon: 'pen' },
      { label: 'Careers', href: 'https://wefik.in/careers', icon: 'users' },
    ],
  },
  {
    id: 'elsewhere',
    title: 'Elsewhere',
    note: 'Writing, portfolios and listings',
    links: [
      { label: 'Medium', href: 'https://wefikindia.medium.com', icon: 'medium' },
      { label: 'Behance', href: 'https://www.behance.net/wefik', icon: 'behance' },
      { label: 'Pinterest', href: 'https://pin.it/3kfvDqk', icon: 'pinterest' },
      { label: 'Reddit', href: 'https://www.reddit.com/user/Wefikinternational', icon: 'reddit' },
      { label: 'Quora', href: 'https://www.quora.com/profile/WEFIK', icon: 'quora' },
      { label: 'Crunchbase', href: 'https://www.crunchbase.com/organization/wefik', icon: 'crunchbase' },
      { label: 'WordPress', href: 'https://profiles.wordpress.org/wefikofficial', icon: 'wordpress' },
      { label: 'Gravatar', href: 'https://gravatar.com/wefikofficial', icon: 'gravatar' },
    ],
  },
];

export const contact = {
  email: 'info@wefik.in',
  whatsappNumber: '+91 96096 53522',
  whatsappHref: 'https://api.whatsapp.com/send?phone=919609653522',
  bookCallHref: 'https://wefik.in/contact',
} as const;

export const seo = {
  title: 'WEFIK — Real Life Genie for Your Idea',
  description:
    'Every official WEFIK link in one place: our website, store, products (WeClip, Tillivo, WEFIK HRMS), social accounts and contact details.',
  ogImageAlt: 'WEFIK — Real Life Genie for Your Idea',
  themeColor: '#0a0a0a',
  locale: 'en_IN',
} as const;

/** Total link count, used in the footer. */
export const totalLinks =
  featured.length +
  products.length +
  socials.length +
  groups.reduce((n, g) => n + g.links.length, 0) +
  2; // email + whatsapp
