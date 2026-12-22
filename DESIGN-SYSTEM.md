# NYMO specialist sites: shared design system

Crawled from https://www.nymoneuro.co.uk on 18 Dec 2026 (WordPress + Elementor, custom theme
`nymo-neuro-child`, styles in `nymo-site.css`, `nymo-synapse.css`, scripts in `nymo-synapse.js`).
Every NYMO specialist site (Neuro, Medical Cannabis, Psychiatry and the next ones) reuses the components
below. Only the theme tokens, menus, copy and screens change per site.

## How it is organised in this repo

Every NYMO site is a Next.js app (App Router, TypeScript), statically generated and deployed
from GitHub to Vercel.

```
styles/core/nymo-core.css     component library (reads tokens only, never hard-coded brand colours)
styles/core/nymo-premium.css  premium layer on top of core: dark glass header, ink surfaces with glow
                              pools / grid / grain, gradient headline words (<em>), glass cards on dark,
                              3D stages, floating chips, pointer tilt + spotlight
lib/core/behaviour.js         shared behaviour: header, mega menu, mobile drawer, reveals, accordions,
                              steppers, network canvas, 3D globe, tilt/spotlight, parallax orbs,
                              cookie consent, tracking, form validation
components/core/              shared React components: Chrome (header, drawer, footer, cookie banner),
                              Sections (section heads, cards, Stage, Globe, Stepper, FAQ, CTA band,
                              page heroes, JSON-LD), Icon, A (link), UtilityPage, NymoBehaviour
styles/site/theme.css         token values for that site
lib/site/content.ts           that site's menus, copy and page data (typed)
lib/site/behaviour.js         that site's interactive product screens
components/site/Mocks.tsx     markup for those screens
app/                          routes: home, [slug] (product pages), pricing, book-a-demo, legal pages,
                              not-found, sitemap.ts, robots.ts
```

Behaviour stays framework-free: `<NymoBehaviour/>` (in the root layout) calls `initCore(signal)` and
`initSite(signal)` on every page view, and aborts the previous run on a route change, so listeners,
observers and animation loops never pile up. Components only render markup with the `data-*` hooks
below. Links to `/book-a-demo/` stay plain `<a>` (the attribution script adds `?intent&from&btn` on
click); other internal links use `next/link` through `<A>`.

To start a new NYMO site: copy this repo, change `styles/site/theme.css`, the menu and page data in
`lib/site/content.ts`, the screens in `components/site/Mocks.tsx` + `lib/site/behaviour.js`, and the
page copy in `app/`.

Premium / 3D building blocks (markup hooks):

| Hook | What it does |
| --- | --- |
| `<canvas class="globe" data-globe data-labels="A,B,C">` | rotating 3D network globe; labelled hubs trade signals; `data-scale`, `data-cx/cy`, `data-points`, `data-show-labels="false"`; `canvas.nymoSend("A","B")` fires a signal from code |
| `.stage3d[data-tilt] > .tilt` | screen floats in perspective and follows the pointer (`data-rx/ry` base angles) |
| `.sec-dark.on-dark` | dark section with glow pools, grid and grain; cards and tiles turn to glass |
| `.orb.a/.b[data-parallax]` | blurred glow orbs that drift on scroll |
| `.chip3d.c1/.c2` | floating glass fact chips |
| `<em>` inside dark H1/H2 | gradient words in the site's on-dark tints |
| `<canvas ... data-calm>` | calm globe: slower turn, no signals sent on its own (Psychiatry) |

All motion stops under `prefers-reduced-motion` (globe draws one still frame, tilt off).

## What NYMO Neuro does (the patterns to keep)

| Pattern | On NYMO Neuro | Reused as |
|---|---|---|
| Header | Transparent over a dark hero, logo mark + "NYMO" bold + product name light, dropdowns, "Log in" text link, white pill "Book a demo →" | `.hdr`, `.logo` |
| Mega menu | White card, 22px radius, big soft shadow, columns of items: 34px icon tile + bold name + one-line description; a dark promo tile on the right | `.mega`, `.mi` |
| Hero | Near-black ink background, interactive node network (no on-screen hint text), eyebrow pill, huge headline with a gradient span, solid + ghost buttons, a stat | `.hero`, `[data-network]` |
| Eyebrow | 13px, 700, uppercase, +0.08em tracking, coloured dot before it | `.eyebrow` |
| Trust grid | Small white cards: line icon + standard name + one-line descriptor | `.trust` |
| Product tour | Tabs (01 GP referral, 02 Intake ...) over a dark rounded panel with HTML-built screens using fictional patients; "Live demo – click anything to try it" pill | `.panel-dark`, `.screen`, `.live-pill` |
| Workflow stepper | Dark rounded panel, numbered nodes on a line, active node highlighted, detail card underneath with a status tag ("Automated") | `.stepper` |
| Feature cards | Icon tile, H3, short text, small tag chips | `.card`, `.chip` |
| Solution cards | Four across, whole card is a link, "Explore … →" | `.card-link` |
| Branded websites | Browser-frame mockups of fictional clinic brands | `.browser` |
| Stats band | Huge number with gradient, cards on dark | not used (no claims) |
| Pricing builder | Step 1 service type, step 2 team size, step 3 add-ons, live summary card on dark | `/pricing/` quote builder |
| FAQ | Rows with hairline dividers, + / × toggle, first open | `.faq` |
| Demo form | White card, 4 fields (name, business, phone, email), full-width button, privacy line with lock | `.form-card` |
| Final CTA | Dark band, H2 left, buttons right | `.cta-band` |
| Footer | Dark, logo + strapline, link columns, NYMO family chips, assurance chips, legal links | `.ftr` |
| Motion | Scroll reveal (fade + 24px rise), staggered children, hero rise-in, everything visible after 3.5s if JS fails | `.reveal` |
| Focus | 3px outline, 2px offset | `:focus-visible` |

## Neuro tokens (as crawled) and the Psychiatry equivalents

| Role | Neuro | Psychiatry (from brief) |
|---|---|---|
| Ink / dark surfaces | `#060A1A`, `#0A1030` | Navy `#17324D`, deep `#0E2236` |
| Primary (buttons, links) | Blue `#3D5AFE` | Indigo `#3E4C8C` (solid Book a Demo everywhere) |
| Spark / highlight | Orange `#FF7A45` | Amber `#F2B84B` (small highlights only) |
| On-dark accent | Cyan `#4FD1FF` | Soft indigo `#AEB8F2` |
| Alternate background | `#F5F7FC` | Pale grey-blue `#F1F3F9` |
| Body text | `#525C7A` | Slate `#4B5B6B`, muted `#667384` |
| Headings | `#0A1024` | Navy `#17324D` |
| Fonts | Sora (headings) + Inter (body) | Atkinson Hyperlegible Next (all) |
| Container | 1280px | 1200px, 12 columns |
| Button radius | 12px (white on dark, ink on light) | 8px per the brief (`--radius`), min 44px high; Neuro colours and arrow kept |

Note: the brief says the font is "shared across the NYMO specialist sites", but NYMO Neuro
currently uses Sora + Inter. The font is one token (`--font`), so whichever is agreed can be set
in one place for every site.

## Rules carried into every site

- WCAG 2.2 AA: keyboard-operable menus (open on click, Enter/Space, Esc closes), visible focus,
  labels on every field, 44px targets.
- Motion: short fades only. No autoplaying video or carousels. `prefers-reduced-motion` turns off
  the network canvas and reveals. Psychiatry drops the scrolling ticker and uses the calm globe,
  because its brief allows nothing that moves on its own beyond short fades.
- 3D stays subtle: one 3D moment per view (globe or a gently angled screen, 2 to 7 degrees).
  Cards lift and get a cursor spotlight but never rotate. Nothing bobs.
- Screens are HTML, not images, with fictional data, so the text is readable by search and AI crawlers.
- Analytics load only after cookie consent.

## Psychiatry-specific rules (from the brief)

- Screens use made-up patients and neutral clinical content. Medicine names are hidden behind a
  hatched bar.
- Never a suicide risk score, a low/medium/high rating or a traffic light, including in screens.
  Risk is a free-text formulation, a safety plan and a review date.
- Rating scale charts show totals over time with no severity bands, plus the note "Scores inform
  the conversation. They do not make the diagnosis."
- Wording: never "suffering from", "the mentally ill" or "committed suicide". The site sells
  software only and never offers patient care.
- Icons only on feature cards. Trust marks and security blocks are text. "Works with" shows each company's
  own logo beside its name (`public/integrations/`).
- No brain or pill imagery, no chat widget. The demo form carries the NHS 111 / 999 warning above it.
