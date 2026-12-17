// Design-only data for the layout.
// Content (words, numbers, links) lives in content.js. This file only decides how
// that content is arranged: the hero spec row, short status labels per project,
// and section headings that have not moved into content.js yet.
// Everything here is keyed by project `id`; app.js falls back gracefully when a key
// is missing, so new content still renders (as a small tile in the work grid).
const design = {
  // The spec row under the hero (from content.js).
  heroSpecs: [
    ["Degree", "B.Eng, Engineering Product Development, SUTD"],
    ["Focus", "Robotics, with a Minor in AI"],
    ["Study", "Sep 2023 to May 2027"],
    ["Available", "Full-time, from May 2027"]
  ],

  // Short status per project, shown on its work tile. Keyed by project id.
  projects: {
    lite3: { status: "Competed, Nov 2026" },
    dallegs: { status: "Showcased" },
    thehive: { status: "Pitched" },
    "colonoscopy-antenna": { status: "Measured" },
    "motor-drive": { status: "Built" },
    pdfbot: { status: "Side build" }
  },

  // Optional per-repository note for the Lite3 modules (not rendered at the moment).
  repositories: {
    "https://github.com/JaimieSE/Lite3-Autonomous-Navigation": { tech: "Nav2, FAST-LIO" },
    "https://github.com/JaimieSE/Lite3_Monitoring_Dashboard": { tech: "Next.js, FastAPI" },
    "https://github.com/JaimieSE/Lite3-Scene-Understanding": { tech: "YOLO, QR, VLM" },
    "https://github.com/JaimieSE/Lite3-Live-Mission": { tech: "RGB-D, SQLite" },
    "https://github.com/JaimieSE/Lite3-Rescue-Mission": { tech: "ROS 2 node" }
  },

  // Featured projects that should also appear in the experience list.
  logFromProjects: [{ id: "lite3", when: "Nov 2026", start: "2026-11" }],

  // ---- FALLBACK TEXT: move these into content.js (portfolio.page) ----
  fallbackText: {
    heroSentence: "Robotics engineering student at SUTD, looking for full-time roles from May 2027.",
    indexTitle: "Six projects, one table",
    experienceTitle: "Work, teams and exchanges",
    experienceLead: "Studied and competed in Singapore, China and Taiwan.",
    skillsTitle: "Bill of materials",
    skillsLead: "The tools I build with, by area. Open a row to see where each one was used."
  }
};
