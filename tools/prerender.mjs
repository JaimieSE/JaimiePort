// Copies what app.js renders into index.html, so the page reads with scripting off
// and search engines see the content. Run after editing content.js or design.js:
//
//   node tools/prerender.mjs
//
// Needs Playwright (npm i -D playwright, then npx playwright install chromium) or a
// global install. The page still works without running this: app.js renders on load.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { createRequire } from "node:module";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = join(root, "index.html");
const require = createRequire(import.meta.url);

let playwright;
try {
  playwright = require("playwright");
} catch {
  console.error("prerender: Playwright not found. Install it with `npm i -D playwright` and run again.");
  process.exit(1);
}

const slots = ["nav", "top", "projects", "experience", "skills", "contact"];
const browser = await playwright.chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(indexPath).href, { waitUntil: "load" });
const html = await page.evaluate((ids) => Object.fromEntries(ids.map((id) => [id, document.getElementById(id).innerHTML])), slots);
await browser.close();

let source = readFileSync(indexPath, "utf8");
for (const id of slots) {
  const re = new RegExp(`(<!--prerender:${id}-->)[\\s\\S]*?(<!--/prerender:${id}-->)`);
  if (!re.test(source)) throw new Error(`prerender: marker for #${id} missing in index.html`);
  // The rendered copy no longer holds the markers, so strip any nested ones defensively.
  const body = html[id].replace(/<!--\/?prerender:[a-z]+-->/g, "").trim();
  source = source.replace(re, (_, open, close) => `${open}${body}${close}`);
}
writeFileSync(indexPath, source);
console.log(`prerender: wrote ${slots.length} sections into index.html`);
