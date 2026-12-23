/* ============================================================
   MOTORVERSE — Application Logic
   Visual Discovery Interface
   ============================================================ */

/* ---------- Data Layer ---------- */

/**
 * Image helper.
 * Real high-resolution motor/component images should be added here.
 * After checking copyright and licensing, a real file path can be
 * placed in the `src` field. SVG-based fallback images are used for now.
 */
function svgIcon(emoji, bg = "#161d2c", textColor = "#00d4ff") {
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><rect width="400" height="300" fill="${bg}"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="96" fill="${textColor}">${emoji}</text></svg>`;
}

function fallbackImg(altText) {
  return svgIcon("🔧", "#161d2c", "#9fb3c8");
}

/* ---------- 1. MAIN CATEGORIES (Visual discovery level 1) ---------- */

const CATEGORIES = [
  {
    id: "robot-motorlari",
    name: "Robot Motors",
    tag: "Independent Main Category",
    desc: "Humanoid, servo, stepper, and harmonic drive robot motors and control systems.",
    img: svgIcon("🦾", "#0b1020", "#00d4ff"),
    icon: "🦾",
    color: "#00d4ff",
    source: "Data Bank / User Articles",
  },
  {
    id: "elektrik-motorlari",
    name: "Electric Motors",
    tag: "Industrial",
    desc: "DC, AC, synchronous, and asynchronous electric motors with drive circuits.",
    img: svgIcon("⚡", "#0b1020", "#7c3aed"),
    icon: "⚡",
    color: "#7c3aed",
    source: "Technical Handbooks",
  },
  {
    id: "otomotiv-motorlari",
    name: "Automotive Motors",
    tag: "Vehicle Technology",
    desc: "Internal combustion, hybrid, and electric vehicle motor systems.",
    img: svgIcon("🚗", "#0b1020", "#10b981"),
    icon: "🚗",
    color: "#10b981",
    source: "OEM Technical Documents",
  },
  {
    id: "hidrolik-pnomatik",
    name: "Hydraulic & Pneumatic",
    tag: "Fluid Power",
    desc: "Hydraulic pumps, pneumatic cylinders, and accumulators.",
    img: svgIcon("💧", "#0b1020", "#f59e0b"),
    icon: "💧",
    color: "#f59e0b",
    source: "Industry Standards",
  },
  {
    id: "robot-motors-actuators",
    name: "Robot Motors & Actuators",
    tag: "Independent Research Center",
    desc: "Dedicated motor and actuator classification, technical comparison, and selection center for robot joints.",
    img: svgIcon("🤖", "#0b1020", "#00d4ff"),
    icon: "🤖",
    color: "#00d4ff",
    source: "Scientific Articles / Manufacturer Data",
  },
];

/* ---------- 2. SUBCATEGORIES — ROBOT MOTORS & ACTUATORS (Level 2) ---------- */

const SUBCATEGORIES = {
  "robot-motorlari": [
    {
      id: "dc-robot-motorlari",
      name: "DC Robot Motors",
      tag: "Direct Current",
      desc: "High-torque, low-inductance DC motors.",
      img: svgIcon("⚡", "#161d2c", "#00d4ff"),
      icon: "⚡",
      color: "#00d4ff",
    },
    {
      id: "step-motorlari",
      name: "Stepper Motors",
      tag: "Incremental",
      desc: "Stepped motor systems for precise positioning.",
      img: svgIcon("👣", "#161d2c", "#7c3aed"),
      icon: "👣",
      color: "#7c3aed",
    },
    {
      id: "servo-motorlari",
      name: "Servo Motors",
      tag: "With Feedback",
      desc: "Encoder-assisted precision servo motors.",
      img: svgIcon("🎯", "#161d2c", "#10b981"),
      icon: "🎯",
      color: "#10b981",
    },
    {
      id: "harmonik-drive",
      name: "Harmonic Drive",
      tag: "Transmission System",
      desc: "High-ratio, zero-backlash harmonic drives.",
      img: svgIcon("⚙️", "#161d2c", "#f59e0b"),
      icon: "⚙️",
      color: "#f59e0b",
    },
    {
      id: "lineer-aktuator",
      name: "Linear Actuators",
      tag: "Linear Motion",
      desc: "Systems that convert rotary motion into linear motion.",
      img: svgIcon("↔️", "#161d2c", "#00d4ff"),
      icon: "↔️",
      color: "#00d4ff",
    },
  ],
  "elektrik-motorlari": [
    {
      id: "dc-motor",
      name: "DC Motors",
      tag: "Direct Current",
      desc: "Simple and effective direct-current motors.",
      img: svgIcon("🔋", "#161d2c", "#7c3aed"),
      icon: "🔋",
      color: "#7c3aed",
    },
    {
      id: "ac-induktion",
      name: "AC Induction Motors",
      tag: "Alternating Current",
      desc: "Asynchronous motors in widespread industrial use.",
      img: svgIcon("🌀", "#161d2c", "#10b981"),
      icon: "🌀",
      color: "#10b981",
    },
    {
      id: "synchronous",
      name: "Synchronous Motors",
      tag: "Constant Speed",
      desc: "Synchronous motors operating at a speed corresponding to frequency.",
      img: svgIcon("⏱️", "#161d2c", "#f59e0b"),
      icon: "⏱️",
      color: "#f59e0b",
    },
  ],
  "otomotiv-motorlari": [
    {
      id: "internal-combustion",
      name: "Internal Combustion Engines",
      tag: "Gasoline & Diesel",
      desc: "Spark-ignition and compression-ignition operating principles.",
      img: svgIcon("🔥", "#161d2c", "#f59e0b"),
      icon: "🔥",
      color: "#f59e0b",
    },
    {
      id: "hybrid",
      name: "Hybrid Motor Systems",
      tag: "Mixed Power",
      desc: "Combined synchronization of fuel and electric power.",
      img: svgIcon("🔋", "#161d2c", "#10b981"),
      icon: "🔋",
      color: "#10b981",
    },
    {
      id: "ev-motor",
      name: "Electric Vehicle Motors",
      tag: "EV Technology",
      desc: "Zero-emission electric vehicle motors.",
      img: svgIcon("🚙", "#161d2c", "#00d4ff"),
      icon: "🚙",
      color: "#00d4ff",
    },
  ],
  "hidrolik-pnomatik": [
    {
      id: "hydraulic-pumps",
      name: "Hydraulic Pumps",
      tag: "Fluid Transfer",
      desc: "High-pressure hydraulic fluid pumps.",
      img: svgIcon("💨", "#161d2c", "#f59e0b"),
      icon: "💨",
      color: "#f59e0b",
    },
    {
      id: "pneumatic-cylinders",
      name: "Pneumatic Cylinders",
      tag: "Air Power",
      desc: "Systems producing linear motion with compressed air.",
      img: svgIcon("💨", "#161d2c", "#00d4ff"),
      icon: "💨",
      color: "#00d4ff",
    },
  ],
  /* ========================================================
     NEW: ROBOT MOTORS & ACTUATORS — MOTOR FAMILIES
     ======================================================== */
  "robot-motors-actuators": [
    {
      id: "bldc",
      name: "BLDC Motor",
      tag: "Brushless DC",
      desc: "Brushless DC motor with electronic commutation, a high-efficiency robot actuator.",
      img: svgIcon("⚡", "#161d2c", "#00d4ff"),
      icon: "⚡",
      color: "#00d4ff",
    },
    {
      id: "pmsm",
      name: "PMSM Motor",
      tag: "Permanent Magnet Synchronous",
      desc: "Permanent magnet synchronous motor with high torque density and precise control.",
      img: svgIcon("🧲", "#161d2c", "#7c3aed"),
      icon: "🧲",
      color: "#7c3aed",
    },
    {
      id: "frameless-torque",
      name: "Frameless Torque Motor",
      tag: "Frameless Torque",
      desc: "Frameless torque motor, custom-designed for direct joint integration.",
      img: svgIcon("🔘", "#161d2c", "#10b981"),
      icon: "🔘",
      color: "#10b981",
    },
    {
      id: "direct-drive",
      name: "Direct Drive",
      tag: "Direct Drive",
      desc: "Gearless direct drive, zero backlash, high precision.",
      img: svgIcon("🔄", "#161d2c", "#f59e0b"),
      icon: "🔄",
      color: "#f59e0b",
    },
    {
      id: "quasi-direct-drive",
      name: "Quasi Direct Drive",
      tag: "Nearly Direct",
      desc: "Nearly direct drive system supported by a low-ratio reducer.",
      img: svgIcon("⚙️", "#161d2c", "#00d4ff"),
      icon: "⚙️",
      color: "#00d4ff",
    },
    {
      id: "harmonic-drive",
      name: "Harmonic Drive",
      tag: "Harmonic Reducer",
      desc: "High transmission ratio, zero-backlash, compact robot joint actuator.",
      img: svgIcon("⚙️", "#161d2c", "#f59e0b"),
      icon: "⚙️",
      color: "#f59e0b",
    },
    {
      id: "cycloidal-drive",
      name: "Cycloidal Drive",
      tag: "Cycloidal Reducer",
      desc: "High torque density and durable reducer operating on the cycloidal principle.",
      img: svgIcon("🌀", "#161d2c", "#7c3aed"),
      icon: "🌀",
      color: "#7c3aed",
    },
    {
      id: "planetary-gear-actuator",
      name: "Planetary Gear Actuator",
      tag: "Planetary Gear Reducer",
      desc: "Actuator offering high torque and compact volume with a planetary gear structure.",
      img: svgIcon("🪐", "#161d2c", "#10b981"),
      icon: "🪐",
      color: "#10b981",
    },
    {
      id: "integrated-servo",
      name: "Integrated Servo",
      tag: "Integrated Servo",
      desc: "System in which the motor, driver, and encoder are integrated in a single housing.",
      img: svgIcon("📦", "#161d2c", "#00d4ff"),
      icon: "📦",
      color: "#00d4ff",
    },
    {
      id: "series-elastic",
      name: "Series Elastic Actuator",
      tag: "Series Elastic Actuator",
      desc: "Robot joint actuator that improves accuracy and safety with a series elastic element.",
      img: svgIcon("🪢", "#161d2c", "#f59e0b"),
      icon: "🪢",
      color: "#f59e0b",
    },
    {
      id: "variable-stiffness",
      name: "Variable Stiffness Actuator",
      tag: "Variable Stiffness",
      desc: "Actuator capable of varying stiffness for safe human-robot interaction.",
      img: svgIcon("🔧", "#161d2c", "#7c3aed"),
      icon: "🔧",
      color: "#7c3aed",
    },
    {
      id: "linear-actuator",
      name: "Linear Actuator",
      tag: "Linear Actuator",
      desc: "Electric or hydraulic actuator producing linear motion.",
      img: svgIcon("↔️", "#161d2c", "#10b981"),
      icon: "↔️",
      color: "#10b981",
    },
    {
      id: "hydraulic-actuator",
      name: "Hydraulic Actuator",
      tag: "Hydraulic Actuator",
      desc: "Hydraulic actuator for robot joints requiring high torque/force.",
      img: svgIcon("💧", "#161d2c", "#f59e0b"),
      icon: "💧",
      color: "#f59e0b",
    },
    {
      id: "pneumatic-actuator",
      name: "Pneumatic Actuator",
      tag: "Pneumatic Actuator",
      desc: "Lightweight and fast actuator producing motion with compressed air.",
      img: svgIcon("💨", "#161d2c", "#00d4ff"),
      icon: "💨",
      color: "#00d4ff",
    },
  ],
};

/* ---------- 3. TECHNICAL CONTENT (Level 3) ---------- */

const TECH_CONTENT = {
  /* --- Existing content (preserved) --- */
  "dc-robot-motorlari": [
    {
      id: "dc-tork-ozelligi",
      name: "Torque Characteristics",
      desc: "Torque curve and starting torque analysis of a DC motor as a function of rotational speed.",
      img: svgIcon("📈", "#161d2c", "#00d4ff"),
      icon: "📈",
      source: {
        name: "Vasquez Tieck et al. (2019) - Highlighted-2.pdf",
        page: "45",
        section: "3.2 DC Motor Characteristics",
        type: "scientific",
      },
      specs: [
        { label: "Torque Range", value: "0.5 – 15 Nm", accent: true },
        { label: "Efficiency", value: "%85 – %92" },
        { label: "Rotational Speed", value: "1000 – 6000 rpm" },
      ],
    },
    {
      id: "dc-hiz-kontrol",
      name: "Speed Control Methods",
      desc: "DC motor speed regulation via PWM and voltage control.",
      img: svgIcon("🎚️", "#161d2c", "#00d4ff"),
      icon: "🎚️",
      source: {
        name: "Lukic et al. (2015) - Highlighted-2.pdf",
        page: "112",
        section: "5.1 Speed Loop",
        type: "scientific",
      },
      specs: [
        { label: "Control", value: "PWM / Voltage" },
        { label: "Feedback", value: "Encoder / Tacho" },
        { label: "Tolerance", value: "±2%" },
      ],
    },
    {
      id: "dc-isil-yonetim",
      name: "Thermal Management",
      desc: "Heat generation and cooling strategies in DC motors.",
      img: svgIcon("🌡️", "#161d2c", "#00d4ff"),
      icon: "🌡️",
      source: null,
      specs: [
        { label: "Max. Temperature", value: "85 °C" },
        { label: "Cooling", value: "Air / Liquid" },
        { label: "Thermal Resistance", value: "No data available in the available articles." },
      ],
    },
  ],
  "step-motorlari": [
    {
      id: "step-acisi",
      name: "Step Angle and Resolution",
      desc: "Step angle, microstepping, and positioning accuracy of stepper motors.",
      img: svgIcon("📐", "#161d2c", "#7c3aed"),
      icon: "📐",
      source: {
        name: "Kim et al. (2012) - Highlighted-2.pdf",
        page: "78",
        section: "4.3 Step Parameters",
        type: "scientific",
      },
      specs: [
        { label: "Step Angle", value: "1.8° (standard)" },
        { label: "Microstepping", value: "1/256 step" },
        { label: "Repeatability", value: "±0.05°" },
      ],
    },
    {
      id: "step-resonans",
      name: "Resonance and Crawling",
      desc: "Resonance effect and overshoot prevention in stepper motors.",
      img: svgIcon("⚠️", "#161d2c", "#7c3aed"),
      icon: "⚠️",
      source: null,
      specs: [
        { label: "Resonance Band", value: "No data available in the available articles." },
        { label: "Prevention", value: "Microstepping / Damping" },
      ],
    },
  ],
  "servo-motorlari": [
    {
      id: "servo-encoder",
      name: "Encoder and Feedback",
      desc: "Position feedback and error correction loop in servo motors.",
      img: svgIcon("📡", "#161d2c", "#10b981"),
      icon: "📡",
      source: {
        name: "Shao et al. (2026) - Highlighted-2.pdf",
        page: "203",
        section: "7.1 Feedback Loop",
        type: "scientific",
      },
      specs: [
        { label: "Resolution", value: "20-bit (1,048,576 pulses/rev)" },
        { label: "Feedback", value: "Encoder / Resolver" },
        { label: "Response Time", value: "<1 ms" },
      ],
    },
  ],
  "harmonik-drive": [
    {
      id: "harmonik-oran",
      name: "Transmission Ratio and Backlash-Free Design",
      desc: "Transmission ratio and zero-backlash design in harmonic drive systems under load.",
      img: svgIcon("⚙️", "#161d2c", "#f59e0b"),
      icon: "⚙️",
      source: {
        name: "Hauge et al. (2021) - Highlighted-2.pdf",
        page: "156",
        section: "6.4 Harmonic Transmission",
        type: "scientific",
      },
      specs: [
        { label: "Transmission Ratio", value: "30:1 – 320:1" },
        { label: "Backlash", value: "Zero (backlash-free)" },
        { label: "Torque", value: "High torque density" },
      ],
    },
  ],
  "lineer-aktuator": [
    {
      id: "lineer-hiz",
      name: "Linear Speed and Force",
      desc: "Motion speed, force, and lifetime in linear actuators.",
      img: svgIcon("↔️", "#161d2c", "#00d4ff"),
      icon: "↔️",
      source: {
        name: "Li et al. (2026) - Highlighted-2.pdf",
        page: "89",
        section: "2.1 Linear Motion",
        type: "scientific",
      },
      specs: [
        { label: "Max. Speed", value: "500 mm/s" },
        { label: "Force", value: "500 – 5000 N" },
        { label: "Lifetime", value: "10,000+ cycles" },
      ],
    },
  ],
  "dc-motor": [
    {
      id: "dc-baslangic-torku",
      name: "Starting Torque",
      desc: "Starting torque and current draw of a DC motor at zero speed.",
      img: svgIcon("🚀", "#161d2c", "#7c3aed"),
      icon: "🚀",
      source: {
        name: "stasse2017.pdf",
        page: "33",
        section: "2.1 Starting Torque",
        type: "scientific",
      },
      specs: [
        { label: "Starting Torque", value: "High" },
        { label: "Starting Current", value: "5 – 10× nominal" },
      ],
    },
  ],
  "ac-induktion": [
    {
      id: "ac-slip",
      name: "Slip and Synchronous Speed",
      desc: "Slip ratio and synchronous speed relationship in AC induction motors.",
      img: svgIcon("🌀", "#161d2c", "#10b981"),
      icon: "🌀",
      source: {
        name: "IJMERR-V14N6-645.pdf",
        page: "67",
        section: "3.1 Slip Characteristic",
        type: "scientific",
      },
      specs: [
        { label: "Slip Ratio", value: "%2 – %5" },
        { label: "Synchronous Speed", value: "Frequency-dependent" },
      ],
    },
  ],
  "internal-combustion": [
    {
      id: "ice-compression",
      name: "Compression Ratio",
      desc: "Compression ratio and its effect on efficiency in internal combustion engines.",
      img: svgIcon("🔥", "#161d2c", "#f59e0b"),
      icon: "🔥",
      source: {
        name: "Batula et al. (2017) - Highlighted-2.pdf",
        page: "144",
        section: "5.2 Compression Ratio",
        type: "scientific",
      },
      specs: [
        { label: "Ratio", value: "8:1 – 14:1" },
        { label: "Fuel", value: "Gasoline / Diesel" },
      ],
    },
  ],
  "hydraulic-pumps": [
    {
      id: "hyd-pressure",
      name: "Operating Pressure",
      desc: "Maximum operating pressure and flow rate in hydraulic pumps.",
      img: svgIcon("💨", "#161d2c", "#f59e0b"),
      icon: "💨",
      source: null,
      specs: [
        { label: "Max. Pressure", value: "350 bar" },
        { label: "Flow", value: "No data available in the available articles." },
      ],
    },
  ],

  /* ========================================================
     NEW: ROBOT MOTORS & ACTUATORS — DETAILED TECHNICAL CONTENT
     For each motor family, 18 technical items are covered.
     Numerical values have not been fabricated without verification
     against actual manufacturer data and scientific sources.
     Missing values are clearly marked.
     ======================================================== */

  "bldc": [
    {
      id: "bldc-overview",
      name: "BLDC — General Technical Review",
      desc: "Operating principle, structure, and use of brushless DC motors in robotics applications.",
      img: svgIcon("⚡", "#161d2c", "#00d4ff"),
      icon: "⚡",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "The stator windings are energized in sequence to create a rotating magnetic field; the permanent magnets on the rotor follow this field. Commutation is performed electronically by the driver.",
        "3D Structure": "Consists of the stator (outer stationary circuit), rotor (inner rotating magnet circuit), bearings, housing, and a sensor module if attached.",
        "Rotor and Stator Geometry": "Rotor: outer-rotor or inner-rotor permanent-magnet coreless/ferrite structure. Stator: cylindrical structure made of laminated electrical steel sheets with trapezoidal winding slots.",
        "Magnet Properties": "NdFeB (Nd2Fe14B) or SmCo permanent magnets; high energy product, low demagnetization risk. The specific grade/quality class is not available in the available articles.",
        "Winding Structure": "Three-phase delta- or star-connected stator windings; Class H or F insulation. The number of windings and turns are not available in the available articles.",
        "Reduction Ratio": "Since a BLDC does not include a reducer itself, an external reducer (harmonic, planetary, cycloidal) is added according to the joint application.",
        "Continuous and Peak Torque": "Continuous torque: no data in the available articles. Peak torque: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Maximum winding operating temperature: depends on insulation class (F: 155 °C, H: 180 °C). Actual value is not available in the available articles.",
        "Efficiency": "%85 – %95 (general engineering range, not model-specific).",
        "Control Method": "FOC (Field-Oriented Control) / sinusoidal commutation, sensored (Hall/encoder) or sensorless.",
        "Encoder and Sensor Structure": "Hall-effect sensors, incremental/absolute encoders, or sensorless current-based estimation. Actual model data is not available in the available articles.",
        "Applications": "Robot arm joints, gimbals, drone propulsion, test-drive systems.",
        "Advantages": "High efficiency, brushless (no brush drag), low maintenance, wide speed range.",
        "Disadvantages": "Required electronic driver cost, more complex control compared to brushed DC motors, torque ripple.",
      },
      specs: [
        { label: "Torque Density", value: "No data", accent: true },
        { label: "Power Density", value: "No data" },
        { label: "Efficiency", value: "%85 – %95 (general)" },
        { label: "Control", value: "FOC / Hall / Encoder" },
      ],
    },
  ],
  "pmsm": [
    {
      id: "pmsm-overview",
      name: "PMSM — General Technical Review",
      desc: "Structure, control, and robotics applications of the permanent magnet synchronous motor.",
      img: svgIcon("🧲", "#161d2c", "#7c3aed"),
      icon: "🧲",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "Synchronizes the rotating magnetic field of the stator with the permanent magnets on the rotor to produce torque. The rotor rotates at the stator frequency.",
        "3D Structure": "Stationary stator circuit, rotating rotor circuit, magnetic air gap, bearings, and housing.",
        "Rotor and Stator Geometry": "Rotor: surface-mounted (SPM) or interior-mounted (IPM) permanent-magnet structure. Stator: cylindrical structure with laminated steel sheets and distributed winding slots.",
        "Magnet Properties": "NdFeB or SmCo; high coercivity, low thermal demagnetization. The specific magnet type is not available in the available articles.",
        "Winding Structure": "Three-phase stator winding; distributed or concentrated winding. Winding class and number of turns are not available in the available articles.",
        "Reduction Ratio": "Does not include a reducer itself; application-dependent.",
        "Continuous and Peak Torque": "Continuous torque: no data in the available articles. Peak torque: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Maximum stator circuit temperature depends on insulation class. Actual data is not available in the available articles.",
        "Efficiency": "%90 – %97 (general engineering range).",
        "Control Method": "FOC (sinusoidal), DTC (Direct Torque Control), sensored/sensorless.",
        "Encoder and Sensor Structure": "Encoder, resolver, or sensorless current/observer. Model data is not available in the available articles.",
        "Applications": "High-performance robot joints, servo systems, electric vehicles.",
        "Advantages": "High efficiency, high torque density, good speed-torque characteristic.",
        "Disadvantages": "Cost (magnets), driver complexity, low-speed torque ripple (cogging).",
      },
      specs: [
        { label: "Torque Density", value: "No data", accent: true },
        { label: "Power Density", value: "No data" },
        { label: "Efficiency", value: "%90 – %97 (general)" },
        { label: "Control", value: "FOC / DTC / Encoder" },
      ],
    },
  ],
  "frameless-torque": [
    {
      id: "frameless-overview",
      name: "Frameless Torque Motor — General Review",
      desc: "Direct joint integration and structure of the frameless torque motor.",
      img: svgIcon("🔘", "#161d2c", "#10b981"),
      icon: "🔘",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "The frameless stator and rotor are mounted directly into the robot joint arm/housing; the outer joint body becomes a structural part of the motor.",
        "3D Structure": "Only stator and rotor circuits; the outer casing, bearings, and sealing are provided by the joint integrator.",
        "Rotor and Stator Geometry": "Large-diameter, thin ring-shaped stator and rotor; a large through-bore allows cable routing.",
        "Magnet Properties": "Permanent magnets on the rotor; type/quality is not available in the available articles.",
        "Winding Structure": "Stator windings; class and turns are not available in the available articles.",
        "Reduction Ratio": "A frameless motor does not include a reducer itself; an external reducer is selected according to joint requirements.",
        "Continuous and Peak Torque": "Continuous torque: no data in the available articles. Peak torque: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Stator heat is transferred directly to the joint body; thermal management is critical. Actual data is not available in the available articles.",
        "Efficiency": "Model-dependent, no data in the available articles.",
        "Control Method": "FOC, torque control, speed control.",
        "Encoder and Sensor Structure": "An external encoder (on the rotor or joint) is mandatory.",
        "Applications": "Robot arm joints (hip, shoulder, elbow), humanoid joints, direct-drive robots.",
        "Advantages": "Compact, low height, direct joint integration, low inertia.",
        "Disadvantages": "High assembly precision required, external bearings and sealing must be added separately, thermal management is difficult.",
      },
      specs: [
        { label: "Torque Density", value: "No data", accent: true },
        { label: "Power Density", value: "No data" },
        { label: "Efficiency", value: "No data" },
        { label: "Control", value: "FOC / External Encoder" },
      ],
    },
  ],
  "direct-drive": [
    {
      id: "direct-drive-overview",
      name: "Direct Drive — General Review",
      desc: "Principle, advantages, and limits of the gearless direct-drive motor.",
      img: svgIcon("🔄", "#161d2c", "#f59e0b"),
      icon: "🔄",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "The motor is mounted directly on the joint axis; there is no reducer, and motor speed equals joint speed.",
        "3D Structure": "No internal reducer; motor stator/rotor, bearings, and joint interface are combined in a single assembly.",
        "Rotor and Stator Geometry": "Usually a large-diameter, low-speed torque motor structure; the magnetic air gap may be minimized.",
        "Magnet Properties": "Permanent magnet rotor; type is not available in the available articles.",
        "Winding Structure": "Wide winding for low speed and high torque; no data in the available articles.",
        "Reduction Ratio": "1:1 (none).",
        "Continuous and Peak Torque": "Continuous torque: no data in the available articles. Peak torque: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: low (generally <500 rpm). Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Heat may accumulate under continuous torque at low speed; no data in the available articles.",
        "Efficiency": "High (no reducer losses), no data in the available articles.",
        "Control Method": "FOC, direct joint position control with a high-resolution encoder.",
        "Encoder and Sensor Structure": "A high-resolution absolute encoder or resolver is mandatory.",
        "Applications": "Direct-drive robot joints, arm robots, precision positioning.",
        "Advantages": "Zero backlash, low number of failure-prone parts, high efficiency, quiet operation.",
        "Disadvantages": "Requires a large and heavy motor for high torque, torque is limited at low speed, high cost.",
      },
      specs: [
        { label: "Torque Density", value: "No data", accent: true },
        { label: "Reducer Ratio", value: "1:1 (direct)" },
        { label: "Backlash", value: "Zero" },
        { label: "Control", value: "FOC / High-Resolution Encoder" },
      ],
    },
  ],
  "quasi-direct-drive": [
    {
      id: "qdd-overview",
      name: "Quasi Direct Drive — General Review",
      desc: "Nearly direct-drive system with a low-ratio reducer.",
      img: svgIcon("⚙️", "#161d2c", "#00d4ff"),
      icon: "⚙️",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "A very low transmission ratio (e.g., 3:1 – 10:1) is used between the motor and reducer; the motor can run at higher speed in a smaller size.",
        "3D Structure": "Combined motor + small reducer (harmonic or planetary) structure.",
        "Rotor and Stator Geometry": "Standard servo motor type, compatible with reducer input/outputs.",
        "Magnet Properties": "Permanent magnet rotor; no data in the available articles.",
        "Winding Structure": "Three-phase stator; no data in the available articles.",
        "Reduction Ratio": "In the range 3:1 – 10:1 (model- and application-dependent).",
        "Continuous and Peak Torque": "Continuous torque: no data in the available articles. Peak torque: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Heat dissipation may be better because the motor runs at higher speed; no data in the available articles.",
        "Efficiency": "There are reducer losses, but high torque can be achieved with a smaller motor than direct drive; no data in the available articles.",
        "Control Method": "FOC, control compensated with reducer feedback.",
        "Encoder and Sensor Structure": "Motor-side encoder; a second encoder on the joint may be preferred.",
        "Applications": "Robot arm joints, exoskeletons, humanoid joints.",
        "Advantages": "More compact than direct drive, low backlash (depending on reducer type), good torque-speed balance.",
        "Disadvantages": "A small amount of backlash exists, may require reducer maintenance, more complex than direct drive.",
      },
      specs: [
        { label: "Torque Density", value: "No data", accent: true },
        { label: "Reducer Ratio", value: "3:1 – 10:1 (range)" },
        { label: "Backlash", value: "Low (depends on reducer type)" },
        { label: "Control", value: "FOC / Dual Encoder" },
      ],
    },
  ],
  "cycloidal-drive": [
    {
      id: "cycloidal-overview",
      name: "Cycloidal Drive — General Review",
      desc: "High torque density reducer operating with a cycloidal mechanism.",
      img: svgIcon("🌀", "#161d2c", "#7c3aed"),
      icon: "🌀",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "The eccentric input shaft drives the cycloidal cam, which moves the output rollers through the lobes; multiple contact points provide high torque capacity.",
        "3D Structure": "Input shaft, cycloidal cam, output rollers, bearings, housing.",
        "Rotor and Stator Geometry": "Applicable (not an electric motor; purely mechanical reducer). Used together with a motor.",
        "Magnet Properties": "Applicable (mechanical reducer).",
        "Winding Structure": "Applicable.",
        "Reduction Ratio": "Generally 50:1 – 320:1 (depending on model and manufacturer).",
        "Continuous and Peak Torque": "Continuous torque: no data in the available articles. Peak torque: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Heat generated by the drive; no data in the available articles.",
        "Efficiency": "In the range %85 – %95 (depending on model and lubrication), no data in the available articles.",
        "Control Method": "FOC on the motor side; the reducer is mechanical.",
        "Encoder and Sensor Structure": "Motor-side or output-shaft encoder.",
        "Applications": "Robot joints requiring high torque (hip, shoulder), industrial robots.",
        "Advantages": "High torque density, compact, durable, low backlash.",
        "Disadvantages": "Can be noisy, high manufacturing cost, requires lubrication.",
      },
      specs: [
        { label: "Torque Density", value: "No data", accent: true },
        { label: "Reducer Ratio", value: "50:1 – 320:1 (range)" },
        { label: "Backlash", value: "Low" },
        { label: "Type", value: "Mechanical Reducer" },
      ],
    },
  ],
  "planetary-gear-actuator": [
    {
      id: "planetary-overview",
      name: "Planetary Gear Actuator — General Review",
      desc: "Compact actuator system with a planetary gear reducer.",
      img: svgIcon("🪐", "#161d2c", "#10b981"),
      icon: "🪐",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "Provides a high reduction ratio using a sun gear, planet gears, and a ring gear; load is shared through multiple planet contacts.",
        "3D Structure": "Sun gear (center), planet gears (carrier), ring gear (outer ring), housing, bearings.",
        "Rotor and Stator Geometry": "Applicable (mechanical reducer; used with a motor).",
        "Magnet Properties": "Applicable.",
        "Winding Structure": "Applicable.",
        "Reduction Ratio": "Generally 3:1 – 100:1 (single stage); higher with multiple stages.",
        "Continuous and Peak Torque": "Continuous torque: no data in the available articles. Peak torque: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Gear drive heat; no data in the available articles.",
        "Efficiency": "%90 – %98 (depending on the number of stages), no data in the available articles.",
        "Control Method": "FOC on the motor side.",
        "Encoder and Sensor Structure": "Motor-side or output encoder.",
        "Applications": "Robot joints, industrial automation, precision systems.",
        "Advantages": "High efficiency, compact, high torque capacity, low maintenance.",
        "Disadvantages": "A small amount of backlash exists; length increases with multiple stages.",
      },
      specs: [
        { label: "Torque Density", value: "No data", accent: true },
        { label: "Reducer Ratio", value: "3:1 – 100:1 (single stage)" },
        { label: "Backlash", value: "Small (depends on number of stages)" },
        { label: "Type", value: "Mechanical Reducer" },
      ],
    },
  ],
  "integrated-servo": [
    {
      id: "integrated-servo-overview",
      name: "Integrated Servo — General Review",
      desc: "System in which the motor, driver, and encoder are integrated in a single housing.",
      img: svgIcon("📦", "#161d2c", "#00d4ff"),
      icon: "📦",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "The motor, power electronics driver, and feedback sensor are integrated in a single mechanical housing; it operates with external power and signal connections.",
        "3D Structure": "Single cylindrical or square-profile housing; contains motor, PCB driver, encoder, and connectors.",
        "Rotor and Stator Geometry": "Servo motor type; no data in the available articles.",
        "Magnet Properties": "Permanent magnet rotor; no data in the available articles.",
        "Winding Structure": "Three-phase stator; no data in the available articles.",
        "Reduction Ratio": "May or may not contain an internal reducer; model-dependent.",
        "Continuous and Peak Torque": "Continuous torque: no data in the available articles. Peak torque: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Driver and motor heat are in the same housing; thermal management is difficult; no data in the available articles.",
        "Efficiency": "Includes driver efficiency; no data in the available articles.",
        "Control Method": "CANopen, EtherCAT, PWM, Step&Dir, analog.",
        "Encoder and Sensor Structure": "Embedded absolute or incremental encoder, temperature sensor.",
        "Applications": "Robot arm joints, single-axis motion, compact automation.",
        "Advantages": "Less wiring, easy installation, space saving, integrated and tested.",
        "Disadvantages": "Limited power class, difficult thermal management, a failure in a single unit affects the whole system, difficult to upgrade.",
      },
      specs: [
        { label: "Torque Density", value: "No data", accent: true },
        { label: "Power Density", value: "No data" },
        { label: "Efficiency", value: "No data" },
        { label: "Interface", value: "CANopen / EtherCAT / PWM" },
      ],
    },
  ],
  "series-elastic": [
    {
      id: "series-elastic-overview",
      name: "Series Elastic Actuator — General Review",
      desc: "Actuator that improves accuracy and safety with a series elastic element.",
      img: svgIcon("🪢", "#161d2c", "#f59e0b"),
      icon: "🪢",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "An elasticity (elastic element) is placed in series between the motor and load; force and position are measured and controlled separately.",
        "3D Structure": "Motor, reducer (optional), series elastic element, output stage, position/force sensors.",
        "Rotor and Stator Geometry": "Depends on motor type; no data in the available articles.",
        "Magnet Properties": "Depends on motor; no data in the available articles.",
        "Winding Structure": "Depends on motor; no data in the available articles.",
        "Reduction Ratio": "Model-dependent if used.",
        "Continuous and Peak Torque": "Continuous torque: no data in the available articles. Peak torque: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Motor heat; no data in the available articles.",
        "Efficiency": "Includes elastic element losses; no data in the available articles.",
        "Control Method": "Impedance control, force control, position control (via elastic element deformation).",
        "Encoder and Sensor Structure": "Position encoder, force/torque sensor (strain gauge or elastic element deformation sensor).",
        "Applications": "Safe human-robot interaction, prosthetics, exoskeletons, precision assembly.",
        "Advantages": "Safe contact, force sensing, dynamic load tolerance, low reflected inertia.",
        "Disadvantages": "Control complexity, bandwidth limit, position accuracy depends on elastic element properties.",
      },
      specs: [
        { label: "Torque Density", value: "No data", accent: true },
        { label: "Power Density", value: "No data" },
        { label: "Efficiency", value: "No data" },
        { label: "Feature", value: "Series Elasticity / Force Sensing" },
      ],
    },
  ],
  "variable-stiffness": [
    {
      id: "variable-stiffness-overview",
      name: "Variable Stiffness Actuator — General Review",
      desc: "Safe robot actuator capable of varying stiffness.",
      img: svgIcon("🔧", "#161d2c", "#7c3aed"),
      icon: "🔧",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "Simultaneous position and stiffness control is provided by two motors or a mechanical arrangement; elasticity is adjustable.",
        "3D Structure": "Two actuators, elastic element, stiffness-changing mechanism, output stage.",
        "Rotor and Stator Geometry": "Depends on motor; no data in the available articles.",
        "Magnet Properties": "Depends on motor; no data in the available articles.",
        "Winding Structure": "Depends on motor; no data in the available articles.",
        "Reduction Ratio": "Model-dependent.",
        "Continuous and Peak Torque": "Continuous torque: no data in the available articles. Peak torque: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Thermal load of two motors; no data in the available articles.",
        "Efficiency": "Losses of two actuators; no data in the available articles.",
        "Control Method": "Simultaneous stiffness and position control, impedance/admittance control.",
        "Encoder and Sensor Structure": "Encoder for both motors, position and force sensors.",
        "Applications": "Safe human-robot interaction, prosthetics, rehabilitation robots, dynamic obstacle avoidance.",
        "Advantages": "Adjustable stiffness, safe contact, energy efficiency (low in standby mode), force sensing.",
        "Disadvantages": "Very complex mechanism, high cost, requires two motors, difficult control.",
      },
      specs: [
        { label: "Torque Density", value: "No data", accent: true },
        { label: "Power Density", value: "No data" },
        { label: "Efficiency", value: "No data" },
        { label: "Feature", value: "Variable Stiffness" },
      ],
    },
  ],
  "linear-actuator": [
    {
      id: "linear-overview",
      name: "Linear Actuator — General Review",
      desc: "Electric or hydraulic actuator producing linear motion.",
      img: svgIcon("↔️", "#161d2c", "#10b981"),
      icon: "↔️",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "Rotary motion (motor) is converted to linear motion by a screw or mechanism; or a hydraulic/pneumatic cylinder produces linear force.",
        "3D Structure": "Motor, screw/cylinder, rod (piston), bearings, housing, end connection point.",
        "Rotor and Stator Geometry": "In the electric model, the motor is rotary; no data in the available articles.",
        "Magnet Properties": "Model-dependent; no data in the available articles.",
        "Winding Structure": "Model-dependent; no data in the available articles.",
        "Reduction Ratio": "Transmission ratio determined by screw pitch and reducer.",
        "Continuous and Peak Torque": "Continuous force: no data in the available articles. Peak force: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "Not applicable for a linear actuator (force-based).",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Motor or pump heat; no data in the available articles.",
        "Efficiency": "Includes screw/cylinder efficiency; no data in the available articles.",
        "Control Method": "Position, speed, and force control (PWM, servo, proportional valve).",
        "Encoder and Sensor Structure": "Position sensor (potentiometer, encoder, LVDT), end limit switches.",
        "Applications": "Robot arm linear joints, lifters, protective mechanisms, automation.",
        "Advantages": "Linear motion, simple integration, high force (in hydraulic models).",
        "Disadvantages": "Slower than rotary motion, mechanical wear (screw), volume.",
      },
      specs: [
        { label: "Force", value: "No data", accent: true },
        { label: "Stroke", value: "No data" },
        { label: "Efficiency", value: "No data" },
        { label: "Type", value: "Electric / Hydraulic / Pneumatic" },
      ],
    },
  ],
  "hydraulic-actuator": [
    {
      id: "hydraulic-overview",
      name: "Hydraulic Actuator — General Review",
      desc: "Hydraulic actuator for robot joints requiring high torque/force.",
      img: svgIcon("💧", "#161d2c", "#f59e0b"),
      icon: "💧",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "Fluid pressure applies force to a piston in a cylinder or motor; it produces linear or rotary motion.",
        "3D Structure": "Hydraulic pump, valves, cylinder/motor, piping, oil reservoir, filters.",
        "Rotor and Stator Geometry": "Depends on the hydraulic motor model; no data in the available articles.",
        "Magnet Properties": "Applicable (hydraulic).",
        "Winding Structure": "Applicable.",
        "Reduction Ratio": "Transmission ratio determined by hydraulic pipe diameter and pump flow rate.",
        "Continuous and Peak Torque": "Continuous torque/force: no data in the available articles. Peak torque/force: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Temperature, fluid viscosity; no data in the available articles.",
        "Efficiency": "Includes pump and valve losses; no data in the available articles.",
        "Control Method": "Flow and pressure control with proportional or servo valves.",
        "Encoder and Sensor Structure": "Pressure sensor, position sensor, flow sensor, temperature sensor.",
        "Applications": "Heavy-load robots, industrial robots, furniture/mechanism movements.",
        "Advantages": "Very high torque/force, compact power density, overload tolerance.",
        "Disadvantages": "Leakage risk, lubrication/maintenance, noise, environmental risk (fluid leakage), complex system.",
      },
      specs: [
        { label: "Force / Torque", value: "No data", accent: true },
        { label: "Operating Pressure", value: "No data" },
        { label: "Efficiency", value: "No data" },
        { label: "Type", value: "Hydraulic" },
      ],
    },
  ],
  "pneumatic-actuator": [
    {
      id: "pneumatic-overview",
      name: "Pneumatic Actuator — General Review",
      desc: "Lightweight and fast actuator producing motion with compressed air.",
      img: svgIcon("💨", "#161d2c", "#00d4ff"),
      icon: "💨",
      source: {
        name: "Data Bank and manufacturer catalogs",
        page: "N/A",
        section: "General",
        type: "mixed",
      },
      details: {
        "Operating Principle": "Compressed air pressure applies force to a piston or diaphragm in a cylinder; it provides fast and lightweight motion.",
        "3D Structure": "Compressor, air tank, valves, cylinder/diaphragm, piping, filters.",
        "Rotor and Stator Geometry": "Applicable (mechanical/pneumatic).",
        "Magnet Properties": "Applicable.",
        "Winding Structure": "Applicable.",
        "Reduction Ratio": "Force ratio determined by air pressure and cylinder diameter.",
        "Continuous and Peak Torque": "Continuous force: no data in the available articles. Peak force: no data in the available articles.",
        "Nominal and Maximum Speed": "Nominal speed: no data in the available articles. Maximum speed: no data in the available articles.",
        "Power Density": "No data in the available articles.",
        "Torque Density": "No data in the available articles.",
        "Weight": "No data in the available articles.",
        "Dimensions": "No data in the available articles.",
        "Thermal Limits": "Air compression heat; no data in the available articles.",
        "Efficiency": "Includes compressor and leakage losses; no data in the available articles.",
        "Control Method": "Proportional valve, ON/OFF, flow control.",
        "Encoder and Sensor Structure": "Pressure sensor, position sensor, end limit switches.",
        "Applications": "Lightweight robot joints, grippers, industrial automation, fast motions.",
        "Advantages": "Lightweight, fast, low cost, clean (no oil), safe.",
        "Disadvantages": "Low power density, low positioning accuracy, compressor-dependent, air leakage.",
      },
      specs: [
        { label: "Force", value: "No data", accent: true },
        { label: "Operating Pressure", value: "No data" },
        { label: "Efficiency", value: "No data" },
        { label: "Type", value: "Pneumatic" },
      ],
    },
  ],
};

/* ---------- 4. ROBOT JOINT GALLERIES (Joint Galleries) ---------- */

const JOINT_GALLERIES = [
  {
    id: "hip",
    name: "Hip Joint",
    icon: "🦵",
    desc: "Upper and lower leg connection; high torque, wide range of motion, heavy body load.",
    color: "#00d4ff",
    typicalTorque: "High (body weight × lever moment)",
    typicalSpeed: "Low – Medium",
    weightLimit: "High",
    criteria: ["High continuous torque", "Compact design", "Thermal durability", "Low backlash"],
  },
  {
    id: "knee",
    name: "Knee Joint",
    icon: "🦿",
    desc: "Leg lifting and lowering motion; cyclic load, torque variability.",
    color: "#7c3aed",
    typicalTorque: "Medium – High",
    typicalSpeed: "Medium",
    weightLimit: "High",
    criteria: ["Low inertia", "High efficiency", "Continuous operation", "Power density"],
  },
  {
    id: "ankle",
    name: "Ankle Joint",
    icon: "🦶",
    desc: "Ground contact and balance; precise torque control, moment stabilization.",
    color: "#10b981",
    typicalTorque: "Medium",
    typicalSpeed: "Medium – High",
    weightLimit: "Medium – High",
    criteria: ["Fast response", "Low inertia", "Compact", "Torque sensitivity"],
  },
  {
    id: "shoulder",
    name: "Shoulder Joint",
    icon: "💪",
    desc: "Joint with the widest range of motion for the arm; multi-axis, high torque.",
    color: "#f59e0b",
    typicalTorque: "High",
    typicalSpeed: "Low – Medium",
    weightLimit: "High",
    criteria: ["High torque density", "Low backlash", "Compact", "Continuous operation"],
  },
  {
    id: "elbow",
    name: "Elbow Joint",
    icon: "🦾",
    desc: "Arm lifting and bending motion; medium torque, precise positioning.",
    color: "#00d4ff",
    typicalTorque: "Medium – High",
    typicalSpeed: "Medium",
    weightLimit: "Medium – High",
    criteria: ["Torque density", "Low inertia", "Compact design", "Efficiency"],
  },
  {
    id: "wrist",
    name: "Wrist Joint",
    icon: "🤚",
    desc: "Hand rotation and flexion/extension motions; low torque, high precision.",
    color: "#7c3aed",
    typicalTorque: "Low – Medium",
    typicalSpeed: "High",
    weightLimit: "Low – Medium",
    criteria: ["Low inertia", "High precision", "Compact", "Fast response"],
  },
  {
    id: "hand",
    name: "Hand Joint",
    icon: "🖐️",
    desc: "Hand gripping and manipulation; multiple degrees of freedom, low torque, high positioning accuracy.",
    color: "#10b981",
    typicalTorque: "Low",
    typicalSpeed: "High",
    weightLimit: "Low",
    criteria: ["Low weight", "Compact", "Positioning accuracy", "Force sensing (optional)"],
  },
  {
    id: "fingers",
    name: "Fingers",
    icon: "☝️",
    desc: "Finger flexion/extension; very low torque, very high precision.",
    color: "#f59e0b",
    typicalTorque: "Very Low",
    typicalSpeed: "High",
    weightLimit: "Very Low",
    criteria: ["Low inertia", "Compact", "Precise torque control", "Force sensing"],
  },
];

/* ---------- 5. MOTOR–JOINT SUITABILITY ASSESSMENT ---------- */

const MOTOR_JOINT_SUITABILITY = {
  "bldc": [
    { jointId: "hip", score: 85, reasons: ["High efficiency", "Wide speed range", "Low maintenance"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "knee", score: 80, reasons: ["Suitable for cyclic operation", "High efficiency"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Medium", "Thermal: Medium"] },
    { jointId: "ankle", score: 70, reasons: ["Fast response"], criteria: ["Torque: Low", "Speed: High", "Weight: Low", "Thermal: Good"] },
    { jointId: "shoulder", score: 75, reasons: ["High torque potential (with reducer)"], criteria: ["Torque: High (with reducer)", "Speed: Low", "Weight: Medium", "Thermal: Medium"] },
    { jointId: "elbow", score: 78, reasons: ["Precise positioning"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "wrist", score: 60, reasons: ["Oversized for this joint"], criteria: ["Torque: Excessive", "Speed: High", "Weight: Medium", "Thermal: Good"] },
    { jointId: "hand", score: 40, reasons: ["Heavy and large"], criteria: ["Torque: Excessive", "Speed: Medium", "Weight: High", "Thermal: Good"] },
    { jointId: "fingers", score: 25, reasons: ["Greatly oversized"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: High", "Thermal: Good"] },
  ],
  "pmsm": [
    { jointId: "hip", score: 90, reasons: ["High torque density", "Precise control"], criteria: ["Torque: High", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "knee", score: 85, reasons: ["High efficiency", "Cyclic torque"], criteria: ["Torque: High", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "ankle", score: 75, reasons: ["Precise torque control"], criteria: ["Torque: Medium", "Speed: High", "Weight: Low", "Thermal: Good"] },
    { jointId: "shoulder", score: 88, reasons: ["High torque, compact", "Ideal for robot arm shoulder"], criteria: ["Torque: High", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "elbow", score: 82, reasons: ["Precise positioning, medium torque"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "wrist", score: 65, reasons: ["Precise control with FOC"], criteria: ["Torque: Low", "Speed: High", "Weight: Low", "Thermal: Good"] },
    { jointId: "hand", score: 45, reasons: ["Suitable for some hand joints"], criteria: ["Torque: Low", "Speed: High", "Weight: Low", "Thermal: Good"] },
    { jointId: "fingers", score: 30, reasons: ["Possibly oversized"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
  ],
  "frameless-torque": [
    { jointId: "hip", score: 95, reasons: ["Direct joint integration", "Low height", "High torque"], criteria: ["Torque: High", "Speed: Low", "Weight: Low (frameless)", "Thermal: Difficult"] },
    { jointId: "knee", score: 90, reasons: ["Space saving within the joint", "Smooth torque"], criteria: ["Torque: High", "Speed: Low", "Weight: Low", "Thermal: Medium"] },
    { jointId: "ankle", score: 75, reasons: ["Compact, precise"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Low", "Thermal: Good"] },
    { jointId: "shoulder", score: 92, reasons: ["Ideal for shoulder joint", "Direct drive"], criteria: ["Torque: High", "Speed: Low", "Weight: Low", "Thermal: Medium"] },
    { jointId: "elbow", score: 88, reasons: ["Direct joint mounting"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Low", "Thermal: Good"] },
    { jointId: "wrist", score: 60, reasons: ["Large for a small joint"], criteria: ["Torque: Low", "Speed: High", "Weight: Low", "Thermal: Good"] },
    { jointId: "hand", score: 35, reasons: ["Oversized"], criteria: ["Torque: Excessive", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "fingers", score: 20, reasons: ["Greatly oversized"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
  ],
  "direct-drive": [
    { jointId: "hip", score: 80, reasons: ["Zero backlash", "Direct drive"], criteria: ["Torque: High (requires large motor)", "Speed: Low", "Weight: High", "Thermal: Medium"] },
    { jointId: "knee", score: 75, reasons: ["Direct, quiet"], criteria: ["Torque: Medium", "Speed: Low", "Weight: High", "Thermal: Medium"] },
    { jointId: "ankle", score: 65, reasons: ["Precise but heavy"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: High", "Thermal: Good"] },
    { jointId: "shoulder", score: 85, reasons: ["Zero backlash, high torque"], criteria: ["Torque: High", "Speed: Low", "Weight: High", "Thermal: Medium"] },
    { jointId: "elbow", score: 78, reasons: ["Direct position control"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: High", "Thermal: Good"] },
    { jointId: "wrist", score: 50, reasons: ["Heavy"], criteria: ["Torque: Low", "Speed: High", "Weight: High", "Thermal: Good"] },
    { jointId: "hand", score: 25, reasons: ["Very heavy"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: High", "Thermal: Good"] },
    { jointId: "fingers", score: 10, reasons: ["Greatly oversized"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: High", "Thermal: Good"] },
  ],
  "quasi-direct-drive": [
    { jointId: "hip", score: 88, reasons: ["Balanced torque-speed", "More compact than direct drive"], criteria: ["Torque: High", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "knee", score: 85, reasons: ["Cyclic, low backlash"], criteria: ["Torque: High", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "ankle", score: 70, reasons: ["Fast response"], criteria: ["Torque: Medium", "Speed: High", "Weight: Low", "Thermal: Good"] },
    { jointId: "shoulder", score: 82, reasons: ["High torque, low backlash"], criteria: ["Torque: High", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "elbow", score: 80, reasons: ["Precise positioning"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "wrist", score: 55, reasons: ["Medium size"], criteria: ["Torque: Low", "Speed: High", "Weight: Low", "Thermal: Good"] },
    { jointId: "hand", score: 35, reasons: ["Oversized"], criteria: ["Torque: Excessive", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "fingers", score: 20, reasons: ["Greatly oversized"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
  ],
  "harmonic-drive": [
    { jointId: "hip", score: 92, reasons: ["High ratio, zero backlash", "Standard for robot hips"], criteria: ["Torque: High", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "knee", score: 88, reasons: ["Zero backlash, high torque"], criteria: ["Torque: High", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "ankle", score: 72, reasons: ["Precise positioning"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "shoulder", score: 90, reasons: ["Zero backlash for the shoulder"], criteria: ["Torque: High", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "elbow", score: 85, reasons: ["Precise arm motion"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "wrist", score: 60, reasons: ["Precise but oversized"], criteria: ["Torque: Low", "Speed: High", "Weight: Medium", "Thermal: Good"] },
    { jointId: "hand", score: 30, reasons: ["Large"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "fingers", score: 15, reasons: ["Very large"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
  ],
  "cycloidal-drive": [
    { jointId: "hip", score: 85, reasons: ["High torque density", "Durable"], criteria: ["Torque: High", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "knee", score: 82, reasons: ["High torque, cyclic"], criteria: ["Torque: High", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "ankle", score: 60, reasons: ["May be noisy"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "shoulder", score: 80, reasons: ["High torque, durable"], criteria: ["Torque: High", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "elbow", score: 75, reasons: ["Durable"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "wrist", score: 45, reasons: ["Noise, oversized"], criteria: ["Torque: Low", "Speed: High", "Weight: Medium", "Thermal: Good"] },
    { jointId: "hand", score: 25, reasons: ["Large"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "fingers", score: 10, reasons: ["Very large"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
  ],
  "planetary-gear-actuator": [
    { jointId: "hip", score: 78, reasons: ["High efficiency, compact"], criteria: ["Torque: High", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "knee", score: 75, reasons: ["Compact, high efficiency"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "ankle", score: 68, reasons: ["Fast response"], criteria: ["Torque: Medium", "Speed: High", "Weight: Low", "Thermal: Good"] },
    { jointId: "shoulder", score: 72, reasons: ["Medium torque"], criteria: ["Torque: Medium", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "elbow", score: 70, reasons: ["Standard"], criteria: ["Torque: Medium", "Speed: Medium", "Weight: Medium", "Thermal: Good"] },
    { jointId: "wrist", score: 55, reasons: ["Medium size"], criteria: ["Torque: Low", "Speed: High", "Weight: Low", "Thermal: Good"] },
    { jointId: "hand", score: 35, reasons: ["Oversized"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
    { jointId: "fingers", score: 20, reasons: ["Large"], criteria: ["Torque: Excessive", "Speed: Low", "Weight: Medium", "Thermal: Good"] },
  ],
  "integrated-servo": [
    { jointId: "hip", score: 60, reasons: ["Kurulum kolay ama güç sınırlı"], criteria: ["Tork: Orta", "Hız: Orta", "Ağırlık: Orta", "Thermal: Difficult"] },
{ jointId: "knee", score: 65, reasons: ["Integrated, fast installation"], criteria: ["Torque: Medium", "Speed: Medium", "Width: Medium", "Thermal: Medium"] },
{ jointId: "ankle", score: 70, reasons: ["Compact integration"], criteria: ["Torque: High", "Speed: High", "Width: Narrow", "Thermal: High"] },
{ jointId: "shoulder", score: 55, reasons: ["Torque sensitivity may vary"], criteria: ["Torque: High", "Speed: High", "Width: Medium", "Thermal: Difficult"] },
{ jointId: "elbow", score: 62, reasons: ["Single-axis"], criteria: ["Torque: High", "Speed: Medium", "Width: Medium", "Thermal: High"] },
{ jointId: "wrist", score: 68, reasons: ["Compact, sensitive"], criteria: ["Torque: High", "Speed: High", "Width: Narrow", "Thermal: High"] },
{ jointId: "hand", score: 72, reasons: ["Suitable size for hand joints"], criteria: ["Torque: High", "Speed: High", "Width: Narrow", "Thermal: High"] },
{ jointId: "fingers", score: 50, reasons: ["For small fingers"], criteria: ["Torque: High", "Speed: High", "Width: Narrow", "Thermal: High"] },
  ],
  "series-elastic": [
{ jointId: "hip", score: 70, reasons: ["Stable contact, appearance"], criteria: ["Torque: Medium", "Speed: High", "Width: Medium", "Thermal: High"] },
{ jointId: "knee", score: 75, reasons: ["Safe walking, interaction"], criteria: ["Torque: Medium", "Speed: Medium", "Width: Medium", "Thermal: High"] },
{ jointId: "ankle", score: 80, reasons: ["Balance and theme security"], criteria: ["Torque: High", "Speed: High", "Width: Narrow", "Thermal: High"] },
{ jointId: "shoulder", score: 60, reasons: ["Control complexity"], criteria: ["Torque: High", "Speed: High", "Width: Medium", "Thermal: High"] },
{ jointId: "elbow", score: 65, reasons: ["Safe interaction"], criteria: ["Torque: High", "Speed: Medium", "Width: Medium", "Thermal: High"] },
{ jointId: "wrist", score: 72, reasons: ["Sensitive appearance"], criteria: ["Torque: High", "Speed: High", "Width: Narrow", "Thermal: High"] },
{ jointId: "hand", score: 78, reasons: ["Gripping movement range"], criteria: ["Torque: High", "Speed: High", "Width: Narrow", "Thermal: High"] },
{ jointId: "fingers", score: 80, reasons: ["Safe finger contact"], criteria: ["Torque: Very High", "Speed: High", "Width: Very Narrow", "Thermal: High"] },
  ],
  "variable-stiffness": [
{ jointId: "hip", score: 65, reasons: ["Hardness variation, safe"], criteria: ["Torque: Medium", "Speed: High", "Width: High (dual motor)", "Thermal: High"] },
{ jointId: "knee", score: 68, reasons: ["Variable hardness, walking"], criteria: ["Torque: Medium", "Speed: High", "Width: High", "Thermal: High"] },
{ jointId: "ankle", score: 60, reasons: ["Stability"], criteria: ["Torque: High", "Speed: Medium", "Width: High", "Thermal: High"] },
{ jointId: "shoulder", score: 55, reasons: ["Very complex"], criteria: ["Torque: High", "Speed: High", "Width: High", "Thermal: High"] },
    { jointId: "elbow", score: 60, reasons: ["Güvenli etkileşim"], criteria: ["Tork: Düşük", "Hız: Orta", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "wrist", score: 58, reasons: ["Sertlik değişimi gereksiz olabilir"], criteria: ["Tork: Düşük", "Hız: Yüksek", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "hand", score: 55, reasons: ["Karmaşık"], criteria: ["Tork: Düşük", "Hız: Yüksek", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "fingers", score: 50, reasons: ["Oversized için iki motor"], criteria: ["Tork: Çok Düşük", "Hız: Yüksek", "Ağırlık: Yüksek", "Thermal:: İyi"] },
  ],
  "linear-actuator": [
    { jointId: "hip", score: 40, reasons: ["Doğrusal, dönüşümlü değil"], criteria: ["Tork: N/A", "Hız: Düşük", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "knee", score: 45, reasons: ["Doğrusal aktüasyon gerekirse"], criteria: ["Tork: N/A", "Hız: Düşük", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "ankle", score: 35, reasons: ["Doğrusal hareket sınırlı"], criteria: ["Tork: N/A", "Hız: Düşük", "Ağırlık: Orta", "Thermal:: İyi"] },
    { jointId: "shoulder", score: 30, reasons: ["Uygun değil"], criteria: ["Tork: N/A", "Hız: Düşük", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "elbow", score: 35, reasons: ["Uygun değil"], criteria: ["Tork: N/A", "Hız: Düşük", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "wrist", score: 25, reasons: ["Uygun değil"], criteria: ["Tork: N/A", "Hız: Düşük", "Ağırlık: Orta", "Thermal:: İyi"] },
    { jointId: "hand", score: 50, reasons: ["Parmak doğrusal hareketi için"], criteria: ["Tork: N/A", "Hız: Orta", "Ağırlık: Orta", "Thermal:: İyi"] },
    { jointId: "fingers", score: 55, reasons: ["Parmak doğrusal hareketi için"], criteria: ["Tork: N/A", "Hız: Orta", "Ağırlık: Düşük", "Thermal:: İyi"] },
  ],
  "hydraulic-actuator": [
    { jointId: "hip", score: 70, reasons: ["Çok yüksek tork, ağır robotlar"], criteria: ["Tork: Çok Yüksek", "Hız: Düşük", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "knee", score: 65, reasons: ["Yüksek yük"], criteria: ["Tork: Çok Yüksek", "Hız: Düşük", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "ankle", score: 45, reasons: ["Gürültü, karmaşık"], criteria: ["Tork: Yüksek", "Hız: Orta", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "shoulder", score: 60, reasons: ["Ağır yük omozu"], criteria: ["Tork: Çok Yüksek", "Hız: Düşük", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "elbow", score: 55, reasons: ["Yüksek tork"], criteria: ["Tork: Yüksek", "Hız: Düşük", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "wrist", score: 25, reasons: ["Çok büyük"], criteria: ["Tork: Fazla", "Hız: Düşük", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "hand", score: 15, reasons: ["Çok büyük"], criteria: ["Tork: Fazla", "Hız: Düşük", "Ağırlık: Yüksek", "Thermal:: İyi"] },
    { jointId: "fingers", score: 10, reasons: ["Çok büyük"], criteria: ["Tork: Fazla", "Hız: Düşük", "Ağırlık: Yüksek", "Thermal:: İyi"] },
  ],
  "pneumatic-actuator": [
    { jointId: "hip", score: 45, reasons: ["Hafif ama düşük tork"], criteria: ["Tork: Düşük", "Hız: Yüksek", "Ağırlık: Düşük", "Thermal:: İyi"] },
    { jointId: "knee", score: 50, reasons: ["Hızlı ama hassas değil"], criteria: ["Tork: Düşük", "Hız: Yüksek", "Ağırlık: Düşük", "Thermal:: İyi"] },
    { jointId: "ankle", score: 55, reasons: ["Hızlı yanıt"], criteria: ["Tork: Düşük", "Hız: Yüksek", "Ağırlık: Düşük", "Thermal:: İyi"] },
    { jointId: "shoulder", score: 35, reasons: ["Düşük tork"], criteria: ["Tork: Düşük", "Hız: Yüksek", "Ağırlık: Düşük", "Thermal:: İyi"] },
    { jointId: "elbow", score: 40, reasons: ["Düşük tork"], criteria: ["Tork: Düşük", "Hız: Yüksek", "Ağırlık: Düşük", "Thermal:: İyi"] },
    { jointId: "wrist", score: 60, reasons: ["Hızlı, hafif"], criteria: ["Tork: Düşük", "Hız: Yüksek", "Ağırlık: Düşük", "Thermal:: İyi"] },
    { jointId: "hand", score: 70, reasons: ["Grippers, hızlı kavrama"], criteria: ["Tork: Düşük", "Hız: Yüksek", "Ağırlık: Düşük", "Thermal:: İyi"] },
    { jointId: "fingers", score: 75, reasons: ["Parmak hareketi için ideal"], criteria: ["Tork: Çok Düşük", "Hız: Yüksek", "Ağırlık: Çok Düşük", "Thermal:: İyi"] },
  ],
};

/* ---------- 6. İLGİLİ KATEGORİLER (Görsel bağlantılar) ---------- */

const RELATED_MAP = {
  "robot-motorlari": ["dc-robot-motorlari", "servo-motorlari", "harmonik-drive"],
  "dc-robot-motorlari": ["dc-motor", "dc-hiz-kontrol", "dc-tork-ozelligi"],
  "step-motorlari": ["step-acisi", "step-resonans", "servo-motorlari"],
  "servo-motorlari": ["servo-encoder", "dc-robot-motorlari", "harmonik-drive"],
  "harmonik-drive": ["harmonik-oran", "servo-motorlari", "lineer-aktuator"],
  "lineer-aktuator": ["lineer-hiz", "harmonik-drive", "servo-motorlari"],
  "dc-motor": ["dc-baslangic-torku", "robot-motorlari", "ac-induktion"],
  "ac-induktion": ["ac-slip", "dc-motor", "synchronous"],
  "internal-combustion": ["ice-compression", "hybrid", "otomotiv-motorlari"],
  "hydraulic-pumps": ["hyd-pressure", "pneumatic-cylinders", "hidrolik-pnomatik"],
  /* Yeni merkez ilişkileri */
  "robot-motors-actuators": ["bldc", "pmsm", "frameless-torque", "direct-drive", "harmonic-drive", "cycloidal-drive"],
  "bldc": ["pmsm", "frameless-torque", "direct-drive", "robot-motors-actuators"],
  "pmsm": ["bldc", "frameless-torque", "direct-drive", "robot-motors-actuators"],
  "frameless-torque": ["direct-drive", "harmonic-drive", "robot-motors-actuators"],
  "direct-drive": ["frameless-torque", "quasi-direct-drive", "robot-motors-actuators"],
  "quasi-direct-drive": ["direct-drive", "harmonic-drive", "robot-motors-actuators"],
  "harmonic-drive": ["cycloidal-drive", "planetary-gear-actuator", "robot-motors-actuators"],
  "cycloidal-drive": ["harmonic-drive", "planetary-gear-actuator", "robot-motors-actuators"],
  "planetary-gear-actuator": ["harmonic-drive", "cycloidal-drive", "robot-motors-actuators"],
  "integrated-servo": ["series-elastic", "bldc", "robot-motors-actuators"],
  "series-elastic": ["variable-stiffness", "integrated-servo", "robot-motors-actuators"],
  "variable-stiffness": ["series-elastic", "integrated-servo", "robot-motors-actuators"],
  "linear-actuator": ["hydraulic-actuator", "pneumatic-actuator", "robot-motors-actuators"],
  "hydraulic-actuator": ["pneumatic-actuator", "linear-actuator", "robot-motors-actuators"],
  "pneumatic-actuator": ["hydraulic-actuator", "linear-actuator", "robot-motors-actuators"],
};

/* ---------- Router & State ---------- */

const routes = {
  home: renderHome,
  motor: renderMotorDetail,
  category: renderCategory,
  tech: renderTech,
  joint: renderJointGallery,
  evaluation: renderMotorJointEvaluation,
};

let currentRoute = "home";
let currentCategoryId = null;
let currentSubcatId = null;
let currentJointId = null;
let currentMotorId = null;
let breadcrumbHistory = []; // array of {label, route, params}

const mainContent = document.getElementById("mainContent");
const breadcrumbEl = document.getElementById("breadcrumb");
const backBtn = document.getElementById("backBtn");
const homeBtn = document.getElementById("homeBtn");
const globalSearch = document.getElementById("globalSearch");
const searchBtn = document.getElementById("searchBtn");
const relatedPanel = document.getElementById("relatedPanel");
const relatedGrid = document.getElementById("relatedGrid");
const relatedClose = document.getElementById("relatedClose");
const relatedToggleBtn = document.getElementById("relatedToggleBtn");

/* ---------- Utility ---------- */

function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getImg(urlOrEmoji) {
  if (!urlOrEmoji) return fallbackImg("Görsel yok");
  if (
    urlOrEmoji.startsWith("data:") ||
    urlOrEmoji.startsWith("http") ||
    urlOrEmoji.startsWith("assets/") ||
    urlOrEmoji.includes("/")
  ) {
    return urlOrEmoji;
  }
  return svgIcon(urlOrEmoji, "#161d2c", "#00d4ff");
}

/* Motor detayında gösterilecek sayısal veriler Data Bank bilgi tabanından gelir */
let motorKb = null;

function getMotorSpecs(motorId) {
  const def = typeof MOTOR_CONTENT !== "undefined" ? MOTOR_CONTENT[motorId] : null;
  if (!def || !motorKb || !Array.isArray(motorKb.technical_parameters)) return [];
  return (def.paramIds || [])
    .map((id) => motorKb.technical_parameters.find((p) => p.param_id === id))
    .filter(Boolean)
    .map((p) => {
      let v = String(p.parameter_value);
      if (v === "true") v = "Evet";
      else if (v === "false") v = "Hayır";
      const unit = p.parameter_unit && p.parameter_unit !== "None" ? " " + p.parameter_unit : "";
      return { label: String(p.parameter_name).replace(/_/g, " "), value: v + unit };
    });
}

/* ---------- Gerçek görselleri veri katmanına bağla (Aşama 8) ---------- */

function applyRealImages() {
  if (typeof mvCategoryImg !== "function") return;
  if (typeof CATEGORIES !== "undefined") {
    CATEGORIES.forEach((c) => { c.img = mvCategoryImg(c.id); });
  }
  if (typeof SUBCATEGORIES !== "undefined") {
    Object.values(SUBCATEGORIES).forEach((list) =>
      list.forEach((s) => { s.img = mvMotorImg(s.id) || mvTechImg(s.id); })
    );
  }
  if (typeof TECH_CONTENT !== "undefined") {
    Object.values(TECH_CONTENT).forEach((list) =>
      list.forEach((t) => { t.img = mvTechImg(t.id); })
    );
  }
  if (typeof JOINT_GALLERIES !== "undefined") {
    JOINT_GALLERIES.forEach((j) => { j.img = mvJointImg(j.id); });
  }
}

/* ---------- Navigation ---------- */

function navigateTo(route, params = {}) {
  currentRoute = route;
  currentCategoryId = params.categoryId || null;
  currentSubcatId = params.subcatId || null;
  currentJointId = params.jointId || null;
  currentMotorId = params.motorId || null;

  const catLabel = params.categoryName || (findCategoryById(params.categoryId) || {}).name || "Kategori";
  let techLabel = params.subcatName;
  if (!techLabel) {
    const foundTech = findTechById(params.subcatId);
    const foundSub = findSubcatById(params.subcatId);
    techLabel = (foundTech && foundTech.name) || (foundSub && foundSub.name) || "İçerik";
  }
  const jointLabel = params.jointName || (findJointById(params.jointId) || {}).name || "Eklem";
  const motorLabel =
    params.motorName ||
    (typeof MOTOR_CONTENT !== "undefined" && MOTOR_CONTENT[params.motorId] ? MOTOR_CONTENT[params.motorId].title : null) ||
    "Motor";

  if (route === "home") {
    breadcrumbHistory = [{ label: "Ana Sayfa", route: "home", params: {} }];
  } else if (route === "category") {
    breadcrumbHistory = [
      { label: "Ana Sayfa", route: "home", params: {} },
      { label: catLabel, route: "category", params: { categoryId: params.categoryId } },
    ];
  } else if (route === "tech") {
    breadcrumbHistory = [
      { label: "Ana Sayfa", route: "home", params: {} },
      { label: catLabel, route: "category", params: { categoryId: params.categoryId } },
      { label: techLabel, route: "tech", params: { categoryId: params.categoryId, subcatId: params.subcatId } },
    ];
  } else if (route === "joint") {
    breadcrumbHistory = [
      { label: "Ana Sayfa", route: "home", params: {} },
      { label: "Robot Motorları & Aktüatörler", route: "category", params: { categoryId: "robot-motors-actuators" } },
      { label: jointLabel, route: "joint", params: { jointId: params.jointId } },
    ];
  } else if (route === "evaluation") {
    breadcrumbHistory = [
      { label: "Ana Sayfa", route: "home", params: {} },
      { label: "Robot Motorları & Aktüatörler", route: "category", params: { categoryId: "robot-motors-actuators" } },
      { label: "Motor-Eklem Uygunluk Değerlendirmesi", route: "evaluation", params: {} },
    ];
  } else if (route === "motor") {
    breadcrumbHistory = [
      { label: "Ana Sayfa", route: "home", params: {} },
      { label: "Motor Türleri", route: "home", params: {} },
      { label: motorLabel, route: "motor", params: { motorId: params.motorId } },
    ];
  }

  renderBreadcrumb();
  updateRelatedPanel();
  if (typeof disposeMotor3D === "function") disposeMotor3D();
  routes[route](params);
  window.scrollTo(0, 0);
}

function goBack() {
  if (breadcrumbHistory.length <= 1) {
    navigateTo("home");
    return;
  }
  breadcrumbHistory.pop();
  const prev = breadcrumbHistory[breadcrumbHistory.length - 1];
  navigateTo(prev.route, prev.params);
}

/* ---------- Breadcrumb ---------- */

function renderBreadcrumb() {
  breadcrumbEl.innerHTML = "";
  breadcrumbHistory.forEach((item, idx) => {
    const li = document.createElement("li");
    const isLast = idx === breadcrumbHistory.length - 1;

    if (isLast) {
      const span = document.createElement("span");
      span.className = "crumb-current";
      span.textContent = item.label;
      li.appendChild(span);
    } else {
      const a = document.createElement("span");
      a.className = "crumb-link";
      a.textContent = item.label;
      a.style.cursor = "pointer";
      a.addEventListener("click", () => navigateTo(item.route, item.params));
      li.appendChild(a);
    }

    breadcrumbEl.appendChild(li);
  });
}

/* ---------- Related Panel ---------- */

function updateRelatedPanel() {
  let relatedIds = [];

  if (currentRoute === "category" && RELATED_MAP[currentCategoryId]) {
    relatedIds = RELATED_MAP[currentCategoryId];
  } else if (currentRoute === "tech" && currentSubcatId && RELATED_MAP[currentSubcatId]) {
    relatedIds = RELATED_MAP[currentSubcatId];
  } else if (currentRoute === "joint" && currentJointId && RELATED_MAP[currentJointId]) {
    relatedIds = RELATED_MAP[currentJointId];
  } else if (currentRoute === "motor" && currentMotorId && typeof MOTOR_ORDER !== "undefined") {
    relatedIds = MOTOR_ORDER.filter((id) => id !== currentMotorId);
  } else if (currentRoute === "evaluation") {
    relatedIds = Object.keys(MOTOR_JOINT_SUITABILITY);
  } else if (currentRoute === "home") {
    relatedIds = CATEGORIES.map((c) => c.id);
  }

  relatedGrid.innerHTML = "";
  relatedPanel.classList.remove("open");
  if (relatedToggleBtn) relatedToggleBtn.setAttribute("aria-expanded", "false");

  if (relatedIds.length === 0) {
    if (relatedToggleBtn) relatedToggleBtn.hidden = true;
    return;
  }
  if (relatedToggleBtn) relatedToggleBtn.hidden = false;

  relatedIds.forEach((id) => {
    const motorDef = typeof MOTOR_CONTENT !== "undefined" ? MOTOR_CONTENT[id] : null;
    if (motorDef) {
      const el = document.createElement("div");
      el.className = "related-card";
      el.innerHTML = `
        <div class="related-img"><img src="${typeof mvMotorImg === "function" ? mvMotorImg(id) : ""}" alt="${escapeHtml(motorDef.title)} şeması" loading="lazy" /></div>
        <div class="related-info">
          <div class="related-title">${escapeHtml(motorDef.title)}</div>
          <div class="related-desc">${escapeHtml(motorDef.tagline)}</div>
        </div>
      `;
      el.addEventListener("click", () => {
        navigateTo("motor", { motorId: id });
        relatedPanel.classList.remove("open");
        if (relatedToggleBtn) relatedToggleBtn.setAttribute("aria-expanded", "false");
      });
      relatedGrid.appendChild(el);
      return;
    }
    const subcat = findSubcatById(id);
    const tech = findTechById(id);
    const cat = CATEGORIES.find((c) => c.id === id);
    const joint = findJointById(id);

    if (subcat) {
      const el = document.createElement("div");
      el.className = "related-card";
      el.innerHTML = `
        <div class="related-img">
          <img src="${getImg(subcat.img)}" alt="${escapeHtml(subcat.name)}" loading="lazy" />
        </div>
        <div class="related-info">
          <div class="related-title">${escapeHtml(subcat.name)}</div>
          <div class="related-desc">${escapeHtml(subcat.desc)}</div>
        </div>
      `;
      el.addEventListener("click", () => {
        const catId = Object.keys(SUBCATEGORIES).find((k) => SUBCATEGORIES[k].some((s) => s.id === id));
        navigateTo("category", { categoryId: catId, categoryName: CATEGORIES.find((c) => c.id === catId)?.name });
        relatedPanel.classList.remove("open");
      });
      relatedGrid.appendChild(el);
    } else if (tech) {
      const el = document.createElement("div");
      el.className = "related-card";
      const hasSource = tech.source ? true : false;
      el.innerHTML = `
        <div class="related-img">
          <img src="${getImg(tech.img)}" alt="${escapeHtml(tech.name)}" loading="lazy" />
        </div>
        <div class="related-info">
          <div class="related-title">${escapeHtml(tech.name)}</div>
          <div class="related-desc">${escapeHtml(tech.desc)}</div>
        </div>
      `;
      el.addEventListener("click", () => {
        let foundCatId = null;
        let foundSubId = null;
        for (const [catId, subs] of Object.entries(SUBCATEGORIES)) {
          const found = subs.find((s) => s.id === id);
          if (found) { foundCatId = catId; foundSubId = id; break; }
        }
        navigateTo("tech", {
          categoryId: foundCatId,
          categoryName: CATEGORIES.find((c) => c.id === foundCatId)?.name,
          subcatId: foundSubId,
          subcatName: tech.name,
        });
        relatedPanel.classList.remove("open");
      });
      relatedGrid.appendChild(el);
    } else if (cat) {
      const el = document.createElement("div");
      el.className = "related-card";
      el.innerHTML = `
        <div class="related-img">
          <img src="${getImg(cat.img)}" alt="${escapeHtml(cat.name)}" loading="lazy" />
        </div>
        <div class="related-info">
          <div class="related-title">${escapeHtml(cat.name)}</div>
          <div class="related-desc">${escapeHtml(cat.desc)}</div>
        </div>
      `;
      el.addEventListener("click", () => {
        navigateTo("category", { categoryId: cat.id, categoryName: cat.name });
        relatedPanel.classList.remove("open");
      });
      relatedGrid.appendChild(el);
    } else if (joint) {
      const el = document.createElement("div");
      el.className = "related-card";
      el.innerHTML = `
        <div class="related-img">
          <img src="${getImg(joint.img || joint.icon)}" alt="${escapeHtml(joint.name)}" loading="lazy" />
        </div>
        <div class="related-info">
          <div class="related-title">${escapeHtml(joint.name)}</div>
          <div class="related-desc">${escapeHtml(joint.desc)}</div>
        </div>
      `;
      el.addEventListener("click", () => {
        navigateTo("joint", { jointId: joint.id, jointName: joint.name });
        relatedPanel.classList.remove("open");
      });
      relatedGrid.appendChild(el);
    }
  });
}

/* ---------- Data Finders ---------- */

function findCategoryById(id) {
  return CATEGORIES.find((c) => c.id === id);
}

function findSubcatById(id) {
  for (const subs of Object.values(SUBCATEGORIES)) {
    const found = subs.find((s) => s.id === id);
    if (found) return found;
  }
  return null;
}

function findTechById(id) {
  for (const techs of Object.values(TECH_CONTENT)) {
    const found = techs.find((t) => t.id === id);
    if (found) return found;
  }
  return null;
}

function findJointById(id) {
  return JOINT_GALLERIES.find((j) => j.id === id);
}

function getSubcatsForCategory(catId) {
  return SUBCATEGORIES[catId] || [];
}

function getTechsForSubcat(subcatId) {
  return TECH_CONTENT[subcatId] || [];
}

function getJointSuitability(motorId) {
  return MOTOR_JOINT_SUITABILITY[motorId] || [];
}

function findCategoryIdForTech(techId) {
  for (const [catId, subs] of Object.entries(SUBCATEGORIES)) {
    if (subs.some((s) => s.id === techId)) return catId;
  }
  return null;
}

function findCategoryNameForTech(techId) {
  const catId = findCategoryIdForTech(techId);
  return catId ? CATEGORIES.find((c) => c.id === catId)?.name : "Kategori";
}

function getRelatedTechs(subcatId) {
  const relatedIds = RELATED_MAP[subcatId] || [];
  const result = [];
  relatedIds.forEach((id) => {
    const t = findTechById(id);
    if (t && !result.some((r) => r.id === t.id)) result.push(t);
  });
  if (result.length === 0) {
    const all = getTechsForSubcat(subcatId);
    all.forEach((t) => {
      if (t.id !== subcatId && !result.some((r) => r.id === t.id)) result.push(t);
    });
  }
  return result.slice(0, 4);
}

/* ---------- Renderers ---------- */

function renderHome(params = {}) {
  const searchTerm = (params.search || "").toLowerCase();

  let filtered = CATEGORIES;
  if (searchTerm) {
    filtered = CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(searchTerm) ||
        c.desc.toLowerCase().includes(searchTerm) ||
        c.tag.toLowerCase().includes(searchTerm)
    );
  }

  let html = `
    <div class="page-container">
      <div class="page-header">
        <h1 class="page-title">Motorları Keşfedin</h1>
        <p class="page-subtitle">Alt başlıklardan bir motor seçin; “Detaya Gir” ile 3D modelini yakından inceleyin.</p>
      </div>
  `;

  /* Alt başlık 1: Motor Türleri — her kartta Detaya Gir butonu */
  if (!searchTerm && typeof MOTOR_CONTENT !== "undefined") {
    html += `<div class="home-section"><h2 class="home-section-title">Motor Türleri</h2><div class="motor-home-grid">`;
    MOTOR_ORDER.forEach((id) => {
      const m = MOTOR_CONTENT[id];
      html += `
        <div class="motor-home-card">
          <div class="motor-home-media"><img src="${typeof mvMotorImg === "function" ? mvMotorImg(id) : ""}" alt="${escapeHtml(m.title)} şeması" loading="lazy" /></div>
          <div class="motor-home-body">
            <span class="motor-home-tag" style="border-color:${m.accent}55; color:${m.accent};">${escapeHtml(m.tag)}</span>
            <h3>${escapeHtml(m.title)}</h3>
            <p>${escapeHtml(m.tagline)}</p>
            <button type="button" class="motor-detail-btn" onclick="appNavigate('motor', { motorId: '${id}' })">Detaya Gir →</button>
          </div>
        </div>`;
    });
    html += `</div></div>`;
  }

  /* Alt başlık 2: Bileşenler */
  if (!searchTerm && typeof COMPONENT_CONTENT !== "undefined") {
    html += `<div class="home-section"><h2 class="home-section-title">Bileşenler</h2><div class="component-grid">`;
    COMPONENT_CONTENT.forEach((c) => {
      html += `
        <div class="component-card">
          <img src="assets/images/${c.img}" alt="${escapeHtml(c.title)} şeması" loading="lazy" />
          <h3>${escapeHtml(c.title)}</h3>
          <p>${escapeHtml(c.desc)}</p>
          <div class="component-detail-text">${escapeHtml(c.detail)}</div>
        </div>`;
    });
    html += `</div></div>`;
  }

  /* Alt başlık 3: Kategoriler */
  html += `<div class="home-section"><h2 class="home-section-title">Kategoriler</h2><div class="category-grid">`;

  if (filtered.length === 0) {
    html += `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-icon">🔍</div>
        <div class="empty-title">Eşleşen kategori bulunamadı</div>
        <div class="empty-desc">Arama teriminizi değiştirin veya başka bir kategori deneyin.</div>
      </div>
    `;
  } else {
    filtered.forEach((cat) => {
      html += `
        <div class="visual-card" onclick="appNavigate('category', { categoryId: '${cat.id}', categoryName: '${escapeHtml(cat.name)}' })">
          <img class="visual-card-img" src="${getImg(cat.img)}" alt="${escapeHtml(cat.name)} görseli" loading="lazy" />
          <div class="visual-card-overlay">
            <span class="visual-card-tag">${escapeHtml(cat.tag)}</span>
            <h2 class="visual-card-title">${escapeHtml(cat.name)}</h2>
            <p class="visual-card-desc">${escapeHtml(cat.desc)}</p>
          </div>
          <div class="visual-card-footer">
            <span class="card-click-hint">Kategoriyi Aç</span>
            <div class="card-arrow">→</div>
          </div>
        </div>
      `;
    });
  }

  html += `</div></div>`;

  /* Alt başlık 4: Eklemler */
  if (!searchTerm && typeof JOINT_GALLERIES !== "undefined") {
    html += `<div class="home-section"><h2 class="home-section-title">Eklemler</h2><div class="motor-home-grid">`;
    JOINT_GALLERIES.forEach((j) => {
      html += `
        <div class="motor-home-card">
          <div class="motor-home-media"><img src="${getImg(j.img || j.icon)}" alt="${escapeHtml(j.name)} şeması" loading="lazy" /></div>
          <div class="motor-home-body">
            <h3>${escapeHtml(j.name)}</h3>
            <p>${escapeHtml(j.desc)}</p>
            <button type="button" class="motor-detail-btn" onclick="appNavigate('joint', { jointId: '${j.id}' })">İncele →</button>
          </div>
        </div>`;
    });
    html += `</div></div>`;
  }

  html += `</div>`;
  mainContent.innerHTML = html;
}

/* ---------- Motor Detayı: başlığın hemen altında 3D gösterim ---------- */

function renderMotorDetail(params = {}) {
  const motor = typeof MOTOR_CONTENT !== "undefined" ? MOTOR_CONTENT[params.motorId] : null;
  if (!motor) {
    renderNotFound();
    return;
  }

  const partDefs = (window.MOTOR3D_PART_DEFS || {})[params.motorId] || [];
  const specs = getMotorSpecs(params.motorId);
  const specRows = specs.length
    ? specs.map((s) => `<div class="motor-spec-row"><span>${escapeHtml(s.label)}</span><strong>${escapeHtml(s.value)}</strong></div>`).join("")
    : `<p class="motor-missing-note">Bu motor ailesine ait sayısal teknik değer Data Bank verilerinde bulunmamaktadır. Değer uydurulmamıştır.</p>`;
  const jointChips = (motor.joints || [])
    .map((jid) => {
      const j = (typeof JOINT_GALLERIES !== "undefined" ? JOINT_GALLERIES : []).find((x) => x.id === jid);
      return j ? `<button type="button" class="motor-chip" onclick="appNavigate('joint', { jointId: '${jid}' })">${escapeHtml(j.name)}</button>` : "";
    })
    .join("");

  const html = `
    <div class="page-container">
      <div class="category-page-header">
        <div class="cat-icon" style="border-color:${motor.accent}55;">
          <img src="${typeof mvMotorImg === "function" ? mvMotorImg(params.motorId) : ""}" alt="${escapeHtml(motor.title)} şeması" />
        </div>
        <div class="cat-info">
          <h1>${escapeHtml(motor.title)}</h1>
          <p>${escapeHtml(motor.tagline)} <span class="motor-tag-inline">${escapeHtml(motor.tag)}</span></p>
        </div>
      </div>

            <section class="motor3d-hero" aria-label="3D motor modeli">
        <div class="motor3d-stage">
          <div class="motor3d-mount" id="motor3dMount"></div>
          <div class="motor3d-overlay">
            <span class="motor3d-badge">3D İnceleme</span>
            <div class="motor3d-overlay-right">
              <button type="button" class="motor3d-icon-btn" id="motor3dAutoRotate" aria-pressed="true" aria-label="Otomatik döndürmeyi aç/kapat" title="Otomatik döndürme">⟳</button>
              <button type="button" class="motor3d-icon-btn" id="motor3dReset" aria-label="Görünümü sıfırla" title="Görünümü sıfırla">⌖</button>
            </div>
          </div>
        </div>
        <div class="motor3d-controls">
          <div class="motor3d-controls-row">
            <div>
              <div class="motor3d-label">Görünüm modu</div>
              <div class="motor3d-views" role="group" aria-label="Görünüm modu">
                <button type="button" class="motor3d-view-btn active" data-motor-view="normal">Normal</button>
                <button type="button" class="motor3d-view-btn" data-motor-view="exploded">Patlatılmış</button>
                <button type="button" class="motor3d-view-btn" data-motor-view="section">Kesit</button>
              </div>
            </div>
            <div style="flex:1; min-width:260px;">
              <div class="motor3d-label">Parçalar (seçmek için tıklayın)</div>
              <div class="motor3d-parts">
                ${partDefs.map((p) => `<button type="button" class="motor3d-part-chip" data-motor-part="${p.key}">${escapeHtml(p.label)}</button>`).join("")}
              </div>
            </div>
          </div>
          <p class="motor3d-info" id="motor3dInfo">Parçaları görmek için modelin üzerine tıklayın veya yukarıdaki etiketleri seçin.</p>
          <p class="motor3d-hint"><span>🖱 Döndür: sürükle</span><span>⊕ Yakınlaş: tekerlek</span><span>◎ Parça: tıkla</span><span>Temsili 3D model (CAD değildir)</span></p>
        </div>
      </section>

      <div class="motor-detail-grid">
        <section class="motor-detail-card">
          <h2>${escapeHtml(motor.title)} Nedir?</h2>
          ${motor.longDesc.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
        </section>

        <section class="motor-detail-card">
          <h2>Nasıl Çalışır?</h2>
          <ol class="motor-how-list">
            ${motor.howItWorks.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
          </ol>
        </section>

        <section class="motor-detail-card">
          <h2>Teknik Veriler</h2>
          ${specRows}
          <p class="motor-spec-note">Değerler Data Bank verilerinden derlenmiştir; bulunmayan değerler uydurulmamıştır.</p>
        </section>

        <section class="motor-detail-card motor-proscons">
          <div>
            <h3>✔ Güçlü Yönler</h3>
            <ul>${motor.pros.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
          </div>
          <div>
            <h3>⚠ Dikkat Edilecekler</h3>
            <ul>${motor.cons.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
          </div>
        </section>

        <section class="motor-detail-card">
          <h2>Kullanım Alanları</h2>
          <div class="motor-usage">
            ${motor.usage.map((u) => `<span>${escapeHtml(u)}</span>`).join("")}
          </div>
          <h3 class="motor-sub-h">Sık Kullanıldığı Eklemler</h3>
          <div class="motor-joints">${jointChips}</div>
        </section>
      </div>

      <div class="motor-detail-actions">
        <button type="button" class="compare-btn" onclick="appNavigate('home')">← Tüm Motorlar</button>
        <a class="compare-btn" style="display:inline-block; text-decoration:none;" href="research.html?q=${encodeURIComponent(motor.title + " nedir")}">🤖 AI Asistanı'na Sor</a>
        <a class="compare-btn" style="display:inline-block; text-decoration:none;" href="selection.html">🦿 Eklemine Uygun Motoru Bul</a>
      </div>
    </div>
  `;

  mainContent.innerHTML = html;
  if (typeof mountMotor3D === "function") {
    mountMotor3D(document.getElementById("motor3dMount"), params.motorId);
  }
}

function renderCategory(params = {}) {
  const cat = findCategoryById(params.categoryId);
  if (!cat) {
    renderNotFound();
    return;
  }

  const subcats = getSubcatsForCategory(params.categoryId);
  const searchTerm = (params.search || "").toLowerCase();
  const filteredSubcats = searchTerm
    ? subcats.filter(
        (s) =>
          s.name.toLowerCase().includes(searchTerm) ||
          s.desc.toLowerCase().includes(searchTerm) ||
          s.tag.toLowerCase().includes(searchTerm)
      )
    : subcats;

  let html = `
    <div class="page-container">
      <div class="category-page-header">
        <div class="cat-icon" style="border-color:${cat.color || "#161d2c"}40;">
          <img src="${getImg(cat.img)}" alt="${escapeHtml(cat.name)} şeması" />
        </div>
        <div class="cat-info">
          <h1>${escapeHtml(cat.name)}</h1>
          <p>${escapeHtml(cat.desc)}</p>
        </div>
      </div>

      <div class="subcategory-grid">
  `;

  if (filteredSubcats.length === 0) {
    html += `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-icon">📭</div>
        <div class="empty-title">Alt kategori bulunamadı</div>
        <div class="empty-desc">Bu kategoriye ait alt kategori veya arama sonucu yok.</div>
      </div>
    `;
  } else {
    filteredSubcats.forEach((sub) => {
      html += `
        <div class="subcat-card" onclick="appNavigate('tech', { categoryId: '${params.categoryId}', categoryName: '${escapeHtml(cat.name)}', subcatId: '${sub.id}', subcatName: '${escapeHtml(sub.name)}' })">
          <img class="subcat-img" src="${getImg(sub.img)}" alt="${escapeHtml(sub.name)} görseli" loading="lazy" />
          <div class="subcat-content">
            <span class="subcat-tag">${escapeHtml(sub.tag)}</span>
            <h2 class="subcat-title">${escapeHtml(sub.name)}</h2>
            <p class="subcat-desc">${escapeHtml(sub.desc)}</p>
          </div>
        </div>
      `;
    });
  }

  html += `</div></div>`;
  mainContent.innerHTML = html;
}

/* ---------- Alt Kategori: Teknik Bilgi Başlıkları Listesi (Aşama 8) ---------- */

function renderSubcatTechList(sub, params) {
  const cat = findCategoryById(params.categoryId);
  const catName = cat ? cat.name : params.categoryName || "Kategori";
  const items = getTechsForSubcat(sub.id) || [];

  let cards = "";
  if (!items.length) {
    cards = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-icon">📭</div>
        <div class="empty-title">Teknik içerik bulunamadı</div>
        <div class="empty-desc">Bu alt kategori için tanımlı teknik bilgi başlığı yok. İçerik uydurulmamıştır.</div>
      </div>`;
  } else {
    items.forEach((t) => {
      const hasSrc = t.source && t.source.name;
      const srcLine = hasSrc
        ? `<div class="tech-card-source">📄 Data Bank verisi · Sayfa ${escapeHtml(t.source.page)}${t.source.section ? " · " + escapeHtml(t.source.section) : ""}</div>`
        : `<div class="tech-card-source missing">⚠️ Bu teknik bilgi mevcut makalelerde bulunmamaktadır.</div>`;
      cards += `
        <div class="tech-card" onclick="appNavigate('tech', { categoryId: '${params.categoryId}', categoryName: '${escapeHtml(catName)}', subcatId: '${t.id}', subcatName: '${escapeHtml(t.name)}' })">
          <div class="tech-card-media">
            <img class="tech-card-img" src="${getImg(t.img)}" alt="${escapeHtml(t.name)} teknik şeması" loading="lazy" />
          </div>
          <div class="tech-card-body">
            <span class="tech-card-tag">${escapeHtml(sub.tag)}</span>
            <h3 class="tech-card-title">${escapeHtml(t.name)}</h3>
            <p class="tech-card-desc">${escapeHtml(t.desc)}</p>
            ${srcLine}
          </div>
        </div>`;
    });
  }

  mainContent.innerHTML = `
    <div class="page-container">
      <div class="category-page-header">
        <div class="cat-icon" style="border-color:${sub.color || "#00d4ff"}40;">
          <img src="${getImg(sub.img)}" alt="${escapeHtml(sub.name)} şeması" />
        </div>
        <div class="cat-info">
          <h1>${escapeHtml(sub.name)}</h1>
          <p>${escapeHtml(sub.desc)}</p>
        </div>
      </div>

      <div class="subcat-hero">
        <img class="subcat-hero-img" src="${getImg(sub.img)}" alt="${escapeHtml(sub.name)} teknik şeması" />
        <div class="subcat-hero-overlay">
          <span class="subcat-tag">${escapeHtml(sub.tag)}</span>
          <h2>${escapeHtml(sub.name)}</h2>
          <p>${escapeHtml(sub.desc)}</p>
        </div>
      </div>

      <div class="tech-section">
        <h3>Teknik Bilgi Başlıkları (${items.length})</h3>
        <div class="tech-card-grid">${cards}</div>
      </div>

      <div style="margin-top:20px;">
        <button class="compare-btn" onclick="appNavigate('category', { categoryId: '${params.categoryId}', categoryName: '${escapeHtml(catName)}' })">← ${escapeHtml(catName)} kategorisine dön</button>
        <a class="compare-btn" style="display:inline-block; margin-left:10px; text-decoration:none;" href="research.html?q=${encodeURIComponent(sub.name)}">🤖 AI Asistanı'na Sor →</a>
      </div>
    </div>
  `;
}

function renderTech(params = {}) {
  const tech = findTechById(params.subcatId);
  if (!tech) {
    // subcatId bir alt kategori kimliği olabilir → teknik başlıklar listesini göster
    const sub = findSubcatById(params.subcatId);
    if (sub) {
      renderSubcatTechList(sub, params);
      return;
    }
    renderNotFound();
    return;
  }

  const cat = findCategoryById(params.categoryId);

  let html = `
    <div class="page-container">
      <div class="category-page-header">
        <div class="cat-icon" style="border-color:${tech.source ? "#10b98140" : "#f59e0b40"};">
          <img src="${getImg(tech.img)}" alt="${escapeHtml(tech.name)} şeması" />
        </div>
        <div class="cat-info">
          <h1>${escapeHtml(tech.name)}</h1>
          <p>${escapeHtml(tech.desc)}</p>
        </div>
      </div>

      <div class="tech-content">
        <div class="tech-main">
          <div class="tech-hero">
            <img class="tech-hero-img" src="${getImg(tech.img)}" alt="${escapeHtml(tech.name)} teknik görsel" loading="lazy" />
            <div class="tech-hero-overlay">
              <h2 class="tech-hero-title">${escapeHtml(tech.name)}</h2>
              <div class="tech-hero-subtitle">${escapeHtml(tech.desc)}</div>
            </div>
          </div>

          ${tech.specs
            ? `
            <div class="tech-specs">
              ${tech.specs
                .map(
                  (s) => `
                  <div class="spec-card">
                    <div class="spec-label">${escapeHtml(s.label)}</div>
                    <div class="spec-value ${s.accent ? "accent" : ""}">${escapeHtml(s.value)}</div>
                  </div>
                `
                )
                .join("")}
            </div>
            `
            : ""
          }

          ${
            tech.details
              ? `
              <div class="tech-section">
                <h3>Detaylı Teknik Özellikler</h3>
                <div class="tech-details-grid">
                  ${Object.entries(tech.details)
                    .map(
                      ([key, val]) => `
                      <div class="tech-detail-item">
                        <div class="tech-detail-label">${escapeHtml(key)}</div>
                        <div class="tech-detail-value">${escapeHtml(val)}</div>
                      </div>
                    `
                    )
                    .join("")}
                </div>
              </div>
              `
              : ""
          }

          <div class="tech-section">
            <h3>Teknik Kaynak Bilgisi</h3>
            ${
              tech.source
                ? `
                <div class="source-badge">
                  <span>📄</span>
                  Veri kaynağı: Data Bank <br />
                  Sayfa: ${escapeHtml(tech.source.page)} <br />
                  ${tech.source.section ? "Bölüm: " + escapeHtml(tech.source.section) : ""}
                  <br />
                  <span style="font-size:0.75rem; opacity:0.8;">Tür: ${tech.source.type === "scientific" ? "Bilimsel Makale" : tech.source.type === "manufacturer" ? "Üretici Verisi" : "Karmaşık / Genel"}</span>
                </div>
                `
                : `
                <div class="missing-info">
                  ⚠️ <strong>Bu teknik bilgi mevcut makalelerde bulunmamaktadır.</strong><br />
                  Veri bankasında ilgili bir kaynak kaydı bulunamadı. Bilgi uydurulmamıştır.
                </div>
                `
            }
          </div>

          <div class="tech-section">
            <h3>İlgili Teknik Bileşenler</h3>
            <div class="tech-grid">
              ${getRelatedTechs(params.subcatId)
                .map(
                  (t) => `
                  <div class="tech-item" onclick="appNavigate('tech', { categoryId: '${findCategoryIdForTech(t.id)}', categoryName: '${escapeHtml(findCategoryNameForTech(t.id))}', subcatId: '${t.id}', subcatName: '${escapeHtml(t.name)}' })">
                    <img class="tech-item-img" src="${getImg(t.img)}" alt="${escapeHtml(t.name)} teknik şeması" loading="lazy" style="object-fit:contain; background:#05080e; padding:3px;" />
                    <div class="tech-item-title">${escapeHtml(t.name)}</div>
                    <div class="tech-item-desc">${escapeHtml(t.desc)}</div>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        </div>

        <aside class="sidebar">
          <div class="related-card" style="cursor:default; border-color:${cat ? cat.color || "#161d2c" : "#161d2c"}40;">
            <div class="related-img" style="background:${cat ? cat.color || "#161d2c" : "#161d2c"}22; border-color:${cat ? cat.color || "#161d2c" : "#161d2c"}40; color:${cat ? cat.color || "#00d4ff" : "#00d4ff"};">
              ${cat ? cat.icon : "🏷️"}
            </div>
            <div class="related-info">
              <div class="related-title">${cat ? escapeHtml(cat.name) : "Ana Kategori"}</div>
              <div class="related-desc">${cat ? escapeHtml(cat.desc) : "Kategori bilgisi yüklenemedi."}</div>
            </div>
          </div>

          <div class="related-card" style="cursor:default;">
            <div class="related-img" style="background:#10b98122; border-color:#10b98140; color:#10b981;">📚</div>
            <div class="related-info">
              <div class="related-title">Teknik Kaynak</div>
              <div class="related-desc">
                ${
                  tech.source
                    ? "Data Bank, Sayfa " + escapeHtml(tech.source.page)
                    : "Mevcut makalelerde kaynak bulunamadı."
                }
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;

  mainContent.innerHTML = html;
}

/* ---------- YENİ: EKLEM GALERİSİ RENDERER ---------- */

function renderJointGallery(params = {}) {
  const joint = findJointById(params.jointId);
  if (!joint) {
    renderNotFound();
    return;
  }

  // Uygun motorları puana göre sırala
  const motorScores = [];
  for (const [motorId, suitabilityList] of Object.entries(MOTOR_JOINT_SUITABILITY)) {
    const match = suitabilityList.find((s) => s.jointId === joint.id);
    if (match) {
      motorScores.push({ motorId, score: match.score, reasons: match.reasons, criteria: match.criteria });
    }
  }
  motorScores.sort((a, b) => b.score - a.score);

  let html = `
    <div class="page-container">
      <div class="category-page-header">
        <div class="cat-icon" style="border-color:${joint.color || "#00d4ff"}40;">
          <img src="${getImg(joint.img || joint.icon)}" alt="${escapeHtml(joint.name)} şeması" />
        </div>
        <div class="cat-info">
          <h1>${escapeHtml(joint.name)}</h1>
          <p>${escapeHtml(joint.desc)}</p>
        </div>
      </div>

      <div class="tech-content">
        <div class="tech-main">
          <div class="tech-hero">
            <img class="tech-hero-img" src="${getImg(joint.img || joint.icon)}" alt="${escapeHtml(joint.name)} eklem görseli" loading="lazy" />
            <div class="tech-hero-overlay">
              <h2 class="tech-hero-title">${escapeHtml(joint.name)}</h2>
              <div class="tech-hero-subtitle">${escapeHtml(joint.desc)}</div>
            </div>
          </div>

          <div class="tech-specs">
            <div class="spec-card">
              <div class="spec-label">Tipik Tork Gereksinimi</div>
              <div class="spec-value accent">${escapeHtml(joint.typicalTorque)}</div>
            </div>
            <div class="spec-card">
              <div class="spec-label">Tipik Hız</div>
              <div class="spec-value">${escapeHtml(joint.typicalSpeed)}</div>
            </div>
            <div class="spec-card">
              <div class="spec-label">Ağırlık Sınırı</div>
              <div class="spec-value">${escapeHtml(joint.weightLimit)}</div>
            </div>
            <div class="spec-card">
              <div class="spec-label">Önemli Kriterler</div>
              <div class="spec-value">${escapeHtml(joint.criteria.join(" • "))}</div>
            </div>
          </div>

          <div class="tech-section">
            <h3>Bu Ekleme İçin Önerilen Motorlar ve Aktüatörler</h3>
            <div class="tech-grid">
              ${motorScores
                .map(
                  (m) => {
                    const sub = findSubcatById(m.motorId);
                    const subName = sub ? sub.name : m.motorId.toUpperCase();
                    const subIcon = sub ? sub.icon : "⚙️";
                    const subColor = sub ? sub.color : "#00d4ff";
                    return `
                    <div class="tech-item" onclick="appNavigate('tech', { categoryId: 'robot-motors-actuators', categoryName: 'Robot Motorları & Aktüatörler', subcatId: '${m.motorId}', subcatName: '${escapeHtml(subName)}' })">
                      <div class="tech-item-img" style="background:${subColor}22; border-color:${subColor}40; color:${subColor};">${subIcon}</div>
                      <div class="tech-item-title">${escapeHtml(subName)}</div>
                      <div class="tech-item-desc">Uygunluk puanı: <strong>${m.score}/100</strong></div>
                      <div style="margin-top:8px; font-size:0.8rem; color:var(--text-secondary);">${escapeHtml(m.reasons.join(", "))}</div>
                    </div>
                    `;
                  }
                )
                .join("")}
            </div>
          </div>

          <div class="tech-section">
            <h3>Değerlendirme Kriterleri</h3>
            <p style="color:var(--text-secondary); font-size:0.9rem;">
              Uygunluk puanı, bu eklem için gerekli tork, hız, ağırlık, termal sınır ve mekanik yük kriterlerine
              göre motorun karşılaştırmalı değerlendirmesiyle belirlenmiştir. Sayısal teknik veriler
              gerçek üretici katalogları ve bilimsel kaynaklarla doğrulanmalıdır.
            </p>
          </div>
        </div>

        <aside class="sidebar">
          <div class="related-card" style="cursor:default; border-color:${joint.color || "#00d4ff"}40;">
            <div class="related-img">
              <img src="${getImg(joint.img || joint.icon)}" alt="${escapeHtml(joint.name)} şeması" />
            </div>
            <div class="related-info">
              <div class="related-title">${escapeHtml(joint.name)}</div>
              <div class="related-desc">${escapeHtml(joint.desc)}</div>
            </div>
          </div>

          <div class="related-card" style="cursor:default; background:rgba(0,212,255,0.05); border-color:var(--accent-primary)40;">
            <div class="related-img" style="background:#00d4ff22; border-color:#00d4ff40; color:#00d4ff;">📊</div>
            <div class="related-info">
              <div class="related-title">Motor-Eklem Karşılaştırması</div>
              <div class="related-desc">Tüm motor ailelerinin bu eklemedeki uygunluğunu karşılaştırmalı görüntüleyin.</div>
            </div>
          </div>

          <div class="related-card" style="cursor:pointer;" onclick="appNavigate('evaluation', {})">
            <div class="related-img" style="background:#f59e0b22; border-color:#f59e0b40; color:#f59e0b;">🔀</div>
            <div class="related-info">
              <div class="related-title">Tüm Eklemler İçin Karşılaştırma</div>
              <div class="related-desc">Motor-elektronik uygunluk matrisini açın.</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  `;

  mainContent.innerHTML = html;
}

/* ---------- YENİ: MOTOR-EKLEM DEĞERLENDİRME SAYFASI ---------- */

function renderMotorJointEvaluation(params = {}) {
  let html = `
    <div class="page-container">
      <div class="page-header">
        <h1 class="page-title">Motor–Eklem Uygunluk Değerlendirmesi</h1>
        <p class="page-subtitle">Robot motor ailelerinin her bir robot eklemi için karşılaştırmalı uygunluk analizi. Puanlar 0-100 aralığındadır ve teknik kriterlere göre tahminlerindendir.</p>
      </div>

      <div class="category-grid" style="display:flex; flex-direction:column; gap:24px;">
        <div class="tech-section">
          <h3>Uygunluk Matrisi</h3>
          <div style="overflow-x:auto;">
            <table style="width:100%; border-collapse:collapse; background:var(--bg-card); border:1px solid var(--border); border-radius:var(--radius); overflow:hidden;">
              <thead>
                <tr style="background:var(--bg-panel); border-bottom:1px solid var(--border);">
                  <th style="padding:12px; text-align:left; color:var(--text-secondary); font-size:0.85rem;">Motor / Aktüatör</th>
                  ${JOINT_GALLERIES.map(j => `<th style="padding:10px; text-align:center; color:var(--text-secondary); font-size:0.8rem;">${escapeHtml(j.name)}</th>`).join("")}
                </tr>
              </thead>
              <tbody>
                ${Object.entries(MOTOR_JOINT_SUITABILITY)
                  .map(([motorId, list]) => {
                    const sub = findSubcatById(motorId);
                    const name = sub ? sub.name : motorId.toUpperCase();
                    const icon = sub ? sub.icon : "⚙️";
                    const color = sub ? sub.color : "#00d4ff";
                    const rowCells = JOINT_GALLERIES.map(j => {
                      const match = list.find(s => s.jointId === j.id);
                      if (!match) return `<td style="padding:8px; text-align:center; color:var(--text-muted);">-</td>`;
                      const score = match.score;
                      let scoreColor = "#f59e0b";
                      if (score >= 80) scoreColor = "#10b981";
                      else if (score >= 60) scoreColor = "#00d4ff";
                      return `<td style="padding:10px; text-align:center;">
                        <div style="font-weight:700; color:${scoreColor};">${score}</div>
                        <div style="font-size:0.7rem; opacity:0.7;">${match.criteria[0] || ""}</div>
                      </td>`;
                    }).join("");
                    return `<tr style="border-bottom:1px solid var(--border);">
                      <td style="padding:12px; display:flex; align-items:center; gap:10px;">
                        <div style="width:32px; height:32px; border-radius:8px; background:${color}22; border:1px solid ${color}40; display:flex; align-items:center; justify-content:center; font-size:18px;">${icon}</div>
                        <span style="font-weight:600;">${escapeHtml(name)}</span>
                      </td>
                      ${rowCells}
                    </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="tech-section">
          <h3>Nasıl Okunur?</h3>
          <div class="tech-grid">
            <div class="spec-card">
              <div class="spec-label" style="color:#10b981;">80–100</div>
              <div class="spec-value">Çok Uygun</div>
            </div>
            <div class="spec-card">
              <div class="spec-label" style="color:#00d4ff;">60–79</div>
              <div class="spec-value">Uygun</div>
            </div>
            <div class="spec-card">
              <div class="spec-label" style="color:#f59e0b;">40–59</div>
              <div class="spec-value">Kısmi Uygun</div>
            </div>
            <div class="spec-card">
              <div class="spec-label" style="color:#ef4444;">0–39</div>
              <div class="spec-value">Uygun Değil</div>
            </div>
          </div>
          <div class="missing-info">
            ⚠️ <strong>Uyarı:</strong> Bu puanlar genel mühendislik kriterlerine dayalı karşılaştırmalı tahminlerdir.
            Gerçek motor seçiminde üretici katalogları (nominal tork, devir, ağırlık, boyut, termal sınırlar) ve
            ilgili bilimsel kaynaklarla mutlaka doğrulama yapılmalıdır. Veri mevcut kaynaklarda olmayan değerler
            uydurulmamıştır.
          </div>
        </div>
      </div>
    </div>
  `;

  mainContent.innerHTML = html;
}

function renderNotFound() {
  mainContent.innerHTML = `
    <div class="page-container">
      <div class="empty-state">
        <div class="empty-icon">⚠️</div>
        <div class="empty-title">Sayfa Bulunamadı</div>
        <div class="empty-desc">İstediğiniz içerik bulunamadı. Ana sayfaya dönerek tekrar keşfe başlayabilirsiniz.</div>
      </div>
    </div>
  `;
  breadcrumbHistory = [{ label: "Ana Sayfa", route: "home", params: {} }];
  renderBreadcrumb();
  relatedPanel.classList.remove("open");
}

/* ---------- Search ---------- */

function performSearch() {
  const term = globalSearch.value.trim();
  if (!term) {
    navigateTo("home");
    return;
  }
  navigateTo("home", { search: term });
}

searchBtn.addEventListener("click", performSearch);
globalSearch.addEventListener("keypress", (e) => {
  if (e.key === "Enter") performSearch();
});

/* ---------- Global Nav Buttons ---------- */

backBtn.addEventListener("click", goBack);
homeBtn.addEventListener("click", () => navigateTo("home"));

relatedClose.addEventListener("click", () => {
  relatedPanel.classList.remove("open");
  if (relatedToggleBtn) relatedToggleBtn.setAttribute("aria-expanded", "false");
});

if (relatedToggleBtn) {
  relatedToggleBtn.addEventListener("click", () => {
    const isOpen = relatedPanel.classList.toggle("open");
    relatedToggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

/* ---------- Expose for inline onclick ---------- */

window.appNavigate = (route, params) => {
  navigateTo(route, params);
};

/* ---------- Init ---------- */

applyRealImages();
if (typeof fetch === "function") {
  fetch("knowledge_base/technical_knowledge_base.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => { if (j) motorKb = j; })
    .catch(() => {});
}
function routeFromHash() {
  const raw = (window.location.hash || "").replace(/^#/, "");
  const hp = new URLSearchParams(raw);
  const mid = hp.get("motor");
  if (mid && typeof MOTOR_CONTENT !== "undefined" && MOTOR_CONTENT[mid]) {
    navigateTo("motor", { motorId: mid });
    return true;
  }
  return false;
}
if (!routeFromHash()) navigateTo("home");
window.addEventListener("hashchange", () => { routeFromHash(); });
