/* ============================================================
   MOTORVERSE — Humanoid Robot Motors Intelligence
   Research Module (Stage 4)
   Uses ONLY Stage 3 knowledge_base.json — no PDF re-reading
   ============================================================ */

/* ---------- Configuration ---------- */

const KB_URL = "knowledge_base/technical_knowledge_base.json";

const CATEGORIES = [
  {
    id: "humanoid-actuators",
    name: "Humanoid Actuators",
    tag: "General Actuator",
    desc: "General overview of all actuator types used in humanoid robots.",
    icon: "🤖",
    color: "#00d4ff",
  },
  {
    id: "bldc",
    name: "BLDC Robot Motors",
    tag: "Brushless DC",
    desc: "Brushless DC motors, high-efficiency robot actuators.",
    icon: "⚡",
    color: "#00d4ff",
  },
  {
    id: "pmsm",
    name: "PMSM Robot Motors",
    tag: "Permanent Magnet Synchronous",
    desc: "Permanent magnet synchronous motors, high torque density.",
    icon: "🧲",
    color: "#7c3aed",
  },
  {
    id: "frameless-torque",
    name: "Frameless Torque Motors",
    tag: "Frameless Torque",
    desc: "Frameless motors, specially designed for direct joint integration.",
    icon: "🔘",
    color: "#10b981",
  },
  {
    id: "direct-drive",
    name: "Direct Drive Motors",
    tag: "Direct Drive",
    desc: "Gearbox-free direct drive, zero backlash.",
    icon: "🔄",
    color: "#f59e0b",
  },
  {
    id: "quasi-direct-drive",
    name: "Quasi Direct Drive Motors",
    tag: "Quasi Direct",
    desc: "Quasi-direct drive system with a low-ratio gearbox.",
    icon: "⚙️",
    color: "#00d4ff",
  },
  {
    id: "harmonic-drive",
    name: "Harmonic Drive Actuators",
    tag: "Harmonic Drive",
    desc: "High reduction ratio, zero-backlash, compact robot joint actuator.",
    icon: "⚙️",
    color: "#f59e0b",
  },
  {
    id: "cycloidal",
    name: "Cycloidal Actuators",
    tag: "Cycloidal Drive",
    desc: "High torque density and durable gearbox operating on cycloidal motion.",
    icon: "🌀",
    color: "#7c3aed",
  },
  {
    id: "planetary-gear",
    name: "Planetary Gear Actuators",
    tag: "Planetary Gear",
    desc: "Actuator offering high torque and compact volume with a planetary gear structure.",
    icon: "🪐",
    color: "#10b981",
  },
  {
    id: "integrated-servo",
    name: "Integrated Servo Motors",
    tag: "Integrated Servo",
    desc: "System where motor, driver and encoder are integrated in a single housing.",
    icon: "📦",
    color: "#00d4ff",
  },
  {
    id: "series-elastic",
    name: "Series Elastic Actuators",
    tag: "Series Elastic Actuator",
    desc: "Robot joint actuator that increases accuracy and safety with a series elastic element.",
    icon: "🪢",
    color: "#f59e0b",
  },
  {
    id: "linear-actuators",
    name: "Linear Actuators",
    tag: "Linear Actuator",
    desc: "Electric or hydraulic actuator producing linear motion.",
    icon: "↔️",
    color: "#10b981",
  },
];

/* ---------- State ---------- */

let knowledgeBase = null;
let selectedComparisonOptions = new Set();
let userArticles = [];

const USER_ARTICLES_KEY = "motorverse_user_articles_v1";

/* ---------- Helpers ---------- */

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* Converts legacy "ve ark." citation abbreviations to "et al." for display */
function formatCitation(str) {
  return String(str == null ? "" : str).replace(/\bve ark\./gi, "et al.");
}

/* Case- and accent-insensitive text normalization (for search matching) */
function normalizeText(str) {
  return String(str == null ? "" : str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-_/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const SEARCH_SYNONYMS = {
  torque: ["moment"],
  harmonic: ["strain wave"],
  thermal: ["heat", "temperature"],
  temperature: ["thermal"],
  cooling: ["heat"],
  gearbox: ["reducer", "gear"],
  reducer: ["gearbox", "gear"],
  gear: ["gearbox", "reducer"],
  joint: ["actuator"],
  actuator: ["joint"],
  efficiency: ["efficient"],
  power: ["watt"],
  weight: ["mass"],
  mass: ["weight"],
  stiffness: ["elastic"],
  bldc: ["brushless"],
  brushless: ["bldc"],
  pmsm: ["synchronous"],
};

function expandSearchTokens(tokens) {
  const out = new Set(tokens);
  tokens.forEach((t) => { (SEARCH_SYNONYMS[t] || []).forEach((s) => out.add(s)); });
  return [...out];
}

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/* Matches a normalized term/phrase at a word boundary; allows a simple plural suffix */
function containsPhrase(text, phrase) {
  const p = normalizeText(phrase);
  if (!p) return false;
  return new RegExp("(^|[^a-z0-9])" + escapeRegExp(p) + "(?:s|es)?([^a-z0-9]|$)").test(text);
}

/* Matches any alias for a motor or joint, including singular/plural variants */
function matchesAlias(text, alias) {
  if (containsPhrase(text, alias)) return true;
  const p = normalizeText(alias);
  if (p.length > 3 && p.endsWith("s")) return containsPhrase(text, p.slice(0, -1));
  return false;
}

/* ---------- DOM Elements ---------- */

const categoryGrid = document.getElementById("categoryGrid");
const categorySection = document.getElementById("categorySection");
const assistantSection = document.getElementById("assistantSection");
const comparisonSection = document.getElementById("comparisonSection");
const reportSection = document.getElementById("reportSection");

const researchQuery = document.getElementById("researchQuery");
const researchSearchBtn = document.getElementById("researchSearchBtn");
const researchResults = document.getElementById("researchResults");

const comparisonMultiSelect = document.getElementById("comparisonMultiSelect");
const compareBtn = document.getElementById("compareBtn");
const comparisonTable = document.getElementById("comparisonTable");

const reportTitle = document.getElementById("reportTitle");
const reportContent = document.getElementById("reportContent");
const exportPdf = document.getElementById("exportPdf");
const exportExcel = document.getElementById("exportExcel");
const exportDocx = document.getElementById("exportDocx");
const exportPrint = document.getElementById("exportPrint");

const researchBackBtn = document.getElementById("researchBackBtn");
const researchHomeBtn = document.getElementById("researchHomeBtn");
const researchTabs = document.getElementById("researchTabs");
const researchQuickForm = document.getElementById("researchQuickForm");
const researchQuickInput = document.getElementById("researchQuickInput");
const userPdfInput = document.getElementById("userPdfInput");
const userUploadStatus = document.getElementById("userUploadStatus");
const userArticleList = document.getElementById("userArticleList");

/* ---------- Initialization ---------- */

async function init() {
  try {
    const response = await fetch(KB_URL);
    if (!response.ok) throw new Error("Knowledge base file could not be loaded");
    knowledgeBase = await response.json();
    renderCategories();
    renderComparisonMultiSelect();
    renderReport();
    loadUserArticles();
    bindUserUpload();

    // Focused query from URL: research.html?q=...
    const urlQuery = new URLSearchParams(window.location.search).get("q");
    if (urlQuery) {
      showSection("assistantSection");
      researchQuery.value = urlQuery;
      renderSearchResults(searchKnowledgeBase(urlQuery), urlQuery);
    }
  } catch (error) {
    console.error(error);
    categoryGrid.innerHTML = `
      <div class="missing-info" style="text-align:center; padding:40px;">
        <strong>Error:</strong> Knowledge base could not be loaded.<br>
        Please make sure the knowledge_base/technical_knowledge_base.json file exists.
      </div>
    `;
  }
}

/* ---------- Category Rendering ---------- */

function renderCategories() {
  categoryGrid.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const card = document.createElement("div");
    card.className = "category-card";
    card.innerHTML = `
      <img class="category-img" src="${typeof mvAnyImg === "function" ? mvAnyImg(cat.id) : ""}" onerror="this.onerror=null;this.src='assets/images/components/generic.svg'" alt="${escapeHtml(cat.name)}" loading="lazy" />
      <div class="category-overlay">
        <span class="category-tag">${escapeHtml(cat.tag)}</span>
        <h2 class="category-title">${escapeHtml(cat.name)}</h2>
        <p class="category-desc">${escapeHtml(cat.desc)}</p>
      </div>
      <div class="category-footer">
        <span class="click-hint">Click Image</span>
        <div class="card-arrow">→</div>
      </div>
    `;
    card.addEventListener("click", () => showCategoryDetail(cat));
    categoryGrid.appendChild(card);
  });
}

function showCategoryDetail(cat) {
  // Find matching articles and parameters from knowledge base
  const matchingArticles = knowledgeBase.articles.filter((a) => {
    const titleMatch = a.title.toLowerCase().includes(cat.id.replace(/-/g, " ")) ||
                       a.title.toLowerCase().includes(cat.name.toLowerCase());
    const topicMatch = (a.topics || []).some((t) =>
      t.toLowerCase().includes(cat.id.replace(/-/g, " ")) ||
      t.toLowerCase().includes(cat.name.toLowerCase())
    );
    return titleMatch || topicMatch;
  });

  const matchingParams = knowledgeBase.technical_parameters.filter((p) => {
    const article = knowledgeBase.articles.find((a) => a.article_id === p.article_id);
    if (!article) return false;
    const titleMatch = article.title.toLowerCase().includes(cat.id.replace(/-/g, " ")) ||
                       article.title.toLowerCase().includes(cat.name.toLowerCase());
    const topicMatch = (article.topics || []).some((t) =>
      t.toLowerCase().includes(cat.id.replace(/-/g, " ")) ||
      t.toLowerCase().includes(cat.name.toLowerCase())
    );
    return titleMatch || topicMatch;
  });

  let html = `
    <div class="category-detail-card" style="background:var(--bg-card); border:1px solid var(--border); border-radius:var(--radius); padding:32px; box-shadow:var(--shadow); margin-top:24px;">
      <div style="display:flex; align-items:center; gap:16px; margin-bottom:20px;">
        <div style="width:48px; height:48px; border-radius:12px; background:${cat.color}22; border:1px solid ${cat.color}40; display:flex; align-items:center; justify-content:center; font-size:24px; color:${cat.color};">
          ${cat.icon}
        </div>
        <div>
          <h1 style="font-family:'Orbitron', sans-serif; font-size:1.75rem; font-weight:700; color:#fff;">${escapeHtml(cat.name)}</h1>
          <p style="color:var(--text-secondary); font-size:0.95rem;">${escapeHtml(cat.desc)}</p>
        </div>
      </div>
  `;

  if (matchingArticles.length > 0) {
    html += `
      <div style="margin-bottom:24px;">
        <h3 style="font-family:'Orbitron', sans-serif; font-size:1.25rem; color:var(--accent-primary); margin-bottom:12px;">Related Articles (${matchingArticles.length})</h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:16px;">
    `;
    matchingArticles.forEach((art) => {
      html += `
        <div style="background:var(--bg-panel); border:1px solid var(--border); border-radius:12px; padding:16px;">
          <div style="font-weight:600; color:var(--text-primary); font-size:0.95rem; margin-bottom:4px;">${escapeHtml(formatCitation(art.title))}</div>
          <div style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:4px;">
            ${escapeHtml(art.authors ? art.authors.join(", ") : "Unknown")} • ${art.publication_year}
          </div>
          <div style="font-size:0.8rem; color:var(--text-muted);">Journal: ${escapeHtml(art.journal || "Unknown")}</div>
          ${art.doi ? `<div style="font-size:0.8rem; color:var(--text-muted);">DOI: ${escapeHtml(art.doi)}</div>` : ""}
          
        </div>
      `;
    });
    html += `</div></div>`;
  }

  if (matchingParams.length > 0) {
    html += `
      <div>
        <h3 style="font-family:'Orbitron', sans-serif; font-size:1.25rem; color:var(--accent-primary); margin-bottom:12px;">Technical Parameters (${matchingParams.length})</h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:16px;">
    `;
    matchingParams.forEach((p) => {
      const article = knowledgeBase.articles.find((a) => a.article_id === p.article_id);
      const val = p.is_missing
        ? `<span style="color:var(--text-muted); font-style:italic;">This information is not available in the available articles</span>`
        : `<strong style="color:var(--accent-primary);">${escapeHtml(p.parameter_value)}</strong> ${p.parameter_unit || ""}`;
      html += `
        <div style="background:var(--bg-panel); border:1px solid var(--border); border-radius:12px; padding:16px;">
          <div style="font-size:0.8rem; text-transform:uppercase; letter-spacing:0.06em; color:var(--text-muted); font-weight:600; font-family:'Orbitron', sans-serif; margin-bottom:6px;">
            ${escapeHtml(p.parameter_name)}
          </div>
          <div style="font-size:0.95rem; color:var(--text-primary);">${val}</div>
          <div style="font-size:0.75rem; color:var(--text-muted); margin-top:6px;">
            Source: ${escapeHtml(article ? formatCitation(article.title) : "Unknown")}, Page ${p.page_number}
          </div>
        </div>
      `;
    });
    html += `</div></div>`;
  }

  if (matchingArticles.length === 0 && matchingParams.length === 0) {
    html += `
      <div style="text-align:center; padding:40px; color:var(--text-muted);">
        <div style="font-size:48px; margin-bottom:16px;">📭</div>
        <div style="font-size:1.1rem;">No technical parameters were found for this category in the 14 available articles.</div>
        <div style="font-size:0.9rem; margin-top:8px;">You can explore other categories or use the research assistant.</div>
      </div>
    `;
  }

  html += `</div>`;

  // Hide categories, show detail
  categoryGrid.style.display = "none";
  categoryGrid.insertAdjacentHTML("afterend", html);
  window.scrollTo(0, 0);

  // Add back button to return to categories
  const detailEl = categoryGrid.nextElementSibling;
  const backBtn = document.createElement("button");
  backBtn.className = "compare-btn";
  backBtn.style.marginTop = "20px";
  backBtn.textContent = "← Back to Categories";
  backBtn.addEventListener("click", () => {
    detailEl.remove();
    categoryGrid.style.display = "grid";
    window.scrollTo(0, 0);
  });
  detailEl.appendChild(backBtn);
}

/* ---------- User Articles (PDF upload, priority source) ---------- */

function setUploadStatus(msg, kind) {
  if (!userUploadStatus) return;
  userUploadStatus.textContent = msg || "";
  userUploadStatus.className = "upload-status" + (kind ? " " + kind : "");
}

function loadUserArticles() {
  try {
    const raw = localStorage.getItem(USER_ARTICLES_KEY);
    userArticles = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(userArticles)) userArticles = [];
  } catch (e) {
    userArticles = [];
  }
  renderUserArticleList();
}

function saveUserArticles() {
  try {
    localStorage.setItem(USER_ARTICLES_KEY, JSON.stringify(userArticles));
    return true;
  } catch (e) {
    setUploadStatus("Browser storage is full; the article is only available for this session. Remove an older article and try again.", "error");
    return false;
  }
}

async function parsePdfArrayBuffer(buf, name) {
  if (typeof pdfjsLib === "undefined") {
    throw new Error("PDF parser (PDF.js) could not be loaded. Check your internet connection and refresh the page.");
  }
  pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
  const pages = [];
  const maxPages = Math.min(pdf.numPages || 0, 40);
  let totalChars = 0;
  for (let i = 1; i <= maxPages; i++) {
    const page = await pdf.getPage(i);
    const tc = await page.getTextContent();
    let text = tc.items.map((it) => it.str || "").join(" ").replace(/\s+/g, " ");
    if (text.length > 20000) text = text.slice(0, 20000);
    totalChars += text.length;
    if (text.trim()) pages.push({ page: i, text });
    if (totalChars >= 400000) break;
  }
  return { name: name || "Article", totalPages: pdf.numPages || 0, pages, addedAt: Date.now() };
}

function renderUserArticleList() {
  if (!userArticleList) return;
  userArticleList.innerHTML = "";
  userArticles.forEach((art, idx) => {
    const li = document.createElement("li");
    const nameEl = document.createElement("span");
    nameEl.className = "ua-name";
    nameEl.textContent = formatCitation(art.name);
    nameEl.title = formatCitation(art.name);
    const meta = document.createElement("span");
    meta.className = "ua-meta";
    meta.textContent = `${(art.pages || []).length} pages of text · ${art.totalPages || "?"} pages`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ua-remove";
    btn.textContent = "Remove";
    btn.addEventListener("click", () => {
      userArticles.splice(idx, 1);
      saveUserArticles();
      renderUserArticleList();
      setUploadStatus("Article removed.", "ok");
    });
    li.append(nameEl, meta, btn);
    userArticleList.appendChild(li);
  });
}

function bindUserUpload() {
  if (!userPdfInput) return;
  userPdfInput.addEventListener("change", async () => {
    const files = [...(userPdfInput.files || [])];
    userPdfInput.value = "";
    for (const file of files) {
      if (!/\.pdf$/i.test(file.name) && file.type !== "application/pdf") {
        setUploadStatus(`"${file.name}" is not a PDF file; skipped.`, "error");
        continue;
      }
      setUploadStatus(`Processing: ${file.name} …`);
      try {
        const buf = await file.arrayBuffer();
        const art = await parsePdfArrayBuffer(buf, file.name);
        if (!art.pages.length) {
          setUploadStatus(`No text could be extracted from "${file.name}" (it may be a scanned PDF); no information was fabricated.`, "error");
          continue;
        }
        if (userArticles.some((a) => a.name === art.name)) {
          setUploadStatus(`"${file.name}" is already added and was not added again.`, "error");
          continue;
        }
        userArticles.push(art);
        saveUserArticles();
        renderUserArticleList();
        setUploadStatus(`Added (priority source): ${art.name} — ${art.pages.length} pages of text indexed. It is now shown at the top of your searches.`, "ok");
      } catch (e) {
        console.error(e);
        setUploadStatus(`"${file.name}" could not be processed: ${e.message}`, "error");
      }
    }
  });
}

function searchUserArticles(tokens) {
  if (!tokens.length || !userArticles.length) return [];
  const out = [];
  userArticles.forEach((art) => {
    (art.pages || []).forEach((pg) => {
      const folded = normalizeText(pg.text);
      let score = 0;
      tokens.forEach((t) => { if (folded.includes(t)) score += 3; });
      if (score === 0) return;
      const firstTok = tokens.find((t) => folded.includes(t));
      const idx = firstTok ? folded.indexOf(firstTok) : 0;
      const start = Math.max(0, idx - 90);
      const snippet = "…" + pg.text.slice(start, idx + 170).trim() + "…";
      out.push({
        type: "user_article",
        score: 100 + score,
        data: { name: art.name, totalPages: art.totalPages, page: pg.page, snippet },
      });
    });
  });
  out.sort((a, b) => b.score - a.score);
  return out.slice(0, 5);
}

/* ---------- Natural Language Search ---------- */

function tokenize(text) {
  const folded = normalizeText(text).replace(/[.,!?;:()\[\]"'’“”]/g, " ");
  const base = folded.split(/\s+/).filter((t) => t.length > 2);
  return expandSearchTokens(base);
}

/* ---------- AI Assistant Intent Engine (trained with Data Bank + content library) ---------- */

function aiSpecLines(motorId) {
  const def = MOTOR_CONTENT[motorId];
  if (!def || !knowledgeBase) return "";
  const rows = (def.paramIds || [])
    .map((id) => knowledgeBase.technical_parameters.find((p) => p.param_id === id))
    .filter(Boolean)
    .slice(0, 4);
  if (!rows.length) return "";
  return (
    "<p><strong>Key data:</strong> " +
    rows
      .map((p) => {
        let v = String(p.parameter_value);
        if (v === "true") v = "Yes";
        else if (v === "false") v = "No";
        const u = p.parameter_unit && p.parameter_unit !== "None" ? " " + p.parameter_unit : "";
        return escapeHtml(String(p.parameter_name).replace(/_/g, " ")) + ": " + escapeHtml(v + u);
      })
      .join(" · ") +
    "</p>"
  );
}

function aiIntentAnswer(query, tokens) {
  if (typeof MOTOR_CONTENT === "undefined" || typeof MOTOR_ORDER === "undefined") return null;
  const q = normalizeText(query);
  const mentioned = MOTOR_ORDER.filter((id) =>
    (MOTOR_CONTENT[id].aliases || []).some((a) => matchesAlias(q, a))
  );
  const isCompare = /(difference|differ|compare|comparison|vs\.?|versus|which is better|better than|between)/.test(q) && mentioned.length >= 2;
  const jointId = Object.keys(JOINT_ALIASES).find((jid) =>
    (JOINT_ALIASES[jid] || []).some((a) => matchesAlias(q, a))
  );
  const wantsExplain = /(what is|what are|what does|how does|how do|explain|describe|tell me about|advantage|disadvantage|pros and cons)/.test(q);
  const JOINT_NAMES = {
    hip: "Hip", knee: "Knee", ankle: "Ankle", shoulder: "Shoulder", elbow: "Elbow",
    wrist: "Wrist", waist: "Waist", neck: "Neck", hand: "Hand", fingers: "Fingers",
  };

  if (isCompare) {
    const a = mentioned[0], b = mentioned[1];
    const ma = MOTOR_CONTENT[a], mb = MOTOR_CONTENT[b];
    const block = (m) =>
      `<p><strong>${escapeHtml(m.title)}</strong> — ${escapeHtml(m.tagline)}<br><strong>Strengths:</strong> ${escapeHtml(m.pros.join(", "))}.<br><strong>Caution:</strong> ${escapeHtml(m.cons.join("; "))}.</p>`;
    return {
      type: "ai", score: 90,
      data: {
        title: `Difference between ${ma.title} and ${mb.title}`,
        html: block(ma) + block(mb) +
          `<p>You can inspect both in <a href="index.html#motor=${a}">3D detail</a> and score them for your scenario using the <a href="selection.html">Joint Selection</a> tool.</p>`,
      },
    };
  }

  if (jointId && mentioned.length === 0) {
    const suitable = MOTOR_ORDER.filter((id) => (MOTOR_CONTENT[id].joints || []).includes(jointId));
    if (suitable.length) {
      const jn = JOINT_NAMES[jointId] || jointId;
      return {
        type: "ai", score: 90,
        data: {
          title: `Motors for the ${jn} joint`,
          html:
            `<p>Motor types commonly preferred for the ${escapeHtml(jn)} joint:</p>` +
            suitable.map((id) => {
              const m = MOTOR_CONTENT[id];
              return `<p>• <strong>${escapeHtml(m.title)}</strong> — ${escapeHtml(m.tagline)} <a href="index.html#motor=${id}">View in 3D</a></p>`;
            }).join("") +
            `<p>For score-based selection, you can use the <a href="selection.html">Joint Selection</a> tool.</p>`,
        },
      };
    }
  }

  if (mentioned.length >= 1 && (wantsExplain || mentioned.length === 1)) {
    const m = MOTOR_CONTENT[mentioned[0]];
    return {
      type: "ai", score: 90,
      data: {
        title: `What is ${m.title}?`,
        html:
          m.longDesc.map((p) => `<p>${escapeHtml(p)}</p>`).join("") +
          `<p><strong>How does it work?</strong> ${escapeHtml(m.howItWorks.join(" "))}</p>` +
          aiSpecLines(mentioned[0]) +
          `<p><a href="index.html#motor=${mentioned[0]}">🎯 Open its 3D model and details</a></p>`,
      },
    };
  }

  if (/(which motor|what motor|recommend|suggest|suitable motor|motor selection|which actuator|best motor|choose.*motor|pick.*motor)/.test(q)) {
    let rec;
    if (/(precis|accuracy|accurate|backlash|position|exact)/.test(q)) rec = ["harmonic-drive", "frameless-bldc"];
    else if (/(fast|speed|sprint|run|jump|dynamic|agile|quick)/.test(q)) rec = ["quasi-direct-drive", "torque-motor"];
    else if (/(heavy|high torque|strong|power|durab|payload|carry|lift)/.test(q)) rec = ["planetary", "cycloidal", "quasi-direct-drive"];
    else rec = ["frameless-bldc", "pmsm", "quasi-direct-drive"];
    return {
      type: "ai", score: 90,
      data: {
        title: "Motors that may suit you",
        html:
          `<p>Based on your request, these types stand out:</p>` +
          rec.map((id) => {
            const m = MOTOR_CONTENT[id];
            return `<p>• <strong>${escapeHtml(m.title)}</strong> — ${escapeHtml(m.tagline)} <a href="index.html#motor=${id}">View</a></p>`;
          }).join("") +
          `<p>For a definitive choice, try the <a href="selection.html">Joint Selection</a> tool with your joint parameters.</p>`,
      },
    };
  }

  return null;
}

function searchKnowledgeBase(query) {
  if (!knowledgeBase) return [];
  const tokens = tokenize(query);
  if (tokens.length === 0) return [];

  const results = [];
  const aiAnswer = aiIntentAnswer(query, tokens);

  // Search technical parameters
  knowledgeBase.technical_parameters.forEach((p) => {
    let score = 0;
    const matchedFields = [];

    const paramName = normalizeText(p.parameter_name);
    const paramValue = normalizeText(p.parameter_value || "");
    const section = normalizeText(p.section || "");

    tokens.forEach((tok) => {
      if (paramName.includes(tok)) { score += 3; matchedFields.push("parameter_name"); }
      if (paramValue.includes(tok)) { score += 2; matchedFields.push("parameter_value"); }
      if (section.includes(tok)) { score += 1; matchedFields.push("section"); }
    });

    if (score > 0) {
      const article = knowledgeBase.articles.find((a) => a.article_id === p.article_id);
      results.push({
        type: "parameter",
        score,
        data: p,
        article,
        matchedFields: [...new Set(matchedFields)],
      });
    }
  });

  // Sort by score descending
  results.sort((a, b) => b.score - a.score);

  // Missing information case: if the query is about parameters intentionally left
  // empty in the knowledge base, state this clearly (values are not fabricated).
  const MISSING_TERMS = ["nominal", "rpm", "density", "weight", "size", "dimensions", "thermal", "cooling", "cycloidal", "temperature"];
  const missingNote = knowledgeBase.missing_parameters_note || [];
  const foldedNote = normalizeText(missingNote.join(" "));
  const asksMissing = tokens.some((t) => MISSING_TERMS.includes(t));
  if (asksMissing && foldedNote) {
    results.push({ type: "missing", score: 0.5, data: { note: missingNote } });
  }

  // User documents are the priority source and are always shown at the top.
  const userResults = searchUserArticles(tokens);
  const aiResults = aiAnswer ? [aiAnswer] : [];
  return [...userResults, ...aiResults, ...results].slice(0, 10);
}

function renderSearchResults(results, query) {
  researchResults.innerHTML = "";

  if (results.length === 0) {
    const noteLines = (knowledgeBase && knowledgeBase.missing_parameters_note) || [];
    const noteText = noteLines[1] || noteLines[0] || "";
    researchResults.innerHTML = `
      <div class="missing-info">
        <strong>No results found.</strong><br>
        No information about "${escapeHtml(query)}" was found in the Data Bank data.<br>
        ${noteText ? `<span style="opacity:.85;">${escapeHtml(noteText)}</span>` : ""}
      </div>
    `;
    return;
  }

  results.forEach((r) => {
    const el = document.createElement("div");
    el.className = "result-card";
    if (r.type === "ai") el.classList.add("ai-card");

    if (r.type === "ai") {
      el.innerHTML = `
        <div class="result-title">🤖 ${escapeHtml(r.data.title)}<span class="priority-badge">AI Assistant</span></div>
        <div class="result-content ai-answer">${r.data.html}</div>
      `;
    } else if (r.type === "parameter") {
      const p = r.data;
      const val = p.is_missing
        ? `<span style="color:var(--text-muted); font-style:italic;">This information is not available in the available articles</span>`
        : `<strong style="color:var(--accent-primary);">${escapeHtml(p.parameter_value)}</strong> ${p.parameter_unit || ""}`;
      el.innerHTML = `
        <div class="result-title">${escapeHtml(p.parameter_name)}</div>
        <div class="result-content">
          <strong>Value:</strong> ${val}<br>
          <strong>Section:</strong> ${escapeHtml(p.section || "Not specified")}<br>
          ${p.table_number ? `<strong>Table:</strong> ${escapeHtml(p.table_number)}<br>` : ""}
          ${p.figure_number ? `<strong>Figure:</strong> ${escapeHtml(p.figure_number)}<br>` : ""}
        </div>
        <div class="result-source">
          <div class="source-item"><strong>Data source:</strong> Data Bank</div>
          <div class="source-item"><strong>Author:</strong> ${escapeHtml(r.article && r.article.authors ? r.article.authors.join(", ") : "Unknown")}</div>
          <div class="source-item"><strong>Year:</strong> ${escapeHtml(r.article ? r.article.publication_year : "Unknown")}</div>
          <div class="source-item"><strong>Page:</strong> ${escapeHtml(p.page_number)}</div>
          <div class="source-item"><strong>Source Type:</strong> ${escapeHtml(p.source_type)}</div>
        </div>
      `;
    } else if (r.type === "user_article") {
      const d = r.data;
      el.innerHTML = `
        <div class="result-title">${escapeHtml(formatCitation(d.name))}<span class="priority-badge">Your Own Article · Priority Source</span></div>
        <div class="result-content"><strong>Relevant page:</strong> ${escapeHtml(d.page)} / ${escapeHtml(d.totalPages || "?")}<br>${escapeHtml(d.snippet)}</div>
        <div class="result-source">
          <div class="source-item"><strong>Page:</strong> ${escapeHtml(d.page)}</div>
          <div class="source-item"><strong>Source Type:</strong> User article (indexed on this device)</div>
        </div>
      `;
    } else if (r.type === "missing") {
      const lines = (r.data && r.data.note) || [];
      el.innerHTML = `
        <div class="result-title">⚠️ This information is not available in the available articles</div>
        <div class="result-content">${lines.map((ln) => escapeHtml(ln)).join("<br>")}</div>
      `;
    }

    researchResults.appendChild(el);
  });
}

function runAssistantQuery(query) {
  const q = (query || "").trim();
  if (!q) return;
  showSection("assistantSection");
  researchQuery.value = q;
  renderSearchResults(searchKnowledgeBase(q), q);
}

researchSearchBtn.addEventListener("click", () => {
  runAssistantQuery(researchQuery.value);
});

researchQuery.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    runAssistantQuery(researchQuery.value);
  }
});

// Hint click handlers
document.querySelectorAll(".search-hints li").forEach((li) => {
  li.addEventListener("click", () => {
    runAssistantQuery(li.textContent);
    assistantSection.scrollIntoView({ behavior: "smooth" });
  });
});

/* ---------- Technical Comparison ---------- */

function renderComparisonMultiSelect() {
  comparisonMultiSelect.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const chip = document.createElement("div");
    chip.className = "option-chip";
    chip.textContent = cat.name;
    chip.dataset.id = cat.id;
    chip.addEventListener("click", () => {
      if (selectedComparisonOptions.has(cat.id)) {
        selectedComparisonOptions.delete(cat.id);
        chip.classList.remove("selected");
      } else {
        selectedComparisonOptions.add(cat.id);
        chip.classList.add("selected");
      }
      compareBtn.disabled = selectedComparisonOptions.size < 2;
    });
    comparisonMultiSelect.appendChild(chip);
  });
}

function renderComparisonTable() {
  if (selectedComparisonOptions.size < 2) {
    comparisonTable.innerHTML = `
      <div style="text-align:center; padding:40px; color:var(--text-muted);">
        Please select at least 2 categories to compare.
      </div>
    `;
    return;
  }

  const selectedCats = CATEGORIES.filter((c) => selectedComparisonOptions.has(c.id));

  // Category -> keyword mapping (article title/topics + parameter name/section)
  const COMPARE_TERMS = {
    "humanoid-actuators": ["actuator"],
    bldc: ["bldc", "brushless", "frameless"],
    pmsm: ["pmsm", "permanent magnet", "synchronous"],
    "frameless-torque": ["frameless", "torque motor"],
    "direct-drive": ["direct drive"],
    "quasi-direct-drive": ["quasi", "qdd"],
    "harmonic-drive": ["harmonic"],
    cycloidal: ["cycloidal"],
    "planetary-gear": ["planetary"],
    "integrated-servo": ["servo", "integrated"],
    "series-elastic": ["series elastic"],
    "linear-actuators": ["linear"],
  };

  const paramsByCat = {};
  selectedCats.forEach((cat) => {
    const terms = (COMPARE_TERMS[cat.id] || [cat.id.replace(/-/g, " ")]).map((t) => normalizeText(t));
    paramsByCat[cat.id] = knowledgeBase.technical_parameters.filter((p) => {
      const article = knowledgeBase.articles.find((a) => a.article_id === p.article_id);
      if (!article) return false;
      const text = normalizeText(article.title + " " + (article.topics || []).join(" ") + " " + p.parameter_name + " " + (p.section || ""));
      return terms.some((kw) => text.includes(kw));
    });
  });

  const paramNames = [...new Set([].concat(...selectedCats.map((c) => paramsByCat[c.id].map((p) => p.parameter_name))))];

  // Build table
  let html = `
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Technical Parameter</th>
          ${selectedCats.map((c) => `<th style="color:${c.color};">${escapeHtml(c.name)}</th>`).join("")}
        </tr>
      </thead>
      <tbody>
  `;

  if (!paramNames.length) {
    html += `<tr><td colspan="${selectedCats.length + 1}">No matching technical parameter information was found in the knowledge base for the selected categories. Missing information has not been fabricated.</td></tr>`;
  }

  paramNames.forEach((paramName) => {
    html += `<tr>`;
    html += `<td style="font-weight:600; color:var(--text-primary);">${escapeHtml(paramName)}</td>`;
    selectedCats.forEach((cat) => {
      const p = paramsByCat[cat.id].find((x) => x.parameter_name === paramName);
      if (!p || p.is_missing || p.parameter_value == null || p.parameter_value === "") {
        html += `<td><span class="param-missing">No data</span></td>`;
      } else {
        const art = knowledgeBase.articles.find((a) => a.article_id === p.article_id);
        const tip = (art ? formatCitation(art.title) : "Unknown") + " · Page " + p.page_number;
        html += `<td title="${escapeHtml(tip)}"><span class="param-accent">${escapeHtml(p.parameter_value)}</span> ${escapeHtml(p.parameter_unit || "")}</td>`;
      }
    });
    html += `</tr>`;
  });

  html += `</tbody></table>`;

  // Add note about missing data
  html += `
    <div style="margin-top:16px; padding:16px; background:rgba(245, 158, 11, 0.08); border:1px dashed var(--accent-warning, #f59e0b); border-radius:var(--radius); color:var(--accent-warning, #f59e0b); font-size:0.9rem;">
      <strong>Note:</strong> Missing parameters ("No data") are information not found in the 14 available articles. They have not been fabricated.
    </div>
  `;

  comparisonTable.innerHTML = html;
}

compareBtn.addEventListener("click", renderComparisonTable);

/* ---------- Report Generation ---------- */

function generateReportContent() {
  const title = reportTitle.value.trim() || "Humanoid Robot Motors Research Report";
  const date = new Date().toLocaleDateString("en-US");

  let html = `
    <div class="report-print">
      <h1 style="font-family:'Orbitron', sans-serif; font-size:2rem; color:var(--accent-primary); margin-bottom:8px; border-bottom:2px solid var(--border); padding-bottom:12px;">
        ${escapeHtml(title)}
      </h1>
      <div style="color:var(--text-muted); font-size:0.9rem; margin-bottom:24px;">
        Date: ${date} &nbsp;|&nbsp; Source: MOTORVERSE Humanoid Robot Motors Knowledge Base (Stage 3) &nbsp;|&nbsp; 14 Scientific Articles
      </div>

      <h2 style="font-family:'Orbitron', sans-serif; font-size:1.4rem; color:var(--text-primary); margin-top:24px; margin-bottom:12px;">1. Source Articles</h2>
      <table style="width:100%; border-collapse:collapse; margin-bottom:24px; font-size:0.85rem;">
        <thead>
          <tr style="background:var(--bg-panel); border-bottom:1px solid var(--border);">
            <th style="text-align:left; padding:8px; color:var(--text-secondary);">Article Title</th>
            <th style="text-align:left; padding:8px; color:var(--text-secondary);">Author</th>
            <th style="text-align:left; padding:8px; color:var(--text-secondary);">Year</th>
            <th style="text-align:left; padding:8px; color:var(--text-secondary);">Journal</th>
          </tr>
        </thead>
        <tbody>
  `;

  knowledgeBase.articles.forEach((a) => {
    html += `
      <tr style="border-bottom:1px solid var(--border);">
        <td style="padding:8px; color:var(--text-primary);">${escapeHtml(formatCitation(a.title))}</td>
        <td style="padding:8px; color:var(--text-secondary);">${escapeHtml(a.authors ? a.authors.join(", ") : "Unknown")}</td>
        <td style="padding:8px; color:var(--text-secondary);">${escapeHtml(a.publication_year)}</td>
        <td style="padding:8px; color:var(--text-secondary);">${escapeHtml(a.journal || "Unknown")}</td>
      </tr>
    `;
  });

  html += `</tbody></table>`;

  html += `
      <h2 style="font-family:'Orbitron', sans-serif; font-size:1.4rem; color:var(--text-primary); margin-top:24px; margin-bottom:12px;">2. Extracted Technical Parameters</h2>
      <table style="width:100%; border-collapse:collapse; margin-bottom:24px; font-size:0.85rem;">
        <thead>
          <tr style="background:var(--bg-panel); border-bottom:1px solid var(--border);">
            <th style="text-align:left; padding:8px; color:var(--text-secondary);">Parameter</th>
            <th style="text-align:left; padding:8px; color:var(--text-secondary);">Value</th>
            <th style="text-align:left; padding:8px; color:var(--text-secondary);">Unit</th>
            <th style="text-align:left; padding:8px; color:var(--text-secondary);">Source Article</th>
            <th style="text-align:left; padding:8px; color:var(--text-secondary);">Page</th>
            <th style="text-align:left; padding:8px; color:var(--text-secondary);">Status</th>
          </tr>
        </thead>
        <tbody>
  `;

  knowledgeBase.technical_parameters.forEach((p) => {
    const article = knowledgeBase.articles.find((a) => a.article_id === p.article_id);
    const status = p.is_missing
      ? `<span style="color:var(--text-muted); font-style:italic;">Not Found</span>`
      : `<span style="color:var(--accent-success, #10b981); font-weight:600;">Available</span>`;
    const val = p.is_missing
      ? `<span style="color:var(--text-muted); font-style:italic;">This information is not available in the available articles</span>`
      : `<strong style="color:var(--text-primary);">${escapeHtml(p.parameter_value)}</strong>`;
    html += `
      <tr style="border-bottom:1px solid var(--border);">
        <td style="padding:8px; color:var(--text-secondary); font-size:0.8rem;">${escapeHtml(p.parameter_name)}</td>
        <td style="padding:8px; color:var(--text-primary); font-size:0.8rem;">${val} ${escapeHtml(p.parameter_unit || "")}</td>
        <td style="padding:8px; color:var(--text-secondary); font-size:0.8rem;">${escapeHtml(p.parameter_unit || "-")}</td>
        <td style="padding:8px; color:var(--text-secondary); font-size:0.8rem;">${escapeHtml(article ? formatCitation(article.title) : "Unknown")}</td>
        <td style="padding:8px; color:var(--text-secondary); font-size:0.8rem;">${escapeHtml(p.page_number)}</td>
        <td style="padding:8px; color:var(--text-secondary); font-size:0.8rem;">${status}</td>
      </tr>
    `;
  });

  html += `</tbody></table>`;

  html += `
      <div style="margin-top:24px; padding:16px; background:rgba(245, 158, 11, 0.08); border:1px dashed var(--accent-warning, #f59e0b); border-radius:var(--radius); color:var(--accent-warning, #f59e0b); font-size:0.85rem;">
        <strong>Important Note:</strong> This report was prepared solely from the persistent knowledge base generated in MOTORVERSE Stage 3 (14 scientific articles).
        Technical values not found in the articles have not been fabricated. For actual motor selection, verification with manufacturer catalogs is essential.
      </div>
    </div>
  `;

  return html;
}

function renderReport() {
  reportContent.innerHTML = generateReportContent();
}

reportTitle.addEventListener("input", renderReport);

/* ---------- Export Functions ---------- */

exportPdf.addEventListener("click", () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const html = reportContent.innerHTML;

  // Simple text-based PDF (jsPDF doesn't render HTML directly without html2canvas)
  // We'll extract text content for PDF
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;
  const textContent = tempDiv.innerText || tempDiv.textContent || "";

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  const lines = doc.splitTextToSize(textContent, 180);
  doc.text(lines, 20, 20);
  doc.save("Motorverse_Research_Report.pdf");
});

exportExcel.addEventListener("click", () => {
  const wb = XLSX.utils.book_new();

  // Articles sheet
  const articlesData = knowledgeBase.articles.map((a) => ({
    "Article Title": formatCitation(a.title),
    "Author": a.authors ? a.authors.join(", ") : "Unknown",
    "Year": a.publication_year,
    "Journal": a.journal || "Unknown",
    "DOI": a.doi || "-",
    "Robot": a.robot || "-",
  }));
  const ws1 = XLSX.utils.json_to_sheet(articlesData);
  XLSX.utils.book_append_sheet(wb, ws1, "Articles");

  // Parameters sheet
  const paramsData = knowledgeBase.technical_parameters.map((p) => {
    const article = knowledgeBase.articles.find((a) => a.article_id === p.article_id);
    return {
      "Parameter": p.parameter_name,
      "Value": p.is_missing ? "This information is not available in the available articles" : p.parameter_value,
      "Unit": p.parameter_unit || "-",
      "Source Article": article ? formatCitation(article.title) : "Unknown",
      "Page": p.page_number,
      "Source Type": p.source_type,
      "Status": p.is_missing ? "Not Found" : "Available",
    };
  });
  const ws2 = XLSX.utils.json_to_sheet(paramsData);
  XLSX.utils.book_append_sheet(wb, ws2, "Technical Parameters");

  XLSX.writeFile(wb, "Motorverse_Technical_Parameters.xlsx");
});

exportDocx.addEventListener("click", () => {
  const html = `<html><head><meta charset="UTF-8"><style>
    body { font-family: 'Inter', sans-serif; color: #333; line-height: 1.6; padding: 40px; }
    h1, h2 { font-family: 'Orbitron', sans-serif; color: #00d4ff; }
    table { border-collapse: collapse; width: 100%; margin: 20px 0; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; font-size: 12px; }
    th { background: #f4f4f4; }
  </style></head><body>${reportContent.innerHTML}</body></html>`;
  const blob = new Blob([html], { type: "application/msword" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Motorverse_Research_Report.docx";
  a.click();
  URL.revokeObjectURL(url);
});

exportPrint.addEventListener("click", () => {
  window.print();
});

/* ---------- Navigation ---------- */

researchBackBtn.addEventListener("click", () => {
  if (window.history.length > 1 && document.referrer) window.history.back();
  else window.location.href = "index.html";
});

researchHomeBtn.addEventListener("click", () => {
  // Navigate to main app home - in a real setup this would redirect to index.html
  window.location.href = "index.html";
});

function appNavigateHome() {
  window.location.href = "index.html";
}

/* ---------- Section Toggling ---------- */

function showSection(sectionId) {
  [categorySection, assistantSection, comparisonSection, reportSection].forEach((s) => {
    s.classList.add("hidden");
  });
  document.getElementById(sectionId).classList.remove("hidden");
  if (researchTabs) {
    researchTabs.querySelectorAll(".research-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.section === sectionId);
    });
  }
  window.scrollTo(0, 0);
}

/* ---------- Tab and Quick Search Bindings ---------- */
if (researchTabs) {
  researchTabs.addEventListener("click", (e) => {
    const tab = e.target.closest(".research-tab");
    if (!tab) return;
    showSection(tab.dataset.section);
  });
}

if (researchQuickForm) {
  researchQuickForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = researchQuickInput.value.trim();
    if (!q) return;
    runAssistantQuery(q);
    researchQuickInput.value = "";
  });
}

// Category click also shows detail inline (handled in showCategoryDetail)
// But we need to handle initial category view - already rendered by init()

/* ---------- Start ---------- */

init();
