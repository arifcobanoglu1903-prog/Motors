# AGENTS.md — MOTORVERSE Project Instructions

This file serves as a guide for every AI tool and developer working on the MOTORVERSE project. The project architecture, rules, and requirements are defined here.

## 1. Project Summary

**Project Name:** MOTORVERSE  
**Purpose:** A visual-discovery-based exploration and research platform for motors (electric motors, robot motors, humanoid motors, etc.).  
**Core Philosophy:** Rather than text-based search, users should be able to progress visually through high-quality visual cards, from category to subcategory and from component to technical information.

## 2. Current State (Base / Previous Requirements)

The following current state and base requirements are **never deleted, modified, or reduced**. New requirements are added on top.

- **Data source:** The `Data Bank/` folder contains scientific articles (PDFs) collected on robot motors. These articles are the primary literature source for the Robot Motors section.
- **Project scope:** An exploration platform about motors. It contains main categories, subcategories, and technical content.

## 3. New Requirements (Visual Discovery Logic)

The following new requirements will be integrated into the existing architecture:

### 3.1 Fully Visual Discovery Interface
- Main categories, subcategories, and technical content are presented with **high-quality visual cards**.
- Cards: image + title + short description + relevant tags.
- When the user clicks an image, a new **detail page** opens.
- The detail page also contains clickable images and components.
- Example flow: Main category → Subcategory → Component → Technical information.

### 3.2 Page Navigation and Accessibility
- **On every page:**
  - Back button (returns to the previous page).
  - Breadcrumb navigation (e.g. Home > Robot Motors > DC Motors > Rotor Component).
  - Search box.
  - Related content links (other technical details, equivalent components, related articles).

### 3.3 Robot Motors — Independent Main Category
- **Robot Motors** is defined as a **main category** independent of other motor types.
- It has its own subcategories, technical detail pages, and visual card collection.
- It is kept separate from other motor categories (e.g. industrial motors, automotive motors) and is not mixed with them.

### 3.4 Reading, Indexing, and Use of User Articles
- In the Robot Motors section, the user must be able to upload the PDF articles in their `Data Bank/` folder.
- Uploaded articles are:
  - Read (text extraction / PDF parsing).
  - Indexed (made searchable by keyword, section, and page).
  - Usable during research (the relevant article is recommended while the user searches for technical information).

### 3.5 Literature Analysis and Source Linking
- Every piece of technical information is associated with the relevant article's:
  - **name**,
  - **page number**, and
  - **section information** (if possible).
- Citation is mandatory; information cannot be left unattributed.

### 3.6 Use of User Articles as a Priority Source
- In Robot Motors research, the articles uploaded by the user are marked as a **priority source** and recommended first.
- The articles in `Data Bank/` are handled within this priority scope.

### 3.7 Information Accuracy and Missing-Information Notification
- Missing information is **not fabricated** (no hallucination).
- Information not found in the articles is explicitly stated as "This information is not available in the existing articles".
- The gap is shown to the user; it is not filled with assumptions.

## 4. Architectural Principles

| Principles | Description |
|---------|----------|
| Visual Priority | All content is represented with visual cards wherever possible. |
| Deep Navigation | The user must know where they are at every step (breadcrumb + back button). |
| Source Transparency | Every piece of technical information is always linked to an article (name, page, section). |
| Modularity | Consists of main category, subcategory, component, and technical information modules. |
| Data Bank Integration | The `Data Bank/` PDF articles are the sole source for content generation. |

## 5. File and Folder Structure (Recommended)

```
/Motors
├── AGENTS.md
├── docs/
│   ├── PROJECT_SPEC.md
│   └── DEVELOPMENT_ROADMAP.md
├── src/
│   ├── components/        (Visual cards, breadcrumb, search, back button)
│   ├── pages/             (Home page, category, subcategory, detail, search results)
│   ├── data/              (Content maps, category definitions)
│   └── services/          (PDF reading, indexing, search services)
├── Data Bank/             (User and project articles — existing)
└── assets/                (Visuals, icons, fonts)
```

## 6. Development Constraints

- Before writing code, all documents (AGENTS.md, PROJECT_SPEC.md, DEVELOPMENT_ROADMAP.md) must be approved.
- PDF files in `Data Bank/` must not be modified; they may only be read and made indexable.
- Existing categories must not be broken when a new category is added.
- Search, breadcrumb, and back functionality must be standard on every page.

## 7. Areas of Responsibility (For the AI Agent)

- Protect the architecture and documents.
- Integrate new requirements without conflicting with the existing structure.
- Handle the "no information" case in technical information entries where citation is mandatory.
- Present a plan and report before writing code.
