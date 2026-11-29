/**
 * Vox Project (C) 2026
 * Licensed under GPL-3.0 | See git history for contributors
 *
 * Builds the repository's brand artwork from source, so the banner, social card
 * and logo PNGs are never hand-edited binaries nobody can regenerate.
 *
 * Every colour, typeface and the monogram path come from the app itself:
 *   - colours      → core/design-system/.../VoxDesignTokens.kt
 *   - monogram     → app/src/main/res/drawable/ic_launcher_mono.xml
 *   - typefaces    → app/src/main/res/font/ (Chillax display, Plus Jakarta Sans text)
 *
 * Usage
 *   npm install @resvg/resvg-js
 *   node tools/brand/build-brand-assets.mjs
 */

import { Resvg } from '@resvg/resvg-js'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..')
const out = join(root, 'assets', 'brand')
mkdirSync(out, { recursive: true })

// ---------------------------------------------------------------------------
// Tokens — kept in sync with VoxDesignTokens.Colors by hand: they are the only
// six colours the product is allowed to use.
// ---------------------------------------------------------------------------
const C = {
  ink: '#09090B',            // Background
  elevated: '#111114',       // BackgroundElevated
  card: '#16161A',           // Card
  signal: '#FF5C38',         // AccentSignal — the single accent
  bone: '#F4F2EC',           // OnSurface
  stone: '#9C9993',          // SecondaryLabel
  hairline: 'rgba(244,242,236,0.12)',
}

/** The monogram path, lifted verbatim from the Android vector drawable. */
const monoPath = readFileSync(
  join(root, 'app/src/main/res/drawable/ic_launcher_mono.xml'),
  'utf8',
).match(/android:pathData="([^"]+)"/)[1]

// The backdrop is a photographic texture; JPEG keeps it small enough to ship.
const texture = readFileSync(join(out, 'texture-ember.jpg')).toString('base64')
const textureMime = 'image/jpeg'

const fonts = [
  join(root, 'app/src/main/res/font/chillax_semibold.otf'),
  join(root, 'app/src/main/res/font/chillax_medium.otf'),
  join(root, 'app/src/main/res/font/plus_jakarta_sans.ttf'),
]

/**
 * ic_launcher_mono.xml declares a 108 × 108 viewport, and the glyph itself is a
 * 53 × 60 box centred on (54, 54). `size` is the glyph's height in px.
 */
const MONO_VIEWPORT = 108
const MONO_GLYPH_HEIGHT = 60
const MONO_CENTRE = 54

/** Places the monogram with its glyph centre on (cx, cy) and its height at `size` px. */
const monogram = (cx, cy, size, fill, opacity = 1) => {
  const scale = size / MONO_GLYPH_HEIGHT
  const x = cx - MONO_CENTRE * scale
  const y = cy - MONO_CENTRE * scale
  return `<g transform="translate(${x} ${y}) scale(${scale})" fill="${fill}" fill-opacity="${opacity}">
    <path d="${monoPath}" fill-rule="evenodd" clip-rule="evenodd"/>
  </g>`
}

/** A row of waveform bars in the signal colour — the product's motion motif. */
const waveform = (x, y, widths, color = C.signal) =>
  widths
    .map((h, i) => `<rect x="${x + i * 9}" y="${y - h / 2}" width="3" height="${h}" rx="1.5" fill="${color}"/>`)
    .join('')

const render = (svg, file, width) => {
  const png = new Resvg(svg, {
    font: { fontFiles: fonts, loadSystemFonts: false, defaultFontFamily: 'Chillax' },
    fitTo: { mode: 'width', value: width },
  })
    .render()
    .asPng()
  writeFileSync(join(out, file), png)
  console.log(`  ${file.padEnd(24)} ${(png.length / 1024).toFixed(0)} KB`)
}

const defs = `
  <defs>
    <linearGradient id="veil" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0"    stop-color="${C.ink}" stop-opacity="0.97"/>
      <stop offset="0.42" stop-color="${C.ink}" stop-opacity="0.88"/>
      <stop offset="0.72" stop-color="${C.ink}" stop-opacity="0.42"/>
      <stop offset="1"    stop-color="${C.ink}" stop-opacity="0.08"/>
    </linearGradient>
    <linearGradient id="fadeDown" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${C.ink}" stop-opacity="0.55"/>
      <stop offset="0.35" stop-color="${C.ink}" stop-opacity="0"/>
      <stop offset="1" stop-color="${C.ink}" stop-opacity="0.75"/>
    </linearGradient>
    <radialGradient id="signalGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${C.signal}" stop-opacity="0.30"/>
      <stop offset="1" stop-color="${C.signal}" stop-opacity="0"/>
    </radialGradient>
  </defs>`

// ---------------------------------------------------------------------------
// 1. Repository banner — 1600 × 900, the hero of the README.
// ---------------------------------------------------------------------------
const banner = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
  ${defs}
  <rect width="1600" height="900" fill="${C.ink}"/>
  <image href="data:${textureMime};base64,${texture}" x="0" y="0" width="1600" height="900" preserveAspectRatio="xMidYMid slice" opacity="0.92"/>
  <rect width="1600" height="900" fill="url(#veil)"/>
  <rect width="1600" height="900" fill="url(#fadeDown)"/>

  <!-- oversized monogram, half off the right edge, barely there -->
  ${monogram(1470, 450, 720, C.bone, 0.05)}

  <!-- the mark, then the eyebrow with the signal tick — the app's own header device -->
  ${monogram(146, 196, 64, C.bone)}
  <rect x="112" y="284" width="2" height="12" fill="${C.signal}"/>
  <text x="130" y="295" font-family="Plus Jakarta Sans" font-size="13" font-weight="600"
        letter-spacing="4.2" fill="${C.stone}">OPEN-SOURCE ANDROID PLAYER</text>

  <!-- masthead -->
  <text x="112" y="416" font-family="Chillax" font-weight="600" font-size="82"
        fill="${C.bone}" letter-spacing="-1.6">Music, held in glass.</text>

  <text x="114" y="466" font-family="Plus Jakarta Sans" font-size="21" fill="${C.stone}">
    Liquid Glass surfaces, Cupertino controls, and one signal accent.
  </text>

  <!-- hairline + metadata row -->
  <rect x="112" y="522" width="620" height="1" fill="${C.hairline}"/>
  ${waveform(112, 578, [10, 20, 34, 16, 26, 44, 30, 14, 22, 38, 12, 18])}
  <text x="248" y="585" font-family="Plus Jakarta Sans" font-size="15" font-weight="500"
        letter-spacing="2.6" fill="${C.stone}">KOTLIN · COMPOSE · MEDIA3</text>

  <!-- release chip -->
  <g transform="translate(112 630)">
    <rect width="196" height="44" rx="22" fill="${C.signal}" fill-opacity="0.12"
          stroke="${C.signal}" stroke-opacity="0.45"/>
    <circle cx="26" cy="22" r="4" fill="${C.signal}"/>
    <text x="44" y="28" font-family="Plus Jakarta Sans" font-size="13" font-weight="600"
          letter-spacing="1.6" fill="${C.bone}">v2.0.11 · GPL-3.0</text>
  </g>

  <!-- thin signal rule along the top edge -->
  <rect x="0" y="0" width="1600" height="2" fill="${C.signal}" opacity="0.55"/>
</svg>`

// ---------------------------------------------------------------------------
// 2. Social / Open Graph card — 1280 × 640.
// ---------------------------------------------------------------------------
const social = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" viewBox="0 0 1280 640">
  ${defs}
  <rect width="1280" height="640" fill="${C.ink}"/>
  <image href="data:${textureMime};base64,${texture}" x="0" y="0" width="1280" height="640" preserveAspectRatio="xMidYMid slice" opacity="0.85"/>
  <rect width="1280" height="640" fill="url(#veil)"/>
  <rect width="1280" height="640" fill="url(#fadeDown)"/>
  <circle cx="1090" cy="520" r="420" fill="url(#signalGlow)"/>

  ${monogram(104, 122, 84, C.bone)}
  <text x="168" y="146" font-family="Chillax" font-weight="600" font-size="34"
        letter-spacing="10" fill="${C.bone}">VOX</text>

  <text x="100" y="330" font-family="Chillax" font-weight="600" font-size="76"
        fill="${C.bone}" letter-spacing="-1.4">Music, held</text>
  <text x="100" y="412" font-family="Chillax" font-weight="600" font-size="76"
        fill="${C.bone}" letter-spacing="-1.4">in glass.</text>

  <rect x="102" y="452" width="2" height="12" fill="${C.signal}"/>
  <text x="120" y="463" font-family="Plus Jakarta Sans" font-size="13" font-weight="600"
        letter-spacing="4" fill="${C.stone}">ANDROID · KOTLIN · COMPOSE</text>
  <text x="100" y="552" font-family="Plus Jakarta Sans" font-size="17" fill="${C.stone}">
    Liquid Glass surfaces · Cupertino controls · one signal accent
  </text>
  <rect x="0" y="0" width="1280" height="2" fill="${C.signal}" opacity="0.55"/>
</svg>`

// ---------------------------------------------------------------------------
// 3. Logo — transparent monogram, the mark on its own.
// ---------------------------------------------------------------------------
const trim = { x: 27.42, y: 24, w: 80.58 - 27.42, h: 84 - 24 }
const logo = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"
  viewBox="${trim.x - 6} ${trim.y - 6} ${trim.w + 12} ${trim.h + 12}">
  <path d="${monoPath}" fill-rule="evenodd" clip-rule="evenodd" fill="${C.bone}"/>
</svg>`

// ---------------------------------------------------------------------------
// 4. App-style icon tiles — ink squircle, bone monogram.
// ---------------------------------------------------------------------------
const icon = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="tile" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0" stop-color="#18181C"/>
      <stop offset="1" stop-color="${C.ink}"/>
    </linearGradient>
  </defs>
  <rect width="1024" height="1024" rx="228" fill="url(#tile)"/>
  <rect x="3" y="3" width="1018" height="1018" rx="226" fill="none" stroke="${C.bone}" stroke-opacity="0.10" stroke-width="4"/>
  ${monogram(512, 512, 560, C.bone)}
</svg>`

console.log('Building brand artwork → assets/brand/')
render(banner, 'banner.png', 1600)
render(social, 'social-card.png', 1280)
render(icon(1024), 'icon-1024.png', 1024)
render(icon(1024), 'icon-512.png', 512)
render(icon(1024), 'icon-192.png', 192)
writeFileSync(join(out, 'logo.svg'), logo)
console.log('Done.')
