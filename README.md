# Bliss Arcade 🎮

A Windows XP-style retro portal for browser ports of the classic games Dad and I grew up with — boot screen, Bliss wallpaper, Start menu and all. It is a purely static site (HTML/CSS/JavaScript, no build step), hosted on GitHub Pages at **https://blissarcade.dentwistle.online** (or https://djdarien.github.io/bliss-arcade/).

Every visit starts with the XP boot screen — click or press any key to skip it.

## The games (13)

### Shooters
- **Medal of Honor: Allied Assault** (2002) — WWII multiplayer shooter, the Omaha Beach classic. [playmohaa.com](https://playmohaa.com/)
- **Return to Castle Wolfenstein** (2001) — B.J. Blazkowicz vs. the occult Nazis. [rtcw.pieter.com](https://rtcw.pieter.com/)
- **Halo: Custom Edition** (2003) — The original Halo multiplayer, with custom maps. [openhaloce.com](https://openhaloce.com/)
- **Unreal Tournament 2004** (2004) — Arena FPS at its peak. [unrealcollection.games/ut2004](https://unrealcollection.games/ut2004/)
- **Unreal Tournament (1999)** — The 1999 original, patch 436. [unrealcollection.games/ut99-436](https://unrealcollection.games/ut99-436/)
- **Quake III Arena** (1999) — Live multiplayer in your browser. [q3js.com](https://q3js.com/)
- **Counter-Strike 1.6** (2003) — Servers & bots, no downloads. [play-cs.com](https://play-cs.com/)
- **Counter-Strike 2 (CS2GO)** (2023) — Fan-made Three.js port, best in Chromium. [cs2go.3kh0.net](https://cs2go.3kh0.net/)
- **GoldenEye 007 (N64)** (1997) — Engine only; bring your own ROM file in the browser.¹ [goldenweb64.com](https://goldenweb64.com/)

### Racing
- **Need for Speed: Hot Pursuit 2** (2002) — Racers vs. cops. [nfshp2.fyi](https://nfshp2.fyi/)
- **Midnight Club II** (2003) — LA · Paris · Tokyo street racing at night. [mcii.online](https://mcii.online/)
- **Motocross Madness 2** (2000) — Baja, Supercross & stunts. [openmcm2](https://crspytopgn.github.io/openmcm2/play/)
- **Need for Speed: Underground 2** (2004) — Experimental PS2 web port, best in Chrome/Edge.² [nfsunderground2.site](https://nfsunderground2.site/)

¹ GoldenEye ships the engine only — you supply your own ROM file in the browser.
² Experimental PS2 web port — best in a current Chrome/Edge with WebGPU. CS2GO is a fan-made Three.js port and works best in a Chromium browser.

## Features

- **Boot screen** — XP-style startup, skippable with a click, tap, or any key
- **Desktop** — shortcuts for all 13 games plus My Computer, My Documents, My Games, Recycle Bin, Control Panel, Help
- **Start menu** — pinned favorites, recently played, live game search, All Programs flyout
- **XP windows** — drag, minimize, maximize, close, with taskbar buttons
- **Control Panel settings** — 12 wallpapers, 3 Luna color schemes, your name/avatar, sound, 24-hour clock, large text, boot screen on/off. Saved per device.
- **Turn Off Computer** — Stand By / Restart / Turn Off, for old times' sake
- **Works on phones/tablets** — responsive layout down to small screens

## Wallpapers

Photo wallpapers live in `assets/wallpapers/`; the rest are lightweight CSS-gradient recreations so the site stays fast.

| Wallpaper | Source |
|---|---|
| Bliss (yours) | Your Bliss-style photo |
| Autumn Lane (yours) | Your autumn tree-lined lane photo |
| Autumn Road | CC0, Wikimedia Commons — autumn foliage along a road at Kawaguchiko, Japan (lumoplank) |
| Golden Aspens | CC0, Wikimedia Commons — golden aspens, Waterline Trail, Coconino National Forest (Deborah Lee Soltesz / US Forest Service) |
| Fall Peaks | CC0, Wikimedia Commons — sunrise fall color on the San Francisco Peaks (Deborah Lee Soltesz / US Forest Service) |
| Oak Creek Canyon | CC0, Wikimedia Commons — maple leaves, West Fork of Oak Creek Canyon (Deborah Lee Soltesz / US Forest Service) |
| Bliss Classic, Azul, Autumn, Ripple, Stonehenge | CSS-gradient recreations |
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

Edit files, commit/push. Pages redeploys automatically within a minute. Hard-refresh (Ctrl+F5) if you ever see a stale version.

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
js/app.js                   Window manager, Start menu, settings, clock, sounds, boot flow
assets/wallpapers/          Photo wallpapers (bliss.jpg, autumn-lane.jpg, + 4 CC0 autumn scenes)
favicon.svg                 Four-pane flag favicon
CNAME                       Custom domain: blissarcade.dentwistle.online
.nojekyll                   Tells GitHub Pages to serve files as-is (no Jekyll build)
QA.md                       Test report from the QA pass
```

## Troubleshooting

- **Old version showing after a push?** Hard-refresh (Ctrl+F5). Pages can take a minute to redeploy.
- **A game page is down or moved?** The games live on their own fan-run sites; check the link in `js/games.js` and update the URL if it moved.
- **No sound?** Sounds are synthesized (no copyrighted XP audio) and only play after your first click/keypress. Check the sound toggle in the tray and Control Panel.
- **Settings didn't sync to my other computer?** Settings, favorites, recents and notes are per-device (localStorage) by design.

## Credits & disclaimer

Bliss Arcade is a fan-made, non-commercial portal built for family game nights. All games are unofficial browser ports by their respective creators and remain hosted on their sites; game titles and trademarks belong to their owners. The Bliss-style wallpaper and Autumn Lane photo were provided by the author; the four extra autumn photos are CC0 public-domain images from Wikimedia Commons (credited above); other wallpapers are original CSS recreations. No game files are bundled or hosted here.
