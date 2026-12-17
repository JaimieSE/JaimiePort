# Graph Report - JaimiePort  (2026-12-17)

## Corpus Check
- 11 files · ~18,743 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 110 nodes · 197 edges · 9 communities (8 shown, 1 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.82)
- Token cost: 99,528 input · 0 output

## Graph Freshness
- Built from commit: `e10fff7d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App Rendering Core
- HTML Builder Helpers
- Assets and Image Resizing
- Prerender Tool
- Projects and Case Dialog
- index.html portfolio page
- logEntries
- Dialog Openers
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `index.html portfolio page` - 16 edges
2. `esc()` - 14 edges
3. `caseStudyHtml()` - 12 edges
4. `#projects work slot` - 9 edges
5. `tile()` - 8 edges
6. `<!--prerender:ID--> markers` - 8 edges
7. `renderViewer()` - 7 edges
8. `Lite3 Autonomous Rescue Robot` - 7 edges
9. `JaimiePort README` - 7 edges
10. `All six projects index table` - 7 edges

## Surprising Connections (you probably didn't know these)
- `JaimiePort README` --references--> `index.html portfolio page`  [EXTRACTED]
  README.md → index.html
- `Bench Control breadboard design` --references--> `index.html portfolio page`  [EXTRACTED]
  README.md → index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Slot rendering pipeline: content.js + design.js rendered by app.js into slots, pre-rendered by tools/prerender.mjs** — content, design, app, tools_prerender, index_prerender_markers, index_page [EXTRACTED 1.00]
- **Case study flow: data-open-case buttons open #case-study dialog via app.js** — index_data_open_case, index_case_study_dialog, app [INFERRED 0.85]

## Communities (9 total, 1 thin omitted)

### Community 0 - "App Rendering Core"
Cohesion: 0.09
Nodes (17): allCategories, caseDialog, categories, contactKeys, contactLabels, contactOrder, galleries, headline (+9 more)

### Community 1 - "HTML Builder Helpers"
Cohesion: 0.18
Nodes (21): bomRow(), bulletList(), caption(), captionFor(), caseButton(), caseStudyHtml(), esc(), firstClause() (+13 more)

### Community 2 - "Assets and Image Resizing"
Cohesion: 0.24
Nodes (3): flatten(), main(), rel()

### Community 3 - "Prerender Tool"
Cohesion: 0.18
Nodes (5): indexPath, require, root, slots, source

### Community 4 - "Projects and Case Dialog"
Cohesion: 0.27
Nodes (11): #case-study dialog, Chang Gung University exchange, Colonoscopy Antenna Design, DalLegs wall-cleaning robot, data-open-case case study triggers, Induction Motor Speed Control (motor-drive), PDFbot, All six projects index table (+3 more)

### Community 5 - "index.html portfolio page"
Cohesion: 0.14
Nodes (21): portfolio, design, #contact footer, data-gallery image triggers, #experience section (work, teams and exchanges), Google Fonts (Chakra Petch, IBM Plex Sans/Mono), Innowave Tech automation intern, Lite3 Autonomous Rescue Robot (+13 more)

### Community 8 - "logEntries"
Cohesion: 0.67
Nodes (3): logEntries, meta(), monthKey()

### Community 10 - "Dialog Openers"
Cohesion: 0.50
Nodes (4): openCase(), openDialog(), openViewer(), projectById()

## Knowledge Gaps
- **5 isolated node(s):** `Lite3 GitHub modules (Navigation, Dashboard, Scene Understanding, Live Mission, Rescue Mission)`, `data-gallery image triggers`, `Live site (GitHub Pages jaimiese.github.io/JaimiePort)`, `Google Fonts (Chakra Petch, IBM Plex Sans/Mono)`, `Innowave Tech automation intern`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 47 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `index.html portfolio page` connect `index.html portfolio page` to `App Rendering Core`, `Assets and Image Resizing`, `Projects and Case Dialog`?**
  _High betweenness centrality (0.211) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `#projects work slot` (e.g. with `content.js` and `design.js`) actually correct?**
  _`#projects work slot` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Lite3 GitHub modules (Navigation, Dashboard, Scene Understanding, Live Mission, Rescue Mission)`, `data-gallery image triggers`, `Live site (GitHub Pages jaimiese.github.io/JaimiePort)` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App Rendering Core` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Why does `<!--prerender:ID--> markers` connect `index.html portfolio page` to `Prerender Tool`?**
  _High betweenness centrality (0.182) - this node is a cross-community bridge._
- **Should `index.html portfolio page` be split into smaller, more focused modules?**
  _Cohesion score 0.13768115942028986 - nodes in this community are weakly interconnected._
- **Why does `#projects work slot` connect `index.html portfolio page` to `App Rendering Core`, `Projects and Case Dialog`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._