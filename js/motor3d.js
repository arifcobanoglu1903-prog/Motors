/* ============================================================
   MOTORVERSE — Professional 3D Motor Viewer
   For each motor family, a procedural, explainable 3D model:
   normal / exploded / section views and clickable parts.
   The models are representative; they are not real CAD data.
   ============================================================ */

(function () {
  "use strict";

  /* Part definitions: motor detail chips and the info box are fed from here */
  const PART_DEFS = {
    "frameless-bldc": [
      { key: "stator", label: "Stator", desc: "Stationary ring carrying the windings; mounted to the joint body." },
      { key: "windings", label: "Windings", desc: "Copper coils; convert energy into magnetic field force." },
      { key: "rotor", label: "Rotor", desc: "Rotating inner ring; carries the magnets on it." },
      { key: "magnets", label: "Magnets", desc: "Red/blue poles are permanent magnets that produce rotation." },
      { key: "shaft", label: "Shaft", desc: "Central shaft that transmits motion to the joint output." },
    ],
    pmsm: [
      { key: "housing", label: "Housing", desc: "Outer casing that protects and cools the motor; it has cooling fins." },
      { key: "endbell", label: "End Bell", desc: "Front cover that holds the bearing and shaft." },
      { key: "stator", label: "Stator", desc: "Wound ring inside the housing." },
      { key: "rotor", label: "Rotor", desc: "Rotating part with magnets inside." },
      { key: "magnets", label: "Magnets", desc: "Permanent magnets arranged on the rotor surface." },
      { key: "shaft", label: "Shaft", desc: "Central shaft that carries torque to the output." },
    ],
    "torque-motor": [
      { key: "stator", label: "Stator", desc: "Multi-pole stationary ring; thin and large in diameter." },
      { key: "windings", label: "Windings", desc: "Copper coils with a high pole count." },
      { key: "rotor", label: "Rotor", desc: "Ring that rotates directly without a gearbox." },
      { key: "magnets", label: "Magnets", desc: "Pole magnets on the rotor." },
      { key: "hub", label: "Hub and Shaft", desc: "Hub that transmits motion to the center of the load." },
    ],
    "quasi-direct-drive": [
      { key: "motor", label: "Motor", desc: "High-speed motor section and sun gear." },
      { key: "planets", label: "Planet Gears", desc: "Three planet gears rotating on the carrier." },
      { key: "ring", label: "Ring Gear", desc: "Stationary outer ring; the planets roll on it." },
      { key: "flange", label: "Output Flange", desc: "Output disc where the load is attached." },
      { key: "shaft", label: "Input Shaft", desc: "Fast-spinning shaft of the motor." },
    ],
    "harmonic-drive": [
      { key: "outer", label: "Fixed Ring", desc: "Rigid ring with internal teeth; it does not move." },
      { key: "flexspline", label: "Flexspline", desc: "Thin ring that flexes and engages at two points on every revolution." },
      { key: "wavegen", label: "Wave Generator", desc: "Elliptical cam; flexes the flexible ring in a wave pattern." },
      { key: "shaft", label: "Input Shaft", desc: "Shaft that rotates the wave generator." },
    ],
    cycloidal: [
      { key: "housing", label: "Housing", desc: "Outer housing that carries the pins." },
      { key: "pins", label: "Ring Pins", desc: "Cylindrical pins that the disc lobes contact." },
      { key: "disc", label: "Cycloidal Disc", desc: "Lobed disc; pushes the output shaft through its wobbling motion." },
      { key: "eccentric", label: "Eccentric Cam", desc: "Off-center cam; gives the disc its wobbling motion." },
      { key: "shaft", label: "Input Shaft", desc: "Input shaft that rotates the cam." },
      { key: "output", label: "Output Disc", desc: "Disc that receives the slowed motion." },
    ],
    planetary: [
      { key: "ring", label: "Ring Gear", desc: "Stationary outer ring gear." },
      { key: "planets", label: "Planet Gears", desc: "Gears that roll between the sun and the ring." },
      { key: "sun", label: "Sun Gear", desc: "Central input gear." },
      { key: "carrier", label: "Carrier and Output", desc: "Disc carrying the planets and the output shaft." },
      { key: "shaft", label: "Input Shaft", desc: "Shaft that drives the sun gear." },
    ],
  };
  window.MOTOR3D_PART_DEFS = PART_DEFS;

  let renderer = null, scene = null, camera = null, controls = null;
  let rafId = null, resizeObs = null, clock = null;
  let root = null, partList = [], mountEl = null;
  let explodeT = 0, explodeTarget = 0, highlightedKey = null, hoverKey = null, viewMode = "normal";
  let clipPlane = null, raycaster = null, downPos = null;
  let baseCamPos = null, baseTarget = null, autoRotate = true;
  let envRT = null, contactTex = null, modelRadius = 1;
  let explodeRadius = 1, explodeShiftY = 0, explodeLift = 0;
  let keyLight = null;
  const matRegistry = new Map(); // partKey -> Set<material>

  /* ---------------- Materials ---------------- */
  function std(color, opts) {
    return new THREE.MeshStandardMaterial(Object.assign({
      color: color, metalness: 0.85, roughness: 0.34, envMapIntensity: 0.9,
    }, opts || {}));
  }
  function paint(color, opts) {
    return new THREE.MeshPhysicalMaterial(Object.assign({
      color: color, metalness: 0.45, roughness: 0.4,
      clearcoat: 0.75, clearcoatRoughness: 0.22, envMapIntensity: 0.85,
    }, opts || {}));
  }
  const STEEL = () => std(0xa9b7c8, { metalness: 1.0, roughness: 0.26 });
  const MACHINED = () => std(0x7d8b9d, { metalness: 1.0, roughness: 0.32 });
  const LAM = () => std(0x3b475a, { metalness: 0.9, roughness: 0.42, envMapIntensity: 0.8 });
  const DARK = () => std(0x222b37, { metalness: 0.85, roughness: 0.38 });
  const HOUSING = () => paint(0x161f2b, { metalness: 0.6, roughness: 0.42, clearcoat: 0.35 });
  const COPPER = () => std(0xb1662e, { metalness: 0.9, roughness: 0.4, envMapIntensity: 0.95 });
  const COPPER_DARK = () => std(0x8a4a20, { metalness: 0.88, roughness: 0.46, envMapIntensity: 0.85 });
  const MAG_N = () => std(0xc94646, { metalness: 0.55, roughness: 0.34 });
  const MAG_S = () => std(0x3d63c4, { metalness: 0.55, roughness: 0.34 });
  const BLACK = () => std(0x0e131b, { metalness: 0.35, roughness: 0.62 });
  function accentMat(motorId) {
    const c = (MOTOR_CONTENT[motorId] && MOTOR_CONTENT[motorId].accent) || "#00d4ff";
    return paint(new THREE.Color(c).getHex(), { metalness: 0.4, roughness: 0.34, clearcoat: 0.85 });
  }

  /* ---------------- Geometry helpers ---------------- */
  function mesh(geo, material, x, y, z) {
    const m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }

  function chamferCylGeo(R, h, c, seg) {
    const cc = Math.min(c || 0.02, h * 0.45, R * 0.5);
    const pts = [
      new THREE.Vector2(0, -h / 2),
      new THREE.Vector2(R - cc, -h / 2),
      new THREE.Vector2(R, -h / 2 + cc),
      new THREE.Vector2(R, h / 2 - cc),
      new THREE.Vector2(R - cc, h / 2),
      new THREE.Vector2(0, h / 2),
    ];
    return new THREE.LatheGeometry(pts, seg || 64);
  }
  function chamferCyl(R, h, c, material, x, y, z, seg) {
    return mesh(chamferCylGeo(R, h, c, seg), material, x, y, z);
  }

  function latheGeo(profile, seg) {
    const pts = profile.map((p) => new THREE.Vector2(p[0], p[1]));
    return new THREE.LatheGeometry(pts, seg || 44);
  }
  function lathe(profile, material, seg) {
    return mesh(latheGeo(profile, seg), material);
  }

  function extrudeGeo(shape, depth, bevel) {
    const b = bevel === undefined ? 0.014 : bevel;
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: depth,
      bevelEnabled: b > 0,
      bevelThickness: b,
      bevelSize: b,
      bevelSegments: 2,
      curveSegments: 32,
    });
    geo.translate(0, 0, -depth / 2);
    geo.rotateX(-Math.PI / 2);
    return geo;
  }
  function extrude(shape, depth, material, bevel, y) {
    return mesh(extrudeGeo(shape, depth, bevel), material, 0, y || 0, 0);
  }

  function ringShape(rOuter, rInner) {
    const s = new THREE.Shape();
    s.absarc(0, 0, rOuter, 0, Math.PI * 2, false);
    const h = new THREE.Path();
    h.absarc(0, 0, rInner, 0, Math.PI * 2, true);
    s.holes.push(h);
    return s;
  }

  function discShape(r) {
    const s = new THREE.Shape();
    s.absarc(0, 0, r, 0, Math.PI * 2, false);
    return s;
  }

  function gearShape(Rtip, Rroot, teeth, holeR) {
    const s = new THREE.Shape();
    const step = Math.PI * 2 / teeth;
    for (let i = 0; i < teeth; i++) {
      const a = i * step;
      const pts = [
        [Rroot, a],
        [Rroot, a + step * 0.16],
        [Rtip, a + step * 0.28],
        [Rtip, a + step * 0.5],
        [Rroot, a + step * 0.62],
        [Rroot, a + step * 0.84],
      ];
      for (let k = 0; k < pts.length; k++) {
        const r = pts[k][0], ang = pts[k][1];
        const x = Math.cos(ang) * r, y = Math.sin(ang) * r;
        if (i === 0 && k === 0) s.moveTo(x, y); else s.lineTo(x, y);
      }
    }
    s.closePath();
    if (holeR) {
      const h = new THREE.Path();
      h.absarc(0, 0, holeR, 0, Math.PI * 2, true);
      s.holes.push(h);
    }
    return s;
  }

  function internalGearShape(rOuter, rValley, rTip, teeth) {
    const s = new THREE.Shape();
    s.absarc(0, 0, rOuter, 0, Math.PI * 2, false);
    const hole = new THREE.Path();
    const step = -Math.PI * 2 / teeth;
    for (let i = 0; i < teeth; i++) {
      const a = i * step;
      const pts = [
        [rValley, a],
        [rValley, a + step * 0.18],
        [rTip, a + step * 0.3],
        [rTip, a + step * 0.52],
        [rValley, a + step * 0.64],
        [rValley, a + step * 0.84],
      ];
      for (let k = 0; k < pts.length; k++) {
        const r = pts[k][0], ang = pts[k][1];
        const x = Math.cos(ang) * r, y = Math.sin(ang) * r;
        if (i === 0 && k === 0) hole.moveTo(x, y); else hole.lineTo(x, y);
      }
    }
    hole.closePath();
    s.holes.push(hole);
    return s;
  }

  function sectorShape(rIn, rOut, a0, a1, steps) {
    const s = new THREE.Shape();
    const n = steps || 10;
    for (let i = 0; i <= n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      const x = Math.cos(a) * rOut, y = Math.sin(a) * rOut;
      if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
    }
    for (let i = n; i >= 0; i--) {
      const a = a0 + (a1 - a0) * i / n;
      s.lineTo(Math.cos(a) * rIn, Math.sin(a) * rIn);
    }
    s.closePath();
    return s;
  }

  function addCoils(group, ringR, count, majorR, tubeR, mat, y, radialScale, axialScale, angleOffset) {
    const rs = radialScale || 1;
    const as = axialScale || 1;
    const step = Math.PI * 2 / count;
    const off = angleOffset || 0;
    const layerOff = tubeR * 0.62;
    const mainGeo = new THREE.TorusGeometry(majorR, tubeR, 8, 22);
    const sideGeo = new THREE.TorusGeometry(majorR * 0.94, tubeR * 0.74, 6, 20);
    const matDark = COPPER_DARK();
    for (let i = 0; i < count; i++) {
      const a = i * step + off;
      const coil = new THREE.Group();
      coil.position.set(Math.cos(a) * ringR, y || 0, Math.sin(a) * ringR);
      coil.rotation.y = -a;
      const main = mesh(mainGeo, mat, 0, 0, 0);
      main.scale.set(rs, as, 1);
      coil.add(main);
      [-layerOff, layerOff].forEach((ox, idx) => {
        const side = mesh(sideGeo, idx ? matDark : mat, ox, 0, 0);
        side.scale.set(rs, as, 1);
        coil.add(side);
      });
      group.add(coil);
    }
  }

  function addMagnets(group, rIn, rOut, count, h, matN, matS, gapRatio) {
    const step = Math.PI * 2 / count;
    const gap = step * (gapRatio === undefined ? 0.16 : gapRatio);
    for (let i = 0; i < count; i++) {
      const a0 = i * step + gap / 2;
      const a1 = (i + 1) * step - gap / 2;
      const m = extrude(sectorShape(rIn, rOut, a0, a1, 6), h, i % 2 ? matS() : matN(), 0.011, 0);
      group.add(m);
    }
  }

  function addFins(group, baseR, count, finH, depth, thick, mat, y) {
    const w = depth, h = finH, r = Math.min(thick * 0.45, w * 0.25);
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2 + r, -h / 2);
    shape.lineTo(w / 2 - r, -h / 2);
    shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
    shape.lineTo(w / 2, h / 2 - r);
    shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
    shape.lineTo(-w / 2 + r, h / 2);
    shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    shape.lineTo(-w / 2, -h / 2 + r);
    shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: thick, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008,
      bevelSegments: 2, curveSegments: 10,
    });
    geo.translate(0, 0, -thick / 2);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const f = mesh(geo, mat, Math.cos(a) * (baseR + w / 2 - 0.035), y || 0, Math.sin(a) * (baseR + w / 2 - 0.035));
      f.rotation.y = -a;
      group.add(f);
    }
  }

  function addBolts(group, count, radius, y, r, h, mat, offset) {
    const geo = new THREE.CylinderGeometry(r, r, h, 6);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + (offset || 0);
      group.add(mesh(geo, mat, Math.cos(a) * radius, y, Math.sin(a) * radius));
    }
  }

  function keyWay(mat, y, len) {
    return mesh(new THREE.BoxGeometry(0.075, len || 0.24, 0.06), mat, 0.14, y, 0.02);
  }

  function mkPart(motorId, key, explodeY, objects) {
    const def = (PART_DEFS[motorId] || []).find((d) => d.key === key) || { key: key, label: key, desc: "" };
    return { key: def.key, label: def.label, desc: def.desc, explodeY: explodeY, objects: objects };
  }

  /* ---------------- Motor models ---------------- */
  const BUILDERS = {
    "frameless-bldc": function (id) {
      const stator = new THREE.Group();
      stator.add(extrude(internalGearShape(1.55, 1.25, 1.0, 24), 0.46, LAM(), 0.014, 0));
      const mach = STEEL();
      stator.add(extrude(ringShape(1.548, 1.27), 0.035, mach, 0.008, 0.218));
      stator.add(extrude(ringShape(1.548, 1.27), 0.035, mach, 0.008, -0.218));
      const sRim = std(0x19212c, { metalness: 0.9, roughness: 0.45 });
      for (let i = 0; i < 7; i++) {
        const yy = -0.18 + i * 0.06;
        const ring = mesh(new THREE.TorusGeometry(1.553, 0.011, 6, 110), sRim, 0, yy, 0);
        ring.rotation.x = Math.PI / 2;
        stator.add(ring);
      }

      const windings = new THREE.Group();
      addCoils(windings, 1.13, 24, 0.185, 0.045, COPPER(), 0, 0.62, 0.95, (Math.PI * 2 / 24) * 0.59);

      const rotor = new THREE.Group();
      rotor.add(extrude(ringShape(0.82, 0.36), 0.46, STEEL(), 0.018, 0));
      rotor.add(chamferCyl(0.43, 0.5, 0.03, accentMat(id), 0, 0, 0, 48));
      rotor.add(chamferCyl(0.3, 0.52, 0.02, DARK(), 0, 0, 0, 40));
      const rHole = DARK();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.3;
        rotor.add(chamferCyl(0.055, 0.03, 0.008, rHole, Math.cos(a) * 0.62, 0.237, Math.sin(a) * 0.62, 20));
      }

      const magnets = new THREE.Group();
      addMagnets(magnets, 0.825, 1.0, 8, 0.46, MAG_N, MAG_S, 0.16);

      const shaft = new THREE.Group();
      shaft.add(lathe([
        [0, -1.0], [0.09, -1.0], [0.13, -0.96], [0.13, -0.5],
        [0.19, -0.46], [0.19, -0.32], [0.13, -0.28], [0.13, 0.55],
        [0.11, 0.6], [0.11, 0.95], [0.085, 0.99], [0.085, 1.05], [0, 1.05],
      ], STEEL(), 40));
      shaft.add(chamferCyl(0.21, 0.09, 0.02, DARK(), 0, 0.42, 0, 36));
      shaft.add(chamferCyl(0.21, 0.09, 0.02, DARK(), 0, -0.42, 0, 36));
      shaft.add(keyWay(DARK(), 0.82, 0.24));

      return [
        mkPart(id, "stator", 0.38, [stator]),
        mkPart(id, "windings", 0.7, [windings]),
        mkPart(id, "rotor", -0.45, [rotor]),
        mkPart(id, "magnets", -0.82, [magnets]),
        mkPart(id, "shaft", 1.18, [shaft]),
      ];
    },

    pmsm: function (id) {
      const housing = new THREE.Group();
      const hMat = HOUSING();
      housing.add(extrude(ringShape(1.42, 1.24), 1.28, hMat, 0.03, 0));
      housing.add(extrude(discShape(1.42), 0.12, HOUSING(), 0.025, -0.68));
      addFins(housing, 1.42, 24, 1.0, 0.2, 0.055, hMat, 0);
      const seam = mesh(new THREE.TorusGeometry(1.425, 0.014, 8, 96), std(0x0d131c, { metalness: 0.5, roughness: 0.5 }), 0, -0.16, 0);
      seam.rotation.x = Math.PI / 2;
      housing.add(seam);

      const endbell = new THREE.Group();
      endbell.add(chamferCyl(1.42, 0.16, 0.045, DARK(), 0, 0, 0, 72));
      endbell.add(chamferCyl(0.66, 0.14, 0.03, accentMat(id), 0, 0.12, 0, 56));
      endbell.add(chamferCyl(0.36, 0.18, 0.03, STEEL(), 0, 0.14, 0, 40));
      endbell.add(chamferCyl(0.24, 0.2, 0.02, BLACK(), 0, 0.15, 0, 32));
      const eRing = mesh(new THREE.TorusGeometry(0.82, 0.028, 10, 72), STEEL(), 0, 0.1, 0);
      eRing.rotation.x = Math.PI / 2;
      endbell.add(eRing);
      addBolts(endbell, 8, 1.18, 0.1, 0.062, 0.075, STEEL(), Math.PI / 8);
      endbell.position.y = 0.69;

      const stator = new THREE.Group();
      stator.add(extrude(internalGearShape(1.24, 0.97, 0.81, 24), 0.92, LAM(), 0.016, 0));
      addCoils(stator, 0.89, 24, 0.1, 0.032, COPPER(), 0, 0.42, 3.55, (Math.PI * 2 / 24) * 0.59);
      [-0.44, 0.44].forEach((yy) => {
        const ew = mesh(new THREE.TorusGeometry(0.9, 0.065, 10, 72), COPPER(), 0, yy, 0);
        ew.rotation.x = Math.PI / 2;
        stator.add(ew);
      });

      const rotor = new THREE.Group();
      rotor.add(chamferCyl(0.68, 0.9, 0.03, STEEL(), 0, 0, 0, 64));
      rotor.add(chamferCyl(0.34, 0.96, 0.02, DARK(), 0, 0, 0, 48));
      rotor.add(chamferCyl(0.26, 1.0, 0.02, accentMat(id), 0, 0, 0, 48));

      const magnets = new THREE.Group();
      addMagnets(magnets, 0.69, 0.785, 8, 0.86, MAG_N, MAG_S, 0.18);

      const shaft = new THREE.Group();
      shaft.add(lathe([
        [0, -1.15], [0.09, -1.15], [0.13, -1.11], [0.13, -0.62],
        [0.2, -0.57], [0.2, -0.42], [0.13, -0.37], [0.13, 0.8],
        [0.11, 0.84], [0.11, 1.25], [0.085, 1.29], [0.085, 1.36], [0, 1.36],
      ], STEEL(), 40));
      shaft.add(chamferCyl(0.22, 0.1, 0.02, DARK(), 0, 0.47, 0, 36));
      shaft.add(keyWay(DARK(), 1.12, 0.26));

      return [
        mkPart(id, "housing", 0.5, [housing]),
        mkPart(id, "endbell", 1.2, [endbell]),
        mkPart(id, "stator", 0.2, [stator]),
        mkPart(id, "rotor", -0.45, [rotor]),
        mkPart(id, "magnets", -0.8, [magnets]),
        mkPart(id, "shaft", 1.5, [shaft]),
      ];
    },

    "torque-motor": function (id) {
      const stator = new THREE.Group();
      stator.add(extrude(internalGearShape(1.76, 1.45, 1.24, 36), 0.34, LAM(), 0.014, 0));
      const sRim = std(0x344155, { metalness: 0.95, roughness: 0.4 });
      [-0.09, 0.09].forEach((yy) => {
        const ring = mesh(new THREE.TorusGeometry(1.762, 0.014, 8, 110), sRim, 0, yy, 0);
        ring.rotation.x = Math.PI / 2;
        stator.add(ring);
      });

      const windings = new THREE.Group();
      addCoils(windings, 1.345, 36, 0.105, 0.032, COPPER(), 0, 0.5, 1.25, (Math.PI * 2 / 36) * 0.59);

      const rotor = new THREE.Group();
      rotor.add(extrude(ringShape(1.14, 0.78), 0.28, STEEL(), 0.015, 0));
      rotor.add(extrude(ringShape(0.9, 0.78), 0.32, DARK(), 0.012, 0));

      const magnets = new THREE.Group();
      addMagnets(magnets, 1.145, 1.225, 16, 0.27, MAG_N, MAG_S, 0.18);

      const hub = new THREE.Group();
      hub.add(chamferCyl(0.62, 0.42, 0.04, accentMat(id), 0, 0, 0, 56));
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const sp = mesh(new THREE.BoxGeometry(0.34, 0.2, 0.13), accentMat(id), Math.cos(a) * 0.68, 0, Math.sin(a) * 0.68);
        sp.rotation.y = -a;
        hub.add(sp);
      }
      addBolts(hub, 6, 0.43, 0.23, 0.05, 0.05, STEEL(), 0.3);
      hub.add(chamferCyl(0.17, 0.5, 0.03, STEEL(), 0, 0.35, 0, 36));
      hub.add(chamferCyl(0.13, 0.42, 0.02, STEEL(), 0, 0.72, 0, 32));
      hub.add(keyWay(DARK(), 0.72, 0.2));

      return [
        mkPart(id, "stator", 0.34, [stator]),
        mkPart(id, "windings", 0.62, [windings]),
        mkPart(id, "rotor", -0.4, [rotor]),
        mkPart(id, "magnets", -0.76, [magnets]),
        mkPart(id, "hub", 1.05, [hub]),
      ];
    },

    "quasi-direct-drive": function (id) {
      const motor = new THREE.Group();
      const mMat = HOUSING();
      motor.add(chamferCyl(1.16, 0.92, 0.05, mMat, 0, 0.61, 0, 72));
      addFins(motor, 1.16, 28, 0.58, 0.14, 0.055, mMat, 0.61);
      motor.add(chamferCyl(1.07, 0.1, 0.02, DARK(), 0, 0.13, 0, 64));
      motor.add(chamferCyl(0.62, 0.06, 0.015, accentMat(id), 0, 1.09, 0, 56));
      motor.add(chamferCyl(0.3, 0.05, 0.012, DARK(), 0, 1.13, 0, 40));
      const seam = mesh(new THREE.TorusGeometry(1.165, 0.016, 8, 96), std(0x0d131c, { metalness: 0.5, roughness: 0.5 }), 0, 0.42, 0);
      seam.rotation.x = Math.PI / 2;
      motor.add(seam);
      addBolts(motor, 8, 0.92, 1.09, 0.05, 0.06, STEEL(), Math.PI / 8);
      motor.add(extrude(gearShape(0.285, 0.22, 10, 0.1), 0.28, accentMat(id), 0.012, 0));

      const ring = new THREE.Group();
      ring.add(extrude(internalGearShape(1.06, 0.89, 0.77, 24), 0.34, LAM(), 0.016, 0));
      const rRing = mesh(new THREE.TorusGeometry(1.065, 0.016, 8, 90), std(0x0d131c, { metalness: 0.5, roughness: 0.5 }), 0, 0.0, 0);
      rRing.rotation.x = Math.PI / 2;
      ring.add(rRing);

      const planets = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.35;
        const pg = extrude(gearShape(0.32, 0.235, 10, 0.07), 0.28, STEEL(), 0.012, 0);
        pg.position.x = Math.cos(a) * 0.55;
        pg.position.z = Math.sin(a) * 0.55;
        planets.add(pg);
      }

      const flange = new THREE.Group();
      flange.add(chamferCyl(0.82, 0.14, 0.03, DARK(), 0, -0.36, 0, 56));
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.35;
        flange.add(chamferCyl(0.06, 0.44, 0.012, STEEL(), Math.cos(a) * 0.55, -0.12, Math.sin(a) * 0.55, 24));
      }
      flange.add(chamferCyl(0.66, 0.18, 0.035, accentMat(id), 0, -0.58, 0, 56));
      flange.add(chamferCyl(0.2, 0.42, 0.02, STEEL(), 0, -0.84, 0, 36));
      const fRing = mesh(new THREE.TorusGeometry(0.47, 0.022, 8, 56), STEEL(), 0, -0.67, 0);
      fRing.rotation.x = Math.PI / 2;
      flange.add(fRing);

      const shaft = new THREE.Group();
      shaft.add(lathe([
        [0, 0.98], [0.1, 1.0], [0.13, 1.04], [0.13, 1.28],
        [0.11, 1.32], [0.11, 1.44], [0, 1.44],
      ], STEEL(), 36));
      shaft.add(keyWay(DARK(), 1.24, 0.2));

      return [
        mkPart(id, "motor", 0.5, [motor]),
        mkPart(id, "planets", -0.25, [planets]),
        mkPart(id, "ring", -0.58, [ring]),
        mkPart(id, "flange", -0.9, [flange]),
        mkPart(id, "shaft", 1.12, [shaft]),
      ];
    },

    "harmonic-drive": function (id) {
      const outer = new THREE.Group();
      outer.add(extrude(internalGearShape(1.38, 1.2, 1.115, 30), 0.52, MACHINED(), 0.02, 0));
      addBolts(outer, 6, 1.29, 0.28, 0.05, 0.055, STEEL(), 0.26);
      const oRing = mesh(new THREE.TorusGeometry(1.385, 0.016, 8, 96), std(0x334052, { metalness: 0.95, roughness: 0.4 }), 0, 0.0, 0);
      oRing.rotation.x = Math.PI / 2;
      outer.add(oRing);

      const flexMat = () => std(0x9fb4cc, { metalness: 1.0, roughness: 0.24 });
      const flexG = new THREE.Group();
      flexG.add(extrude(gearShape(1.1, 1.045, 28, 0.995), 0.46, flexMat(), 0.012, 0));
      flexG.add(extrude(ringShape(1.0, 0.3), 0.06, flexMat(), 0.012, -0.22));
      flexG.add(chamferCyl(0.32, 0.18, 0.03, accentMat(id), 0, -0.27, 0, 44));
      flexG.scale.set(1.015, 1, 0.985);

      const wave = new THREE.Group();
      wave.add(chamferCyl(0.76, 0.34, 0.04, DARK(), 0, 0, 0, 64));
      wave.add(extrude(ringShape(0.9, 0.82), 0.42, STEEL(), 0.012, 0));
      wave.add(extrude(ringShape(0.82, 0.78), 0.44, BLACK(), 0.008, 0));
      wave.scale.set(1.1, 1, 0.9);

      const shaft = new THREE.Group();
      shaft.add(lathe([
        [0, -0.82], [0.1, -0.82], [0.14, -0.78], [0.14, 0.34],
        [0.19, 0.38], [0.19, 0.5], [0.14, 0.54], [0.14, 0.92],
        [0.11, 0.96], [0.11, 1.06], [0, 1.06],
      ], STEEL(), 40));
      shaft.add(keyWay(DARK(), 0.84, 0.22));

      return [
        mkPart(id, "outer", 0.68, [outer]),
        mkPart(id, "flexspline", -0.32, [flexG]),
        mkPart(id, "wavegen", -0.7, [wave]),
        mkPart(id, "shaft", 1.2, [shaft]),
      ];
    },

    cycloidal: function (id) {
      const housing = new THREE.Group();
      housing.add(extrude(ringShape(1.45, 1.22), 0.5, HOUSING(), 0.025, 0));
      housing.add(extrude(ringShape(1.62, 1.34), 0.1, DARK(), 0.02, 0.27));
      addBolts(housing, 6, 1.52, 0.34, 0.062, 0.06, STEEL(), 0.3);
      const hRing = mesh(new THREE.TorusGeometry(1.455, 0.014, 8, 96), accentMat(id), 0, -0.14, 0);
      hRing.rotation.x = Math.PI / 2;
      housing.add(hRing);

      const pins = new THREE.Group();
      const pinMat = STEEL();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 + Math.PI / 12;
        pins.add(chamferCyl(0.095, 0.5, 0.02, pinMat, Math.cos(a) * 1.17, 0, Math.sin(a) * 1.17, 24));
      }

      const disc = new THREE.Group();
      const shape = new THREE.Shape();
      const lobes = 9, baseR = 1.0, amp = 0.075;
      const N = 360;
      for (let i = 0; i <= N; i++) {
        const a = (i / N) * Math.PI * 2;
        const r = baseR + amp * Math.cos(lobes * a);
        const x = Math.cos(a) * r, y = Math.sin(a) * r;
        if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
      }
      shape.closePath();
      const cHole = new THREE.Path();
      cHole.absarc(0.17, 0, 0.405, 0, Math.PI * 2, true);
      shape.holes.push(cHole);
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
        const ph = new THREE.Path();
        ph.absarc(Math.cos(a) * 0.7, Math.sin(a) * 0.7, 0.125, 0, Math.PI * 2, true);
        shape.holes.push(ph);
      }
      disc.add(extrude(shape, 0.28, accentMat(id), 0.02, 0));

      const eccentric = new THREE.Group();
      eccentric.add(chamferCyl(0.36, 0.32, 0.03, STEEL(), 0.17, 0, 0, 48));
      eccentric.add(chamferCyl(0.29, 0.34, 0.025, DARK(), 0.17, 0, 0, 44));
      eccentric.add(chamferCyl(0.16, 0.36, 0.02, STEEL(), 0, 0, 0, 32));

      const shaft = new THREE.Group();
      shaft.add(lathe([
        [0, -0.9], [0.09, -0.9], [0.14, -0.85], [0.14, -0.36],
        [0.19, -0.32], [0.19, -0.18], [0.14, -0.14], [0.14, 0.74],
        [0.11, 0.78], [0.11, 0.98], [0, 0.98],
      ], STEEL(), 40));
      shaft.add(keyWay(DARK(), 0.84, 0.22));

      const output = new THREE.Group();
      output.add(chamferCyl(0.82, 0.16, 0.03, STEEL(), 0, -0.42, 0, 56));
      const outPins = STEEL();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
        output.add(chamferCyl(0.088, 0.52, 0.018, outPins, Math.cos(a) * 0.7, -0.1, Math.sin(a) * 0.7, 24));
      }
      output.add(chamferCyl(0.23, 0.5, 0.03, DARK(), 0, -0.68, 0, 40));
      output.add(chamferCyl(0.2, 0.42, 0.025, STEEL(), 0, -0.9, 0, 40));
      const oRing = mesh(new THREE.TorusGeometry(0.56, 0.022, 8, 60), accentMat(id), 0, -0.51, 0);
      oRing.rotation.x = Math.PI / 2;
      output.add(oRing);

      return [
        mkPart(id, "housing", 0.55, [housing]),
        mkPart(id, "pins", 0.86, [pins]),
        mkPart(id, "disc", 0.0, [disc]),
        mkPart(id, "eccentric", -0.55, [eccentric]),
        mkPart(id, "shaft", 1.2, [shaft]),
        mkPart(id, "output", -0.92, [output]),
      ];
    },

    planetary: function (id) {
      const ring = new THREE.Group();
      ring.add(extrude(internalGearShape(1.42, 1.07, 0.88, 34), 0.42, MACHINED(), 0.02, 0));
      ring.add(extrude(ringShape(1.6, 1.42), 0.1, DARK(), 0.02, 0.17));
      addBolts(ring, 6, 1.51, 0.24, 0.06, 0.06, STEEL(), 0.26);
      const rRing = mesh(new THREE.TorusGeometry(1.425, 0.016, 8, 96), accentMat(id), 0, -0.16, 0);
      rRing.rotation.x = Math.PI / 2;
      ring.add(rRing);

      const planets = new THREE.Group();
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.32;
        const pg = extrude(gearShape(0.385, 0.295, 12, 0.075), 0.32, STEEL(), 0.012, 0);
        pg.position.x = Math.cos(a) * 0.64;
        pg.position.z = Math.sin(a) * 0.64;
        planets.add(pg);
      }

      const sun = new THREE.Group();
      sun.add(extrude(gearShape(0.335, 0.235, 10, 0.1), 0.36, accentMat(id), 0.013, 0));

      const carrier = new THREE.Group();
      carrier.add(chamferCyl(1.04, 0.14, 0.03, DARK(), 0, -0.28, 0, 64));
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.32;
        carrier.add(chamferCyl(0.07, 0.5, 0.014, STEEL(), Math.cos(a) * 0.64, 0.02, Math.sin(a) * 0.64, 24));
      }
      carrier.add(chamferCyl(0.22, 0.56, 0.03, STEEL(), 0, -0.63, 0, 44));
      const cRing = mesh(new THREE.TorusGeometry(0.62, 0.022, 8, 64), accentMat(id), 0, -0.36, 0);
      cRing.rotation.x = Math.PI / 2;
      carrier.add(cRing);

      const shaft = new THREE.Group();
      shaft.add(lathe([
        [0, -0.1], [0.1, -0.1], [0.14, -0.06], [0.14, 0.42],
        [0.19, 0.46], [0.19, 0.58], [0.14, 0.62], [0.14, 0.98],
        [0.11, 1.02], [0.11, 1.12], [0, 1.12],
      ], STEEL(), 40));
      shaft.add(keyWay(DARK(), 0.88, 0.22));

      return [
        mkPart(id, "ring", 0.72, [ring]),
        mkPart(id, "planets", -0.25, [planets]),
        mkPart(id, "sun", 0.3, [sun]),
        mkPart(id, "carrier", -0.66, [carrier]),
        mkPart(id, "shaft", 1.14, [shaft]),
      ];
    },
  };

  /* ---------------- Part registry & highlighting ---------------- */
  function registerParts(parts) {
    partList = parts;
    matRegistry.clear();
    parts.forEach((part) => {
      part.objects.forEach((obj) => {
        obj.userData.baseY = obj.position.y;
        obj.traverse((node) => {
          if (node.isMesh) {
            node.userData.partKey = part.key;
            if (!matRegistry.has(part.key)) matRegistry.set(part.key, new Set());
            matRegistry.get(part.key).add(node.material);
          }
        });
        root.add(obj);
      });
    });
  }

  function setInfo(part) {
    const el = document.getElementById("motor3dInfo");
    if (el) el.innerHTML = part ? `<strong>${part.label}</strong> — ${part.desc}` : "Click on the model to see its parts, or select the labels below.";
    document.querySelectorAll("[data-motor-part]").forEach((chip) => {
      chip.classList.toggle("active", !!part && chip.dataset.motorPart === part.key);
    });
  }

  function applyHighlight(key, colorHex, intensity) {
    if (!key || !matRegistry.has(key)) return;
    matRegistry.get(key).forEach((m) => {
      if (!m || !m.emissive) return;
      m.emissive.setHex(colorHex);
      m.emissiveIntensity = intensity;
    });
  }
  function clearHighlight(key) {
    if (!key || !matRegistry.has(key)) return;
    matRegistry.get(key).forEach((m) => { if (m && m.emissive) { m.emissive.setHex(0x000000); m.emissiveIntensity = 0; } });
  }
  function refreshHighlights() {
    matRegistry.forEach((_, k) => clearHighlight(k));
    if (hoverKey && hoverKey !== highlightedKey) applyHighlight(hoverKey, 0x0ea5e9, 0.22);
    if (highlightedKey) applyHighlight(highlightedKey, 0x38bdf8, 0.55);
  }
  function setHover(key) {
    const next = key || null;
    if (next === hoverKey) return;
    hoverKey = next;
    refreshHighlights();
    if (renderer && renderer.domElement) renderer.domElement.style.cursor = next ? "pointer" : "grab";
  }
  function setPart(key) {
    highlightedKey = key || null;
    refreshHighlights();
    const part = partList.find((p) => p.key === key) || null;
    setInfo(part);
  }

  /* ---------------- View modes ---------------- */
  function viewZoomFactor(mode) {
    return mode === "exploded" ? 1.34 : (mode === "section" ? 0.94 : 1);
  }
  function applyViewCamera(mode) {
    if (!camera || !controls || !baseCamPos || !baseTarget) return;
    const dir = baseCamPos.clone().sub(baseTarget).normalize();
    const baseDist = baseCamPos.distanceTo(baseTarget);
    const target = baseTarget.clone();
    let dist;
    if (mode === "exploded") {
      dist = baseDist * Math.max(1.12, (explodeRadius / modelRadius) * 1.04);
      target.y += explodeShiftY;
    } else if (mode === "section" && clipPlane) {
      dist = baseDist * viewZoomFactor(mode);
      target.add(clipPlane.normal.clone().multiplyScalar(modelRadius * 0.34));
    } else {
      dist = baseDist * viewZoomFactor(mode);
    }
    controls.target.copy(target);
    camera.position.copy(target).add(dir.multiplyScalar(dist));
    controls.update();
  }
  function setView(mode) {
    const prev = viewMode;
    viewMode = mode;
    explodeTarget = mode === "exploded" ? 1 : 0;
    if (root) {
      root.traverse((node) => {
        if (node.isMesh && node.material) {
          node.material.clippingPlanes = mode === "section" ? [clipPlane] : null;
          node.material.needsUpdate = true;
        }
      });
    }
    if (prev !== mode) applyViewCamera(mode);
    document.querySelectorAll("[data-motor-view]").forEach((b) => {
      b.classList.toggle("active", b.dataset.motorView === mode);
    });
  }

  /* ---------------- Studio environment & floor ---------------- */
  function makeStudioEnv(rend) {
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 512;
    const g = c.getContext("2d");
    const bg = g.createLinearGradient(0, 0, 0, 512);
    bg.addColorStop(0, "#060b13");
    bg.addColorStop(0.4, "#101c2c");
    bg.addColorStop(0.52, "#26384d");
    bg.addColorStop(0.6, "#0d1520");
    bg.addColorStop(1, "#04070c");
    g.fillStyle = bg;
    g.fillRect(0, 0, 1024, 512);

    function softbox(cx, cy, w, h, color, alpha, blur) {
      g.save();
      g.globalAlpha = alpha;
      g.shadowColor = color;
      g.shadowBlur = blur;
      g.fillStyle = color;
      const r = Math.min(w, h) * 0.28;
      g.beginPath();
      g.moveTo(cx - w / 2 + r, cy - h / 2);
      g.arcTo(cx + w / 2, cy - h / 2, cx + w / 2, cy + h / 2, r);
      g.arcTo(cx + w / 2, cy + h / 2, cx - w / 2, cy + h / 2, r);
      g.arcTo(cx - w / 2, cy + h / 2, cx - w / 2, cy - h / 2, r);
      g.arcTo(cx - w / 2, cy - h / 2, cx + w / 2, cy - h / 2, r);
      g.closePath();
      g.fill();
      g.restore();
    }
    softbox(250, 115, 280, 100, "#ffffff", 0.85, 50);
    softbox(770, 105, 130, 240, "#b9e4ff", 0.7, 60);
    softbox(985, 190, 80, 180, "#7dd3fc", 0.45, 50);
    softbox(520, 30, 380, 36, "#ffffff", 0.3, 34);
    softbox(250, 430, 400, 70, "#35628c", 0.3, 70);

    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    const pmrem = new THREE.PMREMGenerator(rend);
    pmrem.compileEquirectangularShader();
    const rt = pmrem.fromEquirectangular(tex);
    tex.dispose();
    pmrem.dispose();
    return rt;
  }

  function makeContactTexture() {
    const c = document.createElement("canvas");
    c.width = c.height = 256;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(128, 128, 8, 128, 128, 128);
    grd.addColorStop(0, "rgba(0,0,0,0.62)");
    grd.addColorStop(0.42, "rgba(0,0,0,0.34)");
    grd.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    return t;
  }

  function fallback(container, motorId) {
    const title = (MOTOR_CONTENT[motorId] || {}).title || "Motor";
    const img = typeof mvMotorImg === "function" ? mvMotorImg(motorId) : "";
    container.innerHTML = `<div class="motor3d-fallback">${img ? `<img src="${img}" alt="${title} schematic" />` : ""}<p>3D viewer could not be loaded (CDN connection required). Showing schematic.</p></div>`;
  }

  function resetView() {
    applyViewCamera(viewMode);
  }
  function setAutoRotate(on) {
    autoRotate = !!on;
    if (controls) controls.autoRotate = autoRotate;
    const btn = document.getElementById("motor3dAutoRotate");
    if (btn) { btn.setAttribute("aria-pressed", String(autoRotate)); btn.classList.toggle("active", autoRotate); }
  }

  /* ---------------- Scene setup ---------------- */
  function mountMotor3D(container, motorId) {
    disposeMotor3D();
    if (!container) return;
    mountEl = container;
    if (typeof THREE === "undefined" || !BUILDERS[motorId]) {
      fallback(container, motorId);
      return;
    }
    try {
      const w = container.clientWidth || 900;
      const h = container.clientHeight || 520;
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.localClippingEnabled = true;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.98;
      if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.domElement.style.touchAction = "none";
      renderer.domElement.style.cursor = "grab";
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      envRT = makeStudioEnv(renderer);
      scene.environment = envRT.texture;
      clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0.12, 0).normalize(), 0.03);
      clock = new THREE.Clock();
      raycaster = new THREE.Raycaster();

      /* Model */
      root = new THREE.Group();
      scene.add(root);
      registerParts(BUILDERS[motorId](motorId));
      root.updateMatrixWorld(true);

      const bbox = new THREE.Box3().setFromObject(root);
      const size = bbox.getSize(new THREE.Vector3());
      const center = bbox.getCenter(new THREE.Vector3());
      const radius = Math.max(size.x, size.y, size.z) / 2 || 1;
      const xzRadius = Math.max(size.x, size.z) / 2 || 1;
      const groundY = bbox.min.y;

      /* Exploded view metrics: parts should not sink into the floor and framing should expand automatically */
      const explodedBox = new THREE.Box3();
      partList.forEach((part) => {
        part.objects.forEach((obj) => {
          const pb = new THREE.Box3().setFromObject(obj);
          pb.translate(new THREE.Vector3(0, part.explodeY, 0));
          explodedBox.union(pb);
        });
      });
      explodeLift = Math.max(0, groundY - explodedBox.min.y);
      explodedBox.translate(new THREE.Vector3(0, explodeLift, 0));
      const exSize = explodedBox.getSize(new THREE.Vector3());
      const exCenter = explodedBox.getCenter(new THREE.Vector3());
      explodeRadius = Math.max(exSize.x, exSize.y, exSize.z) / 2 || 1;
      explodeShiftY = exCenter.y - center.y;

      /* Podium / floor */
      modelRadius = radius;
      const podiumR = Math.max(xzRadius * 1.3, 1.25);
      const podium = new THREE.Group();
      const baseMat = std(0x070b12, { metalness: 0.45, roughness: 0.58, envMapIntensity: 0.4 });
      const podiumGeo = latheGeo([
        [0, groundY - 0.14], [podiumR * 1.03, groundY - 0.14], [podiumR * 1.03, groundY - 0.1],
        [podiumR, groundY - 0.045], [podiumR, groundY - 0.014], [podiumR - 0.035, groundY - 0.002],
        [0, groundY - 0.002],
      ], 96);
      const base = mesh(podiumGeo, baseMat, 0, 0, 0);
      base.receiveShadow = true;
      base.castShadow = false;
      podium.add(base);
      const topInlay = mesh(new THREE.RingGeometry(podiumR * 0.72, podiumR * 0.732, 96), std(0x1d2c3c, { metalness: 0.7, roughness: 0.4, envMapIntensity: 0.6 }), 0, groundY - 0.0006, 0);
      topInlay.rotation.x = -Math.PI / 2;
      podium.add(topInlay);
      const accent = (MOTOR_CONTENT[motorId] && MOTOR_CONTENT[motorId].accent) || "#00d4ff";
      const accentRing = mesh(new THREE.TorusGeometry(podiumR * 0.9, 0.011, 8, 140), std(new THREE.Color(accent).getHex(), { metalness: 0.5, roughness: 0.34, emissive: new THREE.Color(accent), emissiveIntensity: 0.5, envMapIntensity: 0.5 }), 0, groundY - 0.0004, 0);
      accentRing.rotation.x = Math.PI / 2;
      podium.add(accentRing);
      const shadowPlane = mesh(new THREE.CircleGeometry(podiumR * 1.12, 64), new THREE.ShadowMaterial({ opacity: 0.34 }), 0, groundY + 0.003, 0);
      shadowPlane.rotation.x = -Math.PI / 2;
      shadowPlane.receiveShadow = true;
      podium.add(shadowPlane);
      scene.add(podium);

      contactTex = makeContactTexture();
      const contact = mesh(new THREE.PlaneGeometry(xzRadius * 2.9, xzRadius * 2.9), new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, depthWrite: false, opacity: 0.85 }), center.x, groundY + 0.005, center.z);
      contact.rotation.x = -Math.PI / 2;
      contact.renderOrder = 1;
      contact.castShadow = false;
      contact.receiveShadow = false;
      scene.add(contact);

      /* Lights */
      scene.add(new THREE.HemisphereLight(0xcfe6ff, 0x080d14, 0.4));
      scene.add(new THREE.AmbientLight(0xffffff, 0.05));

      keyLight = new THREE.DirectionalLight(0xfff3e2, 1.15);
      keyLight.position.set(radius * 4.2, radius * 6.4, radius * 3.2);
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(2048, 2048);
      const sc = keyLight.shadow.camera;
      sc.left = -podiumR * 1.8; sc.right = podiumR * 1.8;
      sc.top = podiumR * 1.8; sc.bottom = -podiumR * 1.8;
      sc.near = 0.5; sc.far = radius * 24;
      keyLight.shadow.bias = -0.0004;
      keyLight.shadow.normalBias = 0.025;
      scene.add(keyLight);

      const fill = new THREE.DirectionalLight(0x9ec9ff, 0.3);
      fill.position.set(-radius * 5, radius * 2.4, radius * 4);
      scene.add(fill);

      const rim = new THREE.DirectionalLight(0x8ad8ff, 0.72);
      rim.position.set(-radius * 4, radius * 4.4, -radius * 6);
      scene.add(rim);

      const accentLight = new THREE.PointLight(new THREE.Color(accent), 0.35, radius * 14);
      accentLight.position.set(radius * 1.2, radius * 2.4, radius * 2.6);
      scene.add(accentLight);

      /* Camera & controls */
      camera = new THREE.PerspectiveCamera(38, w / h, 0.05, 160);
      const camDir = new THREE.Vector3(0.82, 0.46, 1.0).normalize();
      const camDist = radius * 3.55;
      camera.position.copy(center).add(camDir.clone().multiplyScalar(camDist));
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.enablePan = false;
      controls.rotateSpeed = 0.85;
      controls.zoomSpeed = 0.85;
      controls.minDistance = radius * 1.45;
      controls.maxDistance = radius * 8.5;
      controls.autoRotate = autoRotate;
      controls.autoRotateSpeed = 0.9;
      controls.target.copy(center);
      controls.maxPolarAngle = Math.PI * 0.49;
      controls.minPolarAngle = Math.PI * 0.12;
      baseCamPos = camera.position.clone();
      baseTarget = controls.target.clone();
      controls.addEventListener("start", () => { if (renderer) renderer.domElement.style.cursor = "grabbing"; });
      controls.addEventListener("end", () => { if (renderer) renderer.domElement.style.cursor = hoverKey ? "pointer" : "grab"; });

      function hitAt(e) {
        if (!renderer || !camera || !root) return null;
        const rect = renderer.domElement.getBoundingClientRect();
        const ndc = new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(root.children, true);
        return (hits.length && hits[0].object.userData.partKey) ? hits[0].object.userData.partKey : null;
      }
      renderer.domElement.addEventListener("pointerdown", (e) => { downPos = [e.clientX, e.clientY]; });
      renderer.domElement.addEventListener("pointermove", (e) => {
        if (e.buttons) return;
        setHover(hitAt(e));
      });
      renderer.domElement.addEventListener("pointerleave", () => setHover(null));
      renderer.domElement.addEventListener("pointerup", (e) => {
        if (!downPos) return;
        const dx = e.clientX - downPos[0], dy = e.clientY - downPos[1];
        downPos = null;
        if (dx * dx + dy * dy > 36) return;
        setPart(hitAt(e));
      });

      if (typeof ResizeObserver !== "undefined") {
        resizeObs = new ResizeObserver(() => {
          const nw = container.clientWidth, nh = container.clientHeight;
          if (nw > 0 && nh > 0 && camera && renderer) {
            camera.aspect = nw / nh;
            camera.updateProjectionMatrix();
            renderer.setSize(nw, nh);
          }
        });
        resizeObs.observe(container);
      }

      explodeT = 0;
      explodeTarget = 0;
      setView("normal");
      setPart(null);
      setAutoRotate(true);

      const animate = () => {
        rafId = requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        explodeT += (explodeTarget - explodeT) * Math.min(1, dt * 5);
        partList.forEach((part) => {
          part.objects.forEach((obj) => {
            obj.position.y = obj.userData.baseY + part.explodeY * explodeT;
          });
        });
        if (root) root.position.y = explodeLift * explodeT;
        if (controls) {
          controls.autoRotate = autoRotate;
          controls.update();
        }
        renderer.render(scene, camera);
      };
      animate();

      document.querySelectorAll("[data-motor-view]").forEach((b) => {
        b.addEventListener("click", () => setView(b.dataset.motorView));
      });
      document.querySelectorAll("[data-motor-part]").forEach((chip) => {
        chip.addEventListener("click", () => {
          const k = chip.dataset.motorPart;
          setPart(highlightedKey === k ? null : k);
        });
      });
      const resetBtn = document.getElementById("motor3dReset");
      if (resetBtn) resetBtn.addEventListener("click", () => { setView("normal"); resetView(); setAutoRotate(true); setPart(null); });
      const rotBtn = document.getElementById("motor3dAutoRotate");
      if (rotBtn) { rotBtn.addEventListener("click", () => setAutoRotate(!autoRotate)); }
    } catch (e) {
      console.error(e);
      fallback(container, motorId);
    }
  }

  function disposeMotor3D() {
    if (rafId != null) cancelAnimationFrame(rafId);
    rafId = null;
    if (resizeObs) { resizeObs.disconnect(); resizeObs = null; }
    if (controls) { controls.dispose(); controls = null; }
    if (scene) {
      scene.traverse((node) => {
        if (node.isMesh) {
          if (node.geometry) node.geometry.dispose();
          if (node.material) {
            const mats = Array.isArray(node.material) ? node.material : [node.material];
            mats.forEach((m) => { if (m && m.map) m.map.dispose(); if (m && m.dispose) m.dispose(); });
          }
        }
      });
    }
    if (envRT) { try { envRT.dispose(); } catch (_) {} envRT = null; }
    if (contactTex) { contactTex.dispose(); contactTex = null; }
    scene = null; root = null; partList = []; matRegistry.clear();
    highlightedKey = null; hoverKey = null; explodeT = 0; explodeTarget = 0; viewMode = "normal";
    baseCamPos = null; baseTarget = null; autoRotate = true; keyLight = null; modelRadius = 1;
    explodeRadius = 1; explodeShiftY = 0; explodeLift = 0;
    if (renderer) {
      try { renderer.forceContextLoss && renderer.forceContextLoss(); } catch (_) {}
      try { renderer.dispose(); } catch (_) {}
      if (renderer.domElement && renderer.domElement.parentNode) renderer.domElement.parentNode.removeChild(renderer.domElement);
      renderer = null;
    }
    if (mountEl) { mountEl.innerHTML = ""; mountEl = null; }
  }

  window.mountMotor3D = mountMotor3D;
  window.disposeMotor3D = disposeMotor3D;
  window.motor3dSetView = setView;
  window.motor3dSetPart = setPart;
})();
