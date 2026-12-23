# docs/PROJECT_SPEC.md — MOTORVERSE Project Specification

This document defines the functional and non-functional requirements, architectural goals, and content strategy of the MOTORVERSE project.

---

## 1. Project Vision

MOTORVERSE is a **visual discovery platform** built around motors. Instead of text-heavy search, users discover motor types, their components, and their technical details through high-quality visual cards. The platform covers both industrial/commercial motors and specialized areas such as **Robot Motors**.

---

## 2. Target Users

- Engineers and researchers (those working on robot motors)
- Students and academics
- Industrial motor designers
- Anyone who wants to explore technical content

---

## 3. Existing Base Requirements (To Be Preserved)

The following requirements belong to the existing architecture of the project and are **never deleted, modified, or reduced**:

1. **Motor categories:** Main categories and subcategories can be defined.
2. **Technical content:** For each component or technical topic, a detailed information page exists.
3. **Data Bank integration:** PDF articles in the `Data Bank/` folder are used as content sources.
4. **Robot motors-focused content:** Robot motors hold an important place within the project scope.

---

## 4. New Functional Requirements (Visual Discovery Logic)

### 4.1 Visual Card-Based Interface

| Feature | Detail |
|---------|-------|
| Main category cards | High-quality visual, title, short description, tags |
| Subcategory cards | Linked to the parent category, visual-supported |
| Technical content cards | Component visual, technical specification summary, related article link |
| Clickability | Every card leads to its detail page |

### 4.2 Detail Page Flow

The user must be able to complete the following journey visually:

**Home → Main Category → Subcategory → Component → Technical Information**

Each stage has clickable visuals and components on its own page.

### 4.3 Page Navigation Standards

The following are **mandatory** on every page:

- **Back button:** Returns to the previous page.
- **Breadcrumb navigation:** E.g. `Home > Robot Motors > DC Motors > Rotor Component`
- **Search box:** Global search access on all pages.
- **Related content links:** Other components in the same category, related technical details, related articles.

### 4.4 Robot Motors — Independent Main Category

- **Robot Motors** is a main category independent of other motor categories.
- It has its own subcategory (e.g. DC Robot Motors, Stepper Motors, Harmonic Drive Motors, Free-Degree Motors).
- It has its own technical detail pages and visual card collection.
- It is not mixed or combined with other motor categories.

### 4.5 Uploading, Reading, and Indexing User Articles

In the Robot Motors section:

- The user can upload PDF articles.
- The text of uploaded articles is extracted (PDF parsing).
- Articles are **indexed** by keyword, section, and page.
- During research, the system recommends related articles and provides access to the user's own articles.

### 4.6 Literature Analysis and Source Linking

Every technical information entry must include:

- The related article's **full name**
- **Page number**
- **Section information** (if possible)

Technical information entries cannot be made without citing a source.

### 4.7 Priority Source Status of User Articles

- In Robot Motors research, the articles uploaded by the user are marked as a **priority source**.
- These articles are recommended first by the system and displayed with priority.
- Existing articles in `Data Bank/` are handled within this scope.

### 4.8 Information Accuracy and Missing-Information Notification

- Information not found in the articles is **not fabricated**.
- The missing-information state is clearly communicated to the user: `"This information is not available in the existing articles."`
- It must not be filled with assumptions, and no guesses may be made.

---

## 5. Summary of Functional Requirements

| ID | Requirement | Priority |
|----|-----------|---------|
| FR-01 | Visual card-based main categories | Critical |
| FR-02 | Subcategory and technical content visual cards | Critical |
| FR-03 | Detail page flow (category → component → technical information) | Critical |
| FR-04 | Back button, breadcrumb, search, related content on every page | Critical |
| FR-05 | Robot Motors as an independent main category | Critical |
| FR-06 | User PDF article upload, reading, indexing | High |
| FR-07 | Linking technical information to the article (name, page, section) | High |
| FR-08 | Marking user articles as a priority source | High |
| FR-09 | Not fabricating missing information and reporting it explicitly | Critical |

---

## 6. Non-Functional Requirements

| Category | Requirement |
|----------|------------|
| Performance | Page transitions and search results < 1 second |
| Accessibility | Breadcrumb and keyboard navigation must be supported |
| Security | Uploaded PDF files are read-only and are not modified |
| Scalability | Adding new categories and components must be easy |
| Visual Quality | All cards must be supported by high-resolution visuals |

---

## 7. Content Strategy

### 7.1 Use of Data Bank

The PDF articles in the `Data Bank/` folder:

- Are the primary source of robot motor literature.
- Every piece of technical information is associated with one of these articles.
- New articles added by the user are indexed to the same standard.

### 7.2 Source Format

Technical information entries are recorded in the following format:

```
Technical Information: [Content]
Source: [Article Name], Page: [X], Section: [Y]
```

If no article is found:

```
Technical Information: [Content]
Source: Not available in the existing articles.
```

---

## 8. Success Criteria

- The user must be able to reach a piece of technical information in fewer than 3 clicks.
- Every piece of technical information must be linked to at least one article.
- The Robot Motors category must be accessible independently of other categories.
- User articles must be recommended with priority by the system.
- In missing-information cases, a "no information" message must be displayed; no assumptions may be made.
