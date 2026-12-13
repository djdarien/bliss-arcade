# Bliss Arcade — QA report

QA pass for the GitHub Pages release (2026-12-13, ~03:50 AM ET). This pass re-verified the
Dec 12, 2026 QA report's findings against the files as pushed, plus the new wallpapers
added for this release. Checks run from the local working copy.

## Static checks — pass

- 13 games in `js/games.js`, 2 categories (`Shooters`, `Racing`).
- Every icon name used by a game has a matching SVG definition in `js/app.js`
  (bomb, cs, eye, flag, halo, medal, moon, neon, quake, ut, ut99, wheel, wolf).
- All internal references resolve: `index.html` → `css/xp.css`, `favicon.svg`,
  `js/games.js`, `js/app.js`; `css/xp.css` → all 6 photo wallpapers in
  `assets/wallpapers/` (bliss, autumn-lane, kawaguchiko-road, golden-aspens,
  fall-peaks, oak-creek). Verified each file exists on disk.
- `node --check` passes on `js/app.js` and `js/games.js`.
- All 12 wallpaper IDs in the `WALLPAPERS` list in `js/app.js` have a matching
  `.wp-*` class in `css/xp.css`, and vice versa.
- All external launches use `target="_blank"` + `rel="noopener noreferrer"`.
- No secrets, API keys, or credentials anywhere in the repo.
- `CNAME` contains `blissarcade.dentwistle.online`; `.nojekyll` present so
  GitHub Pages serves files as-is.

## HTTP serving check — pass

Served the folder locally (`python3 -m http.server`) and fetched every route:
`/` and `index.html`, `css/xp.css`, `js/app.js`, `js/games.js`, `favicon.svg`,
and all 6 wallpaper JPGs — all HTTP 200.

## External game links — pass

All 13 outbound game URLs checked, all HTTP 200 (2026-12-13):
playmohaa.com, rtcw.pieter.com, openhaloce.com, unrealcollection.games (ut2004,
ut99-436), q3js.com, play-cs.com, cs2go.3kh0.net, goldenweb64.com, nfshp2.fyi,
mcii.online, crspytopgn.github.io/openmcm2/play, nfsunderground2.site.

## New wallpapers (this release) — pass

- `autumn-lane.jpg` — the autumn tree-lined lane photo supplied by the author
  (1206×804, optimized to ~330 KB). Wired as "Autumn Lane (yours)".
- Four CC0 public-domain photos from Wikimedia Commons, downloaded at 1920px
  and re-encoded (quality ~82, metadata stripped):
  - `kawaguchiko-road.jpg` — "Autumn Road", autumn foliage along a road at
    Kawaguchiko, Japan (lumoplank, CC0).
  - `golden-aspens.jpg` — "Golden Aspens", Waterline Trail, Coconino National
    Forest (Deborah Lee Soltesz / US Forest Service, CC0).
  - `fall-peaks.jpg` — "Fall Peaks", sunrise fall color on the San Francisco
    Peaks (Deborah Lee Soltesz / US Forest Service, CC0).
  - `oak-creek.jpg` — "Oak Creek Canyon", maple leaves, West Fork of Oak Creek
    Canyon (Deborah Lee Soltesz / US Forest Service, CC0).
- All five appear in the Control Panel wallpaper picker (Settings → Display —
  Wallpaper) via the `WALLPAPERS` list; thumbnails use the same `.wp-*` classes
  as the desktop background, so picker and desktop always agree.
- Total site payload is now ~3.2 MB (was ~360 KB) — the tradeoff of real photo
  wallpapers; each photo is optimized and the CSS-gradient wallpapers are
  unchanged for the lightweight options.

## Prior QA fixes confirmed present in this code

- Help-window game icons sized by `.field-row svg { width: 34px; height: 34px; }`.
- Mobile media query `@media (max-width: 700px)` present, plus
  `prefers-reduced-motion` handling for the boot animation.
- Viewport meta tag present in `index.html`.
- Double-click guard on game launches; duplicate-listener guards on re-opened
  My Games window; Start menu closes after launching a game from it.

## Known limitations

- A few ports are explicitly experimental per their own sites (NFS Underground 2
  needs WebGPU/Chrome-Edge; CS2GO prefers Chromium; GoldenEye requires your own
  ROM file). Noted in game descriptions and README.
- Settings, favorites, recents and notes are per-device (localStorage).
- GitHub Pages deploy + custom domain were not yet live at the time of this
  report (repo creation blocked — see below); re-check the live URLs after push.

## Open item from this pass

- Repo creation via the GitHub connector failed with
  `403 Resource not accessible by integration` on `POST /user/repos` — the
  GitHub App token cannot create a user-account repo. The repo must be created
  in the browser (github.com/new, public, name `bliss-arcade`, no README), the
  GitHub App installed on it, then the files in this folder pushed. Binary
  wallpaper JPGs also cannot go through the connector's snapshot push
  (UTF-8-only), so the first push needs git with credentials or the web UI.
