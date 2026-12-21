# Bliss Arcade 🎮

A Windows XP-style retro portal for browser ports of the classic games we grew up with — boot screen, Bliss wallpaper, Start menu and all. It is a purely static site (HTML/CSS/JavaScript, no build step), hosted on GitHub Pages at **https://blissarcade.dentwistle.online** (or https://djdarien.github.io/bliss-arcade/).

Every visit starts with the XP boot screen — click or press any key to skip it.

## The games (19)

### Shooters
- **Medal of Honor: Allied Assault** (2002) — WWII multiplayer shooter, the Omaha Beach classic. [playmohaa.com](https://playmohaa.com/)
- **Return to Castle Wolfenstein** (2001) — B.J. Blazkowicz vs. the occult Nazis. [rtcw.pieter.com](https://rtcw.pieter.com/)
- **Battlefield 1942** (2002) — The 2002 classic — the free demo rebuilt for the browser, with multiplayer. Needs desktop Chrome/Edge 137+. [bf1942.pieter.com](https://bf1942.pieter.com/)
- **Wolfenstein 3D** (1992) — The 1992 original that started it all — B.J. Blazkowicz vs. Castle Wolfenstein. Shareware episode included. [wolf.ironmule.dev](https://wolf.ironmule.dev/)
- **Halo: Custom Edition** (2003) — The original Halo multiplayer, with custom maps. [openhaloce.com](https://openhaloce.com/)
- **Unreal Tournament 2004** (2004) — Arena FPS at its peak. [unrealcollection.games/ut2004](https://unrealcollection.games/ut2004/)
- **Unreal Tournament (1999)** — The 1999 original, patch 436. [unrealcollection.games/ut99-436](https://unrealcollection.games/ut99-436/)
- **Quake III Arena** (1999) — Live multiplayer in your browser. [q3js.com](https://q3js.com/)
- **Quake II** (1997) — The 1997 Strogg campaign — the shareware demo streams straight in, or load your own PAKs for the full game. [qwasm2.m-h.org.uk](https://qwasm2.m-h.org.uk/)
- **Counter-Strike 1.6** (2003) — Servers & bots, no downloads. [play-cs.com](https://play-cs.com/)
- **Counter-Strike 2 (CS2GO)** (2023) — Fan-made Three.js port, best in Chromium. [cs2go.3kh0.net](https://cs2go.3kh0.net/)
- **GoldenEye 007 (N64)** (1997) — Engine only; bring your own ROM file in the browser.¹ [goldenweb64.com](https://goldenweb64.com/)

### Racing
- **Need for Speed: Hot Pursuit 2** (2002) — Racers vs. cops. [nfshp2.fyi](https://nfshp2.fyi/)
- **Midnight Club II** (2003) — LA · Paris · Tokyo street racing at night. [mcii.online](https://mcii.online/)
- **Motocross Madness 2** (2000) — Baja, Supercross & stunts. [openmcm2](https://crspytopgn.github.io/openmcm2/play/)
- **Need for Speed: Underground 2** (2004) — Experimental PS2 web port, best in Chrome/Edge.² [nfsunderground2.site](https://nfsunderground2.site/)

### MMO
- **World of Warcraft: Wrath of the Lich King** (2008) — Northrend awaits, hero. [menethil.stream](https://menethil.stream/play/?lang=enUS)
- **Classic WoW** (2004) — Vanilla World of Warcraft in the browser. [play.keldurn.com](https://play.keldurn.com/login)
- **DOOM Classic Multiplayer** (1993) — The 1993 classic, multiplayer in your browser. [silentspacemarine.com](https://silentspacemarine.com/)

¹ GoldenEye ships the engine only — you supply your own ROM file in the browser.
² Experimental PS2 web port — best in a current Chrome/Edge with WebGPU. CS2GO is a fan-made Three.js port and works best in a Chromium browser.

Game-link notes (checked Dec 20, 2026): Counter-Strike 1.6 at play-cs.com shows a Cloudflare "verify you're human" check — a person can pass it, but the game won't load straight in. Classic WoW at play.keldurn.com was serving a temporary "back soon" page that day — the realm was down, not just bot-gated; re-check before assuming it works.

## Features

- **Boot screen** — XP-style startup, skippable with a click, tap, or any key
- **Real Windows flag + real XP icons** — the glossy Windows flag (from Darien's photo) on the Start button, boot screen and logon screen; system icons (My Computer, My Documents, Recycle Bin, Control Panel, Help, drives, Run, Notepad, volume, lock, Log Off / Turn Off) are the real Luna icons from the [WinTC project](https://github.com/rozniak/xfce-winxp-tc), inlined as data URIs (masters in `assets/icons/`). The boot logo is the Microsoft Windows XP Professional title + flag together. Game art and Minesweeper/Calculator stay hand-drawn — no real versions of those in the reference set.
- **Desktop** — shortcuts for all 19 games plus My Computer, My Documents, My Games, Recycle Bin, Control Panel, Help, AIM, 3D Pinball, Snake, Solitaire, Winamp and Support Bliss Arcade (PayPal)
- **Start menu** — pinned favorites, recently played, live game search, All Programs flyout, Run… and Support Bliss Arcade. Flyouts and category submenus are click-only (no hover-opening).
- **Taskbar** — full screen button in the tray, next to the lock icon
- **AIM 5.9 lobby chat** — sign on with a screen name and chat live with everyone on the site (Supabase Realtime, with a REST polling fallback if live updates can't connect)
- **Minesweeper, Calculator, Run dialog, Date/Time calendar** — built-in XP apps, plus 3D Pinball and Solitaire (the real XP built-ins, rebuilt for the browser), offline Snake, Show Desktop in Quick Launch and a right-click desktop menu (Refresh, Arrange Icons, Properties, Support Bliss Arcade)
- **Winamp** — the classic Winamp 2 player (Webamp), playing lossless FLAC as "Bliss Mix" — see [Winamp & Bliss Mix](#winamp--bliss-mix)
- **Welcome window** — the story of growing up on XP, shown on first visit (Help and Support any time after)
- **Donate** — a PayPal link (paypal.me/djdarien) on the desktop, in the Start menu and in the Help window
- **XP windows** — drag, minimize, maximize, close, with taskbar buttons
- **Control Panel settings** — 12 wallpapers, 3 Luna color schemes, your name/avatar, sound, 24-hour clock, large text, boot screen on/off. Saved per device.
- **Turn Off Computer** — Stand By / Restart / Turn Off, for old times' sake
- **Works on phones/tablets** — responsive layout down to small screens

## Desktop app (Electron)

The same site also ships as a Windows desktop app — a single portable `.exe`, no installer, no admin needed. The app is built with Electron, so it bundles its own Chromium: the XP shell, Minesweeper, Calculator, Snake and Winamp (with the bundled FLACs) all run fully offline, and game links open in the default browser. Version **1.1.0**; the app icon is the classic Windows XP flag.

```bash
npm install
npm run dist:win   # builds dist/Bliss Arcade 1.1.0.exe (portable, unsigned)
```

Or run it in development with `npm start` (`electron .`). The web version is unchanged in behaviour — the desktop-only wiring (Turn Off really quitting, Restart relaunching, the tray fullscreen button toggling the app window) is all guarded on `window.blissDesktop`, so the GitHub Pages site behaves exactly as before. The app is unsigned, so Windows SmartScreen will warn on first launch.

## Winamp & Bliss Mix

Winamp lives inside Bliss Arcade as a desktop icon, a Start-menu entry and a Run command (`winamp`). It is Webamp 2.3.1, the open-source Winamp 2 rebuild (MIT), vendored in `js/vendor/webamp/` — the classic skin, playlist editor, 10-band EQ and MilkDrop visualiser. It plays the bundled FLACs through Chromium's native FLAC decoder: no transcoding anywhere, so what you hear is the file itself. The EQ defaults to flat (every slider 0 dB) and switched off — unaltered sound is the audiophile default. MilkDrop is used automatically when the PC has WebGL; without it the player falls back to the plain build (its main window still has its own spectrum analyser).

The playlist is **"Bliss Mix"**, defined in `js/music.js`:

- Joseph Haydn, String Quartet Op. 64 No. 5 "The Lark" I — Musopen String Quartet (6:11)
- Edvard Grieg, Peer Gynt Suite No. 1 IV. In the Hall of the Mountain King — Musopen Symphony (2:34)
- Alexander Borodin, String Quartet No. 1 III. Scherzo — Musopen String Quartet (1:54)

All three are public-domain Musopen recordings from Wikimedia Commons (~97 MB total).

**Publish-time note:** GitHub's web upload caps files at 25 MB, so only the Borodin FLAC (18 MB) can go into the repo that way — the Haydn (58 MB) and Grieg (26 MB) FLACs will need another route at publish time (Drive hosting, or a git push from a local clone). Both are inside the built exe, so rebuilding from the repo alone needs those two files dropped back into `assets/music/`.

**To add a song:** drop the `.flac` file into `assets/music/`, add one line to the `tracks` list in `js/music.js` (`{ title, artist, file }`), rebuild with `npm run dist:win`. At runtime you can also drop your own FLAC/MP3 files onto the **playlist** window to add them for the session (dropping onto the main player window replaces the playlist instead).

## Wallpapers

All 11 photo wallpapers live in `assets/wallpapers/` at 1920×1280 (Solid Teal is the one non-photo option — a solid colour, as in real XP). Bliss and Autumn Lane are yours, upscaled from 1800×1200 and 1206×804 to 1920×1280 with Lanczos + mild sharpening — upscaling smooths rather than adding detail, so they are a touch softer than the true 1920px shots.

| Wallpaper | Source |
|---|---|
| Bliss (yours) | Your Bliss-style photo (upscaled 1800×1200 → 1920×1280) |
| Autumn Lane (yours) | Your autumn tree-lined lane photo (upscaled 1206×804 → 1920×1280) |
| Autumn Road | CC0, Wikimedia Commons — autumn foliage along a road at Kawaguchiko, Japan (lumoplank) |
| Golden Aspens | CC0, Wikimedia Commons — golden aspens, Waterline Trail, Coconino National Forest (Deborah Lee Soltesz / US Forest Service) |
| Fall Peaks | CC0, Wikimedia Commons — sunrise fall color on the San Francisco Peaks (Deborah Lee Soltesz / US Forest Service) |
| Oak Creek Canyon | CC0, Wikimedia Commons — maple leaves, West Fork of Oak Creek Canyon (Deborah Lee Soltesz / US Forest Service) |
| Bliss Classic | CC0, Wikimedia Commons — green fells under a blue sky, Campsie Fells, Scotland (GeographUser) |
| Azul | CC0, Wikimedia Commons — open blue ocean off northern Saipan (Editor abcdef) |
| Autumn | CC0, Wikimedia Commons — red and orange maple leaves, West Fork of Oak Creek Canyon (Deborah Lee Soltesz / US Forest Service) |
| Ripple | CC0, Wikimedia Commons — green river water, Río Dulce, Guatemala (Lara Natalia Haenny) |
| Desert | CC0, Wikimedia Commons — red desert sand and rock, Wadi Rum, Jordan (Peter Chisholm) |
| Solid Teal | Solid color |

To add a wallpaper: drop the photo in `assets/wallpapers/`, add a `.wp-yourname` class in `css/xp.css`, and add `["yourname", "Label"]` to the `WALLPAPERS` list in `js/app.js`.

## Run it locally

Just open `index.html` in a browser — or serve the folder:

```
cd "Bliss Arcade"
python -m http.server
# ...or use VS Code Live Server, `npx serve`, etc.
```

## Hosting (GitHub Pages)

This repo is live on GitHub Pages (deploy from `main`, root). The `CNAME` file points the site at `blissarcade.dentwistle.online`, and `.nojekyll` tells Pages to serve the files as-is (no Jekyll build).

DNS: a `CNAME` record `blissarcade` → `djdarien.github.io` in Cloudflare for `dentwistle.online`.

## Updating later

Edit files, commit/push. Pages redeploys automatically within a minute. Hard-refresh (Ctrl+F5) if you ever see a stale version. To rebuild the desktop app after a change, run `npm run dist:win` (see [Desktop app](#desktop-app-electron)).

### Adding or changing a game

Edit **`js/games.js`** — the only file you must touch. Copy an entry and change it:

```js
{
  id: "short-id",          // unique, lowercase, no spaces
  title: "Game Title",
  short: "Short Label",    // desktop shortcut label
  desc: "One-line description.",
  year: 2004,
  category: "Shooters",    // or "Racing", or add a new category to CATEGORIES
  subfolder: "Arena FPS",  // "" for none; groups games in the Start menu
  url: "https://example.com/",
  icon: "target",          // bomb, eye, flag, moon, wheel, neon, target, ...
  pinned: false            // true = shows in the Start menu pinned list
}
```

Push and it shows up on the desktop, in My Games, the Start menu and Help automatically. To remove a game, delete its entry. New games are curated by hand — nothing is added automatically.

## Project structure

```
index.html                  Desktop, Start menu, taskbar, boot/logon/power screens
css/xp.css                  Luna themes, windows, menus, wallpapers (.wp-* classes)
js/games.js                 The game library — the only file you must edit to add games
js/music.js                 The "Bliss Mix" Winamp playlist — the file you edit to add songs
js/app.js                   Window manager, Start menu, settings, clock, sounds, boot flow, Winamp
js/vendor/webamp/           Webamp 2.3.1 (MIT) — the Winamp player, vendored (main + Butterchurn/MilkDrop builds)
js/vendor/supabase.min.js   Supabase JS 2.120.0, vendored (CDN fallback in index.html)
electron/                   Electron main process + preload bridge (desktop app only)
assets/music/               The bundled FLACs for Bliss Mix (3 public-domain seeds, ~97 MB)
assets/wallpapers/          11 photo wallpapers, all 1920x1280 (see Wallpapers above)
assets/icon.png / icon.ico  App icon (classic Windows XP flag) — PNG master + multi-size Windows .ico
favicon.svg                 Four-pane flag favicon
package.json                Electron app metadata + build scripts (desktop app only)
CNAME                       Custom domain: blissarcade.dentwistle.online
.nojekyll                   Tells GitHub Pages to serve files as-is (no Jekyll build)
QA.md                       Test report from the QA pass
```

## Troubleshooting

- **Old version showing after a push?** Hard-refresh (Ctrl+F5). Pages can take a minute to redeploy.
- **A game page is down or moved?** The games live on their own fan-run sites; check the link in `js/games.js` and update the URL if it moved. See the game-link notes above for the Dec 20, 2026 status of CS 1.6 and Classic WoW.
- **No sound?** Real Windows XP sounds live in `assets/sounds/` and only play after your first click/keypress. Check the sound toggle in the tray and Control Panel.
- **AIM chat says it can't connect?** Sending uses plain REST, so messages still go through; live updates use Supabase Realtime and fall back to checking every 5 seconds if the live socket can't attach. If it never connects, check `js/supabase-config.js` and that `supabase-setup.sql` has been run once in the Supabase dashboard.
- **Settings didn't sync to my other computer?** Settings, favorites, recents and notes are per-device (localStorage) by design.

## Credits & disclaimer

Bliss Arcade is a fan-made, non-commercial portal built for family game nights. All games are unofficial browser ports by their respective creators and remain hosted on their sites; game titles and trademarks belong to their owners. The Bliss-style wallpaper and Autumn Lane photo were provided by the author; the other nine photos are CC0 public-domain images from Wikimedia Commons (credited above). The three "Bliss Mix" seed tracks are public-domain Musopen recordings from Wikimedia Commons. No game files are bundled or hosted here.
