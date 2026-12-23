# MOTORVERSE — Motor Discovery Platform

A simple platform that discovers motors through **sub-sections** and presents a
**3D model display** in the detail view of each motor. The structure is intentionally simple:

```
Home (sub-sections: Motor Types · Components · Categories · Joints)
   └─ "Go to Details" → Motor Detail (3D display right below the title)
                        ├─ What Is It? (enriched plain-language explanation)
                        ├─ How Does It Work?
                        ├─ Technical Data (from Data Bank)
                        ├─ Strengths / Points to Consider
                        └─ Use Cases + Joints
```

Numerical technical values come only from the `Data Bank/` knowledge base
(`knowledge_base/technical_knowledge_base.json`); values that are not available are
not fabricated and are explicitly reported as "not available".

## Pages

| File | Content |
|---|---|
| `index.html` | Sub-sections: **Motor Types** (7 families, each card has "Go to Details"), **Components**, **Categories**, **Joints**. The motor detail view has an interactive 3D display at the top |
| `research.html` | **AI Motor Assistant** (intent engine trained on Data Bank data: "what is it / how does it work / what is the difference / for which joint / recommendation"), **Compare Motors**, teaching the AI your own PDF document (in-browser indexing, priority source) |
| `selection.html` | Joint-based motor selection: suitability scoring according to your parameters |

## 3D Display (`js/motor3d.js`)

For each motor family, representative models that are annotated and can be disassembled into parts:
**Normal · Exploded · Cross-section** views, drag to rotate,
zoom, and clickable parts (labels + info box).
The models are representative; they are not real CAD data.

## Running

```powershell
python -m http.server 8765 --bind 127.0.0.1
# http://127.0.0.1:8765/index.html
```

## Data Flow

```
Data Bank/ (PDFs, READ-ONLY)
  → knowledge_base/technical_knowledge_base.json (14 records, 46 parameters)
  → js/content.js (plain, enriched motor descriptions; linked to the knowledge base via paramIds)
  → js/research.js AI assistant + js/app.js motor detail (read the same data)
```

## Validation

```powershell
python tools/validate.py
Get-ChildItem js/*.js | ForEach-Object { node --check $_.FullName }
```

Details: `docs/HUMANOID_VALIDATION_REPORT.md` (Stages 9–10 records).

## Limitations

- 3D models are representative (procedural Three.js), not real CAD.
- The knowledge base is a static pre-extraction; for new PDFs, the `extract_pdfs.py` steps must be followed.
- User documents are indexed only on your own device (browser storage).
- There are Three.js/PDF.js/Fonts CDN dependencies; in offline use, 3D/PDF features degrade, while core content is local.
