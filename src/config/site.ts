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
  /** Optional short-link slug: link.wefik.in/<slug> redirects to href. */
  slug?: string;
}

export interface Product {
  name: string;
  category: string;
  description: string;
  href: string;
  /** Accent colour taken from the product's own brand mark. */
  accent: string;
  /** Optional short-link slug: link.wefik.in/<slug> redirects to href. */
  slug?: string;
}

export interface SimpleLink {
  label: string;
  href: string;
  icon: IconName;
  /** Optional short-link slug: link.wefik.in/<slug> redirects to href. */
  slug?: string;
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
    slug: 'site',
    icon: 'globe',
    tag: 'Main',
  },
  {
    label: 'WEFIK Store',
    description: 'Products and digital goods.',
    href: 'https://www.wefik.world',
    slug: 'store',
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
    slug: 'weclip',
    // Accents mirror how wefik.in itself colour-codes each product.
    accent: '#fb7185',
  },
  {
    name: 'Tillivo',
    category: 'Inventory & Billing',
    description: 'Easy inventory and billing software for retail.',
    href: 'https://wefik.in/products/tillivo',
    slug: 'tillivo',
    accent: '#22d3ee',
  },
  {
    name: 'WEFIK HRMS',
    category: 'HR Management',
    description: 'End-to-end HR management and employee portal.',
    href: 'https://wefik.in/products/wefik-hrms',
    slug: 'hrms',
    accent: '#a3e635',
  },
];

/** Main social accounts — shown as a compact icon row. */
export const socials: SimpleLink[] = [
  { label: 'Instagram', href: 'https://www.instagram.com/wefik.in', icon: 'instagram', slug: 'ig' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/wefik/', icon: 'linkedin', slug: 'in' },
  { label: 'X', href: 'https://twitter.com/wefikindia', icon: 'x', slug: 'x' },
  { label: 'YouTube', href: 'https://youtube.com/@WeFik-wi5kf', icon: 'youtube', slug: 'yt' },
  { label: 'Telegram', href: 'https://t.me/wefikofficial', icon: 'telegram', slug: 'tg' },
  { label: 'Discord', href: 'https://discord.gg/SWCdZ3ZKHd', icon: 'discord', slug: 'dc' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61552791548816', icon: 'facebook', slug: 'fb' },
  { label: 'Threads', href: 'https://www.threads.net/@wefikinternational', icon: 'threads', slug: 'th' },
];

/** Secondary link groups, rendered as tighter rows. */
export const groups: LinkGroup[] = [
  {
    id: 'explore',
    title: 'Explore',
    note: 'Where to go next on wefik.in',
    links: [
      { label: 'Our Work', href: 'https://wefik.in/works', icon: 'briefcase', slug: 'work' },
      { label: 'All Products', href: 'https://wefik.in/products', icon: 'grid', slug: 'products' },
      { label: 'Blog', href: 'https://wefik.in/blogs', icon: 'pen', slug: 'blog' },
      { label: 'Careers', href: 'https://wefik.in/careers', icon: 'users', slug: 'jobs' },
    ],
  },
  {
    id: 'elsewhere',
    title: 'Elsewhere',
    note: 'Writing, portfolios and listings',
    links: [
      { label: 'Medium', href: 'https://wefikindia.medium.com', icon: 'medium', slug: 'medium' },
      { label: 'Behance', href: 'https://www.behance.net/wefik', icon: 'behance', slug: 'behance' },
      { label: 'Pinterest', href: 'https://pin.it/3kfvDqk', icon: 'pinterest', slug: 'pin' },
      { label: 'Reddit', href: 'https://www.reddit.com/user/Wefikinternational', icon: 'reddit', slug: 'reddit' },
      { label: 'Quora', href: 'https://www.quora.com/profile/WEFIK', icon: 'quora', slug: 'quora' },
      { label: 'Crunchbase', href: 'https://www.crunchbase.com/organization/wefik', icon: 'crunchbase', slug: 'cb' },
      { label: 'WordPress', href: 'https://profiles.wordpress.org/wefikofficial', icon: 'wordpress', slug: 'wp' },
      { label: 'Gravatar', href: 'https://gravatar.com/wefikofficial', icon: 'gravatar', slug: 'gravatar' },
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

/**
 * Short links.
 *
 * Every entry above with a `slug` gets a redirect page at
 * `link.wefik.in/<slug>`, built as a static file. Handy for stories,
 * printed material and anywhere a long URL would be awkward.
 *
 * Collected here so the redirect pages and the config can never drift
 * apart: add a `slug` to a link and the route appears on the next build.
 */
export interface ShortLink {
  slug: string;
  href: string;
  /** Human name of the destination, shown on the redirect page. */
  label: string;
}

const collectShortLinks = (): ShortLink[] => {
  const out: ShortLink[] = [];
  const add = (slug: string | undefined, href: string, label: string) => {
    if (slug) out.push({ slug, href, label });
  };

  for (const f of featured) add(f.slug, f.href, f.label);
  for (const p of products) add(p.slug, p.href, p.name);
  for (const s of socials) add(s.slug, s.href, s.label);
  for (const g of groups) {
    for (const l of g.links) add(l.slug, l.href, l.label);
  }

  // A duplicate slug would silently shadow a route, so fail the build.
  const seen = new Set<string>();
  for (const { slug } of out) {
    if (seen.has(slug)) {
      throw new Error(`Duplicate short-link slug: "${slug}"`);
    }
    seen.add(slug);
  }

  return out;
};

export const shortLinks: ShortLink[] = collectShortLinks();
