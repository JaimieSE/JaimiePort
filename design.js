// Design-only data for the "Blueprint" layout.
// Content (words, numbers, links) lives in content.js. This file only decides how
// that content is arranged: which projects lead the three build stages, short status
// labels, and section headings that have not moved into content.js yet.
// Everything here is keyed by project `id`; app.js falls back gracefully when a key
// is missing, so new content still renders (in the project index).
const design = {
  // The three stages under the hero, flagship first: Lite3, then DalLegs, then the inverter board.
  // `project` is a project id from content.js; `title` is the stage heading.
  stages: [
    { number: "1.0", title: "Make it think", project: "lite3", kind: "autonomy" },
    { number: "2.0", title: "Program it", project: "dallegs", kind: "firmware", photo: "assets/showcase.jpg" },
    { number: "3.0", title: "Wire it together", project: "motor-drive", kind: "power" }
  ],

  // The V/f relation drawn as a dimension string in stage 3.0 (values from the motor-drive project).
  powerDimension: { from: "10 Hz, 10 V", to: "60 Hz, 110 V", value: "V = 2f − 10", label: "Voltage scales with frequency across the speed range" },

  // The study period drawn as a dimension string in the hero (from content.js qualifications).
  heroDimension: { from: "Sep 2023", to: "May 2027", label: "B.Eng, Engineering Product Development, SUTD. Robotics, with a Minor in AI" },

  // The machine shown full width under the hero headline, and the spec row beneath it (from content.js).
  heroMachine: { project: "dallegs", image: "assets/DalLegsModel.png" },
  heroSpecs: [
    ["Degree", "B.Eng, Engineering Product Development, SUTD"],
    ["Focus", "Robotics, with a Minor in AI"],
    ["Study", "Sep 2023 to May 2027"],
    ["Available", "Full-time, from May 2027"]
  ],

  // Short status per project, shown in the project index. Keyed by project id.
  projects: {
    lite3: { status: "Competed, Nov 2026" },
    dallegs: { status: "Showcased" },
    thehive: { status: "Pitched" },
    "colonoscopy-antenna": { status: "Measured" },
    "motor-drive": { status: "Built" },
    pdfbot: { status: "Side build" }
  },

  // Optional per-repository note for the Lite3 module register.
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
