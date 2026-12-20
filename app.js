// Renders content.js (words) arranged by design.js into the "Blueprint" layout.
// index.html also holds a pre-rendered copy of this output (tools/prerender.mjs),
// so the page reads with scripting off; this script re-renders it from content.js.

/* ---------- helpers ---------- */
/** Typography for content strings: ranges read "10 to 60", apostrophes curl, no dashes in copy. */
const typeset = (value = "") =>
  String(value)
    .replace(/(\S)–(\S)/g, "$1 to $2")
    .replace(/\s*—\s*/g, ", ")
    .replace(/(\w)'(\w)/g, "$1’$2");
const esc = (value = "") =>
  typeset(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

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

/** "Label - long description" -> "Label" (for alt text). */
const firstClause = (s = "") => s.split(/\s[-–—]\s/)[0];
/** "Label - long description" -> "Label. Long description" (for visible captions). */
const caption = (s = "") => s.replace(/\s[-–—]\s/, ". ");
/** "A · B · C" -> "A, B, C" (meta strings read as plain lists). */
const meta = (s = "") => String(s).replace(/\s·\s/g, ", ");
/** Strip HTML tags from a content string that carries markup. */
const plain = (s = "") => String(s).replace(/<[^>]+>/g, "");

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const countWord = (n) => NUMBER_WORDS[n] || String(n);

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
/** Sortable month index from "2025-08", "June 2024" or "Feb 2026 to Jul 2026" (uses the first date). */
function monthKey(s = "") {
  const iso = /^(\d{4})-(\d{2})/.exec(s);
  if (iso) return +iso[1] * 12 + (+iso[2] - 1);
  const m = /([a-z]{3})[a-z]*\.?\s+(\d{4})/i.exec(s);
  if (m && MONTHS.includes(m[1].toLowerCase())) return +m[2] * 12 + MONTHS.indexOf(m[1].toLowerCase());
  const y = /(\d{4})/.exec(s);
  return y ? +y[1] * 12 : 0;
}

const projectById = (id) => p.projects.find((pr) => pr.id === id);
const projectByName = (name) => p.projects.find((pr) => pr.name === name);
const status = (pr) => ((D.projects || {})[pr.id] || {}).status || "";
const newTab = (label) => `<span class="visually-hidden"> ${esc(label)}, opens in new tab</span>`;

const caseButton = (pr, label = "Read the case study", cls = "btn btn--quiet") =>
  pr && pr.caseStudy ? `<button type="button" class="${cls}" data-open-case="${esc(pr.id)}" aria-haspopup="dialog">${esc(label)}</button>` : "";

/** A keylined register (table) of value/label pairs: the figure in mono with its unit. */
const register = (rows = [], label = "") =>
  rows.length
    ? `<table class="register"${label ? ` aria-label="${esc(label)}"` : ""}><tbody>${rows
        .map((r) => `<tr><th scope="row">${esc(r.label)}</th><td class="num">${esc(r.value)}</td></tr>`)
        .join("")}</tbody></table>`
    : "";

/* ---------- derived data ---------- */
const allCategories = [...new Set(p.skills.map((s) => s.category))];
const order = page.categoryOrder || [];
const categories = [...order.filter((c) => allCategories.includes(c)), ...allCategories.filter((c) => !order.includes(c))];

let galleryId = 0;
const galleries = {}; // id -> [{path, caption}] for the image viewer

/* ---------- nav ---------- */
document.title = `${p.name} | ${page.eyebrow || "Portfolio"}`;
const email = p.contact && p.contact.email;
document.getElementById("nav").innerHTML = `
  <a class="wordmark" href="#top" aria-label="${esc(p.name)}, back to top">${esc(p.name)}</a>
  <ul class="nav-links">
    <li><a href="#projects">Work</a></li>
    <li><a href="#experience">Experience</a></li>
    <li><a href="#skills">Skills</a></li>
    <li><a class="btn btn--quiet btn--sm" href="#contact">Contact</a></li>
  </ul>`;

/* ---------- hero ---------- */
const headline = esc(text("heroHeadline").replace(/[{}]/g, ""));
const lite3 = projectById("lite3");
document.getElementById("top").innerHTML = `
  <div class="container hero-inner">
    <h1>${headline}</h1>
    ${
      page.heroVideo
        ? `<figure class="hero-visual">
            <div class="hero-video-frame">
              <video class="hero-video" src="${esc(page.heroVideo.src)}" poster="${esc(page.heroVideo.poster)}" muted loop playsinline preload="metadata" controls aria-label="${esc(page.heroVideo.label)}"></video>
            </div>
            <figcaption><span>${esc(page.heroVideo.caption)}</span><button type="button" class="video-toggle" hidden>Pause</button></figcaption>
          </figure>`
        : ""
    }
    <div class="hero-side">
      ${
        page.photo
          ? `<div class="byline">
              <span class="photo avatar" data-slot="portrait" data-alt="A portrait of ${esc(p.name)}">${imgTag(page.avatar || page.photo, `Portrait of ${p.name}`, 'fetchpriority="high"')}</span>
              <p><strong>${esc(p.name)}</strong></p>
            </div>`
          : ""
      }
      <p class="lead">${esc(text("heroSentence"))}</p>
      <div class="actions">
        ${email ? `<a class="btn" href="mailto:${esc(email)}">Email me</a>` : ""}
        ${caseButton(lite3, "Read the Lite3 case study")}
      </div>
    </div>
  </div>
  ${
    (D.heroSpecs || []).length
      ? `<div class="container"><dl class="specs">${D.heroSpecs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>`
      : ""
  }`;

/* ---------- selected work: a grid of project tiles ---------- */
/** Caption for a photo: its imageDescriptions entry in whichever project uses it. */
function captionFor(path) {
  for (const pr of p.projects) {
    const i = (pr.images || []).indexOf(path);
    if (i >= 0 && (pr.imageDescriptions || [])[i]) return pr.imageDescriptions[i];
  }
  return "";
}

const TILE_IMAGE = { dallegs: "assets/DalLegsModel.png" }; // renders on black sit on the page's own ground
const LEAD_TILES = ["lite3", "dallegs"];

function tile(pr) {
  const lead = LEAD_TILES.includes(pr.id);
  const cover = TILE_IMAGE[pr.id] || (pr.images || [])[0];
  const render = /\.png$/i.test(cover || "") && /Model|DalLegs|Solar|explode/i.test(cover);
  const alt = firstClause(captionFor(cover) || pr.name);
  const repo = pr.links && pr.links.repository;
  const modules = (pr.repositories || []).length
    ? `<p class="tile-code"><span class="label">Code on GitHub</span> ${pr.repositories
        .map((r) => `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}${newTab("GitHub repository")}</a>`)
        .join(", ")}</p>`
    : "";
  return `
    <li class="tile${lead ? " tile--lead" : ""}">
      <button type="button" class="tile-media${render ? " tile-media--render" : ""}" data-open-case="${esc(pr.id)}" aria-haspopup="dialog" tabindex="-1" aria-hidden="true">
        <span class="photo" data-slot="tile-${esc(pr.id)}" data-alt="${esc(alt)}">${cover ? imgTag(cover, alt, 'loading="lazy" decoding="async"') : ""}</span>
      </button>
      <div class="tile-body">
        <h3><button type="button" class="row-link" data-open-case="${esc(pr.id)}" aria-haspopup="dialog">${esc(pr.name)}<span class="visually-hidden">: open the case study</span></button></h3>
        <p class="tile-meta"><span>${esc(status(pr))}</span><span>${esc(meta(pr.meta))}</span></p>
        <p class="tile-desc">${esc(pr.description.replace(/([^.])$/, "$1."))}</p>
        ${
          lead && (pr.highlights || []).length
            ? `<dl class="tile-figs">${pr.highlights.slice(0, 3).map((h) => `<div><dt>${esc(h.label)}</dt><dd class="num">${esc(h.value)}</dd></div>`).join("")}</dl>`
            : ""
        }
        ${modules}
        ${repo ? `<p class="tile-code"><a href="${esc(repo)}" target="_blank" rel="noopener">Code on GitHub${newTab(`${pr.name} code on GitHub`)}</a></p>` : ""}
      </div>
    </li>`;
}

const ordered = [
  ...LEAD_TILES.map(projectById).filter(Boolean),
  ...p.projects.filter((pr) => !LEAD_TILES.includes(pr.id))
];
document.getElementById("projects").innerHTML = `
  <section class="work-section" aria-labelledby="index-title">
    <div class="container">
      <div class="head-split">
        <h2 id="index-title">Selected work</h2>
        <p class="lead">${esc(page.workHeading || "")}</p>
      </div>
      <ul class="work-grid">${ordered.map(tile).join("")}</ul>
    </div>
  </section>`;

/* ---------- experience ---------- */
const logEntries = [
  ...(p.experience || []).map((e) => ({
    key: monthKey(e.start || e.period),
    when: e.period,
    title: e.role || e.company,
    where: e.role ? e.company : "",
    bullets: e.outcomes || e.responsibilities || [],
    more: e.outcomes ? e.responsibilities : null,
    tools: e.tools || []
  })),
  ...(p.internationalCurriculum || []).map((c) => ({
    key: monthKey(c.period),
    when: c.period,
    title: c.focus,
    where: [c.institution, c.location].filter(Boolean).join(", "),
    bullets: c.completed || [],
    photos: c.photos || []
  })),
  ...(D.logFromProjects || [])
    .map((cfg) => {
      const pr = projectById(cfg.id);
      return pr && { key: monthKey(cfg.start || cfg.when), when: cfg.when, title: pr.name, where: meta(pr.meta), para: pr.description, project: pr };
    })
    .filter(Boolean)
].sort((a, b) => b.key - a.key);

function thumbs(photos) {
  if (!photos || !photos.length) return "";
  const id = `g${galleryId++}`;
  galleries[id] = photos.map((ph) => ({ path: ph.image, caption: ph.caption }));
  return `<ul class="thumbs">${photos
    .map(
      (ph, i) =>
        `<li><button type="button" class="thumb-btn" data-gallery="${id}" data-index="${i}" aria-label="View photo: ${esc(ph.caption)}"><span class="photo photo--thumb" data-slot="${id}-${i}" data-alt="${esc(ph.caption)}">${thumbTag(ph.image)}</span></button></li>`
    )
    .join("")}</ul>`;
}

function logRow(e) {
  const detail = [
    e.para ? `<p class="body-text">${esc(e.para)}</p>` : "",
    e.bullets && e.bullets.length ? `<ul class="ticks">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : "",
    e.more && e.more.length ? `<p class="label">Day-to-day responsibilities</p><ul class="ticks">${e.more.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : "",
    e.tools && e.tools.length ? `<p class="log-tools"><span class="label">Tools</span> ${e.tools.map(esc).join(", ")}</p>` : "",
    thumbs(e.photos)
  ].join("");
  return `
    <li class="log-row">
      <p class="log-when num">${esc(e.when)}</p>
      <div class="log-main">
        <h3>${esc(e.title)}</h3>
        ${e.where ? `<p class="log-where">${esc(e.where)}</p>` : ""}
        ${detail.trim() ? `<details class="more"><summary>Details</summary><div class="more-body">${detail}</div></details>` : ""}
      </div>
      <div class="log-side">${e.project ? caseButton(e.project, "Read the case study", "link-btn") : ""}</div>
    </li>`;
}

document.getElementById("experience").innerHTML = `
  <div class="container">
    <div class="head-split">
      <h2 id="experience-title">${esc(text("experienceTitle"))}</h2>
      <p class="lead">${esc(text("experienceLead"))}</p>
    </div>
    <ol class="log">${logEntries.map(logRow).join("")}</ol>
    <div class="edu">
      <section aria-labelledby="edu-title">
        <h3 id="edu-title">Education</h3>
        <dl class="edu-list">${(p.qualifications || [])
          .map((q) => `<div><dt>${esc(q.title)}</dt><dd class="num">${esc(q.date)}</dd><dd>${esc(plain(q.detail))}</dd></div>`)
          .join("")}</dl>
      </section>
      ${
        (p.awards || []).length
          ? `<section aria-labelledby="awards-title">
              <h3 id="awards-title">Awards</h3>
              <dl class="edu-list">${p.awards.map((a) => `<div><dt>${esc(a.title)}</dt>${a.detail ? `<dd>${esc(a.detail)}</dd>` : ""}</div>`).join("")}</dl>
            </section>`
          : ""
      }
    </div>
  </div>`;

/* ---------- bill of materials (skills) ---------- */
const categoryNotes = page.skillCategoryNotes || {};
function bomRow(cat) {
  const parts = p.skills.filter((s) => s.category === cat);
  const used = [...new Set(parts.flatMap((s) => s.projects))];
  return `
    <li class="bom-row">
      <details>
        <summary>
          <span class="bom-cat">${esc(cat)}</span>
          <span class="bom-parts">${parts.map((s) => `<span class="bom-part" data-projects="${esc(s.projects.join("|"))}">${esc(s.name)}${s.learning ? " (learning)" : ""}</span>`).join(", ")}</span>
          <span class="bom-qty num" data-total="${parts.length}">${parts.length}</span>
        </summary>
        <div class="bom-detail">
          ${categoryNotes[cat] ? `<p class="bom-note">${esc(categoryNotes[cat])}</p>` : ""}
          <table class="register register--parts">
            <thead><tr><th scope="col">Part</th><th scope="col">Used in</th><th scope="col">Applied to</th></tr></thead>
            <tbody>${parts
              .map(
                (s) =>
                  `<tr class="bom-part" data-projects="${esc(s.projects.join("|"))}"><th scope="row" class="part">${esc(s.name)}${s.learning ? ' <span class="tag">learning</span>' : ""}</th><td>${s.projects
                    .map((name) => {
                      const pr = projectByName(name);
                      return pr && pr.caseStudy ? caseButton(pr, name, "link-btn") : esc(name);
                    })
                    .join(", ")}</td><td>${s.appliedTo.map(esc).join(", ")}</td></tr>`
              )
              .join("")}</tbody>
          </table>
          <p class="bom-used">Used across ${used.map(esc).join(", ")}.</p>
        </div>
      </details>
    </li>`;
}

document.getElementById("skills").innerHTML = `
  <div class="container">
    <div class="head-split">
      <h2 id="skills-title">${esc(text("skillsTitle"))}</h2>
      <p class="lead">${esc(text("skillsLead"))}</p>
    </div>
    <fieldset class="bom-filter">
      <legend>${esc(page.bomFilterLegend || "Show the parts used in")}</legend>
      <div class="bom-filter-options">
        <label><input type="radio" name="bom-project" value="" checked><span>All projects</span></label>
        ${p.projects
          .filter((pr) => p.skills.some((s) => s.projects.includes(pr.name)))
          .sort((a, b) => !!b.featured - !!a.featured)
          .map((pr) => `<label><input type="radio" name="bom-project" value="${esc(pr.name)}"><span>${esc(pr.shortName || pr.name)}</span></label>`)
          .join("")}
      </div>
      <p class="bom-filter-status" aria-live="polite"></p>
    </fieldset>
    <div class="bom-head" aria-hidden="true"><span>Area</span><span>Parts</span><span>Qty</span></div>
    <ul class="bom">${categories.map(bomRow).join("")}</ul>
  </div>`;

/* ---------- contact (the close) ---------- */
const contactLabels = { email: "Email", linkedin: "LinkedIn", github: "GitHub", resume: "Résumé" };
const contactOrder = ["email", "linkedin", "github", "resume"];
const contactKeys = [...contactOrder.filter((k) => k in p.contact), ...Object.keys(p.contact).filter((k) => !contactOrder.includes(k))];
document.getElementById("contact").innerHTML = `
  <div class="container">
    <div class="close-grid">
      <div class="stack close-copy">
        <h2 id="contact-title">${esc(page.contactHeading || "Contact")}</h2>
        ${page.lookingFor ? `<p class="lead">${esc(page.lookingFor)}</p>` : ""}
        ${(page.roles || []).length ? `<p class="roles"><span class="label">Roles I’m looking for</span> ${page.roles.map(esc).join(", ")}</p>` : ""}
        <ul class="contact-links">${contactKeys
          .filter((k) => p.contact[k])
          .map((k) => {
            const v = p.contact[k];
            if (k === "email") return `<li><a class="contact-email" href="mailto:${esc(v)}">${esc(v)}</a></li>`;
            return `<li><a class="btn btn--quiet" href="${esc(v)}" target="_blank" rel="noopener">${esc(contactLabels[k] || k)}${newTab(contactLabels[k] || k)}</a></li>`;
          })
          .join("")}</ul>
      </div>
    </div>
    <p class="colophon">© ${new Date().getFullYear()} ${esc(p.name)}${page.badge ? `. ${esc(page.badge)}.` : ""}</p>
  </div>`;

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

/* ---------- case-study sheet ---------- */
const caseDialog = document.getElementById("case-study");
const bulletList = (items = []) => (items.length ? `<ul class="ticks">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : "");

function caseStudyHtml(pr) {
  const cs = pr.caseStudy || {};
  const imgs = (pr.images || []).map((path, i) => ({ path, caption: caption((pr.imageDescriptions || [])[i] || "") }));
  if (pr.explodedView && !(pr.images || []).includes(pr.explodedView)) imgs.push({ path: pr.explodedView, caption: "Exploded view" });
  const gKey = `case-${pr.id}`;
  galleries[gKey] = imgs;
  const resultImgs = cs.resultImages || [];
  const rKey = `results-${pr.id}`;
  galleries[rKey] = resultImgs.map((r) => ({ path: r.image, caption: [r.title, r.caption].filter(Boolean).join(" ") }));

  const cover = imgs[0];
  const tech = pr.technologies
    ? Object.entries(pr.technologies)
        .filter(([, v]) => v && v.length)
        .map(([k, v]) => `<tr><th scope="row">${esc(k.charAt(0).toUpperCase() + k.slice(1))}</th><td>${v.map(esc).join(", ")}</td></tr>`)
        .join("")
    : "";
  const docs = [
    pr.poster && `<li><a href="${encodeURI(pr.poster)}" target="_blank" rel="noopener">Poster (PDF)${newTab("poster")}</a></li>`,
    pr.paperLink && `<li><a href="${encodeURI(pr.paperLink)}" target="_blank" rel="noopener">Paper (PDF)${newTab("paper")}</a></li>`,
    pr.canvaLink && `<li><a href="${esc(pr.canvaLink)}" target="_blank" rel="noopener">Canva presentation${newTab("presentation")}</a></li>`,
    pr.links && pr.links.repository && `<li><a href="${esc(pr.links.repository)}" target="_blank" rel="noopener">Code on GitHub${newTab("GitHub")}</a></li>`,
    pr.links && pr.links.demo && `<li><a href="${esc(pr.links.demo)}" target="_blank" rel="noopener">Live demo${newTab("demo")}</a></li>`,
    ...(pr.repositories || []).map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.label)}${newTab("repository")}</a></li>`)
  ]
    .filter(Boolean)
    .join("");
  const section = (title, body) => (body ? `<section class="sheet-section"><h3>${esc(title)}</h3><div>${body}</div></section>` : "");

  return `
  <div class="sheet">
    <div class="sheet-bar">
      <span>${esc(status(pr) || "Case study")}</span>
      <button type="button" class="btn btn--quiet btn--sm" data-close>Close<span class="visually-hidden"> case study</span></button>
    </div>
    <div class="sheet-body">
      <div class="sheet-head">
        <div class="stack">
          <h2 id="case-title">${esc(pr.name)}</h2>
          ${pr.meta ? `<p class="log-where">${esc(meta(pr.meta))}</p>` : ""}
          <p class="body-text">${esc(pr.fullDescription || pr.description)}</p>
          ${register(cs.facts || [], "Project facts")}
        </div>
        ${
          cover
            ? `<figure class="sheet-cover">
                <button type="button" class="sheet-img" data-gallery="${gKey}" data-index="0" aria-label="Enlarge image: ${esc(firstClause(cover.caption) || pr.name)}">${imgTag(cover.path, firstClause(cover.caption) || pr.name)}</button>
                ${cover.caption ? `<figcaption class="caption">${esc(cover.caption)}</figcaption>` : ""}
              </figure>`
            : ""
        }
      </div>
      ${section("My role", bulletList(cs.role))}
      ${section("Constraints", bulletList(cs.constraints))}
      ${section("Design decisions", bulletList(cs.decisions))}
      ${section("Testing", bulletList(cs.testing))}
      ${section("Results", register(cs.results || [], "Results"))}
      ${
        resultImgs.length
          ? `<div class="figure-row">${resultImgs
              .map(
                (r, i) => `<figure>
                  <button type="button" class="sheet-img" data-gallery="${rKey}" data-index="${i}" aria-label="Enlarge image: ${esc(r.title)}">${imgTag(r.image, r.title, 'loading="lazy"')}</button>
                  <figcaption class="caption"><strong>${esc(r.title)}</strong> ${esc(r.caption)}</figcaption>
                </figure>`
              )
              .join("")}</div>`
          : ""
      }
      ${section("Outcome", (cs.outcome || []).map((o) => `<p class="body-text">${esc(o)}</p>`).join(""))}
      ${section("Next iteration", bulletList(cs.iterations))}
      ${section("What I learned", bulletList(cs.learnings))}
      ${section(
        "Key components",
        (pr.components || []).length ? `<dl class="components">${pr.components.map((c) => `<div><dt>${esc(c.name)}</dt><dd>${esc(c.description)}</dd></div>`).join("")}</dl>` : ""
      )}
      ${section("Technologies", tech ? `<table class="register"><tbody>${tech}</tbody></table>` : "")}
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
      ${section("Documents and code", docs ? `<ul class="doc-links">${docs}</ul>` : "")}
    </div>
  </div>`;
}

function openCase(id, opener) {
  const pr = projectById(id);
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
        ${it.caption ? `<figcaption>${esc(caption(it.caption))}</figcaption>` : ""}
      </figure>
      <div class="viewer-controls">
        ${many ? `<button type="button" class="btn btn--quiet" data-step="-1">Previous</button>` : ""}
        ${many ? `<span class="count num" aria-live="polite">${index + 1} of ${items.length}</span>` : ""}
        ${many ? `<button type="button" class="btn btn--quiet" data-step="1">Next</button>` : ""}
        <button type="button" class="btn" data-close>Close</button>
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

/* Slotted images: mark the frame once its picture has loaded (the cyanotype treatment waits
   for it), and drop a picture that fails to load, so a frame never shows a broken icon. */
document.documentElement.classList.add("js");
document.querySelectorAll("[data-slot] img").forEach((i) => {
  const slot = i.closest("[data-slot]");
  if (i.complete && i.naturalWidth) slot.classList.add("is-loaded");
  else if (i.complete) i.remove();
  else {
    i.addEventListener("load", () => slot.classList.add("is-loaded"), { once: true });
    i.addEventListener("error", () => i.remove(), { once: true });
  }
});

/* Hero video: plays muted on a loop unless the visitor asked for reduced motion;
   one button pauses or plays it (native controls stay when scripting is off). */
(function heroVideo() {
  const v = document.querySelector(".hero-video");
  const btn = document.querySelector(".video-toggle");
  if (!v || !btn) return;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  v.removeAttribute("controls");
  btn.hidden = false;
  const sync = () => { btn.textContent = v.paused ? "Play video" : "Pause video"; };
  v.addEventListener("play", sync);
  v.addEventListener("pause", sync);
  btn.addEventListener("click", () => (v.paused ? v.play() : v.pause()));
  if (!still) v.play().catch(sync);
  sync();
})();

/* Bill of materials filter: pick a project and the parts that went into it stay lit,
   the rest dim, and each row's quantity counts only that project's parts. */
(function bomFilter() {
  const form = document.querySelector(".bom-filter");
  if (!form) return;
  const status = form.querySelector(".bom-filter-status");
  form.addEventListener("change", (e) => {
    const name = e.target.value;
    const short = e.target.nextElementSibling.textContent;
    let lit = 0;
    document.querySelectorAll(".bom-part").forEach((el) => {
      const used = !name || el.dataset.projects.split("|").includes(name);
      el.classList.toggle("is-dim", !used);
      if (used && el.tagName === "SPAN") lit++;
    });
    document.querySelectorAll(".bom-row").forEach((row) => {
      const parts = row.querySelectorAll("summary .bom-part");
      const n = [...parts].filter((el) => !el.classList.contains("is-dim")).length;
      const qty = row.querySelector(".bom-qty");
      qty.textContent = name ? `${n} of ${qty.dataset.total}` : qty.dataset.total;
      row.classList.toggle("is-dim", n === 0);
    });
    status.textContent = name ? `${lit} parts went into ${short}` : "";
  });
})();
