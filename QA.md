# Bliss Arcade — QA report

## Update — Dec 13, 2026, ~5:30 PM ET: "Awesome" Easter egg + embedded Windows XP Tour

- **Awesome Easter egg:** Start → All Programs → EASTER EGGS → **Awesome**. Opens a
  window with a rainbow "AWESOME!" heading, an Awesome-O-Meter bar that fills to
  100%, and a Celebrate button that plays the XP Logon sound and cycles six
  XP-era joke lines. New `awesome` star icon in `js/app.js`.
- **Windows XP Tour (embedded):** Start → All Programs → ACCESSORIES →
  **Windows XP Tour** (label exactly as requested). Opens the tour from
  https://logonoff.co/projects/windowsxptour/mmTour/index.html inside an
  iframe window on the simulated desktop (site's existing window system,
  `openXpTour()`), NOT a new tab. New `tour` icon in `js/app.js`.
- Tour framing verified before wiring in: tour page returns **HTTP 200** with
  **no `X-Frame-Options` and no `Content-Security-Policy` frame-ancestors**
  header, so framing is allowed. Its dependencies also resolve: Ruffle player
  script on unpkg (302 → versioned file, normal) and the tour SWF on
  mirror0.logonoff.co (HTTP 200). The tour is a Flash tour played through
  Ruffle, so it needs scripts + the SWF — the iframe is intentionally NOT
  sandboxed, to avoid breaking it.
- `node --check` passes on `js/app.js` and `js/games.js`; all local routes
  (`/`, `index.html`, `css/xp.css`, `js/app.js`, `js/games.js`) served HTTP 200
  from a local server. New CSS classes (`.tour-frame`, `.tour-loading`,
  `.awesome-big`, `.awesome-meter`, `.awesome-fill`, `.awesome-line`) present
  in `css/xp.css`; Awesome pulse animation disabled under
  `prefers-reduced-motion`.
- Live browser check of the embed rendering (Start → Programs → Awesome and the
  Tour window actually rendering) still needs a real-browser pass — the tour
  page carries a Cloudflare bot-management script, so the final render check
  should be done in Mac Chrome.

## Update — Dec 13, 2026, ~3:15 PM ET: real XP sounds + 3 new games

- 16 games in `js/games.js`, 3 categories (`Shooters`, `Racing`, `MMO` — new).
- New games, all URLs verified HTTP 200 on 2026-12-13:
  - World of Warcraft: Wrath of the Lich King — https://menethil.stream/play/?lang=enUS (MMO, pinned)
  - Classic WoW — https://play.keldurn.com/login (MMO)
  - DOOM Classic Multiplayer — https://silentspacemarine.com/ (Shooters · Arena FPS)
- All 16 outbound game URLs re-checked, all HTTP 200 (2026-12-13).
- Every icon name used by a game has a matching SVG definition in `js/app.js`
  (previous 13 plus `wow`, `doom`).
- Real Windows XP sounds in `assets/sounds/` (9 files, ~1.13 MB total, all
  verified RIFF/WAVE PCM from the MCPlayer2015/all-windows-sounds repo,
  `(2001) Windows XP` folder):
  - `startup.wav` ← Windows XP Startup.wav (424,644 B)
  - `shutdown.wav` ← Windows XP Shutdown.wav (282,608 B)
  - `logon.wav` ← Windows XP Logon Sound.wav (190,208 B)
  - `logoff.wav` ← Windows XP Logoff Sound.wav (179,704 B)
  - `click.wav` ← Windows Navigation Start.wav (11,340 B)
  - `minimize.wav` ← Windows XP Minimize.wav (22,580 B)
  - `restore.wav` ← Windows XP Restore.wav (19,458 B)
  - `menu.wav` ← Windows XP Menu Command.wav (1,404 B)
  - `error.wav` ← Windows XP Error.wav (44,136 B)
- Wiring in `js/app.js` (replaces the previous synthesized tones; `playSound(kind)`
  interface and all call sites kept): click → Navigation Start, window open →
  Menu Command, window close → Navigation Start, minimize → Minimize,
  maximize/restore → Restore, startup jingle attempted on load and retried on
  first user gesture (browsers block autoplay audio until interaction),
  logon tile → Logon Sound, Log Off → Logoff Sound, shutdown/restart →
  Shutdown, empty Start-menu search → Error (once per search). Volume 0.5.
  Mute toggle unchanged (taskbar speaker icon + Control Panel "Sound effects").
- `node --check` passes on `js/app.js` and `js/games.js`; all 9 sound paths
  referenced in `js/app.js` exist on disk.
- Note: WAV files are binary and cannot go through the GitHub connector's
  text-only snapshot push — they must be uploaded via the GitHub web UI
  (same as the wallpaper JPGs, Dec 12). Until the WAVs are in the repo, the
  sounds 404 and the portal stays silent (playback failures are caught, so
  the site still works).

## QA pass for the GitHub Pages release (2026-12-13, ~03:50 AM ET). This pass re-verified the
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
