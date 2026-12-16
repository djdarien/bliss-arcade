# Bliss Arcade — QA report

## Update — Dec 15, 2026, ~4:45 PM ET: real XP icons, real Windows flag, XP Pro boot logo

- **Source:** icons from the [WinTC project](https://github.com/rozniak/xfce-winxp-tc) (`icons/luna/res/48x48/`, plus `windows/notepad/icons/48x48/notepad.png`), cloned and inspected locally. The flag is the glossy Windows flag from the photo Darien supplied (518×457 JPG), converted to a transparent PNG (white background and pane gaps removed with a soft alpha edge; a quantized copy showed visible banding on the green/blue panes, so the clean 256px PNG is used, ~62KB).
- **Icons swapped to the real Luna set (16):** My Computer (`computer.png`), folder (`folder.png`), My Games (`gamepad.png`), My Documents (`folder_documents.png`), Recycle Bin (`bin.png`), Control Panel (`control_panel.png`), Help (`help.png`), hard drive (`drive_disk.png`), volume on/off (`volume_on/off.png`), Date and Time (`calendar.png`), Run (`run.png`), Notepad (`notepad.png`, new `I.notepad` key — the All Programs Notepad row now uses it instead of the document icon), tray lock / Log Off / Turn Off (`lock.png`, `logoff.png`, `shutdown.png`, swapped in at init). Masters kept in `assets/icons/`; all inlined in `js/app.js` as data URIs because snapshot pushes cannot carry binaries.
- **Still hand-drawn (no real version in the reference set):** all 16 game icons, Minesweeper, Calculator, the checkered flag used for game-category folders, donate heart, Awesome star, XP Tour, All Programs.
- **Windows flag:** the real flag image is inlined once in `index.html` as `<img id="boot-flag">`; JS reuses its data URI for the Start button (replaces the flat 4-pane SVG) and the logon screen (new flag at the top-right, like the real welcome screen). CSS sizes it per context.
- **Boot logo:** now the Microsoft Windows XP Professional title + flag together — flag image on the right, "Microsoft® / Windows xp / Professional" in white on the black boot screen (the "xp" stays orange), replacing the old "BlissArcade / Bliss xp" wordmark. Corner credits still say Bliss Arcade.
- **Checks:** `node --check` passes; no swapped key still has an SVG in `app.js`; jsdom test — boot flag img with data-URI src, boot word reads "Microsoft® Windowsxp Professional", 6 of 24 desktop icons are real-icon imgs (the 6 swapped system icons; AIM uses its own img, donate stays SVG), Start-button flag / tray lock / tray sound / footer Log Off + Turn Off / logon flag all present, Quick Launch 4/4 imgs, My Computer titlebar + 3 drive rows imgs, All Programs 5/10 rows with real-icon imgs (notepad, mygames, computer, settings, help), Start-right 7/7.
- Live-browser verification of this deploy to follow. **First check (Dec 15 ~7:05 PM ET, 1 min after the push) was misleading:** boot logo, click-only Start menu, Log Off/Turn Off icons and the AIM running man all passed, but the logon flag showed as a broken image, the Start button still had the flat flag, and Control Panel showed a gear. Root cause was the checker's stale cache, not the site: the push landed at 7:05:46 PM ET and GitHub Pages serves the script with `Cache-Control: max-age=600`, so the check ran on the previous version's cached `app.js` (which has no flag swaps at all). The live file was confirmed byte-identical to the local QA'd file right after (`diff` clean, 199,340 bytes, 13 `xp-icon-img` refs). The Control Panel icon in the new code is WinTC's actual `control_panel.png` (a checklist with a pencil) — the gear the checker saw was the old hand-drawn SVG from the cached file; WinTC's `settings.png` is itself a gear, so the checklist is the faithful choice from the reference set. A second check with a hard refresh (Dec 15 ~7:08 PM ET) still showed the old icons — that browser was still serving the pre-push script from its own cache. A third, decisive check (Dec 15 ~7:09–7:12 PM ET) opened `js/app.js` directly first and confirmed the NEW version (14 raster icon definitions, boot-flag reuse present), then loaded the site: logon flag renders as the real glossy flag, Start button shows the real glossy flag, and Control Panel is the notepad-with-pencil icon — all three fixed. One loose end from that check: the agent described the logon flag as center-left next to the user tile rather than top-right where the CSS puts it, so its exact bounding box was being measured when this was written. **Measurement (Dec 15 ~7:13–7:16 PM ET) confirmed the flag renders but at its natural 256×226 size, in-flow at center-left (x=588, y=367 in a 1920×959 viewport) — the `.login-flag` CSS rule was not applying in that browser, i.e. it was still serving the pre-push `xp.css` from cache (the served file itself was verified identical to local, braces balanced, rule present at line 655). Fix (same evening): the flag placements no longer depend on `xp.css` freshness — the logon flag now carries its position/size as an inline style, and the boot flag, Start-button flag, tray lock, and Log Off/Turn Off images carry width/height attributes as fallbacks (the CSS rules still win when fresh, including the mobile sizes). jsdom verified: logon flag inline style present and src set, boot flag 172×152, Start flag 20×18, tray lock 17, footer icons 24. Pushed as a follow-up commit; final live measurement of the logon flag rect to follow.**

## Update — Dec 15, 2026, ~10:25 AM ET: real AOL running-man icon

- **The icon:** the hand-drawn SVG running man is replaced with the real AOL logo from the photo Darien supplied (410×410 JPG). Converted to a transparent PNG (white background removed with a soft alpha edge, the ™ in the corner painted out, colors snapped to the logo's yellow #FFDF00 and black, trimmed and sized to 234×256).
- **How it ships:** the PNG is inlined in `js/app.js` as a base64 data URI (~30KB) because the GitHub snapshot push cannot carry binary files. The master file is kept at `assets/aim-running-man.png` in the working copy (not pushed — binary files go through the web UI, like the WAVs). If that file is ever uploaded to the repo, the icon can switch to `src="assets/aim-running-man.png"`.
- **Where it shows:** desktop AIM icon, Start menu All Programs → AIM row, AIM Sign On banner (110px) and Sign On button, AIM window titlebar and taskbar button — all sized by new `img.aim-img` CSS rules matching the old SVG sizes per context. Verified on blue and light backgrounds: no white fringe, readable down to desktop-icon size.
- **Checks:** `node --check` passes; data URI in `app.js` decodes to a valid 234×256 RGBA PNG; jsdom test — desktop AIM icon is an `<img>` with a data-URI src, no hand-drawn SVG remains, banner / Sign On button / titlebar / task button / Programs-panel row all carry the image.
- Live-browser verification of this deploy to follow.

## Update — Dec 15, 2026, ~10:00 AM ET: click-only Start menu flyouts + taskbar full screen button

- **Start menu hover fix:** the All Programs flyout and the game-category submenus used to open on `mouseenter` (fine-pointer only), so they kept popping open by accident while moving across the Start menu. Both hover handlers are removed — the Start menu itself was already click-only. All Programs and each category now open/close on click only (second click closes).
- **Full screen button:** new tray button in the taskbar, bottom-right, right after the lock icon and before the clock. Toggles the Fullscreen API (Esc exits as usual); the icon switches between expand/compress and the button highlights while full screen is on. Browsers/frames that block fullscreen just play the error sound and stay put.
- **Checks:** `node --check` passes; jsdom smoke test — Start menu opens on click, hovering All Programs no longer opens the flyout (false), clicking it opens it (true), category submenu hover false / click true / second click closes, tray order is sound → lock → full screen → clock, and clicking full screen with no Fullscreen API available throws nothing.
- Live-browser verification of this deploy to follow.

## Update — Dec 15, 2026, ~9:30 AM ET: AIM/Supabase fix, PayPal donate, new welcome, Minesweeper + Calculator + Run + Date/Time + right-click menu

### The chat bug — root cause found and fixed
- **Symptom:** AIM sign-on always ended on "Couldn't reach the chat server. Check the Supabase setup, then reopen AIM."
- **The Supabase backend was never broken.** REST select on `messages` returned HTTP 200 with the 3 real Dec 14 messages (`dj`, `Testuser`), so the project, the table, RLS and the anon key all work.
- **Root cause (client bug in `js/app.js`, `aimConnect`):** `RealtimeChannel.subscribe()` takes a *callback* that receives `"SUBSCRIBED"` / `"TIMED_OUT"` / `"CHANNEL_ERROR"` — it does **not** return the status. The old code did `const status = await aimChannel.subscribe()`, which awaited the Phoenix join Push object (`[object Object]`), so the `status !== "SUBSCRIBED"` check threw on every single sign-on. Reproduced exactly in Node against the live project with `@supabase/supabase-js@2.120.0`: old pattern returns an object, never `"SUBSCRIBED"`.
- **Fix:** subscribe through the callback, wrapped in a Promise with a 15s timeout; presence `track()` only runs after a real `SUBSCRIBED`. A fresh channel is created on every connect (a stale/errored channel never re-subscribes cleanly) and closing the AIM window now unsubscribes it (`onClose` support added to the window manager), so presence/buddy list no longer goes stale.
- **Resilience added:** if Realtime still doesn't attach, the lobby no longer fails — it falls back to fetching new messages over plain REST every 5 seconds, and sending always used REST anyway, so chat works in either mode. The status line says which mode it's in, and includes the real error text instead of the generic "check the Supabase setup". The sign-on note now also distinguishes "chat library didn't load" (CDN unreachable) from "being set up".
- **VM caveat:** WebSocket connections fail from this VM for *every* host (even echo.websocket.org returns 1006), so Realtime subscribe could only be verified to `CHANNEL_ERROR (transport failure)` here — that is a VM egress limit, not a Supabase problem. Live-browser verification on the deployed site is the real check for the Realtime path; the polling fallback covers the case where it can't attach.

### Donate (PayPal)
- PayPal link https://www.paypal.com/paypalme/djdarien verified HTTP 200. Wired in three places, all opening in a new tab: a "Support Bliss Arcade" desktop icon, a Start menu (right column) item, and a "Keep the arcade running" section with a Donate button in the Help/welcome window.

### Welcome message rewritten
- The first-visit Help window now opens with Darien's words: he grew up on Windows XP, it's still his favorite Microsoft OS, its stability and the revolution of amazing games from that time was historical — "let's revisit the nostalgia together", and for younger / first-time visitors, a welcome to learn and experience a little of what he got to experience.

### New XP features
- **Minesweeper** (Start → All Programs → Windows Games): 9×9, 10 mines, first click always safe, right-click flags, flood-fill, mine counter, timer, smiley reset, win/lose states.
- **Calculator** (All Programs → Accessories): standard four-function calculator, C/CE/backspace, ±, decimals.
- **Run…** (Start menu right column): type `calc`, `minesweeper`, `aim`, `notepad`, `help`, `tour`, `awesome`, `donate`, a game name, or a full `https://` URL.
- **Date and Time** (click the tray clock): current-month calendar with today highlighted.
- **Show Desktop** (Quick Launch): minimizes every open window.
- **Desktop right-click menu:** Refresh, Arrange Icons By Name (toggle), Properties, About Bliss Arcade, Support Bliss Arcade — only on the bare desktop, never over icons/windows.

### QA checks run for this update
- `node --check` passes on `js/app.js`, `js/games.js`, `js/supabase-config.js`.
- Served locally (`python3 -m http.server`): `/`, `css/xp.css`, `js/app.js`, `js/supabase-config.js` all HTTP 200.
- jsdom smoke test (scripts injected, Audio/matchMedia stubbed): 24 desktop icons (8 system + 16 games), donate icon present, 4 Quick Launch buttons, welcome text present, PayPal href correct, Start menu + All Programs open, Minesweeper renders 81 cells and a first click opens 37 (flood fill works), Calculator 7+8=15 and 9×9=81, Run dialog opens and `minesweeper` launches it, Date/Time window shows today highlighted, right-click menu shows 5 items, AIM sign-on correctly reports the missing chat library in the harness. No JS errors.
- Static sweep: every game icon has a matching SVG (35 icons), every `data-prog` button has a handler, every new CSS class exists, every `byId` target exists in `index.html`, no duplicate ids.
- External links: 15 of 16 game URLs HTTP 200, plus the XP Tour and PayPal links 200. **play-cs.com returns 503 from this VM's checks** (it was 200 on Dec 13) — search results crawled 1 day ago show the site live with 1,132 players online, so this reads as bot protection on automated checks, not a dead site. Link left as-is; re-check in a real browser.
- README updated: 16 games (was 13), MMO section added, new features listed, sounds note corrected (real XP WAVs, not synthesized).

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
