# Vox — landing page

A static, dependency-free landing page for Vox, deployed from this folder with Vercel.

```
site/
├── index.html            # the page
├── styles.css            # design tokens + layout
├── manifest.webmanifest  # PWA metadata
├── vercel.json           # cache + security headers
├── fonts/                # Chillax + Plus Jakarta Sans (woff2, ~124 KB)
└── img/                  # banner, social card, icons, ember texture
```

There is no build step, no framework and no JavaScript bundle — just one page, one
stylesheet and one 40-line script for the nav, the scroll reveals and the copy button.
That keeps the site as fast as the app is opinionated.

## Design source of truth

The page is not a redesign of the product; it is the product's tokens on the web.
If a value changes in the app, change it in `styles.css` too:

| Web | Android |
| :-- | :-- |
| `--ink`, `--card`, `--signal`, `--bone`, `--stone` | `VoxDesignTokens.Colors` |
| `--gutter`, `--item-gap`, `--section-gap`, `--artwork-corner` | `VoxDesignTokens.Metrics` |
| Chillax (display), Plus Jakarta Sans (text) | `app/src/main/res/font/` |

The hero device frame is hand-built HTML/CSS rather than a screenshot, so it stays
crisp at any resolution and never goes stale after a UI change.

## Run locally

Any static server works:

```bash
npx serve site          # or: python3 -m http.server -d site 8080
```

## Deploy

This folder is a Vercel project on its own:

```bash
vercel --cwd site --prod
```

Or in the Vercel dashboard: **New Project → import the repo → Root Directory `site` →
Framework Preset `Other`**. `vercel.json` already sets the cache headers for fonts and
images and `noopener`-safe defaults.

## Regenerating the images

Everything in `img/` is produced by `tools/brand/build-brand-assets.mjs` — see the
**Brand assets** section of the root README.

```bash
npm install @resvg/resvg-js
node tools/brand/build-brand-assets.mjs
cp assets/brand/{banner.png,social-card.png,icon-1024.png,icon-512.png,icon-192.png,logo.svg,texture-ember.jpg} site/img/
```
