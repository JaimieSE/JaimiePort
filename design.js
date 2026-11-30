// Design-only data for the "Bench Control" breadboard look.
// Content (words, numbers, links) lives in content.js. This file only decides how
// that content is dressed: wire colours, silkscreen refs, status labels.
// Everything here is keyed by project `id` or skill `category`; app.js falls back
// gracefully when a key is missing, so new content still renders.
//
// Entries under `fallbackText` are words that should eventually move into
// content.js (portfolio.page). app.js uses portfolio.page.<key> when it exists
// and only falls back to these when it doesn't.
const design = {
  // Jumper-wire colours = skill areas. `ink` is the text colour on that colour;
  // `header` (optional) is a darker shade used behind small text.
  wires: {
    firmware: { color: "#1d4ed8", ink: "#ffffff" },
    robotics: { color: "#2a9d8f", ink: "#1b1b1b" },
    electrical: { color: "#ffb703", ink: "#1b1b1b" },
    ai: { color: "#e63970", header: "#c2185b", ink: "#ffffff" }, // header: darker pink so 11px white text passes 4.5:1
    llm: { color: "#6d3fb8", ink: "#ffffff" },
    mech: { color: "#8d6e63", ink: "#ffffff" },
    web: { color: "#6b6659", ink: "#ffffff" }
  },

  // Skill category (from content.js) -> wire name.
  categoryWire: {
    "Robotics & ROS": "robotics",
    "Embedded & Firmware": "firmware",
    "Electrical & Simulation": "electrical",
    "Mechanical & CAD": "mech",
    "AI & Computer Vision": "ai",
    "AI & LLMs": "llm",
    "Web & Data": "web"
  },

  // Per-project silkscreen ref and status light. Keyed by project id.
  projects: {
    lite3: { ref: "U5 · FEATURED", status: "COMPETED · NOV 2026" },
    dallegs: { ref: "U4 · 30.007 DESIGN INNOVATION", status: "SHOWCASED" },
    thehive: { ref: "U3 · WITH ST ENGINEERING", status: "PITCHED" },
    "colonoscopy-antenna": { ref: "U2 · ELECTROMAGNETISM", status: "MEASURED" },
    "motor-drive": { ref: "U6 · ADVANCED POWER SYSTEMS", status: "BUILT" },
    pdfbot: { ref: "SIDE BUILD" }
  },

  // Optional per-repository dressing for the featured board's plug-in rows.
  // `tech` is a short label shown next to the module name (fallback text, see below).
  repositories: {
    "https://github.com/JaimieSE/Lite3-Autonomous-Navigation": { tech: "Nav2, FAST-LIO", wire: "robotics" },
    "https://github.com/JaimieSE/Lite3_Monitoring_Dashboard": { tech: "Next.js, FastAPI", wire: "web" },
    "https://github.com/JaimieSE/Lite3-Scene-Understanding": { tech: "YOLO, QR, VLM", wire: "ai" },
    "https://github.com/JaimieSE/Lite3-Live-Mission": { tech: "RGB-D, SQLite", wire: "ai" },
    "https://github.com/JaimieSE/Lite3-Rescue-Mission": { tech: "ROS 2 node", wire: "robotics" }
  },

  // Experience-log entry styles. app.js picks a type per entry.
  logTypes: {
    work: { tag: "WORK", sticky: "yellow", wire: "electrical" },
    team: { tag: "TEAM", sticky: "pink", wire: "ai" },
    club: { tag: "CLUB", sticky: "pink", wire: "llm" },
    exchange: { tag: "EXCHANGE", sticky: "blue", wire: "firmware" },
    competition: { tag: "COMPETITION", sticky: "pink", wire: "ai" },
    project: { tag: "ROBOTICS", sticky: "white", wire: "robotics" }
  },

  // Featured projects that should also appear in the experience log.
  // Title, place and detail come from the project in content.js; only the date is here.
  logFromProjects: [{ id: "lite3", when: "Nov 2026", start: "2026-11" }],

  // 10x10 pixel-art icons on each toolbox's name plate, keyed by wire name.
  // "#" = ink, "o" = white, "c" = the box colour, anything else = transparent.
  pixelIcons: {
    robotics: [
      "....##....",
      "....##....",
      ".########.",
      ".#oooooo#.",
      ".#o#oo#o#.",
      ".#oooooo#.",
      ".#o####o#.",
      ".########.",
      "..#....#..",
      ".###..###."
    ],
    firmware: [
      ".#.#.#.#..",
      "#########.",
      ".#ccccc#..",
      "##c###c##.",
      ".#c#o#c#..",
      "##c###c##.",
      ".#ccccc#..",
      "#########.",
      ".#.#.#.#..",
      ".........."
    ],
    electrical: [
      ".....####.",
      "....#cc#..",
      "...#cc#...",
      "..#cc####.",
      ".#cccccc#.",
      ".####cc#..",
      "...#cc#...",
      "..#cc#....",
      ".#c#......",
      ".##......."
    ],
    mech: [
      ".......##.",
      "......#o#.",
      ".....#o#..",
      "....#o#...",
      "...#o#....",
      "..#o#.....",
      ".##o##....",
      "#ooooo#...",
      "#o###o#...",
      ".#...#...."
    ],
    ai: [
      "..........",
      "...####...",
      ".##oooo##.",
      "#oo#cc#oo#",
      "#o#c##c#o#",
      "#oo#cc#oo#",
      ".##oooo##.",
      "...####...",
      "..........",
      ".........."
    ],
    llm: [
      "##########",
      "#oooooooo#",
      "#o#o#o#oo#",
      "#oooooooo#",
      "#o###o##o#",
      "#oooooooo#",
      "####o#####",
      "...#o#....",
      "...##.....",
      ".........."
    ],
    web: [
      "##########",
      "#cccccccc#",
      "#c#cccc#c#",
      "##ccc#cc##",
      "#c#cc#c#c#",
      "#ccc#cccc#",
      "##########",
      "....##....",
      "..######..",
      ".........."
    ]
  },

  // Skill selected in the parts drawer on load (falls back to the first skill).
  defaultSkill: "ESP32",

  // Photo taped beside the experience log (caption comes from the project's imageDescriptions).
  logPhoto: "assets/showcase.jpg",

  // ---- FALLBACK TEXT: move these into content.js (portfolio.page) ----
  fallbackText: {
    // {braces} mark the highlighted word.
    heroHeadline: "I wire robots together, then make them {think}.",
    heroLabel: "U0 · OPERATOR MODULE",
    statusLcd: ["STATUS: ONLINE", "> OPEN TO ENGINEERING ROLES", "> B.ENG · MAY 2027"],
    statusBoardLabel: "LCD1602 · SUTD · SINGAPORE",
    navTagline: "BENCH CONTROL · EE / ROBOTICS",
    projectsTitle: "On the bench",
    projectsLabel: "PROJECTS",
    experienceTitle: "Experience log",
    experienceLabel: "WORK · TEAMS · EXCHANGES",
    skillsTitle: "Toolboxes",
    skillsLabel: "SKILLS · OPEN A BOX, PICK A TOOL",
    toolboxHint: "▶ HOVER TO PEEK INSIDE · CLICK FOR THE FULL INVENTORY",
    toolboxHintTouch: "▶ TAP A TOOLBOX TO OPEN THE INVENTORY",
    contactLabel: "J1 · USB-C"
  }
};
