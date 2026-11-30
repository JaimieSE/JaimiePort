// Renders content.js (words) dressed with design.js (wire colours, silkscreen labels)
// into the "Bench Control" breadboard layout.

/* ---------- helpers ---------- */
const esc = (value = "") =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const p = portfolio;
const page = p.page || {};
const D = typeof design === "object" ? design : {};
const FALLBACK = D.fallbackText || {};
const RESIZED = window.RESIZED || {};

/** Page text: content.js first, design.js fallback second. */
const text = (key) => (page[key] != null && page[key] !== "" ? page[key] : FALLBACK[key] != null ? FALLBACK[key] : "");

/** Resized copy if one exists (assets/resized/manifest.js), else the original. */
const image = (path) => {
  const r = RESIZED[path];
  return r ? { src: encodeURI(r.src), full: encodeURI(r.full || r.src), w: r.w, h: r.h } : { src: encodeURI(path), full: encodeURI(path) };
};
const imgTag = (path, alt, attrs = "") => {
  const i = image(path);
  const size = i.w ? ` width="${i.w}" height="${i.h}"` : "";
  return `<img src="${i.src}" alt="${esc(alt)}"${size} ${attrs}>`;
};

/** Small copy for thumbnails (falls back to the display copy). */
const thumbTag = (path, alt = "") => {
  const r = RESIZED[path];
  const src = r && r.thumb ? encodeURI(r.thumb) : image(path).src;
  return `<img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
};

const pins = (n = 12) => `<div class="pins" aria-hidden="true">${"<span></span>".repeat(n)}</div>`;
const wireOf = (name) => (D.wires && D.wires[name]) || { color: "#6b6659", ink: "#ffffff" };
const categoryWire = (cat) => wireOf((D.categoryWire || {})[cat]);
const projectDesign = (id) => (D.projects && D.projects[id]) || {};

/** "Label - long description" -> "Label" (for short captions). */
const firstClause = (s = "") => s.split(/\s[-–—]\s/)[0];

const lcdRows = (items = []) =>
  items
    .map(
      (f) =>
        `<div class="lcd-row"><span class="key">${esc(f.label)}</span><span class="lead" aria-hidden="true"></span><span class="val">${esc(f.value)}</span></div>`
    )
    .join("");

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
/** Sortable month index from "2025-08", "June 2024" or "Feb 2026 — Jul 2026" (uses the first date). */
function monthKey(s = "") {
  const iso = /^(\d{4})-(\d{2})/.exec(s);
  if (iso) return +iso[1] * 12 + (+iso[2] - 1);
  const m = /([a-z]{3})[a-z]*\.?\s+(\d{4})/i.exec(s);
  if (m && MONTHS.includes(m[1].toLowerCase())) return +m[2] * 12 + MONTHS.indexOf(m[1].toLowerCase());
  const y = /(\d{4})/.exec(s);
  return y ? +y[1] * 12 : 0;
}

/* ---------- derived data ---------- */
const allCategories = [...new Set(p.skills.map((s) => s.category))];
const order = page.categoryOrder || [];
const categories = [...order.filter((c) => allCategories.includes(c)), ...allCategories.filter((c) => !order.includes(c))];

/** Skill areas a project uses: design.js override, else the categories of skills that list it. */
function projectCategories(pr) {
  const override = projectDesign(pr.id).categories;
  if (override) return override;
  const used = new Set(p.skills.filter((s) => s.projects.includes(pr.name)).map((s) => s.category));
  return categories.filter((c) => used.has(c));
}
const projectByName = (name) => p.projects.find((pr) => pr.name === name);

function wireStripes(pr) {
  const cats = projectCategories(pr);
  if (!cats.length) return "";
  return `<div class="wires" role="img" aria-label="Skill areas: ${esc(cats.join(", "))}">${cats
    .map((c) => `<span class="wire" data-cat="${esc(c)}" style="background:${categoryWire(c).color}"></span>`)
    .join("")}</div>`;
}

const caseButton = (pr, label = "Read the case study", cls = "pill is-primary") =>
  pr.caseStudy ? `<button type="button" class="${cls}" data-open-case="${esc(pr.id)}" aria-haspopup="dialog">${esc(label)}</button>` : "";

/* ---------- rail ---------- */
document.title = `${p.name} | ${page.eyebrow || "Portfolio"}`;
document.getElementById("rail-name").textContent = p.name;
document.getElementById("rail-tagline").textContent = text("navTagline");

/* ---------- hero ---------- */
const headline = esc(text("heroHeadline")).replace(/\{([^}]+)\}/, '<span class="hl">$1</span>');
const statusLines = [].concat(text("statusLcd") || []);
document.getElementById("top").innerHTML = `
  <div class="card is-lg hero-card">
    <div class="hero-photo">
      <span class="tape" aria-hidden="true"></span>
      ${imgTag(page.photo, `Portrait of ${p.name}`, 'fetchpriority="high"')}
    </div>
    <div class="hero-copy">
      <p class="silk is-accent">${esc(text("heroLabel"))}</p>
      <h1>${headline}</h1>
      <p class="summary">${esc(p.summary)}</p>
      ${page.lookingFor ? `<p class="looking">${esc(page.lookingFor)}</p>` : ""}
      ${(page.roles || []).length ? `<ul class="hero-roles" aria-label="Roles">${page.roles.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>` : ""}
    </div>
  </div>
  <div class="hero-side">
    ${
      statusLines.length
        ? `<div class="breakout is-blue">
            ${pins()}
            <div class="lcd" role="status">${statusLines.map(esc).join("<br>")}</div>
            <p class="silk">${esc(text("statusBoardLabel"))}</p>
          </div>`
        : ""
    }
    <div class="stats">${p.statistics
      .map(
        (s) => `<div class="stat"><div class="value">${esc(s.value)}</div><div class="label">${esc(s.label)}</div>${
          s.detail ? `<div class="detail">${esc(s.detail)}</div>` : ""
        }</div>`
      )
      .join("")}</div>
  </div>`;

/* ---------- projects ---------- */
const sectionHead = (id, title, label, sub) => `
  <div class="section-head">
    <h2 id="${id}">${esc(title)}</h2>
    ${label ? `<span class="silk">${esc(label)}</span>` : ""}
    ${sub ? `<p class="section-sub">${esc(sub)}</p>` : ""}
  </div>`;

function featuredBoard(pr) {
  const d = projectDesign(pr.id);
  const cover = (pr.images || [])[0];
  const caption = (pr.imageDescriptions || [])[0] || "";
  const role = pr.caseStudy && (pr.caseStudy.role || [])[0];
  const modules = (pr.repositories || [])
    .map((r) => {
      const rd = (D.repositories || {})[r.url] || {};
      const w = rd.wire ? wireOf(rd.wire).color : null;
      return `<li><a class="module" href="${esc(r.url)}" target="_blank" rel="noopener">
        <span><b>${esc(r.label)}</b>${rd.tech ? ` <span class="tech">· ${esc(rd.tech)}</span>` : ""}<span class="visually-hidden"> (GitHub repository, opens in new tab)</span></span>
        ${w ? `<span class="wire-chip" style="background:${w}" aria-hidden="true"></span>` : ""}
      </a></li>`;
    })
    .join("");
  return `
  <article class="breakout is-purple featured" data-project="${esc(pr.name)}" aria-labelledby="title-${esc(pr.id)}">
    ${pins()}
    <div class="featured-inner">
      ${
        cover
          ? `<div class="featured-screen">
              <div class="oled">${imgTag(cover, caption || pr.name)}</div>
              ${caption ? `<p class="silk">OLED · ${esc(caption)}</p>` : ""}
            </div>`
          : ""
      }
      <div class="featured-body">
        <div class="badge-row">
          ${d.ref ? `<span class="ref-chip">${esc(d.ref)}</span>` : ""}
          ${d.status ? `<span class="status-pill"><span class="led" aria-hidden="true"></span>${esc(d.status)}</span>` : ""}
        </div>
        <h3 id="title-${esc(pr.id)}">${esc(pr.name)}</h3>
        ${pr.meta ? `<p class="meta">${esc(pr.meta)}</p>` : ""}
        <p class="desc">${esc(pr.description)}</p>
        ${(pr.highlights || []).length ? `<div class="lcd is-sm">${lcdRows(pr.highlights)}</div>` : ""}
        ${wireStripes(pr)}
        ${modules ? `<p class="silk">Modules · code on GitHub</p><ul class="modules">${modules}</ul>` : ""}
        ${role ? `<p class="role-line"><b>MY ROLE ·</b> ${esc(role)}</p>` : ""}
        <div class="actions">${caseButton(pr)}</div>
      </div>
    </div>
  </article>`;
}

function chipCard(pr) {
  const d = projectDesign(pr.id);
  const cover = (pr.images || [])[0];
  const role = pr.caseStudy && (pr.caseStudy.role || [])[0];
  const title = pr.caseStudy
    ? `<button type="button" class="chip-open" data-open-case="${esc(pr.id)}" aria-haspopup="dialog">${esc(pr.name)}<span class="visually-hidden">: open case study</span></button>`
    : esc(pr.name);
  return `
  <article class="chip" data-project="${esc(pr.name)}">
    <div class="chip-head">
      <span class="ref">${esc(d.ref || pr.meta || "")}</span>
      ${d.status ? `<span class="status"><span class="led" aria-hidden="true"></span>${esc(d.status)}</span>` : ""}
    </div>
    ${cover ? imgTag(cover, firstClause((pr.imageDescriptions || [])[0] || pr.name), 'class="chip-img" loading="lazy"') : ""}
    <div class="chip-body">
      ${pr.meta && d.ref ? `<p class="silk meta">${esc(pr.meta)}</p>` : ""}
      <h3>${title}</h3>
      <p class="desc">${esc(pr.description)}</p>
      ${(pr.highlights || []).length ? `<div class="lcd is-sm">${lcdRows(pr.highlights)}</div>` : ""}
      ${wireStripes(pr)}
      ${role ? `<p class="chip-role"><b>ROLE</b>${esc(role)}</p>` : ""}
      ${pr.caseStudy ? `<span class="chip-more" aria-hidden="true">Read the case study →</span>` : ""}
    </div>
  </article>`;
}

function sideBuild(pr) {
  const d = projectDesign(pr.id);
  const href = pr.links && (pr.links.repository || pr.links.demo);
  return `
  <article class="side-build" data-project="${esc(pr.name)}" aria-labelledby="title-${esc(pr.id)}">
    <div class="text">
      <p class="silk is-accent">${esc(d.ref || pr.meta || pr.group || "")}</p>
      <h3 id="title-${esc(pr.id)}">${esc(pr.name)}</h3>
      <p>${esc(pr.description)}</p>
      ${(pr.skillTags || []).length ? `<ul class="tags" aria-label="Built with">${pr.skillTags.map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>` : ""}
      ${wireStripes(pr)}
    </div>
    <div class="side-actions">
      ${caseButton(pr, "Read the case study", "pill is-sm is-primary")}
      ${href ? `<a class="pill is-sm" href="${esc(href)}" target="_blank" rel="noopener">${pr.links.repository ? "Code on GitHub" : "Open demo"}<span class="visually-hidden"> (opens in new tab)</span></a>` : ""}
    </div>
  </article>`;
}

const featured = p.projects.filter((pr) => pr.featured);
// Grouped side builds (e.g. group "Software") and projects without a photo become sticky notes.
const isSide = (pr) => !!pr.group || !(pr.images || []).length;
const chips = p.projects.filter((pr) => !pr.featured && !isSide(pr));
const sides = p.projects.filter((pr) => !pr.featured && isSide(pr));

document.getElementById("projects").innerHTML = `
  ${sectionHead("projects-title", text("projectsTitle"), text("projectsLabel"), page.workHeading)}
  ${featured.map(featuredBoard).join("")}
  ${chips.length ? `<div class="chip-grid${chips.length % 2 === 0 && chips.length % 3 !== 0 ? " is-pairs" : ""}">${chips.map(chipCard).join("")}</div>` : ""}
  ${sides.length ? `<div class="small-row">${sides.map(sideBuild).join("")}</div>` : ""}`;

/* ---------- experience log ---------- */
const logEntries = [
  ...(p.experience || []).map((e) => ({
    type: e.type || (e.role ? "work" : "team"),
    key: monthKey(e.start || e.period),
    when: e.period,
    title: e.role || e.company,
    where: e.role ? e.company : "",
    bullets: e.outcomes || e.responsibilities || [],
    more: e.outcomes ? e.responsibilities : null,
    tools: e.tools || []
  })),
  ...(p.internationalCurriculum || []).map((c) => ({
    type: /competition/i.test(`${c.focus} ${c.institution}`) ? "competition" : "exchange",
    key: monthKey(c.period),
    when: c.period,
    title: c.focus,
    where: [c.institution, c.location].filter(Boolean).join(" · "),
    bullets: c.completed || [],
    photos: c.photos || []
  })),
  ...(D.logFromProjects || [])
    .map((cfg) => {
      const pr = p.projects.find((x) => x.id === cfg.id);
      return (
        pr && {
          type: "project",
          key: monthKey(cfg.start || cfg.when),
          when: cfg.when,
          title: pr.name,
          where: pr.meta,
          para: pr.description,
          project: pr
        }
      );
    })
    .filter(Boolean)
].sort((a, b) => b.key - a.key);

let galleryId = 0;
const galleries = {}; // id -> [{src, caption}] for the image viewer

function thumbs(photos) {
  if (!photos || !photos.length) return "";
  const id = `g${galleryId++}`;
  galleries[id] = photos.map((ph) => ({ path: ph.image, caption: ph.caption }));
  return `<ul class="thumbs">${photos
    .map(
      (ph, i) =>
        `<li><button type="button" class="thumb-btn" data-gallery="${id}" data-index="${i}" aria-label="View photo: ${esc(ph.caption)}">${thumbTag(ph.image)}</button></li>`
    )
    .join("")}</ul>`;
}

function logEntry(e) {
  const t = (D.logTypes || {})[e.type] || {};
  const w = wireOf(t.wire).color;
  return `
  <li class="sticky is-${esc(t.sticky || "white")} log-entry">
    <span class="node" style="background:${w}" aria-hidden="true"></span>
    <div class="top"><span class="when">${esc(e.when)}</span><span class="kind"><span class="wire-chip" style="background:${w}" aria-hidden="true"></span>${esc(t.tag || e.type)}</span></div>
    <h3>${esc(e.title)}</h3>
    ${e.where ? `<p class="where">${esc(e.where)}</p>` : ""}
    ${e.para ? `<p class="where" style="color:#3a362e">${esc(e.para)}</p>` : ""}
    ${e.bullets && e.bullets.length ? `<ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
    ${
      e.more && e.more.length
        ? `<details><summary>Day-to-day responsibilities</summary><ul>${e.more.map((b) => `<li>${esc(b)}</li>`).join("")}</ul></details>`
        : ""
    }
    ${e.tools && e.tools.length ? `<ul class="log-tools" aria-label="Tools">${e.tools.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    ${thumbs(e.photos)}
    ${e.project ? `<div style="margin-top:10px">${caseButton(e.project, "Read the case study", "pill is-sm")}</div>` : ""}
  </li>`;
}

/** Caption for the taped photo: its imageDescriptions entry in whichever project uses it. */
function captionFor(path) {
  for (const pr of p.projects) {
    const i = (pr.images || []).indexOf(path);
    if (i >= 0 && (pr.imageDescriptions || [])[i]) return { text: pr.imageDescriptions[i], project: pr };
  }
  return { text: "" };
}
const logPhoto = D.logPhoto;
const logPhotoCaption = logPhoto ? captionFor(logPhoto) : null;

document.getElementById("experience").innerHTML = `
  ${sectionHead("experience-title", text("experienceTitle"), text("experienceLabel"), page.journey)}
  <div class="log-layout">
    <ol class="log">${logEntries.map(logEntry).join("")}</ol>
    <div class="log-aside">
      ${
        logPhoto
          ? `<figure class="card photo-card">
              <span class="tape" aria-hidden="true"></span>
              ${imgTag(logPhoto, firstClause(logPhotoCaption.text) || "Project photo", 'loading="lazy"')}
              ${
                logPhotoCaption.text
                  ? `<figcaption class="caption">${logPhotoCaption.project ? `<b>${esc(logPhotoCaption.project.name)}.</b> ` : ""}${esc(
                      logPhotoCaption.text.split(/\s[-–—]\s/).slice(1).join(" - ") || logPhotoCaption.text
                    )}</figcaption>`
                  : ""
              }
            </figure>`
          : ""
      }
      <section class="card edu-card" aria-labelledby="edu-title">
        <h3 id="edu-title" class="silk is-accent">Education</h3>
        ${page.educationSubtitle ? `<p class="intro">${esc(page.educationSubtitle)}</p>` : ""}
        ${(p.qualifications || [])
          .map(
            (q) => `<div class="edu-item"><p class="date">${esc(q.date)}</p><h4>${esc(q.title)}</h4><p class="detail">${q.detail}</p></div>`
          )
          .join("")}
        ${
          (p.awards || []).length
            ? `<h3 class="silk is-accent awards-title">Awards</h3>
               <ul class="awards">${p.awards
                 .map((aw) => `<li><span class="medal" aria-hidden="true"></span><div><h4>${esc(aw.title)}</h4>${aw.detail ? `<p class="detail">${esc(aw.detail)}</p>` : ""}</div></li>`)
                 .join("")}</ul>`
            : ""
        }
      </section>
    </div>
  </div>`;

/* ---------- toolboxes (skills) ---------- */
const categoryNotes = page.skillCategoryNotes || {};

/** Pixel-art icon from design.js: rows of chars, "#" = ink, "o" = light, "c" = box colour. */
function pixelIcon(name, color) {
  const rows = (D.pixelIcons || {})[name];
  if (!rows) return "";
  const fill = { "#": "#1b1b1b", o: "#ffffff", c: color };
  const rects = rows
    .flatMap((row, y) => [...row].map((ch, x) => (fill[ch] ? `<rect x="${x}" y="${y}" width="1" height="1" fill="${fill[ch]}"/>` : "")))
    .join("");
  return `<svg class="px-icon" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`;
}

document.getElementById("skills").innerHTML = `
  ${sectionHead("skills-title", text("skillsTitle"), text("skillsLabel"), page.skillsSubtitle)}
  <div class="drawer">
    <div class="bins">
      <p class="tb-hud" aria-live="polite"><span class="tb-hint">${esc(text(matchMedia("(hover: none)").matches ? "toolboxHintTouch" : "toolboxHint"))}</span><span class="tb-score">OPENED <b>0</b>/${categories.length}</span></p>
      <div class="tb-grid">${categories
        .map((cat, i) => {
          const wireName = (D.categoryWire || {})[cat];
          const w = categoryWire(cat);
          const tools = p.skills.filter((s) => s.category === cat);
          return `
          <section class="tbox" style="--d:${(i * 0.7).toFixed(1)};--c:${w.color};--c-dark:${w.header || w.color};--c-ink:${w.ink}" aria-label="${esc(cat)}">
            <button type="button" class="tbox-btn" aria-expanded="false" aria-controls="tray-${i}">
              <span class="tbox-lid" aria-hidden="true"><span class="tbox-handle"></span></span>
              <span class="tbox-body">
                <span class="tbox-latch is-l" aria-hidden="true"></span><span class="tbox-latch is-r" aria-hidden="true"></span>
                <span class="tbox-plate">${pixelIcon(wireName, w.color)}<span class="tbox-name">${esc(cat)}</span></span>
                <span class="tbox-count">×${tools.length} tools</span>
              </span>
            </button>
            <div class="tbox-tray" id="tray-${i}">
              ${categoryNotes[cat] ? `<p class="note">${esc(categoryNotes[cat])}</p>` : ""}
              <ul>${tools
                .map(
                  (s, j) =>
                    `<li style="--i:${j}"><button type="button" class="tool" data-skill="${esc(s.name)}" aria-pressed="false" aria-controls="inspector">${esc(s.name)}${
                      s.learning ? ` <span class="tag">learning</span>` : ""
                    }</button></li>`
                )
                .join("")}</ul>
            </div>
          </section>`;
        })
        .join("")}</div>
    </div>
    <aside class="breakout is-blue inspector" id="inspector" aria-label="Selected part" aria-live="polite"></aside>
  </div>`;

/* Hover or keyboard focus peeks inside a box; a click (or tap) opens the full inventory. */
const toolboxes = (() => {
  const boxes = [...document.querySelectorAll(".tbox")];
  const opened = new Set();
  const score = document.querySelector(".tb-score");
  const markFound = (box) => {
    opened.add(box);
    box.classList.add("is-found");
    score.querySelector("b").textContent = opened.size;
    if (opened.size === boxes.length) score.classList.add("is-complete");
  };
  const setOpen = (box, open) => {
    box.classList.toggle("is-open", open);
    box.querySelector(".tbox-btn").setAttribute("aria-expanded", String(open));
    if (open) markFound(box);
  };
  boxes.forEach((box, i) => {
    const btn = box.querySelector(".tbox-btn");
    box.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && setOpen(box, true));
    box.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && setOpen(box, false));
    box.addEventListener("focusin", () => setOpen(box, true));
    box.addEventListener("focusout", (e) => !box.contains(e.relatedTarget) && setOpen(box, false));
    btn.addEventListener("click", () => openInventory(categories[i], btn));
    box.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || !box.classList.contains("is-open")) return;
      btn.focus();
      setOpen(box, false);
    });
  });
  return { markFound: (cat) => boxes[categories.indexOf(cat)] && markFound(boxes[categories.indexOf(cat)]) };
})();

/* ---------- inventory: every skill, grouped by type ---------- */
const inventory = document.getElementById("inventory");
const ALL = "__all__";

function inventorySlots(cat) {
  const w = categoryWire(cat);
  const tools = p.skills.filter((s) => s.category === cat);
  return `
    <section class="inv-group" style="--c:${w.color};--c-dark:${w.header || w.color};--c-ink:${w.ink}" aria-label="${esc(cat)}">
      <h3 class="inv-group-head">${pixelIcon((D.categoryWire || {})[cat], w.color)}<span>${esc(cat)}</span><span class="inv-count">×${tools.length}</span></h3>
      ${categoryNotes[cat] ? `<p class="inv-note">${esc(categoryNotes[cat])}</p>` : ""}
      <ul class="inv-slots">${tools
        .map(
          (s, j) => `
          <li class="inv-slot" style="--i:${j}">
            <h4>${esc(s.name)}${s.learning ? ` <span class="tag">learning</span>` : ""}</h4>
            <p class="silk">Used in</p>
            <ul class="used">${usedPills(s)}</ul>
            <p class="silk">Applied to</p>
            <ul class="applied">${s.appliedTo.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
          </li>`
        )
        .join("")}</ul>
    </section>`;
}

function showInventoryTab(cat) {
  inventory.querySelectorAll("[data-inv-tab]").forEach((t) => t.setAttribute("aria-pressed", String(t.dataset.invTab === cat)));
  const panel = inventory.querySelector(".inv-panel");
  panel.innerHTML = cat === ALL ? categories.map(inventorySlots).join("") : inventorySlots(cat);
  panel.scrollTop = 0;
  const tab = inventory.querySelector('[aria-pressed="true"]');
  if (tab) tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  if (cat === ALL) categories.forEach(toolboxes.markFound);
  else toolboxes.markFound(cat);
}

function openInventory(cat, opener) {
  inventory.innerHTML = `
    <div class="inv-sheet">
      <div class="sheet-bar">
        <span><span class="ref">INVENTORY</span> · ${categories.length} BOXES · ${p.skills.length} TOOLS</span>
        <button type="button" class="sheet-close" data-close>Close ✕</button>
      </div>
      <div class="inv-body">
        <nav class="inv-tabs" aria-label="Skill types">
          <h2 id="inv-title" class="visually-hidden">Skills inventory</h2>
          <button type="button" class="inv-tab" data-inv-tab="${ALL}" aria-pressed="false"><span class="inv-tab-all" aria-hidden="true">★</span><span class="inv-tab-label">All skills</span><span class="inv-count">×${p.skills.length}</span></button>
          ${categories
            .map((c) => {
              const w = categoryWire(c);
              return `<button type="button" class="inv-tab" style="--c:${w.color}" data-inv-tab="${esc(c)}" aria-pressed="false">${pixelIcon(
                (D.categoryWire || {})[c],
                w.color
              )}<span class="inv-tab-label">${esc(c)}</span><span class="inv-count">×${p.skills.filter((s) => s.category === c).length}</span></button>`;
            })
            .join("")}
        </nav>
        <div class="inv-panel" tabindex="-1"></div>
      </div>
    </div>`;
  showInventoryTab(cat);
  openDialog(inventory, opener, inventory.querySelector(`[data-inv-tab="${CSS.escape(cat)}"]`));
}
inventory.addEventListener("click", (e) => {
  const t = e.target.closest("[data-inv-tab]");
  if (t) showInventoryTab(t.dataset.invTab);
});

/** "Used in" pills for a skill: case-study button, repo/demo link, or plain label. */
const usedPills = (skill) =>
  skill.projects
    .map((name) => {
      const pr = projectByName(name);
      if (pr && pr.caseStudy) return `<li>${caseButton(pr, name, "pill is-xs")}</li>`;
      const href = pr && pr.links && (pr.links.repository || pr.links.demo);
      return href
        ? `<li><a class="pill is-xs" href="${esc(href)}" target="_blank" rel="noopener">${esc(name)}</a></li>`
        : `<li><span class="pill is-xs" style="cursor:default">${esc(name)}</span></li>`;
    })
    .join("");

function renderInspector(skill) {
  const w = categoryWire(skill.category);
  const used = usedPills(skill);
  document.getElementById("inspector").innerHTML = `
    ${pins()}
    <div class="lcd">&gt; ${esc(skill.name)}</div>
    <p class="cat-line"><span class="wire-chip" style="background:${w.color};box-shadow:0 0 0 1.5px #1b1b1b" aria-hidden="true"></span>${esc(skill.category)}${
      skill.learning ? ` <span class="tag">learning</span>` : ""
    }</p>
    <p class="silk">Used in</p>
    <ul class="used">${used}</ul>
    <p class="silk">Applied to</p>
    <ul class="applied">${skill.appliedTo.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>`;
}

function selectSkill(name) {
  const skill = p.skills.find((s) => s.name === name) || p.skills[0];
  if (!skill) return;
  document.querySelectorAll("[data-skill]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.skill === skill.name)));
  renderInspector(skill);
}
document.querySelector(".tb-grid").addEventListener("click", (e) => {
  const b = e.target.closest("[data-skill]");
  if (b) selectSkill(b.dataset.skill);
});
selectSkill(D.defaultSkill);

/* ---------- footer / contact ---------- */
const contactLabels = { email: "Email", linkedin: "LinkedIn", github: "GitHub", resume: "Résumé" };
const contactOrder = ["email", "linkedin", "github", "resume"];
const contactKeys = [...contactOrder.filter((k) => k in p.contact), ...Object.keys(p.contact).filter((k) => !contactOrder.includes(k))];
document.getElementById("contact").innerHTML = `
  <div class="copy">
    <p class="silk">${esc(text("contactLabel"))}</p>
    <h2 id="contact-title">${esc(page.contactHeading || "Contact")}</h2>
    ${page.contactText ? `<p>${esc(page.contactText)}</p>` : ""}
  </div>
  <div class="links">${contactKeys
    .filter((k) => p.contact[k])
    .map((k) => {
      const v = p.contact[k];
      if (k === "email") return `<a class="btn is-primary" href="mailto:${esc(v)}">${esc(v)}</a>`;
      return `<a class="btn" href="${esc(v)}" target="_blank" rel="noopener">${esc(contactLabels[k] || k)}<span class="visually-hidden"> (opens in new tab)</span></a>`;
    })
    .join("")}</div>
  <p class="fine">© ${new Date().getFullYear()} ${esc(p.name)}${page.badge ? ` · ${esc(page.badge)}` : ""}</p>`;

/* ---------- skill hover: light the wire stripes of projects that use it ---------- */
function lightWires(skill, on) {
  document.querySelectorAll(".wire.is-lit").forEach((w) => w.classList.remove("is-lit"));
  if (!on || !skill) return;
  document.querySelectorAll("[data-project]").forEach((card) => {
    if (!skill.projects.includes(card.dataset.project)) return;
    card.querySelectorAll(".wire").forEach((w) => w.dataset.cat === skill.category && w.classList.add("is-lit"));
  });
}
const bins = document.querySelector(".bins");
const skillFrom = (e) => {
  const b = e.target.closest && e.target.closest("[data-skill]");
  return b && p.skills.find((s) => s.name === b.dataset.skill);
};
bins.addEventListener("pointerover", (e) => lightWires(skillFrom(e), true));
bins.addEventListener("pointerleave", () => lightWires(null, false));
bins.addEventListener("focusin", (e) => lightWires(skillFrom(e), true));
bins.addEventListener("focusout", () => lightWires(null, false));

/* ---------- dialogs: shared focus handling ---------- */
const FOCUSABLE = 'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';
function trapFocus(dialog, e) {
  if (e.key !== "Tab") return;
  const items = [...dialog.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null || el === document.activeElement);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}
const openers = new WeakMap();
function openDialog(dialog, opener, focusEl) {
  openers.set(dialog, opener || document.activeElement);
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
  document.body.classList.add("has-modal");
  (focusEl || dialog.querySelector(FOCUSABLE) || dialog).focus();
}
function closeDialog(dialog) {
  if (dialog.open) {
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }
}
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("keydown", (e) => trapFocus(dialog, e));
  dialog.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]")) document.body.classList.remove("has-modal");
    const back = openers.get(dialog);
    if (back && back.isConnected) back.focus();
  });
  // Click on the backdrop (outside the sheet) closes.
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) closeDialog(dialog);
  });
});

/* ---------- case-study modal ---------- */
const caseDialog = document.getElementById("case-study");
const bulletList = (items = []) => (items.length ? `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : "");
const noteCard = (title, items) => (items && items.length ? `<section class="card note-card"><h3>${esc(title)}</h3>${bulletList(items)}</section>` : "");

function gallery(items, galleryKey) {
  galleries[galleryKey] = items;
  return items;
}

function caseStudyHtml(pr) {
  const cs = pr.caseStudy || {};
  const d = projectDesign(pr.id);
  const imgs = (pr.images || []).map((path, i) => ({ path, caption: (pr.imageDescriptions || [])[i] || "" }));
  if (pr.explodedView && !(pr.images || []).includes(pr.explodedView)) imgs.push({ path: pr.explodedView, caption: "Exploded view" });
  const gKey = `case-${pr.id}`;
  gallery(imgs, gKey);
  const resultImgs = cs.resultImages || [];
  const rKey = `results-${pr.id}`;
  gallery(resultImgs.map((r) => ({ path: r.image, caption: [r.title, r.caption].filter(Boolean).join(" ") })), rKey);

  const cover = imgs[0];
  const sticky = (items, colour) =>
    items.map((t) => `<li class="sticky is-${colour}"><span class="tape" aria-hidden="true"></span>${esc(t)}</li>`).join("");
  const tech = pr.technologies
    ? Object.entries(pr.technologies)
        .filter(([, v]) => v && v.length)
        .map(([k, v]) => `<div><span class="silk">${esc(k)}</span>${v.map((x) => `<span class="chip-tag">${esc(x)}</span>`).join("")}</div>`)
        .join("")
    : "";
  const docs = [
    pr.poster && `<a class="pill is-sm" href="${encodeURI(pr.poster)}" target="_blank" rel="noopener">Poster (PDF)<span class="visually-hidden">, opens in new tab</span></a>`,
    pr.paperLink && `<a class="pill is-sm" href="${encodeURI(pr.paperLink)}" target="_blank" rel="noopener">Paper (PDF)<span class="visually-hidden">, opens in new tab</span></a>`,
    pr.canvaLink && `<a class="pill is-sm" href="${esc(pr.canvaLink)}" target="_blank" rel="noopener">Canva presentation<span class="visually-hidden">, opens in new tab</span></a>`,
    pr.links && pr.links.repository && `<a class="pill is-sm" href="${esc(pr.links.repository)}" target="_blank" rel="noopener">Code on GitHub<span class="visually-hidden">, opens in new tab</span></a>`,
    pr.links && pr.links.demo && `<a class="pill is-sm" href="${esc(pr.links.demo)}" target="_blank" rel="noopener">Live demo<span class="visually-hidden">, opens in new tab</span></a>`,
    ...(pr.repositories || []).map(
      (r) => `<a class="pill is-sm" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}<span class="visually-hidden"> repository, opens in new tab</span></a>`
    )
  ]
    .filter(Boolean)
    .join("");
  const section = (title, body) => (body ? `<section class="sheet-section"><h3>${esc(title)}</h3>${body}</section>` : "");

  return `
  <div class="sheet">
    <div class="sheet-bar">
      <span class="ref">${esc(d.ref || "BENCH NOTES")}</span>
      ${d.status ? `<span class="status"><span class="led" aria-hidden="true"></span>${esc(d.status)}</span>` : ""}
      <button type="button" class="sheet-close" data-close>Close<span class="visually-hidden"> case study</span></button>
    </div>
    <div class="sheet-body">
      <div class="sheet-head">
        <div class="intro">
          ${pr.meta ? `<p class="silk is-accent">${esc(pr.meta)}</p>` : ""}
          <h2 id="case-title">${esc(pr.name)}</h2>
          <p class="lead-text">${esc(pr.fullDescription || pr.description)}</p>
          ${(cs.facts || []).length ? `<dl class="lcd facts-lcd">${cs.facts.map((f) => `<div><dt>${esc(f.value)}</dt><dd>${esc(f.label)}</dd></div>`).join("")}</dl>` : ""}
          ${wireStripes(pr)}
        </div>
        ${
          cover
            ? `<figure class="sheet-cover">
                <span class="tape" aria-hidden="true"></span>
                <button type="button" data-gallery="${gKey}" data-index="0" aria-label="Enlarge image: ${esc(firstClause(cover.caption) || pr.name)}">${imgTag(cover.path, firstClause(cover.caption) || pr.name)}</button>
                ${cover.caption ? `<figcaption class="caption">${esc(cover.caption)}</figcaption>` : ""}
              </figure>`
            : ""
        }
      </div>

      <div class="notes-grid">
        ${noteCard("My role", cs.role)}
        ${noteCard("Constraints", cs.constraints)}
        ${noteCard("Design decisions", cs.decisions)}
        ${noteCard("Testing", cs.testing)}
      </div>

      ${
        (cs.results || []).length
          ? section("Results", `<dl class="lcd results-lcd">${cs.results.map((r) => `<div><dt>${esc(r.value)}</dt><dd>${esc(r.label)}</dd></div>`).join("")}</dl>`)
          : ""
      }
      ${
        resultImgs.length
          ? `<div class="figure-row">${resultImgs
              .map(
                (r, i) => `<figure class="card figure-card">
                  <button type="button" data-gallery="${rKey}" data-index="${i}" aria-label="Enlarge image: ${esc(r.title)}">${imgTag(r.image, r.title, 'loading="lazy"')}</button>
                  <figcaption><b>${esc(r.title)}</b> ${esc(r.caption)}</figcaption>
                </figure>`
              )
              .join("")}</div>`
          : ""
      }
      ${section("Outcome", (cs.outcome || []).map((o) => `<p>${esc(o)}</p>`).join(""))}
      ${section("Next iteration", (cs.iterations || []).length ? `<ul class="stickies">${sticky(cs.iterations, "pink")}</ul>` : "")}
      ${section("What I learned", (cs.learnings || []).length ? `<ul class="stickies">${sticky(cs.learnings, "yellow")}</ul>` : "")}
      ${section(
        "Key components",
        (pr.components || []).length ? `<ul class="components">${pr.components.map((c) => `<li><b>${esc(c.name)}</b>${esc(c.description)}</li>`).join("")}</ul>` : ""
      )}
      ${section("Technologies", tech ? `<div class="tech-list">${tech}</div>` : "")}
      ${section(
        "Gallery",
        imgs.length > 1
          ? `<ul class="gallery">${imgs
              .map(
                (im, i) =>
                  `<li><button type="button" class="thumb-btn" data-gallery="${gKey}" data-index="${i}" aria-label="View image: ${esc(firstClause(im.caption) || `${i + 1}`)}">${thumbTag(im.path)}</button></li>`
              )
              .join("")}</ul>`
          : ""
      )}
      ${section("Documents and code", docs ? `<div class="doc-links">${docs}</div>` : "")}
    </div>
  </div>`;
}

function openCase(id, opener) {
  const pr = p.projects.find((x) => x.id === id);
  if (!pr || !pr.caseStudy) return;
  caseDialog.innerHTML = caseStudyHtml(pr);
  openDialog(caseDialog, opener, caseDialog.querySelector("[data-close]"));
  caseDialog.querySelector(".sheet").scrollTop = 0;
}

/* ---------- image viewer ---------- */
const viewer = document.getElementById("viewer");
let viewerState = { items: [], index: 0 };
function renderViewer() {
  const { items, index } = viewerState;
  const it = items[index];
  const many = items.length > 1;
  viewer.innerHTML = `
    <div class="viewer-inner">
      <figure>
        <img src="${image(it.path).full}" alt="${esc(firstClause(it.caption) || "Enlarged image")}">
        ${it.caption ? `<figcaption>${esc(it.caption)}</figcaption>` : ""}
      </figure>
      <div class="viewer-controls">
        ${many ? `<button type="button" class="pill" data-step="-1">← Previous</button>` : ""}
        ${many ? `<span class="count" aria-live="polite">${index + 1} / ${items.length}</span>` : ""}
        ${many ? `<button type="button" class="pill" data-step="1">Next →</button>` : ""}
        <button type="button" class="pill is-primary" data-close>Close</button>
      </div>
    </div>`;
}
function openViewer(items, index, opener) {
  if (!items || !items.length) return;
  viewerState = { items, index: Math.max(0, Math.min(index, items.length - 1)) };
  renderViewer();
  openDialog(viewer, opener, viewer.querySelector("[data-close]"));
}
function stepViewer(delta) {
  const n = viewerState.items.length;
  viewerState.index = (viewerState.index + delta + n) % n;
  const focusedStep = document.activeElement && document.activeElement.dataset.step;
  renderViewer();
  (viewer.querySelector(focusedStep ? `[data-step="${focusedStep}"]` : "[data-close]") || viewer).focus();
}
viewer.addEventListener("keydown", (e) => {
  if (viewerState.items.length < 2) return;
  if (e.key === "ArrowRight") stepViewer(1);
  if (e.key === "ArrowLeft") stepViewer(-1);
});

/* ---------- one click handler for every opener ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-open-case], [data-gallery], [data-close], [data-step]");
  if (!t) return;
  if (t.dataset.openCase) openCase(t.dataset.openCase, t);
  else if (t.dataset.gallery) openViewer(galleries[t.dataset.gallery], +t.dataset.index, t);
  else if (t.dataset.step) stepViewer(+t.dataset.step);
  else if (t.hasAttribute("data-close")) closeDialog(t.closest("dialog"));
});
