# WEFIK links

[links.wefik.in](https://links.wefik.in): every official WEFIK link and handle
on one page. Tap a link to open it, tap its round button to copy it, or copy
and share the whole list.

## Change a link

Edit [`src/config/site.ts`](src/config/site.ts) and push to `main`. Nothing
else needs touching. The page, the short links, the QR codes, the contact card
and the search engine data are all made from that file.

```ts
{
  name: 'Instagram',
  handle: '@wefik.in',                          // shown and copied; leave out if there is none
  href: 'https://www.instagram.com/wefik.in/',
  icon: 'instagram',                            // from src/lib/icons.ts
  slugs: ['instagram', 'ig', 'insta'],          // links.wefik.in/instagram, /ig and /insta
},
```

- The first slug goes in the QR code and can be up to nine letters.
- Two links with the same slug, or a first slug that is too long, stop the build.
- A new brand icon: import it from [simple-icons](https://simpleicons.org) in
  `src/lib/icons.ts`.
- A new product has no `icon`. Put its logo in
  `src/assets/product-<first slug>.svg` (or `.png`).

## What is on the page

- **Handles / Links** switches what every row shows. The copy buttons copy
  exactly what is shown, as a full address in Links mode.
- **Copy all** copies every handle, or every link. Each section can also be
  copied on its own.
- **Share** (phones) opens a QR code, the phone's share menu, WhatsApp and a
  contact card. On tablets and desktops these are always visible.
- **On desktop**, pointing at a link turns the big QR code into that link's.
- `/qr.svg` and `/qr.png` are plain black-on-white codes for print.

The page follows the visitor's light or dark setting. Links work without
JavaScript; only the copy buttons need it.

## Run it

Needs Node 22.23.4 or newer.

```bash
npm install
```

```bash
npm run dev
```

```bash
npm test
```

`npm test` builds the site and checks that no page points at a wrong
`wefik.in` address and that every short link goes where it should.

## Hosting

Vercel deploys `main`. [`vercel.json`](vercel.json) holds the headers, and
Astro's Vercel adapter turns the slugs into real redirects. They are temporary
(307) on purpose: browsers remember permanent ones, and handles change.

The address of the site is written once, as `site.url` in `site.ts`. It must
match the domain set in Vercel. `link.wefik.in` (without the s) is not this
site: it belongs to the SMTP2GO email service.

## Design

Colours, typeface and the joined pill shape come from
[wefik.in](https://www.wefik.in). The typeface, PP Neue Montreal by Pangram
Pangram, is the same file wefik.in serves. It is a commercial font, so do not
reuse it in other projects.
