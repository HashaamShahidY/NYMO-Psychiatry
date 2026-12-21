# NYMO Psychiatry website

Marketing site for `nymopsychiatry.co.uk`, built in **Next.js** (App Router, TypeScript)
on the shared NYMO design system (see [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md)).

```
app/              routes: home, product pages ([slug]), pricing, book-a-demo, legal, 404, sitemap, robots
components/core/  shared NYMO components (header, footer, sections, icons, behaviour runner)
components/site/  this site's interactive product screens
lib/core/         shared behaviour (plain JS, re-initialised on each page view)
lib/site/         content and page data, site-specific behaviour, metadata helper
styles/           theme tokens, core library, premium layer, site styles
public/           logo
```

## Develop

Node 20.9 or newer.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (every page is prerendered as static HTML)
npm run start      # serve the production build
```

## WordPress theme

The same site can be installed on a WordPress site as a theme (an exact copy; page text is
changed here, not in WordPress):

```
npm run build:wp -- --origin=https://nymopsychiatry.co.uk
```

This writes `dist/nymo-psychiatry-theme.zip`. In wp-admin: Appearance > Themes > Add New Theme > Upload
Theme, then Activate; Settings > Permalinks: Post name. Book a Demo enquiries are emailed
(Settings > General sets the address) and kept under Enquiries. The theme's PHP is in
`wordpress/theme/`; see its `readme.txt`. WordPress must sit at the root of the domain, and the
theme folder must stay named `nymo-psychiatry`.

## Deploying on Vercel

Import the repository in Vercel: it detects Next.js, so keep the default settings. Every push
to `main` deploys.

Copies served on `*.vercel.app` send `X-Robots-Tag: noindex` (set in `next.config.ts`) so the
staging site is not indexed; the real domain is unaffected. `/thank-you/` is always noindex and is
left out of the sitemap.

## Still to confirm with NYMO (from the brief)

- Domain, starting price (£149 + VAT a month), logo, contact email, company number and login URL.
- Child and adolescent features, patient portal payments, the integrations list and licensing.
- Controlled drugs wording for NYMO Rx (the site makes no controlled drugs claims for now).
- Real product screenshots and the calm consultation photos the brief asks for: none were
  supplied, so the site uses HTML product screens with made-up patients and no photos.
- The form endpoint: `data-endpoint` on the demo form is empty, so submissions go straight to
  `/thank-you/` until the central NYMO sales endpoint is set.
