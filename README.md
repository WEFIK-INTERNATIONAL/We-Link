# WEFIK Link

The link-in-bio site for **WEFIK International Ltd** — [link.wefik.in](https://link.wefik.in)

A static, hardcoded page. No backend, no database, no admin dashboard, no
authentication, no APIs. Everything it shows lives in one TypeScript file;
change that file and redeploy.

---

## Editing the content

**`src/config/site.ts` is the only file you need.** It holds the profile,
stats, featured links, products, social accounts, secondary link groups and
contact details, all typed so a typo fails the build rather than reaching
the site.

| To change… | Edit |
| --- | --- |
| Name, tagline, intro, location | `profile` |
| The three headline numbers | `stats` |
| The two large cards at the top | `featured` |
| Product showcase | `products` |
| Social icon row | `socials` |
| "Explore" and "Elsewhere" rows | `groups` |
| Email, WhatsApp, book-a-call | `contact` |
| Page title, description, share text | `seo` |

### Adding a link

Add an entry to the relevant array. `icon` must be one of the names in the
`IconName` union — the compiler lists the valid options if you get it wrong.

```ts
{ label: 'Dribbble', href: 'https://dribbble.com/wefik', icon: 'behance' }
```

### Adding an icon

Brand marks come from [`simple-icons`](https://simple-icons.org) and are
resolved at build time, so the package never reaches the browser — only the
one path string each icon needs.

1. Add the name to the `IconName` union in `src/config/site.ts`.
2. Import the icon in `src/lib/icons.ts` and register it:
   `dribbble: brand(siDribbble.path)`.

### Adding a product

Add to `products`, then import its logo in
`src/components/ProductCard.astro` and add it to the `logos` map. Logo tiles
are white, so dark app-icon style marks are what work best. `accent` should
be the product's own brand colour — it drives the category text, the hover
border and the glow.

---

## Short links

Every link in `site.ts` that carries a `slug` also gets its own short URL,
built as a static page:

| Short link | Goes to | | Short link | Goes to |
|---|---|---|---|---|
| `/site` | wefik.in | | `/work` | Our Work |
| `/store` | wefik.world | | `/products` | All Products |
| `/ig` | Instagram | | `/blog` | Blog |
| `/in` | LinkedIn | | `/jobs` | Careers |
| `/x` | X | | `/weclip` | WeClip |
| `/yt` | YouTube | | `/tillivo` | Tillivo |
| `/tg` | Telegram | | `/hrms` | WEFIK HRMS |
| `/dc` | Discord | | `/medium` | Medium |
| `/fb` | Facebook | | `/behance` | Behance |
| `/th` | Threads | | `/pin` | Pinterest |
| `/reddit` | Reddit | | `/quora` | Quora |
| `/cb` | Crunchbase | | `/wp` | WordPress |
| `/gravatar` | Gravatar | | | |

So `link.wefik.in/ig` opens Instagram — handy for stories, printed
material and anywhere a long URL is awkward.

To add one, put a `slug` on any link in `src/config/site.ts`:

```ts
{ label: 'Dribbble', href: 'https://...', icon: 'globe', slug: 'dribbble' },
```

The route appears on the next build. A duplicate slug fails the build
rather than silently shadowing an existing route.

Each redirect page is about 1.4 KB, carries `noindex` so the destination
is what search engines index, and redirects without JavaScript via
`meta refresh`. Because they are ordinary files, they work on any static
host — nothing depends on Vercel's redirect engine.

## Sharing

The **Share** button beside the main call to action opens a sheet with:

- **Share…** — the phone's native share sheet. Only rendered where the
  browser actually supports it.
- **Copy link** — copies the URL and confirms it on the button.
- **A QR code** — rendered to SVG at build time, so no QR library is ever
  sent to the browser.
- **Save contact** — downloads `WEFIK.vcf`, built at `/wefik.vcf` from the
  same config, so the details can never drift from the page.

It is built on the native `<dialog>` element, which brings focus
trapping, Esc-to-close and the top layer for free. The whole feature adds
about 2.4 KB gzipped.

### QR codes for print

Two print-ready files are generated at build time from the same URL:

| File | Use |
| --- | --- |
| `/qr.svg` | Vector — business cards, posters, banners, any size |
| `/qr.png` | 1024px raster — roughly 85mm at 300dpi |

Both are plain black-on-white at error-correction level Q (25%), which is
the most reliable combination for cheap printers, dim light and old phone
cameras. The on-screen code in the share sheet is the branded version; all
three are verified by decoding them in the test pass, not by eye.

## The 404 page

A link-in-bio gets mistyped slugs and links misread off screenshots, so a
dead end is a lost visitor. `/404.html` is branded, carries `noindex`, and
offers the main destinations rather than just apologising.

It is deliberately self-contained rather than built on `Base.astro`, which
hardcodes the homepage's canonical URL, `index, follow` and `ProfilePage`
structured data — all wrong for a 404.

## Running it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run check` runs the TypeScript and Astro diagnostics. `npm run preview`
serves the built output.

---

## Deploying

`npm run build` writes a plain static site to `dist/`. There is no server
to run and nothing to configure at runtime.

### Vercel

`vercel.json` is committed, so there is nothing to set up in the
dashboard:

1. Import `WEFIK-INTERNATIONAL/We-Link` at
   [vercel.com/new](https://vercel.com/new).
2. Leave every build setting alone — framework, build command and output
   directory all come from `vercel.json`.
3. Deploy, then add `link.wefik.in` under **Settings → Domains** and point
   the DNS record at Vercel as it instructs.

`vercel.json` also sets the headers Vercel cannot infer: a one-year
immutable cache on `/_a/*` and `/fonts/*` (both are content-hashed or
replaced only on deploy), a one-day cache on icons and the share image,
and `nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`
and HSTS on everything.

### Anywhere else

Any static host works — Cloudflare Pages, Netlify, S3, ordinary hosting.

- Build command: `npm run build`
- Output directory: `dist`

Hosts other than Vercel ignore `vercel.json`, so set equivalent cache
headers yourself if you want them.

If the domain ever changes, update `site` in `astro.config.mjs` and
`profile.url` in `src/config/site.ts` — they drive the canonical URL, the
structured data and the share image URLs.

---

## How it is built

- **[Astro](https://astro.build)** — ships zero JavaScript by default. The
  page is pre-rendered to a single HTML file at build time.
- **Tailwind CSS v4** for tokens, with component-scoped CSS for everything
  structural. The whole stylesheet is inlined into the HTML, so a visitor
  makes no separate CSS request.
- **TypeScript** throughout.
- **[Lenis](https://lenis.darkroom.engineering)** for smooth scrolling on
  desktop. Scroll reveals use IntersectionObserver and CSS transitions —
  about 1 KB of script instead of the ~44 KB GSAP + ScrollTrigger cost for
  the same fades and staggers.

### What gets sent to the browser

Nothing in the motion layer is loaded eagerly, and some of it is never
loaded at all:

| Condition | Animation JS downloaded |
| --- | --- |
| `prefers-reduced-motion: reduce` | **none** — content renders immediately |
| Phone or tablet | 1.6 KB reveal script; Lenis is skipped |
| Desktop pointer device | 1.6 KB reveal script + Lenis (6 KB) |

The share sheet's script is small enough that Astro inlines it into the
HTML, so it costs no extra request.

Measured transfer over the wire, gzipped:

| | Critical path | Everything |
| --- | --- | --- |
| Mobile | 49 KB | 53 KB |
| Desktop | 49 KB | 59 KB |

That is 8 requests on mobile, 9 on desktop.

The critical path is the HTML (with all CSS inlined) plus one variable
font. Nothing else blocks rendering.

Lenis is deliberately skipped on touch devices: mobile browsers already
have good momentum scrolling, and overriding it costs frames and breaks
pull-to-refresh. Everything loads at browser idle, after first paint.

If scripting is unavailable or the bundle fails, a CSS fallback and a
failsafe timer reveal the content, so the page is never blank.

### Assets

- The WEFIK mark is a hand-traced **333-byte SVG** rather than the original
  57 KB bitmap, so it stays sharp at any size.
- One self-hosted variable font (Geist, latin subset, 29 KB) covers every
  weight on the page.
- Favicons, app icons and the Open Graph image are committed in `public/`.
  They were generated from the mark; regenerate them with `sharp` if the
  logo ever changes.
- Product marks in `src/assets/` are WEFIK's own, taken from
  `wefik.in/products/<slug>/logo.*`. A product with no entry in the
  `logos` map in `ProductCard.astro` renders a monogram in its accent
  colour instead — never substitute a mark you are not sure belongs to
  WEFIK.

### Measured results

Lighthouse, against the production build:

| | Performance | Accessibility | Best Practices | SEO |
| --- | --- | --- | --- | --- |
| Mobile | 100 | 100 | 100 | 100 |
| Desktop | 100 | 100 | 100 | 100 |

Cumulative Layout Shift 0, Total Blocking Time 0 ms. Mobile LCP 1.4 s,
Speed Index 1.0 s; desktop LCP 0.4 s.

---

## Layout

The page is one column on phones and tablets. From 1024px it becomes two:
a sticky identity card on the left and the scrolling links on the right, so
the desktop view is its own design rather than a stretched phone layout.

All external links carry `rel="noopener noreferrer"`, every icon-only link
has an accessible name, and colours meet WCAG AA contrast on every surface.
