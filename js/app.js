/* Bliss Arcade — XP desktop logic: windows, Start menu, settings, clock, sounds */
(function () {
  "use strict";

  /* ---------------- icons (inline XP-style SVGs) ---------------- */
  const I = {
    computer: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="8" width="36" height="27" rx="3" fill="#dfe9f7" stroke="#7d8aa0" stroke-width="2"/><rect x="9" y="11" width="30" height="21" rx="2" fill="#4a90d9"/><path d="M12 28l6-8 5 5 4-6 3 4 6-7" fill="none" stroke="#bfe3ff" stroke-width="2.4"/><rect x="18" y="37" width="12" height="4" fill="#9aa7ba"/><rect x="12" y="41" width="24" height="3" rx="1.5" fill="#7d8aa0"/></svg>',
    folder: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 12a3 3 0 0 1 3-3h12l4 5h18a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#f7d774" stroke="#c9a227" stroke-width="2"/><path d="M4 19h40v-2H4z" fill="#ffe9a8"/></svg>',
    gamesfolder: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 12a3 3 0 0 1 3-3h12l4 5h18a3 3 0 0 1 3 3v20a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill="#f7d774" stroke="#c9a227" stroke-width="2"/><rect x="13" y="24" width="22" height="12" rx="6" fill="#2b3a55"/><circle cx="19" cy="30" r="2.2" fill="#6ee7ff"/><circle cx="29" cy="28" r="1.7" fill="#ff8a7a"/><circle cx="32" cy="32" r="1.7" fill="#ffd166"/></svg>',
    doc: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M12 4h17l8 9v29a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#fff" stroke="#8fa3bf" stroke-width="2"/><path d="M29 4l8 9H29z" fill="#d7e5f7"/><path d="M15 20h18M15 26h18M15 32h12" stroke="#6b8cae" stroke-width="2.4"/></svg>',
    recycle: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 12h20l-3 28a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3z" fill="#7fbf5a" stroke="#4e7d34" stroke-width="2"/><path d="M10 12h28M19 12l2-5h6l2 5M20 20v16M26 20v16" stroke="#4e7d34" stroke-width="2.4" fill="none"/></svg>',
    gear: '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="#5b7fa6"><circle cx="24" cy="24" r="8"/><path d="M24 4l4 8h-8zM24 44l-4-8h8zM4 24l8-4v8zM44 24l-8 4v-8zM10 10l8 3-5 6zM38 38l-8-3 5-6zM38 10l-3 8-6-5zM10 38l3-8 6 5z"/></g><circle cx="24" cy="24" r="5" fill="#dfe9f7" stroke="#5b7fa6" stroke-width="2"/></svg>',
    help: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="6" width="32" height="36" rx="3" fill="#2b6cb0" stroke="#184268" stroke-width="2"/><rect x="13" y="11" width="22" height="26" rx="2" fill="#dbeafe"/><text x="24" y="33" text-anchor="middle" font-size="24" font-weight="bold" fill="#2b6cb0" font-family="Tahoma,sans-serif">?</text></svg>',
    drive: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="15" width="38" height="20" rx="3" fill="#cfd6e0" stroke="#7d8aa0" stroke-width="2"/><rect x="9" y="20" width="16" height="6" rx="1" fill="#8fa3bf"/><circle cx="36" cy="25" r="2.4" fill="#3c873c"/></svg>',
    medal: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M17 4h6l2 12h-6zM29 4h-6l-2 12h6z" fill="#2b6cb0"/><circle cx="24" cy="30" r="13" fill="#f2b705" stroke="#b97e02" stroke-width="2.5"/><path d="M24 21l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill="#fff3c4"/></svg>',
    wolf: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 42V16h6v-5h6v5h4v-5h6v5h6v26z" fill="#9aa7ba" stroke="#5d6b80" stroke-width="2"/><circle cx="24" cy="29" r="6" fill="none" stroke="#d34a2e" stroke-width="2.6"/><path d="M24 20v5M24 33v5M15 29h5M28 29h5" stroke="#d34a2e" stroke-width="2.6"/></svg>',
    halo: '<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="24" rx="19" ry="12" fill="none" stroke="#3fb7c9" stroke-width="5" transform="rotate(-18 24 24)"/><ellipse cx="24" cy="24" rx="19" ry="12" fill="none" stroke="#bff3fb" stroke-width="1.6" transform="rotate(-18 24 24)"/><circle cx="24" cy="24" r="5" fill="#7dd87d"/></svg>',
    ut: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M27 3L11 28h11l-4 17 17-26H23z" fill="#f27405" stroke="#9a4a02" stroke-width="2"/></svg>',
    ut99: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18" fill="#e23b3b" stroke="#8f1d1d" stroke-width="2"/><circle cx="24" cy="24" r="11" fill="#fff"/><circle cx="24" cy="24" r="5" fill="#e23b3b"/><path d="M24 2v10M24 36v10M2 24h10M36 24h10" stroke="#333" stroke-width="2.4"/></svg>',
    flag: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="9" y="4" width="3.4" height="40" fill="#7a4a21"/><g><rect x="13" y="6" width="8" height="8" fill="#222"/><rect x="21" y="6" width="8" height="8" fill="#fff"/><rect x="29" y="6" width="8" height="8" fill="#222"/><rect x="13" y="14" width="8" height="8" fill="#fff"/><rect x="21" y="14" width="8" height="8" fill="#222"/><rect x="29" y="14" width="8" height="8" fill="#fff"/><rect x="13" y="22" width="8" height="8" fill="#222"/><rect x="21" y="22" width="8" height="8" fill="#fff"/><rect x="29" y="22" width="8" height="8" fill="#222"/></g></svg>',
    moon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M33 5a19 19 0 1 0 11 30A15 15 0 0 1 33 5z" fill="#f6c945" stroke="#c08c0a" stroke-width="2"/><path d="M36 10l1.4 3 3.1.4-2.2 2.2.5 3.1-2.8-1.5-2.8 1.5.5-3.1-2.2-2.2 3.1-.4z" fill="#fff"/><circle cx="12" cy="12" r="1.8" fill="#fff"/><circle cx="9" cy="24" r="1.4" fill="#fff"/></svg>',
    wheel: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="26" r="16" fill="#2b2b2b" stroke="#111" stroke-width="2"/><circle cx="24" cy="26" r="9" fill="#c0c8d4"/><path d="M24 17v18M15 26h18M18 20l12 12M30 20L18 32" stroke="#5d6b80" stroke-width="2.2"/><path d="M6 14a22 22 0 0 1 36 0" fill="none" stroke="#c98a4b" stroke-width="4" stroke-dasharray="4 4"/></svg>',
    neon: '<svg viewBox="0 0 48 48" aria-hidden="true"><ellipse cx="24" cy="38" rx="19" ry="4.5" fill="#ff2ea6" opacity=".55"/><path d="M5 33l4-9 8-6h12l8 7 6 3v5z" fill="#20304a"/><path d="M13 22h18l5 4H10z" fill="#7dd3fc"/><circle cx="15" cy="33" r="5" fill="#111" stroke="#9fd8ff" stroke-width="2"/><circle cx="34" cy="33" r="5" fill="#111" stroke="#9fd8ff" stroke-width="2"/><rect x="6" y="29" width="36" height="2.4" fill="#ff2ea6"/></svg>',
    eye: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 24C12 12 36 12 44 24C36 36 12 36 4 24z" fill="#fff3c4" stroke="#b97e02" stroke-width="2.4"/><circle cx="24" cy="24" r="8" fill="#b97e02"/><circle cx="24" cy="24" r="4" fill="#1a1a1a"/><circle cx="26.5" cy="21.5" r="1.6" fill="#fff"/></svg>',
    quake: '<svg viewBox="0 0 48 48" aria-hidden="true"><text x="23" y="37" text-anchor="middle" font-size="32" font-weight="900" font-family="Arial,sans-serif" fill="#d32f22">Q</text><path d="M30 34l9 8" stroke="#d32f22" stroke-width="4" stroke-linecap="round"/></svg>',
    cs: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="11" fill="none" stroke="#f2a900" stroke-width="3"/><path d="M24 3v11M24 34v11M3 24h11M34 24h11" stroke="#f2a900" stroke-width="3"/><circle cx="24" cy="24" r="2.6" fill="#f2a900"/></svg>',
    bomb: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="22" cy="29" r="14" fill="#2b2b2b" stroke="#111" stroke-width="2"/><ellipse cx="16" cy="23" rx="5" ry="3" fill="#8a97a8" transform="rotate(-25 16 23)"/><rect x="27" y="13" width="7" height="6" rx="1.5" fill="#7d5a2e"/><path d="M31 14c2-6 7-9 11-8" fill="none" stroke="#c98a4b" stroke-width="2.6"/><path d="M43 3l1.6 3.4L48 8l-3.4 1.6L43 13l-1.6-3.4L38 8l3.4-1.6z" fill="#ffd94d"/></svg>',
    wow: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3l5 7-5 3-5-3z" fill="#f2b705"/><path d="M10 12l7 22h14l7-22-9 3-5 10-5-10z" fill="#1f4e79" stroke="#f2b705" stroke-width="2"/><path d="M24 44l-4-6h8z" fill="#f2b705"/><text x="24" y="27" text-anchor="middle" font-size="13" font-weight="bold" fill="#ffd94d" font-family="Georgia,serif">W</text></svg>',
    doom: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M14 6h20l4 10v12a12 12 0 0 1-24 0V16z" fill="#4a6741" stroke="#2c3e24" stroke-width="2"/><rect x="16" y="18" width="16" height="6" rx="3" fill="#0e1a0c"/><circle cx="20" cy="21" r="1.6" fill="#ff3b30"/><circle cx="28" cy="21" r="1.6" fill="#ff3b30"/><path d="M10 30l4 4M38 30l-4 4" stroke="#2c3e24" stroke-width="3" stroke-linecap="round"/><path d="M18 40h12l-2 4h-8z" fill="#7a4a21"/></svg>',
    target: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17" fill="#e23b3b"/><circle cx="24" cy="24" r="10" fill="#fff"/><circle cx="24" cy="24" r="4.5" fill="#e23b3b"/></svg>',
    soundOn: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19v10h7l12 10V9L15 19z" fill="#fff"/><path d="M32 17a10 10 0 0 1 0 14M36 12a16 16 0 0 1 0 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>',
    soundOff: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 19v10h7l12 10V9L15 19z" fill="#fff"/><path d="M32 18l12 12M44 18L32 30" stroke="#ff6b5e" stroke-width="3.4" stroke-linecap="round"/></svg>',
    allprograms: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="10" width="36" height="28" rx="4" fill="#2b3a55"/><circle cx="16" cy="24" r="3" fill="#6ee7ff"/><circle cx="26" cy="28" r="2.4" fill="#ff8a7a"/><circle cx="32" cy="20" r="2.4" fill="#ffd166"/><rect x="12" y="15" width="12" height="3" rx="1.5" fill="#8fb7e8"/></svg>',
    awesome: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 12 13 2-9.5 9 2.5 13-12-6.5L12 40l2.5-13L5 17l13-2z" fill="#f2b705" stroke="#b97e02" stroke-width="2"/><circle cx="20" cy="22" r="1.8" fill="#7a4a00"/><circle cx="28" cy="22" r="1.8" fill="#7a4a00"/><path d="M19 28c2 2 8 2 10 0" fill="none" stroke="#7a4a00" stroke-width="2" stroke-linecap="round"/></svg>',
    tour: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="8" width="36" height="27" rx="3" fill="#dfe9f7" stroke="#7d8aa0" stroke-width="2"/><rect x="9" y="11" width="30" height="21" rx="2" fill="#2b6cb0"/><path d="M20 15l12 6-12 6z" fill="#fff"/><rect x="18" y="37" width="12" height="4" fill="#9aa7ba"/><rect x="12" y="41" width="24" height="3" rx="1.5" fill="#7d8aa0"/></svg>',
    aim: '<img class="aim-img" src="data:image/png;base64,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" alt="AIM running man">',
    donate: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 42S6 30 6 17a8.5 8.5 0 0 1 15-5.4A8.5 8.5 0 0 1 27 6.5 8.5 8.5 0 0 1 42 17c0 13-18 25-18 25z" fill="#e63946" stroke="#8f1d1d" stroke-width="2"/><text x="24" y="24" text-anchor="middle" font-size="13" font-weight="bold" fill="#fff" font-family="Tahoma,sans-serif">$</text></svg>',
    calc: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="5" width="34" height="38" rx="4" fill="#2b3a55" stroke="#111" stroke-width="2"/><rect x="11" y="9" width="26" height="9" rx="2" fill="#bfe3ff"/><g fill="#dfe9f7"><rect x="11" y="22" width="7" height="6" rx="1"/><rect x="20" y="22" width="7" height="6" rx="1"/><rect x="29" y="22" width="8" height="6" rx="1"/><rect x="11" y="31" width="7" height="6" rx="1"/><rect x="20" y="31" width="7" height="6" rx="1"/><rect x="29" y="31" width="8" height="6" rx="1"/></g></svg>',
    run: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="8" width="38" height="28" rx="3" fill="#dfe9f7" stroke="#7d8aa0" stroke-width="2"/><rect x="8" y="11" width="32" height="20" rx="2" fill="#2b6cb0"/><path d="M14 26h14M24 20l7 6-7 6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="15" y="38" width="18" height="4" rx="2" fill="#9aa7ba"/></svg>',
    calendar: '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="9" width="36" height="33" rx="3" fill="#fff" stroke="#7d8aa0" stroke-width="2"/><rect x="6" y="9" width="36" height="9" rx="3" fill="#d34a2e"/><path d="M14 5v8M34 5v8" stroke="#7d8aa0" stroke-width="3" stroke-linecap="round"/><g fill="#2b6cb0"><rect x="11" y="23" width="5" height="5"/><rect x="19" y="23" width="5" height="5"/><rect x="27" y="23" width="5" height="5"/><rect x="11" y="31" width="5" height="5"/><rect x="19" y="31" width="5" height="5"/></g></svg>',
    mine: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="22" cy="29" r="14" fill="#2b2b2b" stroke="#111" stroke-width="2"/><ellipse cx="16" cy="23" rx="5" ry="3" fill="#8a97a8" transform="rotate(-25 16 23)"/><rect x="27" y="13" width="7" height="6" rx="1.5" fill="#7d5a2e"/><path d="M31 14c2-6 7-9 11-8" fill="none" stroke="#c98a4b" stroke-width="2.6"/><path d="M43 3l1.6 3.4L48 8l-3.4 1.6L43 13l-1.6-3.4L38 8l3.4-1.6z" fill="#ffd94d"/></svg>',
    fsEnter: '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V6h10M32 6h10v10M42 32v10H32M16 42H6V32"/></g></svg>',
    fsExit: '<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 6H6v10M42 16V6H32M32 42h10V32M6 32v10h10"/></g></svg>'
  };
  /* The AIM running man is the real AOL logo, supplied by Darien as a photo
     (Dec 15, 2026) and converted to a transparent PNG with the white
     background removed. It is inlined here as a data URI because the GitHub
     snapshot push cannot carry binary files; the master file is
     assets/aim-running-man.png. If that file is ever uploaded to the repo
     (web UI, like the WAVs), this can switch to src="assets/aim-running-man.png". */
  const DONATE_URL = "https://www.paypal.com/paypalme/djdarien";
  function openDonate() {
    playSound("click");
    const a = document.createElement("a");
    a.href = DONATE_URL; a.target = "_blank"; a.rel = "noopener noreferrer";
    document.body.appendChild(a); a.click(); a.remove();
  }
  const gameIcon = g => I[g.icon] || I.target;
  const byId = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------------- settings & stored state ---------------- */
  const KEYS = { settings: "bliss-arcade-settings-v1", recents: "bliss-arcade-recents-v1", favorites: "bliss-arcade-favorites-v1", notes: "bliss-arcade-notes-v1", welcomed: "bliss-arcade-welcomed-v1" };
  const DEFAULT_SETTINGS = { theme: "blue", wallpaper: "bliss", userName: "Bliss Arcade", avatar: "🎮", sound: true, clock24: false, largeText: false, bootScreen: true };
  const WALLPAPERS = [
    ["bliss", "Bliss (yours)"], ["blissclassic", "Bliss Classic"], ["azul", "Azul"],
    ["autumn", "Autumn"], ["autumnlane", "Autumn Lane (yours)"], ["kawaguchiko", "Autumn Road"],
    ["aspens", "Golden Aspens"], ["fallpeaks", "Fall Peaks"], ["oakcreek", "Oak Creek Canyon"],
    ["ripple", "Ripple"], ["stonehenge", "Stonehenge"], ["teal", "Solid Teal"]
  ];
  const THEMES = [["blue", "Luna Blue"], ["olive", "Olive Green"], ["silver", "Silver"]];

  function loadJSON(key, fallback) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  }
  function saveJSON(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
  function safeGetItem(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }

  let settings = Object.assign({}, DEFAULT_SETTINGS, loadJSON(KEYS.settings, {}));
  let recents = loadJSON(KEYS.recents, []);            // game ids, most recent first
  let favorites = loadJSON(KEYS.favorites, null);      // null = use pinned defaults
  const gameById = id => GAMES.find(g => g.id === id);
  const getFavorites = () => {
    const ids = (favorites && favorites.length) ? favorites : GAMES.filter(g => g.pinned).map(g => g.id);
    return ids.map(gameById).filter(Boolean);
  };

  function applySettings() {
    document.body.dataset.theme = settings.theme;
    document.body.classList.toggle("large-text", !!settings.largeText);
    byId("wallpaper").className = "wp-" + settings.wallpaper;
    byId("start-username").textContent = settings.userName || "Bliss Arcade";
    byId("login-username").textContent = settings.userName || "Bliss Arcade";
    byId("start-avatar").textContent = settings.avatar || "🎮";
    byId("login-avatar").textContent = settings.avatar || "🎮";
    byId("tray-sound").innerHTML = settings.sound ? I.soundOn : I.soundOff;
    document.title = (settings.userName || "Bliss Arcade") + " — Retro Browser Games";
    if (!settings.bootScreen) byId("boot-screen").classList.remove("show");
    updateClock();
  }
  function saveSettings() { saveJSON(KEYS.settings, settings); }

  /* ---------------- sounds (real Windows XP sounds, assets/sounds/) ---------------- */
  const SOUNDS = {
    click: "assets/sounds/click.wav",       // Windows Navigation Start
    open: "assets/sounds/menu.wav",         // Windows XP Menu Command
    close: "assets/sounds/click.wav",       // Windows Navigation Start
    minimize: "assets/sounds/minimize.wav", // Windows XP Minimize
    restore: "assets/sounds/restore.wav",   // Windows XP Restore
    startup: "assets/sounds/startup.wav",   // Windows XP Startup
    power: "assets/sounds/shutdown.wav",    // Windows XP Shutdown
    logon: "assets/sounds/logon.wav",       // Windows XP Logon Sound
    logoff: "assets/sounds/logoff.wav",     // Windows XP Logoff Sound
    error: "assets/sounds/error.wav"        // Windows XP Error
  };
  const audioEls = {};
  function getAudio(kind) {
    if (!audioEls[kind]) {
      const a = new Audio(SOUNDS[kind]);
      a.volume = 0.5;
      a.preload = "auto";
      audioEls[kind] = a;
    }
    return audioEls[kind];
  }
  function playSound(kind) {
    if (!settings.sound || !SOUNDS[kind]) return;
    try {
      const a = getAudio(kind);
      a.currentTime = 0;
      const p = a.play();
      if (p && p.catch) p.catch(() => { /* autoplay blocked or audio unavailable — portal still works */ });
    } catch (e) { /* audio unavailable — portal still works */ }
  }
  /* Startup jingle: browsers block audio until the user interacts, so try on
     load and retry on the first gesture — whichever comes first wins. */
  let startupPlayed = false;
  function tryStartupSound() {
    if (startupPlayed || !settings.sound) return;
    try {
      const a = getAudio("startup");
      const p = a.play();
      if (p && p.then) p.then(() => { startupPlayed = true; }).catch(() => {});
      else startupPlayed = true;
    } catch (e) { /* will retry on the next gesture */ }
  }
  document.addEventListener("pointerdown", tryStartupSound);
  document.addEventListener("keydown", tryStartupSound);
  tryStartupSound();

  /* ---------------- launching games ---------------- */
  const lastLaunch = {};
  function launchGame(game) {
    const now = Date.now();
    if (lastLaunch[game.id] && now - lastLaunch[game.id] < 900) return; // double-click guard
    lastLaunch[game.id] = now;
    playSound("click");
    recents = [game.id].concat(recents.filter(id => id !== game.id)).slice(0, 6);
    saveJSON(KEYS.recents, recents);
    const a = document.createElement("a");
    a.href = game.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    document.body.appendChild(a); a.click(); a.remove();
    if (byId("start-menu").classList.contains("show")) { renderStartLeft(byId("start-search").value); closeStart(); }
  }
  function toggleFavorite(id) {
    const favs = getFavorites().map(g => g.id);
    const i = favs.indexOf(id);
    if (i >= 0) favs.splice(i, 1); else favs.push(id);
    favorites = favs; saveJSON(KEYS.favorites, favorites);
  }
  const isFavorite = id => getFavorites().some(g => g.id === id);

  /* ---------------- desktop icons ---------------- */
  const SYSTEM_ICONS = [
    ["mycomputer", "My Computer", I.computer, () => openMyComputer()],
    ["mydocuments", "My Documents", I.doc, () => openDocuments()],
    ["mygames", "My Games", I.gamesfolder, () => openMyGames("All Games")],
    ["recycle", "Recycle Bin", I.recycle, () => openRecycle()],
    ["control", "Control Panel", I.gear, () => openSettings()],
    ["help", "Help and Support", I.help, () => openHelp()],
    ["aim", "AIM", I.aim, () => openAim()],
    ["donate", "Support Bliss Arcade", I.donate, () => openDonate()]
  ];
  let desktopSorted = false;
  function renderDesktop() {
    const wrap = byId("desktop-icons");
    wrap.innerHTML = "";
    SYSTEM_ICONS.forEach(([id, label, icon, action]) => wrap.appendChild(iconButton(id, label, icon, action)));
    const sep = document.createElement("div"); sep.className = "desktop-sep"; wrap.appendChild(sep);
    const desktopGames = desktopSorted ? [...GAMES].sort((a, b) => a.short.localeCompare(b.short)) : GAMES;
    desktopGames.forEach(g => wrap.appendChild(iconButton("game-" + g.id, g.short, gameIcon(g), () => launchGame(g))));
    wrap.querySelectorAll(".desktop-icon").forEach(btn => {
      btn.addEventListener("click", () => {
        wrap.querySelectorAll(".desktop-icon").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
      });
    });
  }
  function iconButton(id, label, icon, action) {
    const b = document.createElement("button");
    b.className = "desktop-icon"; b.id = "icon-" + id;
    b.setAttribute("aria-label", label);
    b.innerHTML = icon + '<span class="icon-label">' + esc(label) + "</span>";
    b.addEventListener("click", action);
    return b;
  }
  function renderQuickLaunch() {
    const ql = byId("quick-launch");
    [["My Games", I.gamesfolder, () => openMyGames("All Games")],
     ["Control Panel", I.gear, () => openSettings()],
     ["Help", I.help, () => openHelp()],
     ["Show Desktop", I.computer, () => minimizeAllWindows()]].forEach(([label, icon, action]) => {
      const b = document.createElement("button");
      b.className = "ql-btn"; b.title = label; b.setAttribute("aria-label", label);
      b.innerHTML = icon; b.addEventListener("click", () => { playSound("click"); action(); });
      ql.appendChild(b);
    });
  }

  /* ---------------- window manager ---------------- */
  const windows = new Map();
  let zTop = 100, activeId = null, windowSeq = 0;
  function focusWindow(id) {
    const w = windows.get(id); if (!w) return;
    w.el.style.zIndex = ++zTop;
    activeId = id;
    windows.forEach((other, oid) => other.taskBtn.classList.toggle("active", oid === id && !other.minimized));
  }
  function openWindow(opts) {
    const existing = windows.get(opts.id);
    if (existing) {
      existing.minimized = false;
      existing.el.classList.remove("minimized");
      existing.el.classList.remove("maximized");
      existing.maximized = false;
      const maxBtn = existing.el.querySelector("[data-act=max]"); if (maxBtn) maxBtn.textContent = "▢";
      focusWindow(opts.id);
      if (opts.refresh && opts.onOpen) opts.onOpen(existing.el.querySelector(".window-body"), existing.el);
      return existing;
    }
    playSound("open");
    const layer = byId("window-layer");
    const el = document.createElement("section");
    el.className = "xp-window";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", opts.title);
    const vw = window.innerWidth, vh = window.innerHeight;
    const width = Math.min(opts.width || 560, vw * 0.96);
    const height = opts.height ? Math.min(opts.height, vh - 56) : null;
    windowSeq++;
    const off = (windowSeq % 6) * 26;
    el.style.width = width + "px";
    if (height) el.style.height = height + "px";
    el.style.left = Math.max(4, (vw - width) / 2 + off - 60) + "px";
    el.style.top = Math.max(6, (vh - 36 - (height || 420)) / 2 + off - 30) + "px";
    el.innerHTML =
      '<div class="window-titlebar">' + (opts.icon || "") +
      '<span class="title-text">' + esc(opts.title) + "</span>" +
      '<span class="title-btns">' +
      '<button class="title-btn" data-act="min" aria-label="Minimize">–</button>' +
      '<button class="title-btn" data-act="max" aria-label="Maximize or restore">▢</button>' +
      '<button class="title-btn close" data-act="close" aria-label="Close">✕</button>' +
      "</span></div>" +
      '<div class="window-body' + (opts.flush ? " flush" : "") + '">' + opts.html + "</div>";
    layer.appendChild(el);

    const taskBtn = document.createElement("button");
    taskBtn.className = "task-btn";
    taskBtn.innerHTML = (opts.icon || "") + "<span>" + esc(opts.title) + "</span>";
    taskBtn.addEventListener("click", () => {
      const w = windows.get(opts.id); if (!w) return;
      if (w.minimized) { w.minimized = false; w.el.classList.remove("minimized"); playSound("restore"); focusWindow(opts.id); }
      else if (activeId === opts.id) { w.minimized = true; w.el.classList.add("minimized"); playSound("minimize"); taskBtn.classList.remove("active"); activeId = null; }
      else focusWindow(opts.id);
    });
    byId("task-buttons").appendChild(taskBtn);

    const win = { el, taskBtn, minimized: false, maximized: false, onClose: opts.onClose || null };
    windows.set(opts.id, win);

    el.querySelector('[data-act="close"]').addEventListener("click", () => closeWindow(opts.id));
    el.querySelector('[data-act="min"]').addEventListener("click", () => {
      win.minimized = true; el.classList.add("minimized"); playSound("minimize"); taskBtn.classList.remove("active");
      if (activeId === opts.id) activeId = null;
    });
    const maxBtn = el.querySelector('[data-act="max"]');
    const toggleMax = () => {
      win.maximized = !win.maximized;
      el.classList.toggle("maximized", win.maximized);
      maxBtn.textContent = win.maximized ? "❐" : "▢";
      playSound("restore");
      focusWindow(opts.id);
    };
    maxBtn.addEventListener("click", toggleMax);

    // drag by title bar (mouse + touch via Pointer Events)
    const bar = el.querySelector(".window-titlebar");
    bar.addEventListener("dblclick", e => { if (!e.target.closest(".title-btn")) toggleMax(); });
    bar.addEventListener("pointerdown", e => {
      if (e.target.closest(".title-btn") || win.maximized) return;
      focusWindow(opts.id);
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - rect.left, dy = e.clientY - rect.top;
      bar.setPointerCapture(e.pointerId);
      const move = ev => {
        const w2 = el.offsetWidth;
        let x = ev.clientX - dx, y = ev.clientY - dy;
        x = Math.min(Math.max(x, -w2 + 90), window.innerWidth - 60);
        y = Math.min(Math.max(y, 0), window.innerHeight - 80);
        el.style.left = x + "px"; el.style.top = y + "px";
      };
      const up = () => { bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); };
      bar.addEventListener("pointermove", move);
      bar.addEventListener("pointerup", up);
    });
    el.addEventListener("pointerdown", () => focusWindow(opts.id));

    focusWindow(opts.id);
    if (opts.onOpen) opts.onOpen(el.querySelector(".window-body"), el);
    return win;
  }
  function closeWindow(id) {
    const w = windows.get(id); if (!w) return;
    playSound("close");
    if (w.onClose) { try { w.onClose(); } catch (e) {} }
    w.el.remove(); w.taskBtn.remove(); windows.delete(id);
    if (activeId === id) activeId = null;
    // activate the next remaining window
    const last = [...windows.keys()].pop();
    if (last) focusWindow(last);
  }
  function closeAllWindows() { [...windows.keys()].forEach(closeWindow); }
  function minimizeAllWindows() {
    playSound("minimize");
    windows.forEach(w => { w.minimized = true; w.el.classList.add("minimized"); w.taskBtn.classList.remove("active"); });
    activeId = null;
  }

  /* ---------------- My Games (Explorer window) ---------------- */
  let gamesFilter = { cat: "All Games", q: "" };
  function gameRowHTML(g) {
    const fav = isFavorite(g.id);
    return '<div class="game-row" role="button" tabindex="0" data-game="' + g.id + '" aria-label="Play ' + esc(g.title) + '">' +
      gameIcon(g) +
      '<span class="g-info"><span class="g-title">' + esc(g.title) + '</span><br>' +
      '<span class="g-desc">' + esc(g.desc) + "</span></span>" +
      '<span class="g-meta">' + esc(g.category) + (g.subfolder ? " · " + esc(g.subfolder) : "") + "<br>" + g.year + "</span>" +
      '<button class="fav-star' + (fav ? " on" : "") + '" data-fav="' + g.id + '" title="Favorite" aria-label="Toggle favorite for ' + esc(g.title) + '">' + (fav ? "★" : "☆") + "</button>" +
      '<span class="play-tag">PLAY ↗</span></div>';
  }
  function filteredGames() {
    const q = gamesFilter.q.trim().toLowerCase();
    return GAMES.filter(g => {
      let ok = true;
      if (gamesFilter.cat === "Favorites") ok = isFavorite(g.id);
      else if (gamesFilter.cat === "All Games") ok = true;
      else if (CATEGORIES.includes(gamesFilter.cat)) ok = g.category === gamesFilter.cat;
      else ok = g.subfolder === gamesFilter.cat;
      if (q) ok = ok && (g.title + " " + g.short + " " + g.category + " " + g.subfolder).toLowerCase().includes(q);
      return ok;
    });
  }
  function renderGamesList(body) {
    const list = body.querySelector("#mygames-list");
    const count = body.querySelector("#mygames-count");
    if (!list) return;
    const games = filteredGames();
    list.innerHTML = games.length ? games.map(gameRowHTML).join("") :
      '<div class="empty-note">No games here yet. Try another category — or clear the filter.</div>';
    if (count) count.textContent = games.length + (games.length === 1 ? " game" : " games");
    list.querySelectorAll(".game-row").forEach(row => {
      const launch = () => launchGame(gameById(row.dataset.game));
      row.addEventListener("click", launch);
      row.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); launch(); } });
    });
    list.querySelectorAll("[data-fav]").forEach(btn => btn.addEventListener("click", e => {
      e.stopPropagation();
      toggleFavorite(btn.dataset.fav);
      renderGamesList(body);
      if (byId("start-menu").classList.contains("show")) renderStartLeft("");
    }));
  }
  function openMyGames(cat) {
    gamesFilter = { cat: cat || "All Games", q: "" };
    const sideBtn = (label, value) =>
      '<button class="side-link' + (gamesFilter.cat === value ? " active" : "") + '" data-cat="' + esc(value) + '">' + esc(label) + "</button>";
    openWindow({
      id: "mygames", title: "My Games", icon: I.gamesfolder, width: 760, height: 480, flush: true, refresh: true,
      html:
        '<div class="explorer"><aside class="explorer-side">' +
        "<h4>Game Tasks</h4>" +
        sideBtn("🎮 All my games", "All Games") +
        sideBtn("⭐ My favorites", "Favorites") +
        "<h4>Categories</h4>" +
        CATEGORIES.map(c => sideBtn(c, c)).join("") +
        "<h4>Folders</h4>" +
        [...new Set(GAMES.map(g => g.subfolder).filter(Boolean))].map(sf => sideBtn(sf, sf)).join("") +
        "</aside>" +
        '<section class="explorer-main">' +
        '<div class="explorer-toolbar"><input type="search" id="mygames-search" placeholder="Filter games…" aria-label="Filter games">' +
        '<span id="mygames-count"></span></div>' +
        '<div id="mygames-list"></div>' +
        "</section></div>",
      onOpen(body) {
        body.querySelectorAll("[data-cat]").forEach(x => x.classList.toggle("active", x.dataset.cat === gamesFilter.cat));
        const revivedSearch = body.querySelector("#mygames-search");
        if (revivedSearch) revivedSearch.value = gamesFilter.q;
        renderGamesList(body);
        body.querySelectorAll("[data-cat]").forEach(b => {
          if (b.dataset.bound) return;
          b.dataset.bound = "1";
          b.addEventListener("click", () => {
            gamesFilter.cat = b.dataset.cat;
            body.querySelectorAll("[data-cat]").forEach(x => x.classList.toggle("active", x === b));
            renderGamesList(body);
          });
        });
        const search = body.querySelector("#mygames-search");
        if (search && !search.dataset.bound) {
          search.dataset.bound = "1";
          search.addEventListener("input", () => { gamesFilter.q = search.value; renderGamesList(body); });
        }
      }
    });
  }

  /* ---------------- other windows ---------------- */
  function openMyComputer() {
    openWindow({
      id: "mycomputer", title: "My Computer", icon: I.computer, width: 640, height: 430,
      html: '<div class="stack">' +
        "<p><strong>System Tasks</strong> — pick a drive to jump straight into the games.</p>" +
        '<button class="drive-row" data-goto="All Games">' + I.drive + "<span><strong>Local Disk (C:)</strong><br>Bliss Arcade Portal</span></button>" +
        '<button class="drive-row" data-goto="Shooters">' + I.drive + "<span><strong>Local Disk (D:)</strong><br>Retro Game Library — Shooters</span></button>" +
        '<button class="drive-row" data-goto="Racing">' + I.drive + "<span><strong>CD Drive (E:)</strong><br>Racing Classics — insert nostalgia</span></button>" +
        "<fieldset><legend>System</legend>" +
        "<p>Computer: Bliss Arcade Web PC</p>" +
        "<p>Operating System: Bliss Arcade Web Edition (XP Luna)</p>" +
        "<p>Logged on as: <strong class=\"mc-user\"></strong></p>" +
        "<p>Memory: measured in LAN-party stories</p>" +
        "<p>Games installed: " + GAMES.length + " (and counting)</p>" +
        "</fieldset></div>",
      onOpen(body) {
        body.querySelector(".mc-user").textContent = settings.userName;
        body.querySelectorAll("[data-goto]").forEach(b => b.addEventListener("click", () => { playSound("click"); openMyGames(b.dataset.goto); }));
      }
    });
  }
  function openDocuments() {
    openWindow({
      id: "documents", title: "My Documents — Family Notes", icon: I.doc, width: 580, height: 420,
      html: '<div class="stack"><p>Type your LAN-party plans, high scores against Dad, or grocery list. It saves automatically on this device.</p>' +
        '<textarea class="notepad" id="notes-area" aria-label="Family notes"></textarea>' +
        '<p class="saved-note" id="notes-saved" aria-live="polite"></p></div>',
      onOpen(body) {
        const area = body.querySelector("#notes-area");
        const saved = body.querySelector("#notes-saved");
        const stored = safeGetItem(KEYS.notes);
        area.value = stored !== null ? stored :
          "LAN PARTY PLANS\n\n- Rematch: Dad picks the game this time\n- UT2004 Onslaught — teams tonight at 8\n- Loser makes the tea\n\nHIGH SCORES (Dad is winning):\n\n";
        let timer = null;
        area.addEventListener("input", () => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            try { localStorage.setItem(KEYS.notes, area.value); } catch (e) {}
            saved.textContent = "Saved ✓ " + new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
          }, 450);
        });
      }
    });
  }
  function openRecycle() {
    let items = ["homework.doc", "dad_jokes_really_bad.txt", "dial-up_tonight.exe"];
    function html() {
      return '<div class="stack"><p>' +
        (items.length ? "These items are <strong>not really deleted</strong> — this is a portal, everything lives on the internet." :
          "The Recycle Bin is empty. Unlike a real PC, nothing precious ever gets lost here.") +
        '</p><div id="recycle-list">' +
        items.map(i => '<div class="drive-row" style="cursor:default">' + I.doc + "<span>" + esc(i) + "</span></div>").join("") +
        '</div><button class="xp-btn" id="recycle-empty"' + (items.length ? "" : " disabled") + ">Empty Recycle Bin</button>" +
        '<span class="saved-note" id="recycle-msg"></span></div>';
    }
    openWindow({
      id: "recycle", title: "Recycle Bin", icon: I.recycle, width: 480, height: 360, html: html(),
      onOpen(body) {
        body.querySelector("#recycle-empty").addEventListener("click", () => {
          items = [];
          body.innerHTML = html();
          body.querySelector("#recycle-msg").textContent = "Emptied. Still empty. Magic. ✨";
          playSound("close");
        });
      }
    });
  }
  function openSettings() {
    const html =
      '<div class="stack">' +
      "<fieldset><legend>Display — Wallpaper</legend><div class=\"wp-thumbs\">" +
      WALLPAPERS.map(([id, label]) =>
        '<button class="wp-thumb' + (settings.wallpaper === id ? " active" : "") + '" data-wp="' + id + '">' +
        '<span class="swatch wp-' + id + '" style="display:block"></span><span>' + esc(label) + "</span></button>").join("") +
      "</div></fieldset>" +
      "<fieldset><legend>Display — Color Scheme</legend>" +
      THEMES.map(([id, label]) =>
        '<button class="xp-btn theme-btn' + (settings.theme === id ? " primary" : "") + '" data-theme="' + id + '">' +
        '<span class="theme-swatch" style="background:' +
        (id === "blue" ? "linear-gradient(180deg,#0997ff,#0053ee)" : id === "olive" ? "linear-gradient(180deg,#a8bd7d,#758a47)" : "linear-gradient(180deg,#e8e8e8,#a8adb4)") +
        '"></span>' + esc(label) + "</button> ").join("") +
      "</fieldset>" +
      "<fieldset><legend>Personal</legend>" +
      '<div class="field-row"><label for="set-name">Your name</label><input type="text" id="set-name" maxlength="24"></div>' +
      '<div class="field-row"><label for="set-avatar">Avatar</label><select id="set-avatar">' +
      ["🎮", "🕹️", "😎", "🦊", "🚀", "🏎️", "🎧", "⭐"].map(a => '<option value="' + a + '">' + a + "</option>").join("") +
      "</select></div>" +
      "</fieldset>" +
      "<fieldset><legend>Preferences</legend>" +
      '<div class="field-row"><label for="set-sound">Sound effects</label><input type="checkbox" id="set-sound"></div>' +
      '<div class="field-row"><label for="set-clock">24-hour clock</label><input type="checkbox" id="set-clock"></div>' +
      '<div class="field-row"><label for="set-large">Large text</label><input type="checkbox" id="set-large"></div>' +
      '<div class="field-row"><label for="set-boot">Boot screen on startup</label><input type="checkbox" id="set-boot"></div>' +
      "</fieldset>" +
      '<p><button class="xp-btn" id="set-reset">Reset everything to defaults</button></p>' +
      "</div>";
    openWindow({
      id: "settings", title: "Control Panel — Display & Personalization", icon: I.gear, width: 640, height: 560, html,
      onOpen(body) {
        body.querySelectorAll("[data-wp]").forEach(b => b.addEventListener("click", () => {
          settings.wallpaper = b.dataset.wp; saveSettings(); applySettings();
          body.querySelectorAll("[data-wp]").forEach(x => x.classList.toggle("active", x === b));
          playSound("click");
        }));
        body.querySelectorAll("[data-theme]").forEach(b => b.addEventListener("click", () => {
          settings.theme = b.dataset.theme; saveSettings(); applySettings();
          body.querySelectorAll("[data-theme]").forEach(x => x.classList.toggle("primary", x === b));
          playSound("click");
        }));
        const name = body.querySelector("#set-name");
        name.value = settings.userName || "";
        name.addEventListener("input", () => { settings.userName = name.value.trim() || "Bliss Arcade"; saveSettings(); applySettings(); });
        const avatar = body.querySelector("#set-avatar");
        avatar.value = settings.avatar;
        avatar.addEventListener("change", () => { settings.avatar = avatar.value; saveSettings(); applySettings(); });
        const sound = body.querySelector("#set-sound"), clock = body.querySelector("#set-clock"), large = body.querySelector("#set-large"), boot = body.querySelector("#set-boot");
        sound.checked = !!settings.sound; clock.checked = !!settings.clock24; large.checked = !!settings.largeText; if (boot) boot.checked = !!settings.bootScreen;
        sound.addEventListener("change", () => { settings.sound = sound.checked; saveSettings(); applySettings(); });
        clock.addEventListener("change", () => { settings.clock24 = clock.checked; saveSettings(); applySettings(); });
        large.addEventListener("change", () => { settings.largeText = large.checked; saveSettings(); applySettings(); });
        if (boot) boot.addEventListener("change", () => { settings.bootScreen = boot.checked; saveSettings(); applySettings(); });
        body.querySelector("#set-reset").addEventListener("click", () => {
          settings = Object.assign({}, DEFAULT_SETTINGS);
          saveSettings(); applySettings();
          closeWindow("settings");
          setTimeout(openSettings, 60);
        });
      }
    });
  }
  function openHelp() {
    openWindow({
      id: "help", title: "Help and Support — Bliss Arcade", icon: I.help, width: 620, height: 540,
      html: '<div class="stack">' +
        "<h3 style=\"color:#0046c8\">Welcome to Bliss Arcade 🎮</h3>" +
        "<p><strong>I grew up on Windows XP — it's still my favorite Microsoft operating system.</strong> Its stability, and the revolution of amazing games that came out during that time, was historical. This little corner of the internet is my way of keeping that alive.</p>" +
        "<p>So let's revisit the nostalgia together. And if you're young, or just seeing this for the first time — welcome in. This is your chance to learn, and to experience a little of what I got to experience.</p>" +
        "<p>The games themselves live on their own fan-run websites — clicking one opens it in a <strong>new browser tab</strong>, and this portal stays open right here.</p>" +
        "<fieldset><legend>How to play</legend><ol style=\"margin-left:20px;line-height:1.7\">" +
        "<li>Click the green <strong>start</strong> button (bottom-left), then <strong>All Programs ▶ Games</strong>, pick a category, and click a game.</li>" +
        "<li>Or click any game shortcut on the desktop, or the <strong>My Games</strong> folder.</li>" +
        "<li>Star ★ a game in My Games to pin it in the Start menu.</li>" +
        "<li>Controls for each game are listed on that game's own page — check before you race!</li>" +
        "</ol></fieldset>" +
        "<fieldset><legend>Your games</legend>" +
        GAMES.map(g => '<div class="field-row">' + gameIcon(g) + '<a href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer"><strong>' + esc(g.title) + "</strong></a><span style=\"color:#888\">" + esc(g.category) + " · " + g.year + "</span></div>").join("") +
        "</fieldset>" +
        "<fieldset><legend>Good to know</legend>" +
        "<p style=\"line-height:1.6\">Settings (wallpaper, colors, your name, large text) live in the <strong>Control Panel</strong> and are remembered on this device. Your notes in <strong>My Documents</strong> save automatically. The classic <strong>boot screen</strong> appears on startup and on Restart (click or press any key to skip) — turn it off in Control Panel if you prefer to land straight on the desktop. Try <strong>Turn Off Computer</strong> in the Start menu when you're done — for old times' sake.</p>" +
        "</fieldset>" +
        "<fieldset><legend>Keep the arcade running</legend>" +
        "<p style=\"line-height:1.6\">Bliss Arcade is free to play, and I want to keep it that way. If you enjoy it, you can support it here — every bit helps keep the lights on. Thank you! ❤️</p>" +
        '<p><a class="xp-btn primary" href="' + DONATE_URL + '" target="_blank" rel="noopener noreferrer" style="text-decoration:none;display:inline-block;padding:6px 16px">❤️ Donate via PayPal</a></p>' +
        "</fieldset>" +
        "<p style=\"color:#777;font-size:12px\">Bliss Arcade is a fan-made, non-commercial portal. All games are unofficial browser ports by their respective creators; game titles and trademarks belong to their owners.</p>" +
        "</div>"
    });
  }

  /* ---------------- XP extras: Calculator, Minesweeper, Run, Date/Time ---------------- */
  function openCalculator() {
    let display = "0", acc = null, pending = null, fresh = true;
    function applyOp(a, b, op) {
      if (op === "+") return a + b;
      if (op === "-") return a - b;
      if (op === "×") return a * b;
      if (op === "÷") return b === 0 ? NaN : a / b;
      return b;
    }
    function fmt(n) {
      if (!isFinite(n)) return "Error";
      const s = String(Math.round(n * 1e10) / 1e10);
      return s.length > 14 ? Number(n).toExponential(6) : s;
    }
    openWindow({
      id: "calc", title: "Calculator", icon: I.calc, width: 300, height: 360,
      html: '<div class="stack"><div class="calc-display" id="calc-display">0</div>' +
        '<div class="calc-grid">' +
        ["C", "CE", "⌫", "÷", "7", "8", "9", "×", "4", "5", "6", "−", "1", "2", "3", "+", "±", "0", ".", "="]
          .map(k => '<button class="calc-btn" data-k="' + k + '">' + k + "</button>").join("") +
        "</div></div>",
      onOpen(body) {
        const disp = body.querySelector("#calc-display");
        const show = () => { disp.textContent = display; };
        body.querySelectorAll("[data-k]").forEach(b => b.addEventListener("click", () => {
          const k = b.dataset.k;
          playSound("click");
          if (/^[0-9]$/.test(k)) { display = fresh ? k : (display === "0" ? k : display + k).slice(0, 14); fresh = false; }
          else if (k === ".") { if (fresh) { display = "0."; fresh = false; } else if (!display.includes(".")) display += "."; }
          else if (k === "C" || k === "CE") { display = "0"; acc = null; pending = null; fresh = true; }
          else if (k === "⌫") { display = fresh ? "0" : (display.length > 1 ? display.slice(0, -1) : "0"); }
          else if (k === "±") { display = display.startsWith("-") ? display.slice(1) : (display === "0" ? "0" : "-" + display); }
          else if (k === "=") {
            if (pending !== null && acc !== null) { display = fmt(applyOp(acc, parseFloat(display), pending)); acc = null; pending = null; fresh = true; }
          } else {
            const op = k === "−" ? "-" : k;
            const v = parseFloat(display);
            if (pending !== null && acc !== null && !fresh) acc = applyOp(acc, v, pending);
            else acc = v;
            pending = op; fresh = true; display = fmt(acc);
          }
          show();
        }));
      }
    });
  }

  function openMinesweeper() {
    const SIZE = 9, MINES = 10;
    let mines = new Set(), revealed = new Set(), flags = new Set(), over = false, won = false;
    let timer = null, seconds = 0, started = false;
    const key = (r, c) => r + "," + c;
    const neighbors = (r, c) => {
      const out = [];
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue;
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE) out.push([nr, nc]);
      }
      return out;
    };
    const countAround = (r, c) => neighbors(r, c).filter(([nr, nc]) => mines.has(key(nr, nc))).length;
    function placeMines(safeR, safeC) {
      mines = new Set();
      while (mines.size < MINES) {
        const r = Math.floor(Math.random() * SIZE), c = Math.floor(Math.random() * SIZE);
        if (r === safeR && c === safeC) continue;
        mines.add(key(r, c));
      }
    }
    function startTimer(body) {
      if (started) return;
      started = true;
      timer = setInterval(() => { seconds++; const t = body.querySelector("#ms-time"); if (t) t.textContent = String(seconds).padStart(3, "0"); }, 1000);
    }
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    openWindow({
      id: "minesweeper", title: "Minesweeper", icon: I.mine, width: 340, height: 460,
      html: '<div class="stack" style="text-align:center">' +
        '<div class="ms-top"><span class="ms-counter" id="ms-mines">010</span>' +
        '<button class="ms-face" id="ms-face" title="New game">🙂</button>' +
        '<span class="ms-counter" id="ms-time">000</span></div>' +
        '<div class="ms-grid" id="ms-grid"></div>' +
        '<p style="color:#666;font-size:12px">Left-click to reveal, right-click to flag. First click is always safe.</p></div>',
      onClose: stopTimer,
      onOpen(body) {
        const grid = body.querySelector("#ms-grid");
        const face = body.querySelector("#ms-face");
        function render() {
          grid.innerHTML = "";
          for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
            const b = document.createElement("button");
            b.className = "ms-cell"; b.dataset.r = r; b.dataset.c = c;
            b.setAttribute("aria-label", "Minesweeper cell row " + (r + 1) + " column " + (c + 1));
            if (revealed.has(key(r, c))) {
              b.classList.add("open");
              if (mines.has(key(r, c))) { b.textContent = "💣"; b.classList.add("boom"); }
              else { const n = countAround(r, c); if (n) { b.textContent = n; b.dataset.n = n; } }
            } else if (flags.has(key(r, c))) { b.textContent = "🚩"; }
            b.addEventListener("click", () => reveal(r, c, body));
            b.addEventListener("contextmenu", e => {
              e.preventDefault();
              if (over || revealed.has(key(r, c))) return;
              if (flags.has(key(r, c))) flags.delete(key(r, c)); else if (flags.size < MINES) flags.add(key(r, c));
              playSound("click");
              body.querySelector("#ms-mines").textContent = String(MINES - flags.size).padStart(3, "0");
              render();
            });
            grid.appendChild(b);
          }
        }
        function flood(r, c) {
          const stack = [[r, c]];
          while (stack.length) {
            const [cr, cc] = stack.pop();
            const k = key(cr, cc);
            if (revealed.has(k) || flags.has(k) || mines.has(k)) continue;
            revealed.add(k);
            if (countAround(cr, cc) === 0) neighbors(cr, cc).forEach(([nr, nc]) => { if (!revealed.has(key(nr, nc))) stack.push([nr, nc]); });
          }
        }
        function reveal(r, c, bdy) {
          if (over || revealed.has(key(r, c)) || flags.has(key(r, c))) return;
          if (!started) { placeMines(r, c); startTimer(bdy); }
          if (mines.has(key(r, c))) {
            revealed.add(key(r, c));
            mines.forEach(m => revealed.add(m));
            over = true; stopTimer();
            face.textContent = "😵"; playSound("error");
          } else {
            flood(r, c);
            if (revealed.size === SIZE * SIZE - MINES) { over = true; won = true; stopTimer(); face.textContent = "😎"; playSound("logon"); }
            else playSound("click");
          }
          render();
        }
        face.addEventListener("click", () => {
          mines = new Set(); revealed = new Set(); flags = new Set();
          over = false; won = false; started = false; seconds = 0; stopTimer();
          body.querySelector("#ms-mines").textContent = "010";
          body.querySelector("#ms-time").textContent = "000";
          face.textContent = "🙂"; playSound("click"); render();
        });
        render();
      }
    });
  }

  function openRun() {
    openWindow({
      id: "run", title: "Run", icon: I.run, width: 430, height: 210,
      html: '<div class="stack"><p>Type the name of a program, game, or web address, and Bliss Arcade will open it for you.</p>' +
        '<div class="field-row"><label for="run-input">Open:</label><input type="text" id="run-input" style="flex:1" autocomplete="off" placeholder="e.g. calc, minesweeper, aim, notepad"></div>' +
        '<p class="saved-note" id="run-msg" style="color:#a33"></p>' +
        '<p><button class="xp-btn primary" id="run-ok">OK</button> ' +
        '<button class="xp-btn" id="run-cancel">Cancel</button> ' +
        '<button class="xp-btn" id="run-browse">Browse…</button></p></div>',
      onOpen(body) {
        const input = body.querySelector("#run-input");
        const msg = body.querySelector("#run-msg");
        const go = () => {
          const q = input.value.trim().toLowerCase();
          if (!q) { input.focus(); return; }
          const map = {
            calc: openCalculator, calculator: openCalculator,
            minesweeper: openMinesweeper, mines: openMinesweeper,
            aim: openAim, notepad: openDocuments, help: openHelp,
            "my games": () => openMyGames("All Games"), games: () => openMyGames("All Games"),
            tour: openXpTour, awesome: openAwesome, donate: openDonate, paypal: openDonate,
            "control panel": openSettings, control: openSettings,
            "my computer": openMyComputer, recycle: openRecycle
          };
          if (map[q]) { closeWindow("run"); map[q](); return; }
          const game = GAMES.find(g => (g.title + " " + g.short).toLowerCase().includes(q) || q.includes(g.short.toLowerCase()));
          if (game) { closeWindow("run"); launchGame(game); return; }
          if (/^https?:\/\//.test(q)) {
            const a = document.createElement("a");
            a.href = q; a.target = "_blank"; a.rel = "noopener noreferrer";
            document.body.appendChild(a); a.click(); a.remove();
            closeWindow("run"); return;
          }
          playSound("error");
          msg.textContent = "Windows cannot find '" + input.value.trim() + "'. Check the spelling and try again.";
        };
        body.querySelector("#run-ok").addEventListener("click", go);
        body.querySelector("#run-cancel").addEventListener("click", () => closeWindow("run"));
        body.querySelector("#run-browse").addEventListener("click", () => { closeWindow("run"); openMyGames("All Games"); });
        input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); go(); } });
        input.focus();
      }
    });
  }

  function openDateTime() {
    const now = new Date();
    const year = now.getFullYear(), month = now.getMonth();
    const first = new Date(year, month, 1).getDay();
    const days = new Date(year, month + 1, 0).getDate();
    const monthName = now.toLocaleDateString([], { month: "long", year: "numeric" });
    let cells = "";
    for (let i = 0; i < first; i++) cells += "<td></td>";
    for (let d = 1; d <= days; d++) {
      cells += '<td class="' + (d === now.getDate() ? "today" : "") + '">' + d + "</td>";
      if ((first + d) % 7 === 0) cells += "</tr><tr>";
    }
    openWindow({
      id: "datetime", title: "Date and Time Properties", icon: I.calendar, width: 380, height: 360,
      html: '<div class="stack"><h3 style="color:#0046c8">' + esc(monthName) + "</h3>" +
        '<table class="cal-table"><tr><th>Su</th><th>Mo</th><th>Tu</th><th>We</th><th>Th</th><th>Fr</th><th>Sa</th></tr><tr>' + cells + "</tr></table>" +
        "<p>Today is <strong>" + esc(now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" })) + "</strong>.</p>" +
        "<p style=\"color:#666;font-size:12px\">The clock follows your device's time — just like the real XP tray clock. (Read-only here: this is a web page, not your system clock.)</p></div>"
    });
  }

  /* ---------------- Awesome Easter egg + Windows XP Tour ---------------- */
  const AWESOME_LINES = [
    "It is now safe to turn off your computer. Just kidding — keep playing.",
    "Clippy has left the chat.",
    "You have 0 unread messages. Bliss.",
    "Dial-up tone not included. Your ears thank you.",
    "This computer is 100% awesome. Please do not adjust your monitor.",
    "You found the secret menu. There is no prize — the prize was the clicking."
  ];
  function openAwesome() {
    let lineIdx = 0;
    openWindow({
      id: "awesome", title: "Awesome", icon: I.awesome, width: 520, height: 440,
      html: '<div class="stack" style="text-align:center">' +
        '<div class="awesome-big">AWESOME!</div>' +
        "<p><strong>You found it!</strong> The hidden Awesome button, tucked away in All Programs where only the truly curious look.</p>" +
        "<p>Bliss Arcade has scanned this computer and the results are in:</p>" +
        '<div class="awesome-meter"><div class="awesome-fill" id="awesome-fill"></div></div>' +
        "<p><strong>Awesome level: 100%</strong> — certified, no download required.</p>" +
        '<p class="awesome-line" id="awesome-line">“It is now safe to turn off your computer. Just kidding — keep playing.”</p>' +
        '<p><button class="xp-btn primary" id="awesome-celebrate">Celebrate 🎉</button></p>' +
        "<p style=\"color:#888;font-size:12px\">Psst — now you know. Tell Dad, or keep it our little secret.</p>" +
        "</div>",
      onOpen(body) {
        const fill = body.querySelector("#awesome-fill");
        const line = body.querySelector("#awesome-line");
        setTimeout(() => { if (fill) fill.style.width = "100%"; }, 80);
        body.querySelector("#awesome-celebrate").addEventListener("click", () => {
          lineIdx = (lineIdx + 1) % AWESOME_LINES.length;
          line.textContent = "“" + AWESOME_LINES[lineIdx] + "”";
          playSound("logon");
        });
      }
    });
  }
  const XP_TOUR_URL = "https://logonoff.co/projects/windowsxptour/mmTour/index.html";
  function openXpTour() {
    openWindow({
      id: "xptour", title: "Windows XP Tour", icon: I.tour, width: 860, height: 600, flush: true,
      html: '<div class="tour-loading" id="tour-loading"><span class="spinner"></span> Loading the Windows XP Tour…</div>' +
        '<iframe class="tour-frame" src="' + XP_TOUR_URL + '" title="Windows XP Tour" allow="autoplay; fullscreen"></iframe>',
      onOpen(body) {
        body.classList.add("tour-body");
        const frame = body.querySelector(".tour-frame");
        const loading = body.querySelector("#tour-loading");
        frame.addEventListener("load", () => { if (loading) loading.remove(); });
        // If the tour never loads, the loading note stays visible instead of
        // failing silently — the tour site allows framing (no X-Frame-Options
        // or frame-ancestors header), so it should load.
      }
    });
  }

  /* ---------------- AIM 5.9 lobby chat (Supabase realtime) ----------------
     Classic AOL Instant Messenger 5.9 look: a Sign On window (blue banner, ScreenName,
     password row, Setup / Sign On) and an Instant Message window (menu
     bar, history, formatting toolbar, input, Warn/Block/Expressions/
     Games/Talk row, buddy list). The lobby is one public room — "Bliss
     Arcade Lobby" — where everyone signed on sees each other's messages
     live via Supabase Realtime + Presence. Sign-on is a screen name
     only, no password, no account. The Supabase project URL + anon key
     live in js/supabase-config.js; until the project exists and
     supabase-setup.sql has been run, the Sign On window shows a
     "being set up" note and stays disabled. Messages are filtered
     client-side for obvious profanity; Darien removes anything worse
     from the Supabase dashboard (Table Editor -> messages). */
  const AIM_NAME_KEY = "bliss-arcade-aim-name-v1";
  const AIM_NAMES_KEY = "bliss-arcade-aim-names-v1";
  const AIM_SAVE_KEY = "bliss-arcade-aim-save-v1";
  const AIM_AUTO_KEY = "bliss-arcade-aim-auto-v1";
  const AIM_BLOCKED_KEY = "bliss-arcade-aim-blocked-v1";
  const AIM_ROOM = "Bliss Arcade Lobby";
  const AIM_BAD_WORDS = ["fuck", "shit", "bitch", "bastard", "asshole", "dick", "pussy", "cunt", "whore", "slut", "cock", "dickhead", "motherfucker"];
  const AIM_FONTS = ["Tahoma", "Arial", "Verdana", "Times New Roman", "Comic Sans MS"];
  const AIM_SIZES = [10, 12, 14, 18];
  const AIM_SMILEYS = [[":)", "😊"], [":D", "😄"], [";)", "😉"], [":(", "☹️"], [":P", "😛"], [":o", "😮"], ["B)", "😎"], [":*", "😘"], ["<3", "❤️"]];
  const AIM_KEY_SVG = '<svg class="aim59-key" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="5" fill="none" stroke="#d32f22" stroke-width="2.4"/><path d="M12 12l8 8M16.5 16.5l2.5-2.5M19.5 19.5l2-2" stroke="#d32f22" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const AIM_WRENCH_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M29 5a14 14 0 0 0-13.5 17.5L5 33l7 7 10.5-10.5A14 14 0 0 0 40 16l-7.5 7.5-6-2-2-6L32 8A14 14 0 0 0 29 5z" fill="#f2b705" stroke="#8a6100" stroke-width="2"/></svg>';
  const AIM_BLOCK_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17" fill="none" stroke="#888" stroke-width="4"/><path d="M11 11l26 26" stroke="#d32f22" stroke-width="4" stroke-linecap="round"/></svg>';
  const AIM_SMILEY_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18" fill="#ffd94d" stroke="#b97e02" stroke-width="2"/><circle cx="18" cy="20" r="2.4" fill="#333"/><circle cx="30" cy="20" r="2.4" fill="#333"/><path d="M16 28c3 4 13 4 16 0" fill="none" stroke="#333" stroke-width="2.4" stroke-linecap="round"/></svg>';
  const AIM_DICE_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="6" y="10" width="18" height="18" rx="4" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="15" cy="19" r="2.2" fill="#333"/><rect x="24" y="20" width="18" height="18" rx="4" fill="#fff" stroke="#333" stroke-width="2"/><circle cx="30" cy="26" r="2.2" fill="#333"/><circle cx="36" cy="32" r="2.2" fill="#333"/></svg>';
  const AIM_TALK_SVG = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="20" cy="18" r="9" fill="#f2c89b" stroke="#b97e02" stroke-width="2"/><path d="M8 40c2-8 7-11 12-11s10 3 12 11" fill="#2b6cb0"/><path d="M34 14a10 10 0 0 1 0 10M38 10a15 15 0 0 1 0 18" fill="none" stroke="#2b6cb0" stroke-width="2.4" stroke-linecap="round"/></svg>';
  let aimClient = null, aimChannel = null, aimName = null, aimSeenIds = new Set();
  let aimCache = []; // {id, screen_name, body, client_id, created_at, temp}
  let aimFmt = { b: false, i: false, u: false, font: "", size: "", color: "#000000" };
  let aimBlocked = new Set((() => { try { return JSON.parse(localStorage.getItem(AIM_BLOCKED_KEY) || "[]"); } catch (e) { return []; } })());

  function aimConfigured() {
    const cfg = window.BLISS_SUPABASE || {};
    return !!(cfg.url && cfg.anonKey && !/YOUR-/.test(cfg.url) && !/YOUR-/.test(cfg.anonKey) &&
      typeof window.supabase !== "undefined" && window.supabase.createClient);
  }
  function aimSavedName() { try { return localStorage.getItem(AIM_NAME_KEY) || ""; } catch (e) { return ""; } }
  function aimSavedNames() { try { return JSON.parse(localStorage.getItem(AIM_NAMES_KEY) || "[]"); } catch (e) { return []; } }
  function aimAutoLogin() { try { return localStorage.getItem(AIM_AUTO_KEY) === "1"; } catch (e) { return false; } }
  function aimSavePw() { try { return localStorage.getItem(AIM_SAVE_KEY) !== "0"; } catch (e) { return true; } }
  function aimSaveBlocked() { try { localStorage.setItem(AIM_BLOCKED_KEY, JSON.stringify([...aimBlocked])); } catch (e) {} }
  function aimFilter(text) {
    let out = text;
    AIM_BAD_WORDS.forEach(w => {
      const re = new RegExp("\\b" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi");
      out = out.replace(re, m => "*".repeat(m.length));
    });
    return out;
  }
  function aimTime(ts) {
    try { return new Date(ts).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); }
    catch (e) { return ""; }
  }
  /* Formatting markers survive as plain text in the DB ([b]…[/b] etc.),
     so one `body` column carries bold/italic/underline/font/size/color.
     Rendered only after HTML-escaping, so markers can't inject markup. */
  function aimWrapBody(text) {
    let open = "", close = "";
    if (aimFmt.font) { open += "[font=" + aimFmt.font + "]"; close = "[/font]" + close; }
    if (aimFmt.size) { open += "[size=" + aimFmt.size + "]"; close = "[/size]" + close; }
    if (aimFmt.color && aimFmt.color !== "#000000") { open += "[color=" + aimFmt.color + "]"; close = "[/color]" + close; }
    if (aimFmt.b) { open += "[b]"; close = "[/b]" + close; }
    if (aimFmt.i) { open += "[i]"; close = "[/i]" + close; }
    if (aimFmt.u) { open += "[u]"; close = "[/u]" + close; }
    return open + text + close;
  }
  function aimRenderBody(text) {
    let h = esc(text);
    h = h.replace(/\[b\]/g, "<b>").replace(/\[\/b\]/g, "</b>");
    h = h.replace(/\[i\]/g, "<i>").replace(/\[\/i\]/g, "</i>");
    h = h.replace(/\[u\]/g, "<u>").replace(/\[\/u\]/g, "</u>");
    h = h.replace(/\[color=(#[0-9a-fA-F]{6})\]/g, '<span style="color:$1">').replace(/\[\/color\]/g, "</span>");
    h = h.replace(/\[font=(Tahoma|Arial|Verdana|Times New Roman|Comic Sans MS)\]/g, '<span style="font-family:$1, Tahoma, sans-serif">').replace(/\[\/font\]/g, "</span>");
    h = h.replace(/\[size=(10|12|14|18)\]/g, '<span style="font-size:$1px">').replace(/\[\/size\]/g, "</span>");
    AIM_SMILEYS.forEach(([txt, emoji]) => { h = h.split(esc(txt)).join(emoji); });
    h = h.replace(/https?:\/\/[^\s<]+/g, url => '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + url + "</a>");
    return h;
  }
  function aimMsgHTML(row) {
    const own = row.screen_name === aimName;
    return '<div class="aim59-msg' + (own ? " own" : "") + (row.temp ? " temp" : "") + '"' + (row.client_id ? ' data-cid="' + esc(row.client_id) + '"' : "") + ">" +
      '<span class="aim-time">' + esc(aimTime(row.created_at)) + "</span> " +
      '<span class="aim-who">' + esc(row.screen_name) + ":</span> " +
      "<span>" + aimRenderBody(row.body) + "</span></div>";
  }
  function aimRenderLog() {
    const log = byId("aim59-log");
    if (!log) return;
    const visible = aimCache.filter(r => r.screen_name === aimName || !aimBlocked.has(r.screen_name));
    log.innerHTML = visible.length ? visible.map(aimMsgHTML).join("") : '<div class="empty-note">No messages yet — say hi!</div>';
    log.scrollTop = log.scrollHeight;
  }
  function aimAppendRow(row, temp) {
    if (row.id && aimSeenIds.has(row.id)) return;
    if (row.id) aimSeenIds.add(row.id);
    if (row.client_id) {
      const ex = aimCache.find(r => r.client_id === row.client_id);
      if (ex) { ex.temp = false; aimRenderLog(); return; } // our own echo — just confirm it
    }
    aimCache.push({ id: row.id || null, screen_name: row.screen_name, body: row.body, client_id: row.client_id || null, created_at: row.created_at, temp: !!temp });
    if (aimCache.length > 100) aimCache = aimCache.slice(-100);
    aimRenderLog();
  }
  function aimSetStatus(text) {
    const s = byId("aim59-status");
    if (s) s.textContent = text || "";
  }
  function aimRenderBuddies() {
    const list = byId("aim59-buddy-list"), count = byId("aim59-count");
    if (!list || !aimChannel) return;
    const state = aimChannel.presenceState();
    const names = [];
    Object.keys(state).forEach(key => {
      state[key].forEach(p => { if (p.screen_name) names.push(p.screen_name); });
    });
    let unique = [...new Set(names)].sort((a, b) => a.localeCompare(b));
    if (!unique.length && aimName) unique = [aimName];
    list.innerHTML = unique.length
      ? unique.map(n => "<li>" + esc(n) + (n === aimName ? " (you)" : "") + "</li>").join("")
      : '<li style="color:#888">Nobody here yet — just you.</li>';
    if (count) count.textContent = unique.length;
  }
  let aimPollTimer = null;
  function aimStopPolling() { if (aimPollTimer) { clearInterval(aimPollTimer); aimPollTimer = null; } }
  /* Polling fallback: if Realtime never subscribes (blocked socket, outage),
     the lobby still works — new messages are fetched over plain REST every
     5 seconds. Sending always uses REST, so it works in either mode. */
  function aimStartPolling() {
    aimStopPolling();
    aimPollTimer = setInterval(async () => {
      if (!byId("aim59-log") || !aimClient || !aimName) return;
      try {
        const { data, error } = await aimClient.from("messages")
          .select("id,screen_name,body,client_id,created_at")
          .order("created_at", { ascending: false }).limit(20);
        if (error || !data) return;
        data.reverse().forEach(row => aimAppendRow(row));
      } catch (e) { /* next poll retries */ }
    }, 5000);
  }
  function aimLeave() {
    aimStopPolling();
    if (aimChannel) {
      const ch = aimChannel;
      aimChannel = null;
      try { const p = ch.unsubscribe(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
    }
  }
  async function aimConnect() {
    if (!aimConfigured()) { aimSetStatus("Chat is being set up — check back soon."); return false; }
    // Drop any stale channel first: reusing a channel that already errored
    // (or was subscribed once) never re-subscribes cleanly.
    aimLeave();
    aimCache = [];
    aimSeenIds = new Set();
    try {
      if (!aimClient) {
        const cfg = window.BLISS_SUPABASE;
        aimClient = window.supabase.createClient(cfg.url, cfg.anonKey);
      }
      aimSetStatus("Connecting to the lobby…");
      const { data, error } = await aimClient.from("messages")
        .select("id,screen_name,body,client_id,created_at")
        .order("created_at", { ascending: false }).limit(50);
      if (error) throw error;
      (data || []).reverse().forEach(row => aimAppendRow(row));
      const channel = aimClient.channel("aim-lobby")
        .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, payload => {
          const row = payload.new;
          if (!row || !byId("aim59-log")) return; // window closed — ignore
          aimAppendRow(row);
          if (row.screen_name !== aimName) playSound("logon"); // doorbell for others' messages
        })
        .on("presence", { event: "sync" }, aimRenderBuddies)
        .on("presence", { event: "join" }, aimRenderBuddies)
        .on("presence", { event: "leave" }, aimRenderBuddies);
      aimChannel = channel;
      // FIX (Dec 15, 2026): RealtimeChannel.subscribe() takes a CALLBACK
      // that receives "SUBSCRIBED" / "TIMED_OUT" / "CHANNEL_ERROR" — it does
      // NOT return the status. The old code did
      //   const status = await aimChannel.subscribe();
      // which awaited the Phoenix join Push object (never the string
      // "SUBSCRIBED"), so the check always threw and every sign-on landed
      // on "Couldn't reach the chat server" even though the Supabase
      // project, the messages table, RLS and the REST API all worked fine
      // (REST select returned 200 with the Dec 14 messages). Subscribe
      // through the callback, with a 15s timeout, and only track presence
      // once actually subscribed.
      const status = await new Promise(resolve => {
        let done = false;
        const finish = s => { if (!done) { done = true; clearTimeout(timer); resolve(s); } };
        const timer = setTimeout(() => finish("TIMED_OUT"), 15000);
        channel.subscribe((s, err) => {
          if (err) finish("CHANNEL_ERROR");
          else finish(s);
        });
      });
      if (status !== "SUBSCRIBED") {
        // Realtime didn't attach (blocked socket, outage, …) — the lobby
        // still works via the polling fallback; sending is REST either way.
        aimSetStatus("Live updates didn't connect (" + status + ") — checking for new messages every few seconds instead.");
        aimStartPolling();
        aimRenderBuddies();
        return true;
      }
      try { await channel.track({ screen_name: aimName }); } catch (e) { /* presence is nice-to-have; chat still works */ }
      aimRenderBuddies();
      aimSetStatus("You're in the lobby — say hi! Messages are public to everyone here.");
      return true;
    } catch (e) {
      aimLeave();
      const detail = e && e.message ? String(e.message).slice(0, 140) : "connection failed";
      aimSetStatus("Couldn't reach the chat server (" + detail + "). Check the Supabase setup, then reopen AIM.");
      return false;
    }
  }
  function aimNewClientId() {
    return "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }
  async function aimSend() {
    const input = byId("aim59-input");
    if (!input || !aimClient || !aimName) return;
    const raw = input.value.trim();
    if (!raw) return;
    let text = aimFilter(raw);
    let body = aimWrapBody(text);
    if (body.length > 500) { // DB column budget: trim the text, keep the markers
      text = text.slice(0, Math.max(0, text.length - (body.length - 500)));
      body = aimWrapBody(text);
    }
    const cid = aimNewClientId();
    input.value = "";
    aimAppendRow({ screen_name: aimName, body, client_id: cid, created_at: new Date().toISOString() }, true);
    const { error } = await aimClient.from("messages").insert({ screen_name: aimName, body, client_id: cid });
    if (error) {
      aimSetStatus("That message didn't send — try again in a moment.");
      aimCache = aimCache.filter(r => r.client_id !== cid);
      aimRenderLog();
    }
  }
  function aimBlockToggle() {
    const others = [...new Set(aimCache.map(r => r.screen_name))].filter(n => n && n !== aimName);
    const target = others[others.length - 1];
    if (!target) { aimSetStatus("Nobody to block yet — the lobby is just you."); return; }
    if (aimBlocked.has(target)) {
      aimBlocked.delete(target);
      aimSetStatus("Unblocked " + target + " — their messages are visible again.");
    } else {
      aimBlocked.add(target);
      aimSetStatus("Blocked " + target + " — their messages are hidden. Click Block again to unblock.");
    }
    aimSaveBlocked();
    aimRenderLog();
    const b = byId("aim59-block");
    if (b) b.classList.toggle("blocked", aimBlocked.has(target));
  }

  /* ---- AIM 5.9 Sign On window ---- */
  function openAimSignon() {
    const savedName = aimSavedName();
    const savedNames = aimSavedNames();
    openWindow({
      id: "aim-signon", title: "Sign On", icon: I.aim, width: 360, height: 560,
      html:
        '<div class="aim59-signon">' +
        '<div class="aim59-banner">' + I.aim + '<div class="aim59-banner-text">AOL Instant Messenger</div></div>' +
        '<div class="aim59-field">' +
        '<label for="aim59-name">' + AIM_KEY_SVG + ' ScreenName</label>' +
        '<div class="aim59-combo">' +
        '<input type="text" id="aim59-name" maxlength="24" autocomplete="off" placeholder="Pick a screen name" value="' + esc(savedName) + '">' +
        '<button id="aim59-name-drop" aria-label="Recent screen names" title="Recent screen names">▾</button></div>' +
        '<div class="aim59-namelist" id="aim59-namelist" hidden></div>' +
        '<button class="aim59-link" id="aim59-getname">Get a Screen Name</button>' +
        "</div>" +
        '<div class="aim59-field">' +
        '<label for="aim59-pass">Password</label>' +
        '<input type="text" id="aim59-pass" value="saved - click here to change" disabled>' +
        '<button class="aim59-link" id="aim59-forgot">Forgot Password?</button>' +
        "</div>" +
        '<div class="aim59-checks">' +
        '<label><input type="checkbox" id="aim59-savepw"' + (aimSavePw() ? " checked" : "") + '> Save password</label>' +
        '<label><input type="checkbox" id="aim59-autologin"' + (aimAutoLogin() ? " checked" : "") + '> Auto-login</label>' +
        "</div>" +
        '<p class="aim-note" id="aim59-note"></p>' +
        '<div class="aim59-bottom">' +
        '<button class="aim59-setup" id="aim59-setup">' + AIM_WRENCH_SVG + "<span>Setup</span></button>" +
        '<div><button class="aim59-go" id="aim59-signon">' + I.aim + "<span>Sign On</span></button>" +
        '<div class="aim59-version">Version: 5.9.3861</div></div>' +
        "</div></div>",
      onOpen(body) {
        const configured = aimConfigured();
        const note = body.querySelector("#aim59-note");
        const signonBtn = body.querySelector("#aim59-signon");
        const nameInput = body.querySelector("#aim59-name");
        const say = (text, warn) => { note.textContent = text; note.classList.toggle("warn", !!warn); };
        if (!configured) {
          const libMissing = !!(window.BLISS_SUPABASE && window.BLISS_SUPABASE.url && typeof window.supabase === "undefined");
          say(libMissing
            ? "The chat library didn't load — check your connection, then close and reopen AIM."
            : "Chat is being set up — the lobby opens once Supabase is connected. Check back soon!", true);
          signonBtn.disabled = true;
          nameInput.disabled = true;
          body.querySelector("#aim59-name-drop").disabled = true;
        }
        body.querySelector("#aim59-name-drop").addEventListener("click", () => {
          const list = body.querySelector("#aim59-namelist");
          if (!savedNames.length) { say("No recent screen names yet — type one above."); return; }
          list.innerHTML = savedNames.map(n => '<button data-name="' + esc(n) + '">' + esc(n) + "</button>").join("");
          list.hidden = !list.hidden;
          list.querySelectorAll("[data-name]").forEach(b => b.addEventListener("click", () => {
            nameInput.value = b.dataset.name;
            list.hidden = true;
            nameInput.focus();
          }));
        });
        body.querySelector("#aim59-getname").addEventListener("click", e => {
          e.preventDefault();
          say("Screen names are free-form here — type any name above and hit Sign On. No account needed.");
          nameInput.focus();
        });
        body.querySelector("#aim59-pass").closest(".aim59-field").addEventListener("click", () => say("No password needed — the arcade lobby is open to everyone."));
        body.querySelector("#aim59-forgot").addEventListener("click", e => {
          e.preventDefault();
          say("Nothing to forget — there is no password in the arcade lobby.");
        });
        body.querySelector("#aim59-setup").addEventListener("click", () => say("No setup needed — the lobby connects automatically once Supabase is configured."));
        const signOn = () => {
          if (!configured) return;
          const name = nameInput.value.trim().replace(/\s+/g, " ").slice(0, 24);
          if (!/^[A-Za-z0-9 _-]{2,24}$/.test(name)) {
            say("Pick a screen name, 2–24 letters, numbers, spaces or _ -", true);
            nameInput.focus();
            return;
          }
          try {
            const savePw = body.querySelector("#aim59-savepw").checked;
            localStorage.setItem(AIM_SAVE_KEY, savePw ? "1" : "0");
            localStorage.setItem(AIM_AUTO_KEY, body.querySelector("#aim59-autologin").checked ? "1" : "0");
            if (savePw) {
              localStorage.setItem(AIM_NAME_KEY, name);
              const names = [name].concat(aimSavedNames().filter(n => n !== name)).slice(0, 5);
              localStorage.setItem(AIM_NAMES_KEY, JSON.stringify(names));
            } else {
              localStorage.removeItem(AIM_NAME_KEY);
              localStorage.removeItem(AIM_NAMES_KEY);
            }
          } catch (e) {}
          aimName = name;
          playSound("logon");
          closeWindow("aim-signon");
          openAimChat();
        };
        signonBtn.addEventListener("click", signOn);
        nameInput.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); signOn(); } });
        if (savedName) {
          nameInput.focus();
          nameInput.setSelectionRange(nameInput.value.length, nameInput.value.length);
        }
      }
    });
  }

  /* ---- AIM 5.9 Instant Message window (the lobby) ---- */
  const AIM_MENUS = {
    file: [["close", "Close"], ["signoff", "Sign Off"]],
    edit: [["clear", "Clear View"]],
    insert: [["smiley", "Smiley"], ["link", "Insert Link"]],
    people: [["buddies", "Buddy List"]]
  };
  function openAimChat() {
    openWindow({
      id: "aim", title: AIM_ROOM + " - Instant Message", icon: I.aim, width: 680, height: 520,
      onClose: aimLeave,
      html:
        '<div class="aim59-im">' +
        '<div class="aim59-menubar">' +
        '<button class="mbtn" data-menu="file">File</button>' +
        '<button class="mbtn" data-menu="edit">Edit</button>' +
        '<button class="mbtn" data-menu="insert">Insert</button>' +
        '<button class="mbtn" data-menu="people">People</button>' +
        '<span class="aim59-warnlevel">' + esc(AIM_ROOM) + "'s Warning Level: 0%</span>" +
        '<div class="aim59-drop" hidden></div>' +
        "</div>" +
        '<div class="aim59-body">' +
        '<div class="aim59-main">' +
        '<div class="aim59-log" id="aim59-log" aria-live="polite"></div>' +
        '<div class="aim59-toolbar">' +
        '<select id="aim59-font" aria-label="Font face"><option value="">Font</option>' +
        AIM_FONTS.map(f => '<option value="' + f + '">' + f + "</option>").join("") + "</select>" +
        '<select id="aim59-size" aria-label="Font size"><option value="">Size</option>' +
        AIM_SIZES.map(s => '<option value="' + s + '">' + s + "</option>").join("") + "</select>" +
        '<button class="aim59-tbtn" data-fmt="b" title="Bold"><b>B</b></button>' +
        '<button class="aim59-tbtn" data-fmt="i" title="Italic"><i>I</i></button>' +
        '<button class="aim59-tbtn" data-fmt="u" title="Underline"><u>U</u></button>' +
        '<span class="aim59-tsep"></span>' +
        '<input type="color" id="aim59-color" value="#000000" title="Text color" aria-label="Text color">' +
        '<button class="aim59-tbtn" id="aim59-smiley-btn" title="Insert smiley">😊</button>' +
        '<button class="aim59-tbtn" id="aim59-link-btn" title="Insert link">🔗</button>' +
        "</div>" +
        '<textarea class="aim59-input" id="aim59-input" maxlength="500" placeholder="Type a message…"></textarea>' +
        '<div class="aim59-palette" id="aim59-palette" hidden>' +
        AIM_SMILEYS.map(([txt, emoji]) => '<button data-smiley="' + esc(txt) + '" title="' + esc(txt) + '">' + emoji + "</button>").join("") +
        "</div>" +
        '<div class="aim59-iconrow">' +
        '<button class="aim59-ibtn" id="aim59-warn">' + I.ut + "<span>Warn</span></button>" +
        '<button class="aim59-ibtn" id="aim59-block">' + AIM_BLOCK_SVG + "<span>Block</span></button>" +
        '<button class="aim59-ibtn" id="aim59-expr">' + AIM_SMILEY_SVG + "<span>Expressions</span></button>" +
        '<button class="aim59-ibtn" id="aim59-games">' + AIM_DICE_SVG + "<span>Games</span></button>" +
        '<button class="aim59-ibtn" id="aim59-talk">' + AIM_TALK_SVG + "<span>Talk</span></button>" +
        "</div>" +
        '<p class="aim59-status" id="aim59-status"></p>' +
        "</div>" +
        '<aside class="aim59-buddies"><h4>Buddy List — Online (<span id="aim59-count">0</span>)</h4>' +
        '<ul id="aim59-buddy-list"></ul>' +
        '<p class="aim-note">Lobby: ' + esc(AIM_ROOM) + "</p></aside>" +
        "</div></div>",
      onOpen(body) {
        const input = body.querySelector("#aim59-input");
        const palette = body.querySelector("#aim59-palette");
        const drop = body.querySelector(".aim59-drop");
        const togglePalette = (show) => { palette.hidden = show !== undefined ? !show : !palette.hidden; };
        // Menu bar dropdowns
        body.querySelectorAll("[data-menu]").forEach(btn => btn.addEventListener("click", e => {
          e.stopPropagation();
          const menu = btn.dataset.menu;
          if (drop.dataset.for === menu && !drop.hidden) { drop.hidden = true; return; }
          drop.dataset.for = menu;
          drop.innerHTML = AIM_MENUS[menu].map(([act, label]) => '<button data-act="' + act + '">' + esc(label) + "</button>").join("");
          drop.style.left = btn.offsetLeft + "px";
          drop.hidden = false;
        }));
        drop.addEventListener("click", e => {
          const item = e.target.closest("[data-act]");
          if (!item) return;
          drop.hidden = true;
          ({ close: () => closeWindow("aim"),
             signoff: () => { aimName = null; closeWindow("aim"); openAimSignon(); },
             clear: () => { aimCache = []; aimSeenIds = new Set(); aimRenderLog(); aimSetStatus("View cleared — messages are still on the server."); },
             smiley: () => togglePalette(true),
             link: () => { input.value += "https://"; input.focus(); },
             buddies: () => { body.querySelector(".aim59-buddies").style.display = body.querySelector(".aim59-buddies").style.display === "none" ? "" : "none"; }
          })[item.dataset.act]();
        });
        const docHandler = (e) => {
          if (!document.body.contains(drop)) { document.removeEventListener("pointerdown", docHandler); return; }
          if (!e.target.closest(".aim59-menubar")) drop.hidden = true;
        };
        document.addEventListener("pointerdown", docHandler);
        // Formatting toolbar (live: wraps outgoing messages in markers)
        body.querySelectorAll("[data-fmt]").forEach(btn => btn.addEventListener("click", () => {
          const k = btn.dataset.fmt;
          aimFmt[k] = !aimFmt[k];
          btn.classList.toggle("active", aimFmt[k]);
          input.focus();
        }));
        body.querySelector("#aim59-font").addEventListener("change", e => { aimFmt.font = e.target.value; input.focus(); });
        body.querySelector("#aim59-size").addEventListener("change", e => { aimFmt.size = e.target.value; input.focus(); });
        body.querySelector("#aim59-color").addEventListener("input", e => { aimFmt.color = e.target.value; });
        body.querySelector("#aim59-smiley-btn").addEventListener("click", () => togglePalette());
        body.querySelector("#aim59-link-btn").addEventListener("click", () => { input.value += "https://"; input.focus(); });
        palette.querySelectorAll("[data-smiley]").forEach(b => b.addEventListener("click", () => {
          input.value += b.dataset.smiley;
          input.focus();
        }));
        // Send: Enter sends, Shift+Enter makes a new line
        input.addEventListener("keydown", e => {
          if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); aimSend(); }
        });
        // Bottom icon row: Warn/Block live (minimal), Expressions/Games/Talk as noted
        body.querySelector("#aim59-warn").addEventListener("click", () => aimSetStatus("Warnings are turned off in the Bliss Arcade lobby — everyone stays at 0%."));
        body.querySelector("#aim59-block").addEventListener("click", aimBlockToggle);
        body.querySelector("#aim59-expr").addEventListener("click", () => togglePalette());
        body.querySelector("#aim59-games").addEventListener("click", () => openMyGames("All Games"));
        body.querySelector("#aim59-talk").addEventListener("click", () => aimSetStatus("Voice Talk isn't available in the arcade lobby — type it instead!"));
        aimConnect().then(ok => { if (ok) input.focus(); });
      }
    });
  }

  /* ---- AIM entry point ---- */
  function openAim() {
    if (windows.has("aim")) { openAimChat(); return; } // focuses the open IM window
    if (aimName && aimConfigured()) { openAimChat(); return; }
    const saved = aimSavedName();
    if (saved && aimAutoLogin() && aimConfigured()) { aimName = saved; openAimChat(); return; }
    openAimSignon();
  }


  /* ---------------- Start menu ---------------- */
  let lastSearchEmpty = false; // error sound only on the first empty search result
  function gameMenuRow(g) {
    return '<button class="menu-item" data-launch="' + g.id + '">' + gameIcon(g) +
      '<span><span class="m-title">' + esc(g.title) + '</span><span class="m-sub">' + esc(g.category) + " · " + g.year + "</span></span></button>";
  }
  function renderStartLeft(search) {
    const left = byId("start-left");
    const q = (search || "").trim().toLowerCase();
    let html = "";
    if (q) {
      const results = GAMES.filter(g => (g.title + " " + g.short + " " + g.category + " " + g.subfolder).toLowerCase().includes(q));
      if (results.length === 0 && !lastSearchEmpty) playSound("error");
      lastSearchEmpty = results.length === 0;
      html = '<div class="menu-caption">SEARCH RESULTS</div>' +
        (results.length ? results.map(gameMenuRow).join("") : '<div class="empty-note">No games match “' + esc(search) + '”.</div>');
    } else {
      lastSearchEmpty = false;
      const favs = getFavorites();
      html += favs.map(gameMenuRow).join("");
      const recentGames = recents.map(gameById).filter(Boolean).filter(g => !favs.includes(g));
      if (recentGames.length) {
        html += '<div class="menu-sep"></div><div class="menu-caption">RECENTLY PLAYED</div>' + recentGames.slice(0, 4).map(gameMenuRow).join("");
      }
      html += '<div class="menu-sep"></div>' +
        '<button class="menu-item bold" id="all-programs-btn">' + I.allprograms +
        '<span class="m-title">All Programs</span><span class="m-arrow" style="margin-left:auto;font-weight:bold;color:#3c873c">▶</span></button>';
    }
    left.innerHTML = html;
    left.querySelectorAll("[data-launch]").forEach(b => b.addEventListener("click", () => launchGame(gameById(b.dataset.launch))));
    const ap = byId("all-programs-btn");
    if (ap) {
      // Click-only (Dec 15, 2026): the flyout used to pop open on hover,
      // which kept opening it by accident while browsing the Start menu.
      ap.addEventListener("click", e => { e.stopPropagation(); togglePrograms(); });
    }
  }
  function renderStartRight() {
    const items = [
      ["My Games", I.gamesfolder, true, () => openMyGames("All Games")],
      ["My Computer", I.computer, false, () => openMyComputer()],
      ["My Documents", I.doc, false, () => openDocuments()],
      ["Recycle Bin", I.recycle, false, () => openRecycle()],
      [null, null, false, null],
      ["Control Panel", I.gear, false, () => openSettings()],
      ["Help and Support", I.help, false, () => openHelp()],
      ["Run…", I.run, false, () => openRun()],
      ["Support Bliss Arcade", I.donate, false, () => openDonate()]
    ];
    const right = byId("start-right");
    right.innerHTML = "";
    items.forEach(([label, icon, bold, action]) => {
      if (!label) { const s = document.createElement("div"); s.className = "menu-sep"; right.appendChild(s); return; }
      const b = document.createElement("button");
      b.className = "menu-item" + (bold ? " bold" : "");
      b.innerHTML = icon + '<span class="m-title">' + esc(label) + "</span>";
      b.addEventListener("click", () => { playSound("click"); closeStart(); action(); });
      right.appendChild(b);
    });
  }
  function renderPrograms() {
    const panel = byId("programs-panel");
    let html = '<div class="prog-caption">GAMES</div>';
    CATEGORIES.forEach(cat => {
      const catGames = GAMES.filter(g => g.category === cat);
      const subs = [...new Set(catGames.map(g => g.subfolder).filter(Boolean))];
      let sub = "";
      if (subs.length) {
        subs.forEach(sf => {
          sub += '<div class="prog-caption">' + esc(sf.toUpperCase()) + "</div>" +
            catGames.filter(g => g.subfolder === sf).map(gameMenuRow).join("");
        });
      } else {
        sub = catGames.map(gameMenuRow).join("");
      }
      html += '<div class="prog-folder" data-cat="' + esc(cat) + '">' +
        '<button class="menu-item bold">' + (cat === "Shooters" ? I.target : I.flag) +
        '<span class="m-title">' + esc(cat) + '</span><span class="m-arrow">▶</span></button>' +
        '<div class="prog-submenu">' + sub + "</div></div>";
    });
    html += '<div class="menu-sep"></div><div class="prog-caption">WINDOWS GAMES</div>' +
      '<button class="menu-item" data-prog="minesweeper">' + I.mine + '<span class="m-title">Minesweeper</span></button>' +
      '<div class="menu-sep"></div><div class="prog-caption">INTERNET</div>' +
      '<button class="menu-item" data-prog="aim">' + I.aim + '<span class="m-title">AIM</span></button>' +
      '<div class="menu-sep"></div><div class="prog-caption">ACCESSORIES</div>' +
      '<button class="menu-item" data-prog="calc">' + I.calc + '<span class="m-title">Calculator</span></button>' +
      '<button class="menu-item" data-prog="notepad">' + I.doc + '<span class="m-title">Notepad</span></button>' +
      '<button class="menu-item" data-prog="xptour">' + I.tour + '<span class="m-title">Windows XP Tour</span></button>' +
      '<button class="menu-item" data-prog="mygames">' + I.gamesfolder + '<span class="m-title">My Games window</span></button>' +
      '<button class="menu-item" data-prog="computer">' + I.computer + '<span class="m-title">My Computer</span></button>' +
      '<button class="menu-item" data-prog="settings">' + I.gear + '<span class="m-title">Control Panel</span></button>' +
      '<button class="menu-item" data-prog="help">' + I.help + '<span class="m-title">Help and Support</span></button>' +
      '<div class="menu-sep"></div><div class="prog-caption">EASTER EGGS</div>' +
      '<button class="menu-item" data-prog="awesome">' + I.awesome + '<span class="m-title">Awesome</span></button>';
    panel.innerHTML = html;
    panel.querySelectorAll("[data-launch]").forEach(b => b.addEventListener("click", () => launchGame(gameById(b.dataset.launch))));
    panel.querySelectorAll("[data-prog]").forEach(b => b.addEventListener("click", () => {
      closeStart(); playSound("click");
      ({ mygames: () => openMyGames("All Games"), computer: openMyComputer, settings: openSettings, help: openHelp, xptour: openXpTour, awesome: openAwesome, aim: openAim, calc: openCalculator, minesweeper: openMinesweeper, notepad: openDocuments, run: openRun })[b.dataset.prog]();
    }));
    panel.querySelectorAll(".prog-folder").forEach(folder => {
      const btn = folder.querySelector(".menu-item");
      const open = () => {
        panel.querySelectorAll(".prog-folder").forEach(f => f.classList.toggle("open", f === folder));
      };
      // Click-only (Dec 15, 2026): submenus used to open on hover too.
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const wasOpen = folder.classList.contains("open");
        open();
        if (wasOpen) folder.classList.remove("open");
      });
    });
  }
  function showPrograms(show) {
    byId("programs-panel").classList.toggle("show", show);
    if (!show) byId("programs-panel").querySelectorAll(".prog-folder").forEach(f => f.classList.remove("open"));
  }
  function togglePrograms() {
    const p = byId("programs-panel");
    showPrograms(!p.classList.contains("show"));
  }
  function openStart() {
    byId("start-search").value = "";
    renderStartLeft("");
    byId("start-menu").classList.add("show");
    byId("start-button").classList.add("active");
    byId("start-button").setAttribute("aria-expanded", "true");
    playSound("click");
  }
  function closeStart() {
    byId("start-menu").classList.remove("show");
    byId("start-button").classList.remove("active");
    byId("start-button").setAttribute("aria-expanded", "false");
    showPrograms(false);
  }
  const startOpen = () => byId("start-menu").classList.contains("show");

  /* ---------------- power / login flow ---------------- */
  function showShutdown(text, then, sound) {
    byId("shutdown-text").textContent = text;
    byId("shutdown-screen").classList.add("show");
    playSound(sound || "power");
    setTimeout(() => {
      byId("shutdown-screen").classList.remove("show");
      if (then) then();
    }, 2100);
  }
  function showLogin(statusText) {
    byId("login-status-text").textContent = statusText || "Logging on…";
    byId("login-status").classList.remove("show");
    byId("login-tile").style.display = "";
    byId("login-screen").classList.add("show");
  }
  /* Boot screen: shows briefly, skippable with a click/tap/any key. */
  let bootTimer = null;
  function startBoot(after) {
    const boot = byId("boot-screen");
    if (!boot) { if (after) after(); return; }
    boot.classList.add("show");
    function finish() {
      if (!boot.classList.contains("show")) return;
      clearTimeout(bootTimer);
      boot.classList.remove("show");
      boot.removeEventListener("pointerdown", finish);
      document.removeEventListener("keydown", finish);
      if (after) after();
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    bootTimer = setTimeout(finish, reduced ? 700 : 2400);
    boot.addEventListener("pointerdown", finish);
    document.addEventListener("keydown", finish);
  }
  function powerOff(mode) {
    byId("power-dialog").classList.remove("show");
    closeStart();
    if (mode === "standby") { byId("standby-screen").classList.add("show"); return; }
    closeAllWindows();
    showShutdown(mode === "restart" ? "Windows is restarting…" : "Windows is shutting down…", () => {
      if (mode === "restart" && settings.bootScreen) startBoot(() => showLogin("Logging on…"));
      else showLogin("Logging on…");
    });
  }

  /* ---------------- clock ---------------- */
  function updateClock() {
    const el = byId("clock"); if (!el) return;
    const now = new Date();
    el.textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: !settings.clock24 });
    el.title = now.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" }) +
      " · " + now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit", hour12: !settings.clock24 });
  }

  /* ---------------- init & events ---------------- */
  applySettings();
  renderDesktop();
  renderQuickLaunch();
  renderStartRight();
  renderPrograms();
  renderStartLeft("");
  updateClock();
  setInterval(updateClock, 10000);

  byId("start-button").addEventListener("click", e => { e.stopPropagation(); startOpen() ? closeStart() : openStart(); });
  document.addEventListener("pointerdown", e => {
    if (startOpen() && !e.target.closest("#start-menu") && !e.target.closest("#start-button")) closeStart();
    if (byId("power-dialog").classList.contains("show") && e.target === byId("power-dialog")) byId("power-dialog").classList.remove("show");
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (byId("power-dialog").classList.contains("show")) byId("power-dialog").classList.remove("show");
      else if (startOpen()) closeStart();
    }
  });
  byId("start-search").addEventListener("input", e => renderStartLeft(e.target.value));

  byId("turnoff-btn").addEventListener("click", () => { closeStart(); byId("power-dialog").classList.add("show"); playSound("click"); });
  byId("logoff-btn").addEventListener("click", () => { closeStart(); closeAllWindows(); showShutdown("Logging off…", () => showLogin("Logging on…"), "logoff"); });
  byId("power-cancel").addEventListener("click", () => byId("power-dialog").classList.remove("show"));
  byId("power-standby").addEventListener("click", () => powerOff("standby"));
  byId("power-restart").addEventListener("click", () => powerOff("restart"));
  byId("power-off").addEventListener("click", () => powerOff("off"));
  byId("standby-screen").addEventListener("click", () => { byId("standby-screen").classList.remove("show"); playSound("startup"); });

  byId("login-tile").addEventListener("click", () => {
    byId("login-tile").style.display = "none";
    byId("login-status").classList.add("show");
    setTimeout(() => {
      byId("login-screen").classList.remove("show");
      byId("login-status").classList.remove("show");
      playSound("logon");
    }, 1000);
  });

  byId("tray-sound").addEventListener("click", () => {
    settings.sound = !settings.sound; saveSettings(); applySettings();
    if (settings.sound) playSound("startup");
  });

  /* Full screen button (taskbar tray, next to the lock icon). Uses the
     Fullscreen API; browsers that block it (or iframes without permission)
     just play the error sound and stay put. Esc exits, as usual. */
  const fsBtn = byId("tray-fullscreen");
  function updateFsBtn() {
    if (!fsBtn) return;
    const on = !!document.fullscreenElement;
    fsBtn.classList.toggle("active", on);
    fsBtn.innerHTML = on ? I.fsExit : I.fsEnter;
    fsBtn.title = on ? "Exit full screen (Esc)" : "Full screen";
    fsBtn.setAttribute("aria-label", on ? "Exit full screen" : "Full screen");
  }
  if (fsBtn) {
    updateFsBtn();
    fsBtn.addEventListener("click", async () => {
      playSound("click");
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
        else playSound("error");
      } catch (e) { playSound("error"); }
    });
    document.addEventListener("fullscreenchange", updateFsBtn);
  }

  byId("clock").addEventListener("click", () => { playSound("click"); openDateTime(); });

  /* Desktop right-click menu (XP-style): only on the bare desktop, not on
     icons, windows, the taskbar or the Start menu. */
  const ctxMenu = document.createElement("div");
  ctxMenu.className = "ctx-menu"; ctxMenu.id = "ctx-menu"; ctxMenu.hidden = true;
  ctxMenu.innerHTML =
    '<button class="ctx-item" data-ctx="refresh">Refresh</button>' +
    '<button class="ctx-item" data-ctx="arrange">Arrange Icons By Name</button>' +
    '<button class="ctx-item" data-ctx="props">Properties</button>' +
    '<div class="ctx-sep"></div>' +
    '<button class="ctx-item" data-ctx="about">About Bliss Arcade</button>' +
    '<button class="ctx-item" data-ctx="donate">❤️ Support Bliss Arcade</button>';
  document.body.appendChild(ctxMenu);
  const hideCtx = () => { ctxMenu.hidden = true; };
  ctxMenu.querySelectorAll("[data-ctx]").forEach(b => b.addEventListener("click", () => {
    hideCtx(); playSound("click");
    const act = b.dataset.ctx;
    if (act === "refresh") renderDesktop();
    else if (act === "arrange") { desktopSorted = !desktopSorted; renderDesktop(); }
    else if (act === "props") openSettings();
    else if (act === "about") openHelp();
    else if (act === "donate") openDonate();
  }));
  document.addEventListener("contextmenu", e => {
    const onDesktop = e.target === byId("wallpaper") || e.target === byId("desktop-icons") || e.target === document.body;
    if (!onDesktop) return; // let windows, icons and inputs keep their own behavior
    e.preventDefault();
    ctxMenu.hidden = false;
    ctxMenu.style.left = Math.min(e.clientX, window.innerWidth - 220) + "px";
    ctxMenu.style.top = Math.min(e.clientY, window.innerHeight - 190) + "px";
  });
  document.addEventListener("pointerdown", e => { if (!e.target.closest("#ctx-menu")) hideCtx(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") hideCtx(); });

  // Startup sequence: boot screen -> logon (skippable in Control Panel settings).
  if (settings.bootScreen) startBoot(() => showLogin("Logging on…"));

  // First visit: open the welcome/help window so the portal explains itself.
  if (!safeGetItem(KEYS.welcomed)) {
    try { localStorage.setItem(KEYS.welcomed, "1"); } catch (e) {}
    setTimeout(openHelp, 500);
  }
})();
