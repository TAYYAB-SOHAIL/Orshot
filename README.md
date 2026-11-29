# Orshot marketing site

Implementation of the Figma frame `Orshot` (node `94:1347`): navbar, hero with the trigger/output demo, "Trusted by" logo grid and proof panel, and the "Render from any data source" feature section.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (design tokens live in `src/app/globals.css` under `@theme`)
- Fonts: `geist` (Geist Sans, Geist Mono, Geist Pixel Square) and `@fontsource-variable/inter`

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

```
src/app/layout.tsx        fonts + metadata
src/app/page.tsx          section order
src/components/ui.tsx     Band (hatched gutters), BookCallButton, AgentTiles, Img
src/components/Navbar.tsx desktop nav (>=1280px) + mobile menu
src/components/Hero.tsx   headline, CTAs, Trigger/Template/Render tabs, output preview
src/components/TrustedBy.tsx
src/components/Features.tsx
public/figma/             assets exported from the Figma file
```

## Breakpoints

| Width | Layout |
|---|---|
| >= 1440px | Pixel match to the 1440px Figma frame (64px hatched gutters, 913px demo panel) |
| 1280-1439 | Same desktop layout; demo renders keep their aspect ratio instead of a fixed height |
| 768-1279 | Hamburger nav, demo stacks (triggers above a 2x2 render grid), logo grid 3 columns, feature cards stack text over illustration |
| < 768 | Single column, horizontally scrollable tab bars, logo grid 2 columns |

## Fonts: required for a true pixel match

The design uses three commercial typefaces that cannot be committed to the repo:

| Figma font | Used for | Current fallback |
|---|---|---|
| Suisse Int'l (Regular, Medium) | nav links, body copy, testimonial | Inter |
| Neue Montreal (Medium) | headlines | Inter |
| Alpha Lyrae (Medium) | pixel words ("Automate", "Render", "No-code", tab labels) | Geist Pixel Square |

With fallbacks, headline widths differ by a few pixels and the pixel display words look different. To fix it, add the licensed `.woff2` files to `public/fonts/` and append `url("/fonts/<file>.woff2") format("woff2")` to the matching `@font-face` `src` in `src/app/globals.css`. The font stacks already put the brand fonts first.

## Notes

- The three feature illustrations are exported from Figma as 2x raster images (`feature-*.webp`). Each one stacks blurred blobs and `plus-lighter` blend layers that CSS cannot reproduce exactly.
- The Figma file only designs the "Trigger" step of the hero demo. The Template and Render tabs change the active state but show the same panel until those states are designed.
- The feature tabs are anchor links to their cards. "AI agents" has no card in the design and is shown disabled.
