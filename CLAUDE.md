# JaimiePort

Static portfolio on GitHub Pages (main branch). No build step.

- Read `graphify-out/GRAPH_REPORT.md` first; use `graphify query "<question>"` or `graphify def NAME` before opening files.
- Words and numbers: `content.js`. Layout data (stages, statuses): `design.js`. Rendering: `app.js`. Style: `styles.css` on `tokens.css` + `base.css` (Hallmark Blueprint theme).
- After changing content.js, design.js or app.js, run `node tools/prerender.mjs` so index.html carries the rendered markup.
- After code changes, refresh the graph: `graphify update .` (AST only, no tokens).
