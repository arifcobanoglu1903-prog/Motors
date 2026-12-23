/* ============================================================
   MOTORVERSE — Motor Content Library
   All descriptions are written in plain, rich language; numerical
   technical values come only from the Data Bank knowledge base
   (js/research.js and motor detail connect via the paramIds in this
   file to knowledge_base/technical_knowledge_base.json).
   ============================================================ */

const MOTOR_ORDER = [
  "frameless-bldc",
  "pmsm",
  "torque-motor",
  "quasi-direct-drive",
  "harmonic-drive",
  "cycloidal",
  "planetary",
];

const MOTOR_CONTENT = {
  "frameless-bldc": {
    title: "Frameless BLDC",
    tag: "Frameless Brushless Motor",
    tagline: "The motor has no housing of its own; the joint itself becomes the motor housing.",
    accent: "#00d4ff",
    paramIds: [10, 11, 12, 13, 14, 15],
    aliases: ["frameless", "bldc", "brushless", "frameless motor", "kit motor"],
    joints: ["hip", "knee", "shoulder", "elbow", "waist"],
    longDesc: [
      "A Frameless BLDC is a motor kit without an outer housing or its own bearings. Only the stator (wound ring) and rotor (inner ring with magnets) are supplied; you mount them directly inside the joint body of the robot. This fits a larger motor into the same volume and eliminates unnecessary casing and connecting parts in between.",
      "Thanks to its brushless design there is almost no friction or wear, and it needs no maintenance. When used with an encoder, it provides very precise position control in arm and leg joints. It is frequently preferred in humanoid robots for high-torque joints such as the hip, knee and shoulder.",
    ],
    howItWorks: [
      "The stator windings are energized in sequence (usually with an intelligent drive method called FOC).",
      "The rotating magnetic field follows the magnets on the rotor and turns it.",
      "The encoder continuously measures the rotor angle; based on this, the driver adjusts speed and position with millimetre-level precision.",
    ],
    pros: ["Most compact layout: the motor is embedded inside the joint", "High torque density", "Brushless, maintenance-free operation", "Precise position control"],
    cons: ["The mechanical design is entirely yours: you must handle bearings, housing and cooling", "An assembly mistake directly reduces performance"],
    usage: ["Humanoid hip and knee joints", "Robot shoulders and elbows", "Any joint that must be light and compact"],
  },
  pmsm: {
    title: "PMSM",
    tag: "Permanent Magnet Synchronous Motor",
    tagline: "The classic choice for those who want efficiency and precise control.",
    accent: "#8b5cf6",
    paramIds: [41, 42, 43, 44, 45, 46],
    aliases: ["pmsm", "permanent magnet", "synchronous motor", "permanent magnet synchronous"],
    joints: ["hip", "knee", "shoulder", "elbow"],
    longDesc: [
      "A PMSM is a synchronous motor with powerful permanent magnets in its rotor. The magnets can be embedded inside the rotor (IPM) or mounted on its surface (SPM). With FOC drive it delivers smooth, quiet and very precise torque control.",
      "It is a standard solution across a wide range, from industrial servo systems to electric vehicles. In robot joints it is used alone or together with a low-ratio gearbox.",
    ],
    howItWorks: [
      "The current in the windings creates a field that rotates in locked synchrony with the rotor magnets.",
      "The rotor locks one-to-one with this field and rotates; speed is precisely adjusted via the current frequency.",
      "The driver manages the current on two axes separately (torque and magnet flux) to find the most efficient operating point.",
    ],
    pros: ["High efficiency, low losses", "Very precise and vibration-free torque control", "Wide range of supply and driver options"],
    cons: ["Magnets are expensive; strong magnets weaken with heat", "Driver tuning (FOC) requires expertise"],
    usage: ["Robot joints and servo systems", "Motion axes requiring precise positioning", "Electric vehicle traction"],
  },
  "torque-motor": {
    title: "Torque Motor",
    tag: "Large-Diameter Direct Torque Motor",
    tagline: "For those who want slow rotation but enormous torque.",
    accent: "#10b981",
    paramIds: [5, 6, 25, 26, 27],
    aliases: ["torque motor", "direct torque", "frameless torque motor", "high torque motor"],
    joints: ["hip", "shoulder", "elbow"],
    longDesc: [
      "A torque motor is a large-diameter, thin ring with a large number of poles. Because it drives the load directly without a gearbox, there is no backlash problem in between and backdrivability is high: when an external force is applied to the joint, the motor feels it, giving the robot a natural sense of interaction with its environment.",
      "Its speed is low but its torque is high. That is why it is used in the main joints of large robots such as the shoulder and hip, as well as in precision mechanisms that require direct drive.",
    ],
    howItWorks: [
      "The many-pole stator pulls the rotor magnets step by step; each step is small but the total torque is large.",
      "Since there is no gearbox, motor speed = joint speed; control latency is almost zero.",
      "Because there is no play, no position error occurs in two-way movements.",
    ],
    pros: ["Zero backlash", "Instant, latency-free torque response", "High backdrivability (can sense external force)"],
    cons: ["Runs at low speed; insufficient if fast motion is required", "Large diameter; requires a custom housing design"],
    usage: ["Humanoid shoulder and hip joints", "Precision axes with direct drive", "Robots requiring force feedback"],
  },
  "quasi-direct-drive": {
    title: "Quasi-Direct Drive",
    tag: "Quasi-Direct Drive",
    tagline: "The balanced solution that adds the power of a gearbox to the agility of direct drive.",
    accent: "#00d4ff",
    paramIds: [45, 46, 41, 42, 43, 44],
    aliases: ["quasi direct", "quasi-direct", "qdd", "quasi-direct drive", "quasi direct drive"],
    joints: ["hip", "knee", "ankle", "shoulder"],
    longDesc: [
      "In the QDD architecture, a powerful motor is combined with a single-stage planetary gearbox of very low ratio (for example 6:1 – 10:1). Because the ratio is low, the system remains backdrivable and agile, yet still provides sufficient torque multiplication. This balance is especially popular in running and jumping robots.",
      "Thanks to backdrivability, when the robot falls the joints give way and are not damaged. At the same time, external impacts can be absorbed by motor torque.",
    ],
    howItWorks: [
      "The motor spins fast; the single-stage planetary gearbox reduces speed and increases torque.",
      "Because the ratio is kept low, the gearbox does not lock up; force applied to the joint is reflected back to the motor.",
      "The controller reads this reflection and drives the joint so that it behaves almost like a spring.",
    ],
    pros: ["Agility + sufficient torque balance", "High backdrivability, safety in collisions", "Simple mechanical structure with a single-stage gearbox"],
    cons: ["Some backlash and loss compared with pure direct drive", "Cannot multiply torque as much as high-ratio gearboxes"],
    usage: ["Legs of running/jumping robots", "Humanoid hip, knee and ankle", "Dynamic robots with high collision risk"],
  },
  "harmonic-drive": {
    title: "Harmonic Drive",
    tag: "Strain Wave Gear",
    tagline: "A backlash-free, quiet and surprisingly small gearbox.",
    accent: "#f59e0b",
    paramIds: [10, 11, 20, 21],
    aliases: ["harmonic drive", "harmonic", "strain wave", "strain wave gear"],
    joints: ["wrist", "elbow", "shoulder", "neck", "hip"],
    longDesc: [
      "A Harmonic Drive consists of three parts: an elliptical wave generator driven by the motor, a thin flexible ring that it flexes (flexspline), and a rigid ring with inward-facing teeth (circular spline). On every revolution the flexspline contacts the rigid ring at two points; the difference in tooth count creates a large reduction ratio.",
      "Backlash is almost zero, so no position error occurs in robot arms and precision joints. Because it provides a very high ratio in the same volume, it is indispensable for arm and wrist joints.",
    ],
    howItWorks: [
      "The elliptical wave generator flexes the flexible ring outward at two points.",
      "The teeth of the flexible ring engage the teeth of the rigid ring at those points.",
      "On each revolution the contact point advances; the output steps by the tooth difference and turns slowly but powerfully.",
    ],
    pros: ["Almost zero backlash", "Very high reduction ratio in a compact size", "Quiet and smooth motion"],
    cons: ["The flexible ring can fatigue over time; torque limits must be chosen accordingly", "More expensive than other gearboxes"],
    usage: ["Robot arm and wrist joints", "Axes requiring precise positioning", "Surgical and collaborative robots"],
  },
  cycloidal: {
    title: "Cycloidal Gearbox",
    tag: "Cycloid Gearbox",
    tagline: "A durable power hub that does not give up even under heavy load.",
    accent: "#8b5cf6",
    paramIds: [],
    aliases: ["cycloidal", "cycloid", "cycloidal drive"],
    joints: ["hip", "knee", "waist"],
    longDesc: [
      "In a cycloidal gearbox, a central eccentric cam wobbles a lobed disc. The disc's lobes contact the cylindrical pins in the ring housing one by one; because the contact is evenly distributed on every revolution, it is very durable even under load.",
      "It has been used reliably for years in industrial robots and heavy-duty actuators. Since the Data Bank data contains no numerical parameters for this family, technical values are left blank on this platform rather than fabricated.",
    ],
    howItWorks: [
      "The input shaft rotates the eccentric cam; the cam drives the cycloidal disc in a wobbling motion.",
      "The disc's lobes contact the ring pins in turn and slowly push the output shaft.",
      "Because several lobes contact at the same time, the load is shared and durability increases.",
    ],
    pros: ["Very high load capacity and durability", "Resistance to shock", "Low backlash"],
    cons: ["Requires precision manufacturing; cost is high", "Numerical data in the Data Bank is limited"],
    usage: ["Heavy-duty robot joints", "Industrial arm base joints", "Waist and hip axes requiring high torque"],
  },
  planetary: {
    title: "Planetary Gearbox",
    tag: "Planetary Gear Reducer",
    tagline: "Sun, planets and ring: a compact and efficient classic.",
    accent: "#10b981",
    paramIds: [46, 45, 41, 42, 43, 44],
    aliases: ["planetary", "planetary gear", "planet gear", "planetary gearbox"],
    joints: ["hip", "knee", "ankle", "elbow", "wrist"],
    longDesc: [
      "A planetary gearbox consists of a central sun gear, planet gears revolving around it and an outer ring gear. Because the load is shared among three or four planets, it is both compact and strong; its efficiency is also high.",
      "A single stage provides reasonable ratios, and stacked stages provide very high ratios when needed. It appears everywhere from robot joints to automotive transmissions.",
    ],
    howItWorks: [
      "The motor turns the sun gear; the planets roll on the ring gear and turn the carrier.",
      "With the ring held stationary, the carrier rotates below the sun's speed and with more torque.",
      "Stages can be stacked to increase the ratio.",
    ],
    pros: ["Compact and highly efficient", "Modular: ratio increases by adding stages", "Mature and widespread technology"],
    cons: ["Backlash is more noticeable than in harmonic drives", "Multi-stage designs get longer"],
    usage: ["Robot joints (especially inside QDD)", "Servomotor gearboxes", "Vehicle and industrial actuators"],
  },
};

/* Components (sub-heading cards) */
const COMPONENT_CONTENT = [
  {
    id: "encoder",
    title: "Encoder",
    desc: "Measures the angle and speed of the motor shaft; the eye of precise position control.",
    img: "components/encoder.svg",
    detail: "Without an encoder the driver cannot know where the rotor is. An absolute encoder knows the position even at startup; an incremental encoder counts pulses on every revolution. High-resolution encoders are preferred in precision joints.",
  },
  {
    id: "driver",
    title: "Driver",
    desc: "Manages the current going to the motor; the brain of torque, speed and position control.",
    img: "components/driver.svg",
    detail: "The driver delivers the right current at the right time to the windings to produce the torque requested by the controller. Advanced methods such as FOC manage the current on two axes to achieve vibration-free and efficient operation.",
  },
  {
    id: "torque-sensor",
    title: "Torque Sensor",
    desc: "Measures the actual torque in the joint; lets the robot feel its hand and surroundings.",
    img: "components/torque-sensor.svg",
    detail: "A torque sensor measures the load carried by the joint and external forces. Based on this, the robot can make gentle contact, grasp objects without crushing them and detect collisions early.",
  },
  {
    id: "cooling",
    title: "Cooling",
    desc: "Removes the heat generated by the motor; determines continuous torque capacity.",
    img: "components/cooling.svg",
    detail: "The motor heats up as it is pushed; as temperature rises, the allowable torque drops. A good cooling design (fins, airflow or liquid cooling) lets the motor run stronger in continuous duty.",
  },
  {
    id: "shaft",
    title: "Shaft and Bearings",
    desc: "The mechanical backbone that transmits power and carries the rotor.",
    img: "components/shaft.svg",
    detail: "The shaft transmits motor torque to the output; bearings reduce friction and carry the load to the housing. A robust shaft/bearing design directly affects joint life and precision.",
  },
  {
    id: "bearing",
    title: "Bearings",
    desc: "Provide frictionless rotation and long, quiet service life.",
    img: "components/bearing.svg",
    detail: "Bearings keep the rotor on its axis and let it rotate without friction. Choosing the right type and size determines the balance between backlash and durability.",
  },
  {
    id: "brake",
    title: "Brake",
    desc: "Locks the joint when power is cut; provides a safe stop.",
    img: "components/brake.svg",
    detail: "Electromagnetic brakes release when powered and engage when power is off. They prevent joints from swinging uncontrolled when the robot falls or during an emergency stop.",
  },
  {
    id: "battery",
    title: "Battery",
    desc: "The energy source of the system; operating time depends directly on it.",
    img: "components/battery.svg",
    detail: "Battery capacity, together with the power consumption of the motors, determines operating time. A light, high-energy battery improves both the robot's mobility and its endurance.",
  },
  {
    id: "imu",
    title: "IMU (Inertial Measurement Unit)",
    desc: "Measures the robot's orientation and tilt; the fundamental sensor of balance control.",
    img: "components/imu.svg",
    detail: "An IMU measures acceleration and angular velocity. Balance algorithms use this data to instantaneously correct body tilt and prevent falling while walking.",
  },
  {
    id: "gearbox",
    title: "Gearbox",
    desc: "Gear system that reduces speed and increases torque; carries the motor's power to the joint.",
    img: "components/gearbox.svg",
    detail: "Choosing the gearbox ratio matches the motor's characteristics to the joint's needs: a high ratio means more torque but lower backdrivability. Harmonic, planetary and cycloidal types are the most common solutions.",
  },
];

/* Joint aliases (for the AI assistant and search) */
const JOINT_ALIASES = {
  hip: ["hip"],
  knee: ["knee"],
  ankle: ["ankle", "foot"],
  shoulder: ["shoulder"],
  elbow: ["elbow"],
  wrist: ["wrist"],
  waist: ["waist", "torso"],
  neck: ["neck"],
  hand: ["hand"],
  fingers: ["finger", "fingers"],
};
