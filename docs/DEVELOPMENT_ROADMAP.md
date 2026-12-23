# docs/DEVELOPMENT_ROADMAP.md — MOTORVERSE Development Roadmap

This document describes the phased development plan of the MOTORVERSE project. Each stage builds on the previous one; existing requirements are preserved and new requirements are added on top.

---

## Stage 1 — Base Architecture and Infrastructure (Weeks 1–2)

**Purpose:** Set up the project structure and introduce the existing data bank.

### Deliverables
- [x] Project folder structure is created (`src/`, `docs/`, `assets/`, `Data Bank/`)
- [x] AGENTS.md, PROJECT_SPEC.md, DEVELOPMENT_ROADMAP.md documents are finalized
- [x] PDF articles in `Data Bank/` are listed and inventoried (maximum 15 files)
- [x] Base search and category database schema is designed

### Focus
- Not disrupting the existing data structure
- Preparing infrastructure that will support the new requirements

---

## Stage 2 — Visual Discovery Interface (Weeks 3–5)

**Purpose:** Bring the visual card-based discovery experience to life.

### Deliverables
- [x] Home page: main category visual cards
- [x] Category page: subcategory visual cards
- [x] Detail page: component visual cards and technical information cards
- [x] Page transitions via card clicks (category → subcategory → component → technical information)
- [x] High-quality visual assets (icons, sample motor images)

### Focus
- All content is represented with visual cards
- Avoiding a text-heavy interface

---

## Stage 3 — Navigation and Accessibility (Weeks 6–7)

**Purpose:** Ensure the user always knows where they are.

### Deliverables
- [x] Back button on every page
- [x] Breadcrumb navigation (Home > Category > Subcategory > Detail)
- [x] Global search box (on all pages)
- [x] Related content links (equivalent components, related technical details)

### Focus
- Repeating navigation standards on every page
- Keyboard and accessibility support

---

## Stage 4 — Robot Motors as an Independent Main Category (Weeks 8–9)

**Purpose:** Make Robot Motors independent of other motor categories.

### Deliverables
- [x] Robot Motors main category card and page
- [x] Robot motor subcategories (DC, Stepper, Harmonic, etc.)
- [x] Technical information pages specific to robot motors
- [x] Keeping it separate from other motor categories and not mixing them

### Focus
- Presenting Robot Motors as an independent and distinct area

---

## Stage 5 — Data Bank Integration and Article Processing (Weeks 10–12)

**Purpose:** Read, index, and use user articles in research.

### Deliverables
- [x] PDF upload interface (user article upload)
- [x] PDF text extraction and indexing service (by keyword, section, page)
- [x] Article search and recommendation infrastructure
- [x] Indexing of the existing articles in `Data Bank/`

### Focus
- Uploaded files are only read, never modified
- Articles being accessible during research

---

## Stage 6 — Literature Analysis and Source Linking (Weeks 13–14)

**Purpose:** Ensure every piece of technical information is linked to an article.

### Deliverables
- [x] Technical information entry: article name, page number, section information as mandatory fields
- [x] Citation display interface (article link or reference card)
- [x] Infrastructure for the "Information not available in the existing articles" notice

### Focus
- Source transparency
- Not fabricating information

---

## Stage 7 — Priority Source for User Articles (Weeks 15–16)

**Purpose:** Bring the user's own articles to the forefront in research.

### Deliverables
- [x] Marking user articles as a "priority source"
- [x] Listing priority articles first in search and recommendation results
- [x] Keeping Data Bank articles and user articles separate while displaying them together

### Focus
- User articles being recommended first by the system

---

## Stage 8 — Testing, Refinement, and Release Preparation (Weeks 17–18)

**Purpose:** Test all requirements and release the platform.

### Deliverables
- [x] Navigation testing on all pages (back, breadcrumb, search, related content)
- [x] Robot Motors category independence test
- [x] Article upload, reading, and indexing test
- [x] Source linking and missing-information notification test
- [x] Performance and visual quality check
- [x] Release-ready version

### Focus
- Existing requirements not being broken
- All new requirements brought to a working state

---

## Timeline Summary

| Stage | Duration | Main Focus |
|-------|----------|----------|
| 1 | Weeks 1–2 | Base architecture and data bank inventory |
| 2 | Weeks 3–5 | Visual discovery interface |
| 3 | Weeks 6–7 | Navigation and accessibility |
| 4 | Weeks 8–9 | Robot Motors independent main category |
| 5 | Weeks 10–12 | Data Bank and article processing |
| 6 | Weeks 13–14 | Literature analysis and source linking |
| 7 | Weeks 15–16 | Priority source for user articles |
| 8 | Weeks 17–18 | Testing and release |

**Total duration:** Approximately 18 weeks

---

## Dependencies and Warnings

- Stage 1 must be completed before Stage 2.
- Stages 2 and 3 must be completed before Stage 5 (data processing is not meaningful without the interface in place).
- In Stage 6, the source-linking infrastructure depends on the articles indexed in Stage 5.
- `Data Bank/` files are read-only at every stage; they must not be modified.
- The missing-information state (Stage 6) must be kept in mind at every stage; it must not be filled with assumptions.

---

## Implementation Note (19 December 2026) — Stages 1–8 Completed

All deliverables above have been implemented and verified in the browser (details:
`docs/HUMANOID_VALIDATION_REPORT.md` Stage 8 and Stage 9 sections). Highlights of the completed work:

- Visual discovery interface (index), research center (permanent knowledge base of 14 articles),
  joint-based motor selection, 3D motor laboratory, and Academic Visual Archive (84 figures).
- Back button, breadcrumb, search box, and related content links on every page.
- **User PDF upload (FR-06):** page-based indexing in the browser via PDF.js on
  `research.html`; uploaded articles are shown as a priority source in searches.
- Quality audit: `python tools/validate.py` (link/data integrity) + JS syntax checks.

For deliberate limitations and next steps, see `README.md` →
"Limitations" and validation report §8.4.
