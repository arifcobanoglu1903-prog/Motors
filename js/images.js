/* ============================================================
   MOTORVERSE — Image Registry (Stage 8)
   Replaces the emoji-based SVG placeholders with real
   technical illustrations (assets/images/...).
   All illustrations are schematic representations (as noted on them).
   ============================================================ */

const MV_BASE = "assets/images/";

const MV_CATEGORY_IMG = {
  "robot-motorlari": "categories/robot-motorlari.svg",
  "elektrik-motorlari": "categories/elektrik-motorlari.svg",
  "otomotiv-motorlari": "categories/otomotiv-motorlari.svg",
  "hidrolik-pnomatik": "categories/hidrolik-pnomatik.svg",
  "robot-motors-actuators": "categories/robot-motors-actuators.svg",
  "humanoid-actuators": "categories/robot-motors-actuators.svg",
};

/* Motor types, subcategories and research categories */
const MV_MOTOR_IMG = {
  // 7 main actuator families + synonyms
  "bldc": "motors/frameless-bldc.svg",
  "bldc-robot-motorlari": "motors/frameless-bldc.svg",
  "frameless-bldc": "motors/frameless-bldc.svg",
  "pmsm": "motors/pmsm.svg",
  "pmsm-robot-motorlari": "motors/pmsm.svg",
  "synchronous": "motors/pmsm.svg",
  "frameless-torque": "motors/torque-motor.svg",
  "frameless-torque-motor": "motors/torque-motor.svg",
  "torque-motor": "motors/torque-motor.svg",
  "direct-drive": "motors/quasi-direct-drive.svg",
  "quasi-direct-drive": "motors/quasi-direct-drive.svg",
  "qdd": "motors/quasi-direct-drive.svg",
  "harmonic-drive": "motors/harmonic-drive.svg",
  "harmonik-drive": "motors/harmonic-drive.svg",
  "harmonic-drive-actuator": "motors/harmonic-drive.svg",
  "cycloidal": "motors/cycloidal.svg",
  "cycloidal-drive": "motors/cycloidal.svg",
  "cycloidal-actuator": "motors/cycloidal.svg",
  "planetary": "motors/planetary.svg",
  "planetary-gear": "motors/planetary.svg",
  "planetary-gear-actuator": "motors/planetary.svg",
  "planetary-actuator": "motors/planetary.svg",

  // Subcategories
  "dc-robot-motorlari": "motors/frameless-bldc.svg",
  "step-motorlari": "motors/torque-motor.svg",
  "servo-motorlari": "components/driver.svg",
  "lineer-aktuator": "components/shaft.svg",
  "linear-actuator": "components/shaft.svg",
  "linear-actuators": "components/shaft.svg",
  "dc-motor": "motors/frameless-bldc.svg",
  "ac-induktion": "categories/elektrik-motorlari.svg",
  "internal-combustion": "categories/otomotiv-motorlari.svg",
  "hybrid": "categories/otomotiv-motorlari.svg",
  "ev-motor": "motors/pmsm.svg",
  "hydraulic-pumps": "categories/hidrolik-pnomatik.svg",
  "pneumatic-cylinders": "categories/hidrolik-pnomatik.svg",
  "integrated-servo": "components/driver.svg",
  "integrated-servo-actuator": "components/driver.svg",
  "series-elastic": "components/torque-sensor.svg",
  "series-elastic-actuator": "components/torque-sensor.svg",
  "variable-stiffness": "components/torque-sensor.svg",
  "variable-stiffness-actuator": "components/torque-sensor.svg",
  "hydraulic-actuator": "categories/hidrolik-pnomatik.svg",
  "pneumatic-actuator": "categories/hidrolik-pnomatik.svg",
};

const MV_JOINT_IMG = {
  hip: "joints/hip.svg",
  knee: "joints/knee.svg",
  ankle: "joints/ankle.svg",
  shoulder: "joints/shoulder.svg",
  elbow: "joints/elbow.svg",
  wrist: "joints/wrist.svg",
  waist: "joints/waist.svg",
  neck: "joints/neck.svg",
  hand: "joints/hand.svg",
  fingers: "joints/fingers.svg",
};

/* Technical content headings: keyword → diagram */
const MV_TECH_RULES = [
  [/overview$/, null],
  [/encoder|enkoder|step-acisi|step-resonans|hiz-kontrol/, "components/encoder.svg"],
  [/tork|torque|baslangic/, "components/torque-sensor.svg"],
  [/isil|thermal|sogutma|cooling/, "components/cooling.svg"],
  [/harmonik|harmonic/, "motors/harmonic-drive.svg"],
  [/lineer|linear/, "components/shaft.svg"],
  [/slip/, "categories/elektrik-motorlari.svg"],
  [/compression|ice-/, "categories/otomotiv-motorlari.svg"],
  [/pressure|hyd|pnomatik|pneumatic/, "categories/hidrolik-pnomatik.svg"],
];

function mvResolve(path) {
  return MV_BASE + path;
}

function mvCategoryImg(id) {
  return mvResolve(MV_CATEGORY_IMG[id] || "components/generic.svg");
}

function mvMotorImg(id) {
  if (MV_MOTOR_IMG[id]) return mvResolve(MV_MOTOR_IMG[id]);
  // Try the base ID for overview content
  const base = String(id || "").replace(/-overview$/, "");
  if (MV_MOTOR_IMG[base]) return mvResolve(MV_MOTOR_IMG[base] + "");
  if (MV_CATEGORY_IMG[base]) return mvResolve(MV_CATEGORY_IMG[base]);
  return mvTechImg(id);
}

function mvJointImg(id) {
  return mvResolve(MV_JOINT_IMG[id] || "components/generic.svg");
}

function mvTechImg(id) {
  const key = String(id || "");
  const base = key.replace(/-overview$/, "");
  if (MV_MOTOR_IMG[base]) return mvResolve(MV_MOTOR_IMG[base]);
  if (MV_CATEGORY_IMG[base]) return mvResolve(MV_CATEGORY_IMG[base]);
  for (const [re, file] of MV_TECH_RULES) {
    if (re.test(key) && file) return mvResolve(file);
  }
  return mvResolve("components/generic.svg");
}

/* Resolve without distinguishing category / motor / content */
function mvAnyImg(id) {
  if (MV_CATEGORY_IMG[id]) return mvResolve(MV_CATEGORY_IMG[id]);
  if (MV_MOTOR_IMG[id]) return mvResolve(MV_MOTOR_IMG[id]);
  if (MV_JOINT_IMG[id]) return mvResolve(MV_JOINT_IMG[id]);
  return mvTechImg(id);
}
