# Graph Report - JaimiePort  (2026-12-16)

## Corpus Check
- 11 files · ~19,987 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 2 file(s) not represented in the graph (top: (none) 2)

## Summary
- 115 nodes · 231 edges · 15 communities (12 shown, 3 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.82)
- Token cost: 99,528 input · 0 output

## Graph Freshness
- Built from commit: `183ea7b6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- App Rendering Core
- HTML Builder Helpers
- Assets and Image Resizing
- Prerender Tool
- Projects and Case Dialog
- Content and Design Data
- Page Shell and Hero
- Experience and Power Stage
- Log and Stage Data
- Project Index Rows
- Dialog Openers
- Lite3 Autonomy Stage
- Skills Bill of Materials
- Image Viewer
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `esc()` - 20 edges
2. `index.html portfolio page` - 16 edges
3. `caseStudyHtml()` - 12 edges
4. `stagePower()` - 10 edges
5. `stageFirmware()` - 10 edges
6. `stageAutonomy()` - 10 edges
7. `#projects work slot` - 9 edges
8. `imgTag()` - 8 edges
9. `<!--prerender:ID--> markers` - 8 edges
10. `caseButton()` - 7 edges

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

## Communities (15 total, 3 thin omitted)

### Community 0 - "App Rendering Core"
Cohesion: 0.08
Nodes (19): allCategories, captionFor(), caseDialog, categories, contactKeys, contactLabels, contactOrder, countWord() (+11 more)

### Community 1 - "HTML Builder Helpers"
Cohesion: 0.28
Nodes (20): bulletList(), caption(), caseButton(), caseStudyHtml(), dimension(), esc(), firstClause(), image() (+12 more)

### Community 2 - "Assets and Image Resizing"
Cohesion: 0.16
Nodes (6): assets/ directory (images, PDFs, assets/resized web copies), JaimiePort README, Live site (GitHub Pages jaimiese.github.io/JaimiePort), flatten(), main(), rel()

### Community 3 - "Prerender Tool"
Cohesion: 0.18
Nodes (5): indexPath, require, root, slots, source

### Community 4 - "Projects and Case Dialog"
Cohesion: 0.43
Nodes (8): #case-study dialog, Colonoscopy Antenna Design, DalLegs wall-cleaning robot, data-open-case case study triggers, PDFbot, All six projects index table, #skills Bill of materials section, The Hive self-deploying solar farm

### Community 5 - "Content and Design Data"
Cohesion: 0.33
Nodes (5): portfolio, design, #projects work slot, Stage 2.0 Program it, Bench Control breadboard design

### Community 6 - "Page Shell and Hero"
Cohesion: 0.53
Nodes (6): #contact footer, Google Fonts (Chakra Petch, IBM Plex Sans/Mono), #nav section navigation slot, index.html portfolio page, <!--prerender:ID--> markers, #top hero section

### Community 7 - "Experience and Power Stage"
Cohesion: 0.40
Nodes (5): Chang Gung University exchange, #experience section (work, teams and exchanges), Innowave Tech automation intern, Induction Motor Speed Control (motor-drive), Stage 1.0 Wire it together

### Community 8 - "Log and Stage Data"
Cohesion: 0.50
Nodes (4): logEntries, monthKey(), projectById(), stages

### Community 9 - "Project Index Rows"
Cohesion: 0.67
Nodes (3): indexRow(), meta(), status()

### Community 10 - "Dialog Openers"
Cohesion: 0.67
Nodes (3): openCase(), openDialog(), openViewer()

### Community 11 - "Lite3 Autonomy Stage"
Cohesion: 0.67
Nodes (3): Lite3 Autonomous Rescue Robot, Lite3 GitHub modules (Navigation, Dashboard, Scene Understanding, Live Mission, Rescue Mission), Stage 3.0 Make it think

## Knowledge Gaps
- **5 isolated node(s):** `Lite3 GitHub modules (Navigation, Dashboard, Scene Understanding, Live Mission, Rescue Mission)`, `data-gallery image triggers`, `Live site (GitHub Pages jaimiese.github.io/JaimiePort)`, `Google Fonts (Chakra Petch, IBM Plex Sans/Mono)`, `Innowave Tech automation intern`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 44 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `index.html portfolio page` connect `Page Shell and Hero` to `App Rendering Core`, `Assets and Image Resizing`, `Projects and Case Dialog`, `Content and Design Data`, `Experience and Power Stage`, `Image Viewer`?**
  _High betweenness centrality (0.201) - this node is a cross-community bridge._
- **What connects `Lite3 GitHub modules (Navigation, Dashboard, Scene Understanding, Live Mission, Rescue Mission)`, `data-gallery image triggers`, `Live site (GitHub Pages jaimiese.github.io/JaimiePort)` to the rest of the system?**
  _5 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `App Rendering Core` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `<!--prerender:ID--> markers` connect `Page Shell and Hero` to `Prerender Tool`, `Projects and Case Dialog`, `Content and Design Data`, `Experience and Power Stage`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **Why does `#projects work slot` connect `Content and Design Data` to `App Rendering Core`, `Projects and Case Dialog`, `Page Shell and Hero`, `Experience and Power Stage`, `Lite3 Autonomy Stage`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._