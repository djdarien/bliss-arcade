/* Bliss Arcade — game library
   To add a game, copy a line below and change it. That's it. */
const GAMES = [
  {
    id: "mohaa",
    title: "Medal of Honor: Allied Assault",
    short: "MOHAA",
    desc: "WWII multiplayer shooter — the Omaha Beach classic.",
    year: 2002,
    category: "Shooters",
    subfolder: "WWII Shooters",
    url: "https://playmohaa.com/",
    icon: "medal",
    pinned: true
  },
  {
    id: "rtcw",
    title: "Return to Castle Wolfenstein",
    short: "Wolfenstein",
    desc: "B.J. Blazkowicz vs. the occult Nazis. Multiplayer & single player.",
    year: 2001,
    category: "Shooters",
    subfolder: "WWII Shooters",
    url: "https://rtcw.pieter.com/",
    icon: "wolf",
    pinned: false
  },
  {
    id: "halo",
    title: "Halo: Custom Edition",
    short: "Halo CE",
    desc: "The original Halo multiplayer, with custom maps.",
    year: 2003,
    category: "Shooters",
    subfolder: "Sci-Fi Shooters",
    url: "https://openhaloce.com/",
    icon: "halo",
    pinned: true
  },
  {
    id: "ut2004",
    title: "Unreal Tournament 2004",
    short: "UT 2004",
    desc: "Arena FPS at its peak — Onslaught, vehicles, shock rifles.",
    year: 2004,
    category: "Shooters",
    subfolder: "Arena FPS",
    url: "https://unrealcollection.games/ut2004/",
    icon: "ut",
    pinned: true
  },
  {
    id: "ut99",
    title: "Unreal Tournament (1999)",
    short: "UT99 · 436",
    desc: "The 1999 original, patch 436. Pure LAN-party nostalgia.",
    year: 1999,
    category: "Shooters",
    subfolder: "Arena FPS",
    url: "https://unrealcollection.games/ut99-436/",
    icon: "ut99",
    pinned: false
  },
  {
    id: "q3",
    title: "Quake III Arena",
    short: "Quake III",
    desc: "The definitive arena FPS — live multiplayer in your browser.",
    year: 1999,
    category: "Shooters",
    subfolder: "Arena FPS",
    url: "https://q3js.com/",
    icon: "quake",
    pinned: false
  },
  {
    id: "cs16",
    title: "Counter-Strike 1.6",
    short: "CS 1.6",
    desc: "The tactical shooter that started it all — servers & bots, no downloads.",
    year: 2003,
    category: "Shooters",
    subfolder: "Counter-Strike",
    url: "https://play-cs.com/",
    icon: "cs",
    pinned: false
  },
  {
    id: "cs2go",
    title: "Counter-Strike 2 (CS2GO)",
    short: "CS2GO",
    desc: "Fan-made Counter-Strike 2 port powered by Three.js. Best in Chromium.",
    year: 2023,
    category: "Shooters",
    subfolder: "Counter-Strike",
    url: "https://cs2go.3kh0.net/",
    icon: "bomb",
    pinned: false
  },
  {
    id: "goldeneye",
    title: "GoldenEye 007 (N64)",
    short: "GoldenEye 64",
    desc: "The 1997 N64 classic in your browser — bring your own ROM, engine only.",
    year: 1997,
    category: "Shooters",
    subfolder: "Console Classics",
    url: "https://goldenweb64.com/",
    icon: "eye",
    pinned: false
  },
  {
    id: "nfshp2",
    title: "Need for Speed: Hot Pursuit 2",
    short: "NFS HP2",
    desc: "Racers vs. cops. The PS2 classic, running in your browser.",
    year: 2002,
    category: "Racing",
    subfolder: "",
    url: "https://nfshp2.fyi/",
    icon: "flag",
    pinned: true
  },
  {
    id: "mc2",
    title: "Midnight Club II",
    short: "Midnight Club II",
    desc: "Los Angeles · Paris · Tokyo street racing at night.",
    year: 2003,
    category: "Racing",
    subfolder: "",
    url: "https://mcii.online/",
    icon: "moon",
    pinned: false
  },
  {
    id: "mcm2",
    title: "Motocross Madness 2",
    short: "Motocross Mad. 2",
    desc: "Microsoft's motocross classic — Baja, Supercross & stunts.",
    year: 2000,
    category: "Racing",
    subfolder: "",
    url: "https://crspytopgn.github.io/openmcm2/play/",
    icon: "wheel",
    pinned: false
  },
  {
    id: "nfsu2",
    title: "Need for Speed: Underground 2",
    short: "NFS Underground 2",
    desc: "PS2 street-racing classic — experimental web port, best in Chrome/Edge.",
    year: 2004,
    category: "Racing",
    subfolder: "",
    url: "https://nfsunderground2.site/",
    icon: "neon",
    pinned: false
  },
  {
    id: "wow-wotlk",
    title: "World of Warcraft: Wrath of the Lich King",
    short: "WoW: WotLK",
    desc: "Wrath of the Lich King in your browser — Northrend awaits, hero.",
    year: 2008,
    category: "MMO",
    subfolder: "World of Warcraft",
    url: "https://menethil.stream/play/?lang=enUS",
    icon: "wow",
    pinned: true
  },
  {
    id: "wow-classic",
    title: "Classic WoW",
    short: "Classic WoW",
    desc: "Vanilla World of Warcraft in the browser — the original Azeroth.",
    year: 2004,
    category: "MMO",
    subfolder: "World of Warcraft",
    url: "https://play.keldurn.com/login",
    icon: "wow",
    pinned: false
  },
  {
    id: "doom",
    title: "DOOM Classic Multiplayer",
    short: "DOOM",
    desc: "The 1993 classic, multiplayer in your browser. Rip and tear.",
    year: 1993,
    category: "Shooters",
    subfolder: "Arena FPS",
    url: "https://silentspacemarine.com/",
    icon: "doom",
    pinned: false
  }
];

const CATEGORIES = ["Shooters", "Racing", "MMO"];
