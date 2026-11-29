<div align="center">

<img src="assets/brand/banner.png" width="100%" alt="Vox — Music, held in glass. Open-source Android player.">

<br>

# VOX

**Music, held in glass.**

An open-source Android player built on Kotlin, Jetpack Compose and Media3 —
frosted Liquid Glass surfaces, Cupertino-style controls, and one signal accent.

<br>

<a href="https://github.com/nyx-dev-officials/Vox/releases/latest">
  <img src="https://img.shields.io/badge/DOWNLOAD-2.0.11-FF5C38?style=for-the-badge&labelColor=09090B&logo=android&logoColor=FF5C38" alt="Download Vox 2.0.11">
</a>
<a href="https://github.com/nyx-dev-officials/Vox/releases">
  <img src="https://img.shields.io/badge/RELEASES-ALL%20BUILDS-16161A?style=for-the-badge&labelColor=09090B&logo=github&logoColor=F4F2EC" alt="All Vox releases">
</a>
<a href="LICENSE">
  <img src="https://img.shields.io/badge/LICENSE-GPL--3.0-1E1E24?style=for-the-badge&labelColor=09090B&logo=gnu&logoColor=F4F2EC" alt="GPL-3.0 license">
</a>
<a href="https://discord.gg/Ejeb4cmzfd">
  <img src="https://img.shields.io/badge/DISCORD-JOIN-16161A?style=for-the-badge&labelColor=09090B&logo=discord&logoColor=9C9993" alt="Join the Discord">
</a>

<br>

<a href="#features">Features</a> ·
<a href="#design-system">Design</a> ·
<a href="#download">Download</a> ·
<a href="#build-locally">Build</a> ·
<a href="#project-structure">Architecture</a> ·
<a href=".github/CONTRIBUTING.md">Contributing</a>

<br><br>

<img src="https://img.shields.io/badge/Android-8.0%2B-9C9993?style=flat-square&labelColor=09090B" alt="Android 8.0 and later">
<img src="https://img.shields.io/badge/Kotlin-2.x-FF5C38?style=flat-square&labelColor=09090B" alt="Kotlin">
<img src="https://img.shields.io/badge/Compose-UI-F4F2EC?style=flat-square&labelColor=09090B" alt="Jetpack Compose">
<img src="https://img.shields.io/badge/Media3-playback-9C9993?style=flat-square&labelColor=09090B" alt="Media3">
<img src="https://img.shields.io/badge/Room-local%20library-9C9993?style=flat-square&labelColor=09090B" alt="Room">

</div>

> [!NOTE]
> **2.0.11 is a signed release build straight from this repository** — v1 + v2 signed, so it
> installs on older OEMs too. Grab the APK from
> [Releases](https://github.com/nyx-dev-officials/Vox/releases/latest).

<br>

## Features

|  |  |
| :-- | :-- |
| **Playback**<br>Stream through Vox's InnerTube client, keep playing in the background with notification, lock-screen and Android Auto controls. Queues, playlists, sleep timer, speed control and an equalizer. | **Transitions**<br>Crossfade, Automix and Auto-DJ mixing that reads the track — on-device BPM detection tempo-matches the incoming song instead of guessing. |
| **Lyrics**<br>Synchronised lyrics with word-level highlighting from multiple providers, in a full-screen, reference-style presentation. | **Artwork**<br>Animated canvas artwork, album-inspired colour, and a working offline artwork cache. |
| **Library**<br>Local music plus network shares over SMB and WebDAV, and playlist import from Spotify. | **Integrations**<br>Discord Rich Presence, Last.fm scrobbling, music recognition and Listen Together sessions. |
| **Glass**<br>Frosted, refractive Liquid Glass surfaces for menus, sheets and floating controls — smoked at 68%, never a white lift. | **Layout**<br>Cupertino-style controls from Vox's own HIG, adaptive for phones and wider screens. |

<br>

## Design system

Vox is a print palette: warm ink, bone and stone, with a **single** vermilion signal that marks
play, progress and the active control — nothing else. Every value below is the actual constant
from [`VoxDesignTokens.kt`](core/design-system/src/commonMain/kotlin/com/vox/music/designsystem/VoxDesignTokens.kt),
not an approximation.

<div align="center">
<br>

<img src="https://img.shields.io/badge/-09090B-09090B?style=for-the-badge&labelColor=09090B" alt="#09090B">
<img src="https://img.shields.io/badge/-16161A-16161A?style=for-the-badge&labelColor=09090B" alt="#16161A">
<img src="https://img.shields.io/badge/-1E1E24-1E1E24?style=for-the-badge&labelColor=09090B" alt="#1E1E24">
<img src="https://img.shields.io/badge/-FF5C38-FF5C38?style=for-the-badge&labelColor=09090B" alt="#FF5C38">
<img src="https://img.shields.io/badge/-F4F2EC-F4F2EC?style=for-the-badge&labelColor=09090B" alt="#F4F2EC">
<img src="https://img.shields.io/badge/-9C9993-9C9993?style=for-the-badge&labelColor=09090B" alt="#9C9993">

`Ink` · `Card` · `Card II` · `Signal` · `Bone` · `Stone`

</div>

| Token | Value | Used for |
| :-- | :-- | :-- |
| Display typeface | **Chillax** | Wordmark, screen titles, the one masthead line |
| Body typeface | **Plus Jakarta Sans** (user-switchable) | Everything else |
| Artwork / card corners | `4dp` / `8dp` | Printed-plate edges, not squircle pills |
| Gutter · item gap · section gap | `20dp` · `14dp` · `32dp` | The only spacing rhythm in the app |
| Glass tint | `68%` smoked, no saturation boost | Menus, sheets, the mini player |

<br>

## Download

| Channel | Build |
| :-- | :-- |
| **2.0.11** | [Download the APK from GitHub Releases](https://github.com/nyx-dev-officials/Vox/releases/latest) — built from this repo. |

The universal build covers 64-bit phones (`arm64-v8a`) and emulators (`x86_64`).
A 32-bit-only phone (for example Galaxy A13) needs a separate `arm32` build, which
`./gradlew :app:assembleArm32FossDebug` produces.

Vox supports **Android 8.0 (API 26)** and later. Install APKs only from sources
you trust — Android may ask you to allow installation from the app you used to
download it. This is a signed release build (`com.vox.music`); it installs alongside
the debug build (`com.vox.music.debug`), which you can uninstall once you are happy
with the release.

<br>

## Project structure

A Gradle multi-module Android project. Code lives in the module that owns the
capability, and other modules use its existing public APIs.

| Path | Responsibility |
| :-- | :-- |
| `app/` | Application, screens, ViewModels, navigation, playback service, persistence, wiring. |
| `hig/` | Shared Cupertino-style controls, theme primitives, accessibility helpers, glass utilities. |
| `core/` | Design system, HIG, and shared foundations used by every client. |
| `feature/` | Playback, library, lyrics, catalog, account and Listen Together features. |
| `innertube/` | InnerTube client and related models. |
| `canvas/` | Animated canvas and catalog features. |
| `artwork/` | Artwork loading, caching and transitions. |
| `spotify/` | Spotify authentication and playlist import. |
| `integrations/` | Discord, Last.fm, music recognition and related integrations. |
| `network-storage/` | SMB and WebDAV music sources. |
| `spine/` | Add-on module hosting and lifecycle. |
| `listen-together-server/` | Worker + Durable Objects server for Listen Together. |

Compose for UI, Media3 for playback, Room for the local library, DataStore for
preferences, Hilt for wiring.

<br>

## Build locally

**Requirements** — JDK 21, Android Studio with SDK 37, and the Android NDK for
the native analyzer.

```bash
git clone https://github.com/nyx-dev-officials/Vox.git
cd Vox
./gradlew :app:assembleUniversalFossDebug      # debug APK
./gradlew :app:testUniversalFossDebugUnitTest  # unit tests
```

On Windows use `gradlew.bat` with the same task names. The **Foss** build omits
Google Play services; **Gms** includes Google Cast support. ABI flavours are
`universal`, `arm64`, `arm32` and `x86_64`.

<br>

## Brand assets

The banner, social card and logo in [`assets/brand/`](assets/brand/) are generated, not
hand-edited — they pull the monogram straight from the app's vector drawable and the
colours from the design tokens:

```bash
npm install @resvg/resvg-js
node tools/brand/build-brand-assets.mjs
```

Chillax and Plus Jakarta Sans are bundled with the app, so the artwork stays in-engine.
The landing page in [`site/`](site/) is a static, dependency-free page (deployed on Vercel)
that uses the same six colours and the same two typefaces.

<br>

## Contributing

Bug reports, fixes and features are welcome. Read the
[Contributing Guide](.github/CONTRIBUTING.md), follow the
[Code of Conduct](CODE_OF_CONDUCT.md), and read the
[Security Policy](SECURITY.md) before reporting a vulnerability.

Agents should also follow the [Agent Contribution Guide](AGENT_CONTRIBUTION_GUIDE.md);
its Android, animation, review and requirement-discovery skills are bundled
offline under [`contributor/skills/`](contributor/skills/).

<br>

## Support

- [Discord community](https://discord.gg/Ejeb4cmzfd)
- [Ko-fi](https://ko-fi.com/cosmictaser)
- UPI: `cosmictaser@okicici`

<br>

## Legal

Vox is an independent project, not affiliated with or endorsed by YouTube,
Google, or their affiliates. Some features use unofficial third-party
interfaces that may change or stop working. Users are responsible for following
applicable laws and service terms.

Licensed under the **GNU General Public License v3.0**. See [LICENSE](LICENSE) and
[NOTICE](NOTICE) for license and third-party attribution.

<br>

<div align="center">

<img src="assets/brand/icon-192.png" width="56" height="56" alt="Vox monogram">

<sub>**NyX · 2026 · GPL-3.0** — music, held in glass.</sub>

</div>
