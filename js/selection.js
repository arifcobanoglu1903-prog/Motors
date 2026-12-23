/* ============================================================
   MOTORVERSE — Humanoid Joint Motor Selection
   Stage 5 Module
   USES: knowledge_base/technical_knowledge_base.json (Stage 3 output)
   Does not reopen PDF files or re-analyze them.
   ============================================================ */

const KB_URL = "knowledge_base/technical_knowledge_base.json";

const GRAVITY = 9.81; // m/s^2

/* ---------- Helpers ---------- */

function formatCitation(str) {
  return String(str == null ? "" : str).replace(/\bve ark\./gi, "et al.");
}

/* ---------- Joint Groups ---------- */

const JOINTS = [
  {
    id: "hip",
    name: "Hip Joint",
    icon: "🦵",
    color: "#00d4ff",
    desc: "Connection between the upper and lower leg; high torque, wide range of motion, heavy body load.",
    typicalUse: "Walking, running, standing upright"
  },
  {
    id: "knee",
    name: "Knee Joint",
    icon: "🦿",
    color: "#7c3aed",
    desc: "Leg lifting and landing motion; cyclic load, torque variability.",
    typicalUse: "Leg flexion, walking"
  },
  {
    id: "ankle",
    name: "Ankle Joint",
    icon: "🦶",
    color: "#10b981",
    desc: "Ground contact and balance; precise torque control, moment stabilization.",
    typicalUse: "Balance, toe push-off"
  },
  {
    id: "shoulder",
    name: "Shoulder Joint",
    icon: "💪",
    color: "#f59e0b",
    desc: "Joint with the widest range of motion in the arm; multi-axis, high torque.",
    typicalUse: "Arm lifting, object grasping"
  },
  {
    id: "elbow",
    name: "Elbow Joint",
    icon: "🦾",
    color: "#00d4ff",
    desc: "Arm lifting and bending motion; medium torque, precise positioning.",
    typicalUse: "Arm bending, extension"
  },
  {
    id: "wrist",
    name: "Wrist Joint",
    icon: "🤚",
    color: "#7c3aed",
    desc: "Hand rotation and flex/extend motions; low torque, high precision.",
    typicalUse: "Hand rotation, precise manipulation"
  },
  {
    id: "waist",
    name: "Waist Joint",
    icon: "🏋️",
    color: "#10b981",
    desc: "Connection between the upper and lower body; rotational motion, stability.",
    typicalUse: "Body rotation, balance"
  },
  {
    id: "neck",
    name: "Neck Joint",
    icon: "🦒",
    color: "#f59e0b",
    desc: "Head movements; low torque, high precision, wide angular range.",
    typicalUse: "Head rotation, tilting"
  },
  {
    id: "hand",
    name: "Hand Joint",
    icon: "🖐️",
    color: "#10b981",
    desc: "Hand grasping and manipulation; low torque, high precision across planes.",
    typicalUse: "Grasping, holding"
  },
  {
    id: "fingers",
    name: "Fingers",
    icon: "☝️",
    color: "#f59e0b",
    desc: "Finger flexion/extension; very low torque, very high precision.",
    typicalUse: "Finger movement, precise touch"
  },
];

/* ---------- State ---------- */

let knowledgeBase = null;
let selectedJoint = null;
let userParams = null;

/* ---------- DOM ---------- */

const jointGrid = document.getElementById("jointGrid");
const jointGroupSection = document.getElementById("jointGroupSection");
const parameterSection = document.getElementById("parameterSection");
const resultSection = document.getElementById("resultSection");

const paramTitle = document.getElementById("paramTitle");
const paramDesc = document.getElementById("paramDesc");
const paramForm = document.getElementById("paramForm");

const resultTitle = document.getElementById("resultTitle");
const resultDesc = document.getElementById("resultDesc");
const motorGrid = document.getElementById("motorGrid");

const selBackBtn = document.getElementById("selBackBtn");
const selHomeBtn = document.getElementById("selHomeBtn");
const paramBackBtn = document.getElementById("paramBackBtn");
const resultBackBtn = document.getElementById("resultBackBtn");
const resultNewBtn = document.getElementById("resultNewBtn");

/* ---------- Initialization ---------- */

async function init() {
  try {
    const response = await fetch(KB_URL);
    if (!response.ok) throw new Error("Knowledge base could not be loaded");
    knowledgeBase = await response.json();
    renderJoints();
  } catch (error) {
    console.error(error);
    jointGrid.innerHTML = `
      <div style="text-align:center; padding:60px; color:var(--text-muted);">
        <div style="font-size:48px; margin-bottom:16px;">⚠️</div>
        <div><strong>Error:</strong> Knowledge base could not be loaded.</div>
        <div style="font-size:0.9rem; margin-top:8px;">Check the knowledge_base/technical_knowledge_base.json file.</div>
      </div>
    `;
  }
}

/* ---------- Joint Rendering ---------- */

function renderJoints() {
  jointGrid.innerHTML = "";
  JOINTS.forEach((joint) => {
    const card = document.createElement("div");
    card.className = "joint-card";
    card.innerHTML = `
      <img class="joint-img" src="${typeof mvJointImg === "function" ? mvJointImg(joint.id) : ""}" onerror="this.onerror=null;this.src='assets/images/components/generic.svg'" alt="${escapeHtml(joint.name)}" loading="lazy" />
      <div class="joint-overlay">
        <span class="joint-tag">${escapeHtml(joint.typicalUse)}</span>
        <h2 class="joint-title">${escapeHtml(joint.name)}</h2>
        <p class="joint-desc">${escapeHtml(joint.desc)}</p>
      </div>
      <div class="joint-footer">
        <span class="click-hint">Enter Parameters</span>
        <div class="card-arrow">→</div>
      </div>
    `;
    card.addEventListener("click", () => selectJoint(joint));
    jointGrid.appendChild(card);
  });
}

function selectJoint(joint) {
  selectedJoint = joint;
  paramTitle.textContent = `${escapeHtml(joint.name)} — Enter Parameters`;
  paramDesc.textContent = `${escapeHtml(joint.desc)} Motor evaluation parameters for ${escapeHtml(joint.typicalUse)}.`;
  jointGroupSection.classList.add("hidden");
  parameterSection.classList.remove("hidden");
  window.scrollTo(0, 0);
}

/* ---------- Parameter Form ---------- */

paramForm.addEventListener("submit", (e) => {
  e.preventDefault();
  userParams = {
    robotMass: parseFloat(document.getElementById("inputRobotMass").value),
    jointMass: parseFloat(document.getElementById("inputJointMass").value),
    segmentMass: parseFloat(document.getElementById("inputSegmentMass").value),
    massDistribution: parseFloat(document.getElementById("inputMassDistribution").value),
    rangeDeg: parseFloat(document.getElementById("inputRange").value),
    angularVel: parseFloat(document.getElementById("inputAngularVel").value),
    angularAcc: parseFloat(document.getElementById("inputAngularAcc").value),
    contTorque: parseFloat(document.getElementById("inputContTorque").value),
    maxTorque: parseFloat(document.getElementById("inputMaxTorque").value),
    opTimeMin: parseFloat(document.getElementById("inputOpTime").value),
  };
  evaluateMotors();
});

paramBackBtn.addEventListener("click", () => {
  parameterSection.classList.add("hidden");
  jointGroupSection.classList.remove("hidden");
  window.scrollTo(0, 0);
});

/* ---------- Motor Evaluation ---------- */

function evaluateMotors() {
  if (!knowledgeBase || !selectedJoint || !userParams) return;

  // Get all technical parameters that are motors/actuators
  const allParams = knowledgeBase.technical_parameters;

  // We'll look at articles to find motor specifications
  // Build a map of motor models from articles that have actuator specs
  const motorCandidates = [];

  knowledgeBase.articles.forEach((article) => {
    // Check if article has actuator_types or robot_specs with motor info
    if (article.actuator_types) {
      article.actuator_types.forEach((act) => {
        motorCandidates.push({
          id: `${article.filename}_${act.model}`,
          name: act.model,
          article: article,
          type: "actuator_type",
          peakTorque: act.peak_torque_Nm,
          sustainedTorque: act.sustained_torque_Nm,
          mass: act.mass_g / 1000, // kg
          maxSpeed: act.max_speed_rad_s_48V,
          maxPower: act.max_power_W,
          rotorInertia: act.rotor_inertia_kgm2,
          gearRatio: act.gear_ratio,
          hollowShaft: act.hollow_shaft,
          sourceType: "manufacturer",
          sourcePage: "Table 2 / Berkeley Humanoid (2024)",
        });
      });
    }

    // Check servo types (Dbot)
    if (article.servo_types) {
      article.servo_types.forEach((sv) => {
        motorCandidates.push({
          id: `${article.filename}_${sv.id}`,
          name: `Servo ${sv.id}`,
          article: article,
          type: "servo_type",
          peakTorque: sv.torque_kgcm * 0.0980665, // kgcm to Nm approx
          sustainedTorque: null,
          mass: null,
          maxSpeed: null,
          maxPower: null,
          sourceType: "manufacturer",
          sourcePage: "Table I / Dbot (2025)",
        });
      });
    }
  });

  // Of the technical parameters, only actual torque values are candidates:
  // non-torque parameters such as stiffness/sensors and parameter duplicates
  // of actuator_types / servo_types records are excluded (no duplicates).
  const typedKeys = new Set();
  knowledgeBase.articles.forEach((article) => {
    (article.actuator_types || []).forEach((act) => {
      if (typeof act.peak_torque_Nm === "number") {
        typedKeys.add(article.article_id + "|" + Math.round(act.peak_torque_Nm * 10) / 10);
      }
    });
    (article.servo_types || []).forEach((sv) => {
      if (typeof sv.torque_kgcm === "number") {
        typedKeys.add(article.article_id + "|" + Math.round(sv.torque_kgcm * 0.0980665 * 10) / 10);
      }
    });
  });

  allParams.forEach((p) => {
    const name = (p.parameter_name || "").toLowerCase();
    if (p.is_missing) return;
    if (!name.includes("torque")) return;
    if (/stiffness|sensor|has_|humid/.test(name)) return;
    const val = parseFloat(p.parameter_value);
    if (!isFinite(val)) return;
    const unit = (p.parameter_unit || "").toLowerCase();
    let peakTorque = null;
    if (/n·m|nm|n\.m/.test(unit)) peakTorque = val;
    else if (/kg·cm|kgcm|kg\/cm/.test(unit)) peakTorque = val * 0.0980665;
    else return; // Do not fabricate conversion for an unknown unit
    const key = p.article_id + "|" + Math.round(peakTorque * 10) / 10;
    if (typedKeys.has(key)) return; // Parameter copy of the same motor
    const article = knowledgeBase.articles.find((a) => a.article_id === p.article_id);
    if (!article) return;
    motorCandidates.push({
      id: `param_${p.param_id}`,
      name: `${article.title} — ${p.parameter_name}`,
      article: article,
      type: "technical_param",
      peakTorque,
      sustainedTorque: null,
      mass: null,
      maxSpeed: null,
      maxPower: null,
      sourceType: p.source_type,
      sourcePage: `Page ${p.page_number}`,
    });
  });

  // Evaluate each candidate against user requirements
  const evaluations = motorCandidates.map((motor) => evaluateMotor(motor, userParams));

  // Sort by suitability score descending
  evaluations.sort((a, b) => b.suitabilityScore - a.suitabilityScore);

  renderResults(evaluations);
}

function evaluateMotor(motor, params) {
  const criteria = [];

  // 1. Continuous Torque Check
  const contTorqueMet = motor.sustainedTorque
    ? motor.sustainedTorque >= params.contTorque
    : motor.peakTorque
      ? motor.peakTorque * 0.6 >= params.contTorque // Estimate: sustained ~ 60% of peak
      : null;

  criteria.push({
    name: "Continuous Torque Capability",
    met: contTorqueMet,
    required: params.contTorque,
    available: motor.sustainedTorque || motor.peakTorque || null,
    unit: "N·m",
    source: motor.sustainedTorque ? "data" : (motor.peakTorque ? "data (estimated)" : "missing"),
    sourceType: motor.sourceType,
    calc: !motor.sustainedTorque && motor.peakTorque,
  });

  // 2. Peak Torque Check
  const peakTorqueMet = motor.peakTorque
    ? motor.peakTorque >= params.maxTorque
    : null;

  criteria.push({
    name: "Peak Torque Capability",
    met: peakTorqueMet,
    required: params.maxTorque,
    available: motor.peakTorque || null,
    unit: "N·m",
    source: motor.peakTorque ? "data" : "missing",
    sourceType: motor.sourceType,
    calc: false,
  });

  // 3. Speed Check
  const speedMet = motor.maxSpeed
    ? motor.maxSpeed >= params.angularVel
    : null;

  criteria.push({
    name: "Angular Speed Capability",
    met: speedMet,
    required: params.angularVel,
    available: motor.maxSpeed || null,
    unit: "rad/s",
    source: motor.maxSpeed ? "data" : "missing",
    sourceType: motor.sourceType,
    calc: false,
  });

  // 4. Power Check
  const requiredPower = params.contTorque * params.angularVel; // P = T * w
  const powerMet = motor.maxPower
    ? motor.maxPower >= requiredPower
    : null;

  criteria.push({
    name: "Power Capability",
    met: powerMet,
    required: requiredPower,
    available: motor.maxPower || null,
    unit: "W",
    source: motor.maxPower ? "data" : "missing",
    sourceType: motor.sourceType,
    calc: true, // Required power is calculated
  });

  // 5. Torque Density Check (calculated)
  const torqueDensity = motor.mass && motor.peakTorque
    ? motor.peakTorque / motor.mass
    : null;

  criteria.push({
    name: "Torque Density",
    met: null, // No user threshold, just informational
    required: null,
    available: torqueDensity,
    unit: "N·m/kg",
    source: torqueDensity ? "calculated" : "missing",
    sourceType: "calculation",
    calc: true,
  });

  // 6. Power Density Check (calculated)
  const powerDensity = motor.mass && motor.maxPower
    ? motor.maxPower / motor.mass
    : null;

  criteria.push({
    name: "Power Density",
    met: null,
    required: null,
    available: powerDensity,
    unit: "W/kg",
    source: powerDensity ? "calculated" : "missing",
    sourceType: "calculation",
    calc: true,
  });

  // 7. Thermal / Operating Time Check (qualitative)
  // We don't have thermal data for most motors, so mark as missing
  const thermalMet = null;
  criteria.push({
    name: "Thermal Limit / Operating Time",
    met: thermalMet,
    required: params.opTimeMin,
    available: null,
    unit: "min",
    source: "missing",
    sourceType: "missing",
    calc: false,
  });

  // 8. Mass Check (motor + reducer mass consideration)
  const totalMass = motor.mass || null;
  criteria.push({
    name: "Motor and Gearbox Mass",
    met: null,
    required: null,
    available: totalMass,
    unit: "kg",
    source: totalMass ? "data" : "missing",
    sourceType: motor.sourceType,
    calc: false,
  });

  // Calculate suitability score (0-100)
  let score = 0;
  let maxScore = 0;
  const weightedCriteria = [
    { name: "Continuous Torque", weight: 25, met: contTorqueMet },
    { name: "Peak Torque", weight: 25, met: peakTorqueMet },
    { name: "Angular Speed", weight: 20, met: speedMet },
    { name: "Power", weight: 15, met: powerMet },
    { name: "Torque Density", weight: 10, met: torqueDensity ? (torqueDensity > 50 ? true : false) : null },
    { name: "Power Density", weight: 5, met: powerDensity ? (powerDensity > 200 ? true : false) : null },
  ];

  weightedCriteria.forEach((wc) => {
    maxScore += wc.weight;
    if (wc.met === true) score += wc.weight;
    else if (wc.met === null) score += wc.weight * 0.5; // Partial for informational
  });

  const suitabilityScore = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;

  // Determine suitability label
  let suitabilityLabel = "Not Evaluated";
  let suitabilityClass = "suit-none";
  if (suitabilityScore >= 75) { suitabilityLabel = "Highly Suitable"; suitabilityClass = "suit-high"; }
  else if (suitabilityScore >= 50) { suitabilityLabel = "Suitable"; suitabilityClass = "suit-medium"; }
  else if (suitabilityScore >= 25) { suitabilityLabel = "Partially Suitable"; suitabilityClass = "suit-low"; }

  return {
    motor,
    criteria,
    suitabilityScore,
    suitabilityLabel,
    suitabilityClass,
    requiredPower,
    torqueDensity,
    powerDensity,
  };
}

/* ---------- Render Results ---------- */

function renderResults(evaluations) {
  resultTitle.textContent = `${selectedJoint.name} — Motor Evaluation Results`;
  resultDesc.textContent = `${evaluations.length} motors/actuators were evaluated against your input parameters.`;

  motorGrid.innerHTML = "";

  if (evaluations.length === 0) {
    motorGrid.innerHTML = `
      <div style="text-align:center; padding:60px; color:var(--text-muted); grid-column: 1 / -1;">
        <div style="font-size:48px; margin-bottom:16px;">📭</div>
        <div>No suitable motor was found for this joint in the available knowledge base.</div>
        <div style="font-size:0.9rem; margin-top:8px;">Try again with different parameters.</div>
      </div>
    `;
  } else {
    evaluations.forEach((eval) => {
      const card = document.createElement("div");
      card.className = `motor-card`;

      const specRows = eval.criteria.map((c) => {
        const valClass = c.calc ? "calc" : (c.source === "missing" ? "missing" : "lit");
        const valText = c.available === null || c.available === undefined
          ? '<span class="spec-value missing">No data</span>'
          : `<span class="spec-value ${valClass}">${c.available.toFixed ? c.available.toFixed(2) : c.available}</span> ${c.unit || ""}`;
        const reqText = c.required !== null && c.required !== undefined
          ? `<div style="font-size:0.75rem; color:var(--text-muted);">Required: ${c.required.toFixed ? c.required.toFixed(2) : c.required} ${c.unit || ""}</div>`
          : "";
        const metIcon = c.met === true ? "✅" : (c.met === false ? "❌" : "⚠️");
        const metClass = c.met === true ? "met" : (c.met === false ? "not-met" : "");
        const sourceLabel = c.calc ? "Calculated by the application" :
          c.source === "missing" ? "Not available in the available sources" : "Data Bank data";

        return `
          <div class="spec-item">
            <div class="spec-label">${escapeHtml(c.name)} ${metIcon}</div>
            ${valText}
            ${reqText}
            <div style="font-size:0.7rem; color:var(--text-muted); margin-top:2px;">${escapeHtml(sourceLabel)}</div>
          </div>
        `;
      }).join("");

      const criteriaList = eval.criteria.map((c) => {
        const met = c.met === true;
        const notMet = c.met === false;
        const icon = met ? "✅" : (notMet ? "❌" : "⚠️");
        const cls = met ? "met" : (notMet ? "not-met" : "");
        const sourceTag = c.calc ? " (calculated)" : (c.source === "missing" ? " (no data)" : " (database)");
        return `
          <div class="criterion-item ${cls}">
            <span class="crit-icon">${icon}</span>
            <span class="crit-text">${escapeHtml(c.name)}${escapeHtml(sourceTag)}</span>
          </div>
        `;
      }).join("");

      card.innerHTML = `
        <div class="motor-header">
          <div class="motor-icon">
            <img src="${typeof mvJointImg === "function" ? mvJointImg(selectedJoint.id) : ""}" alt="${escapeHtml(selectedJoint.name)} technical diagram" loading="lazy" />
          </div>
          <div class="motor-name">${escapeHtml(eval.motor.name)}</div>
          <div class="motor-suitability ${eval.suitabilityClass}">${eval.suitabilityLabel} (${eval.suitabilityScore}%)</div>
        </div>
        <div class="motor-specs">
          ${specRows}
        </div>
        <div class="motor-criteria">
          <div class="criteria-title">Comparison Criteria</div>
          <div class="criteria-list">
            ${criteriaList}
          </div>
        </div>
        <div class="motor-footer">
          Source: ${escapeHtml(eval.motor.article ? formatCitation(eval.motor.article.title) : "Unknown")} •
          Page: ${escapeHtml(eval.motor.sourcePage || "Not specified")}
        </div>
      `;

      motorGrid.appendChild(card);
    });
  }

  parameterSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  window.scrollTo(0, 0);
}

resultBackBtn.addEventListener("click", () => {
  resultSection.classList.add("hidden");
  parameterSection.classList.remove("hidden");
  window.scrollTo(0, 0);
});

resultNewBtn.addEventListener("click", () => {
  resultSection.classList.add("hidden");
  jointGroupSection.classList.remove("hidden");
  window.scrollTo(0, 0);
});

/* ---------- Navigation ---------- */

selBackBtn.addEventListener("click", () => {
  if (window.history.length > 1 && document.referrer) window.history.back();
  else window.location.href = "index.html";
});

selHomeBtn.addEventListener("click", () => {
  window.location.href = "index.html";
});

function appNavigateHome() {
  window.location.href = "index.html";
}

/* ---------- Utilities ---------- */

function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/* ---------- Start ---------- */

init();
