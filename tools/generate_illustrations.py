"""
MOTORVERSE — Technical Illustration Generator (Stage 8)

Generates fully vector (SVG) technical schematics to replace emoji placeholders.
All images are "representative schematics"; they are not real CAD / scaled technical drawings.
This is stated explicitly at the bottom of every SVG.

Output: assets/images/{motors,categories,joints,components}/*.svg
Usage: python tools/generate_illustrations.py
"""

import math
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "assets", "images")

W, H = 1200, 900

PALETTE = {
    "cyan": "#00d4ff",
    "violet": "#8b5cf6",
    "green": "#10b981",
    "amber": "#f59e0b",
    "rose": "#f43f5e",
    "steel": "#94a3b8",
    "copper": "#c2703a",
}


def esc(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))


def header(accent, title, subtitle):
    return f"""
  <defs>
    <radialGradient id="glow" cx="50%" cy="45%" r="62%">
      <stop offset="0%" stop-color="{accent}" stop-opacity="0.16"/>
      <stop offset="55%" stop-color="{accent}" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#05080e" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3a4757"/>
      <stop offset="45%" stop-color="#1b2430"/>
      <stop offset="100%" stop-color="#0e141c"/>
    </linearGradient>
    <linearGradient id="copper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e39a5f"/>
      <stop offset="50%" stop-color="#b3652f"/>
      <stop offset="100%" stop-color="#7a3d17"/>
    </linearGradient>
    <linearGradient id="magnetN" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#ff6b6b"/>
      <stop offset="100%" stop-color="#b91c1c"/>
    </linearGradient>
    <linearGradient id="magnetS" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#60a5fa"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#16202e" stroke-width="1"/>
    </pattern>
    <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="10" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="{W}" height="{H}" fill="#05080e"/>
  <rect width="{W}" height="{H}" fill="url(#grid)" opacity="0.7"/>
  <rect width="{W}" height="{H}" fill="url(#glow)"/>
  <g font-family="'Inter','Segoe UI',Arial,sans-serif">
    <text x="56" y="72" fill="{accent}" font-size="20" letter-spacing="5" opacity="0.85">MOTORVERSE · TECHNICAL SCHEMATIC</text>
    <text x="56" y="124" fill="#e6f1ff" font-size="42" font-weight="700">{esc(title)}</text>
    <text x="56" y="160" fill="#7c93ad" font-size="19">{esc(subtitle)}</text>
  </g>
"""


def footer():
    return f"""
  <g font-family="'Inter','Segoe UI',Arial,sans-serif">
    <line x1="56" y1="{H-58}" x2="{W-56}" y2="{H-58}" stroke="#1b2735"/>
    <text x="56" y="{H-28}" fill="#5c7288" font-size="17">Representative schematic · not to scale · not real CAD data</text>
    <text x="{W-56}" y="{H-28}" fill="#5c7288" font-size="17" text-anchor="end">MOTORVERSE</text>
  </g>
"""


def callout(x, y, tx, ty, text, accent, anchor="start"):
    # Prevent labels from overflowing outside the canvas
    if anchor == "start":
        tx = min(tx, W - 330)
    else:
        tx = max(tx, 330)
    line_end = tx - 12 if anchor == "start" else tx + 12
    return f"""
  <g>
    <line x1="{x:.1f}" y1="{y:.1f}" x2="{line_end:.1f}" y2="{ty:.1f}" stroke="{accent}" stroke-width="1.6" opacity="0.55"/>
    <circle cx="{x:.1f}" cy="{y:.1f}" r="5" fill="{accent}"/>
    <circle cx="{x:.1f}" cy="{y:.1f}" r="12" fill="none" stroke="{accent}" stroke-width="1" opacity="0.4"/>
    <text x="{tx:.1f}" y="{ty+6:.1f}" fill="#d7e6f5" font-size="21" text-anchor="{anchor}">{esc(text)}</text>
  </g>
"""


def dim_h(x1, x2, y, text, accent):
    return f"""
  <g stroke="{accent}" fill="{accent}" opacity="0.85">
    <line x1="{x1}" y1="{y}" x2="{x2}" y2="{y}" stroke-width="1.2"/>
    <line x1="{x1}" y1="{y-8}" x2="{x1}" y2="{y+8}" stroke-width="1.2"/>
    <line x1="{x2}" y1="{y-8}" x2="{x2}" y2="{y+8}" stroke-width="1.2"/>
    <text x="{(x1+x2)/2}" y="{y-14}" font-size="18" text-anchor="middle" stroke="none" fill="{accent}" font-family="Arial">{esc(text)}</text>
  </g>
"""


def dim_v(y1, y2, x, text, accent):
    return f"""
  <g stroke="{accent}" fill="{accent}" opacity="0.85">
    <line x1="{x}" y1="{y1}" x2="{x}" y2="{y2}" stroke-width="1.2"/>
    <line x1="{x-8}" y1="{y1}" x2="{x+8}" y2="{y1}" stroke-width="1.2"/>
    <line x1="{x-8}" y1="{y2}" x2="{x+8}" y2="{y2}" stroke-width="1.2"/>
    <text x="{x-14}" y="{(y1+y2)/2}" font-size="18" text-anchor="middle" fill="{accent}" stroke="none" transform="rotate(-90 {x-14} {(y1+y2)/2})" font-family="Arial">{esc(text)}</text>
  </g>
"""


def annulus(cx, cy, r_out, r_in, fill, stroke=None, sw=2, extra=""):
    stroke_attr = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return (
        f'<path d="M{cx-r_out} {cy} a{r_out} {r_out} 0 1 0 {2*r_out} 0 a{r_out} {r_out} 0 1 0 {-2*r_out} 0 '
        f'M{cx-r_in} {cy} a{r_in} {r_in} 0 1 0 {2*r_in} 0 a{r_in} {r_in} 0 1 0 {-2*r_in} 0" '
        f'fill="{fill}" fill-rule="evenodd"{stroke_attr} {extra}/>'
    )


def teeth(cx, cy, r_base, depth, count, fill, width_ratio=0.42, stroke="#0b111a"):
    out = []
    step = 2 * math.pi / count
    for i in range(count):
        a = i * step
        half = step * width_ratio / 2
        p1 = (cx + math.cos(a - half) * r_base, cy + math.sin(a - half) * r_base)
        p2 = (cx + math.cos(a + half) * r_base, cy + math.sin(a + half) * r_base)
        p3 = (cx + math.cos(a + half * 0.78) * (r_base - depth), cy + math.sin(a + half * 0.78) * (r_base - depth))
        p4 = (cx + math.cos(a - half * 0.78) * (r_base - depth), cy + math.sin(a - half * 0.78) * (r_base - depth))
        pts = " ".join(f"{p[0]:.1f},{p[1]:.1f}" for p in (p1, p2, p3, p4))
        out.append(f'<polygon points="{pts}" fill="{fill}" stroke="{stroke}" stroke-width="1"/>')
    return "".join(out)


def coils(cx, cy, r, count, accent="#c2703a", size=None):
    out = []
    step = 2 * math.pi / count
    size = size or max(10, r * 0.16)
    for i in range(count):
        a = i * step + step / 2
        x = cx + math.cos(a) * r
        y = cy + math.sin(a) * r
        deg = math.degrees(a) + 90
        out.append(
            f'<rect x="{x-size/2:.1f}" y="{y-size*0.8:.1f}" width="{size:.1f}" height="{size*1.6:.1f}" rx="{size*0.3:.1f}" '
            f'fill="url(#copper)" stroke="{accent}" stroke-width="1" transform="rotate({deg:.1f} {x:.1f} {y:.1f})" opacity="0.95"/>'
        )
    return "".join(out)


def surface_magnets(cx, cy, r, count, h=None):
    out = []
    step = 2 * math.pi / count
    h = h or r * 0.28
    for i in range(count):
        a = i * step
        a2 = a + step * 0.72
        large = 1 if (a2 - a) > math.pi else 0
        x1 = cx + math.cos(a) * r
        y1 = cy + math.sin(a) * r
        x2 = cx + math.cos(a2) * r
        y2 = cy + math.sin(a2) * r
        x1i = cx + math.cos(a) * (r - h)
        y1i = cy + math.sin(a) * (r - h)
        x2i = cx + math.cos(a2) * (r - h)
        y2i = cy + math.sin(a2) * (r - h)
        fill = "url(#magnetN)" if i % 2 == 0 else "url(#magnetS)"
        out.append(
            f'<path d="M{x1:.1f} {y1:.1f} A{r} {r} 0 {large} 1 {x2:.1f} {y2:.1f} '
            f'L{x2i:.1f} {y2i:.1f} A{r-h} {r-h} 0 {large} 0 {x1i:.1f} {y1i:.1f} Z" '
            f'fill="{fill}" stroke="#0b111a" stroke-width="1.4"/>'
        )
    return "".join(out)


def gear(cx, cy, r_out, r_root, count, fill, stroke="#0b111a", hub=None, accent=None):
    out = []
    step = 2 * math.pi / count
    pts = []
    for i in range(count):
        a = i * step
        w = step * 0.30
        r1, r2 = r_root, r_out
        for ang, rr in ((a - w, r1), (a - w * 0.55, r2), (a + w * 0.55, r2), (a + w, r1), (a + step - w, r1)):
            pts.append((cx + math.cos(ang) * rr, cy + math.sin(ang) * rr))
    poly = " ".join(f"{p[0]:.1f},{p[1]:.1f}" for p in pts)
    out.append(f'<polygon points="{poly}" fill="{fill}" stroke="{stroke}" stroke-width="1.6"/>')
    if hub:
        out.append(f'<circle cx="{cx}" cy="{cy}" r="{hub}" fill="#0e141c" stroke="{accent or stroke}" stroke-width="2"/>')
        out.append(f'<circle cx="{cx}" cy="{cy}" r="{hub*0.42:.1f}" fill="{accent or "#334155"}" opacity="0.8"/>')
    return "".join(out)


def ring_gear(cx, cy, r_out, r_root, count, fill, stroke="#0b111a"):
    body = annulus(cx, cy, r_out, r_root, fill, stroke, 1.6)
    return body + teeth(cx, cy, r_root, r_out - r_root, count, fill, 0.5, stroke)


def cycloid_curve(cx, cy, r_ring, lobes, ecc, steps=720):
    pts = []
    ratio = lobes + 1
    for i in range(steps):
        t = 2 * math.pi * i / steps
        x = cx + (r_ring - lobes * ecc) * math.cos(t) - ecc * math.cos(ratio * t)
        y = cy + (r_ring - lobes * ecc) * math.sin(t) - ecc * math.sin(ratio * t)
        pts.append(f"{x:.1f},{y:.1f}")
    return " ".join(pts)


def bolt_circle(cx, cy, r, count, rr=7, fill="#1f2b3a", stroke="#3b4c61"):
    return "".join(
        f'<circle cx="{cx+math.cos(2*math.pi*i/count)*r:.1f}" cy="{cy+math.sin(2*math.pi*i/count)*r:.1f}" r="{rr}" fill="{fill}" stroke="{stroke}" stroke-width="1.5"/>'
        for i in range(count)
    )


def center_marks(cx, cy, r=18, accent="#475569"):
    return (
        f'<line x1="{cx-r}" y1="{cy}" x2="{cx+r}" y2="{cy}" stroke="{accent}" stroke-width="1.4"/>'
        f'<line x1="{cx}" y1="{cy-r}" x2="{cx}" y2="{cy+r}" stroke="{accent}" stroke-width="1.4"/>'
    )


def motor_base(accent):
    return f"""
  <g>
    <circle cx="600" cy="500" r="300" fill="#0a121c" stroke="#1d2a3a" stroke-width="1.5" opacity="0.9"/>
    <circle cx="600" cy="500" r="330" fill="none" stroke="{accent}" stroke-width="1" opacity="0.18" stroke-dasharray="6 10"/>
  </g>
"""


# ----------------------------------------------------------------------------
# 1. MOTOR / ACTUATOR SCHEMATICS
# ----------------------------------------------------------------------------

def ill_frameless_bldc():
    a = PALETTE["cyan"]
    s = header(a, "Frameless BLDC", "Frameless brushless DC motor — front cross-section")
    s += motor_base(a)
    s += annulus(600, 500, 268, 190, "url(#metal)", "#31445c", 2)
    s += teeth(600, 500, 190, 34, 12, "#243242")
    s += coils(600, 500, 224, 12)
    s += annulus(600, 500, 190, 150, "#0b111a", "#1e2a38", 2)
    s += f'<circle cx="600" cy="500" r="150" fill="url(#metal)" stroke="#3b4c61" stroke-width="2"/>'
    s += surface_magnets(600, 500, 148, 8)
    s += f'<circle cx="600" cy="500" r="88" fill="#0a1018" stroke="#33445a" stroke-width="2"/>'
    s += bolt_circle(600, 500, 118, 6, 6)
    s += center_marks(600, 500)
    s += callout(600, 268, 900, 250, "Stator lamination stack", a, "start")
    s += callout(690, 350, 930, 340, "Winding (copper)", a, "start")
    s += callout(690, 610, 930, 630, "Surface magnets", a, "start")
    s += callout(500, 660, 300, 700, "Inner bore: no housing", a, "end")
    s += dim_h(332, 868, 830, "Ø stator", a)
    s += footer()
    return s


def ill_pmsm():
    a = PALETTE["violet"]
    s = header(a, "PMSM", "Permanent magnet synchronous motor — interior permanent magnets (IPM)")
    s += motor_base(a)
    s += annulus(600, 500, 275, 205, "url(#metal)", "#3b2a63", 2)
    s += teeth(600, 500, 205, 30, 24, "#2a2140")
    s += coils(600, 500, 242, 24, "#7c5a2a", size=15)
    s += annulus(600, 500, 205, 160, "#0b0d18", "#2c2350", 2)
    s += f'<circle cx="600" cy="500" r="160" fill="url(#metal)" stroke="#4c3a7a" stroke-width="2"/>'
    for k in range(4):
        ang = k * math.pi / 2 + math.pi / 4
        for sign in (-1, 1):
            dx = math.cos(ang + sign * 0.32) * 108
            dy = math.sin(ang + sign * 0.32) * 108
            deg = math.degrees(ang + sign * 0.32) + 90
            s += (
                f'<rect x="{600+dx-13:.1f}" y="{500+dy-38:.1f}" width="26" height="76" rx="5" fill="url(#magnetN)" '
                f'stroke="#0b0d18" stroke-width="1.2" transform="rotate({deg:.1f} {600+dx:.1f} {500+dy:.1f})"/>'
            )
        for sign in (-1, 1):
            dx = math.cos(ang - sign * 0.32) * 108
            dy = math.sin(ang - sign * 0.32) * 108
            deg = math.degrees(ang - sign * 0.32) + 90
            s += (
                f'<rect x="{600+dx-13:.1f}" y="{500+dy-38:.1f}" width="26" height="76" rx="5" fill="url(#magnetS)" '
                f'stroke="#0b0d18" stroke-width="1.2" transform="rotate({deg:.1f} {600+dx:.1f} {500+dy:.1f})"/>'
            )
    s += f'<circle cx="600" cy="500" r="70" fill="#0a0c14" stroke="#4c3a7a" stroke-width="2"/>'
    s += f'<circle cx="600" cy="500" r="26" fill="#141a26" stroke="#5b4a8a" stroke-width="2"/>'
    s += center_marks(600, 500)
    s += callout(600, 245, 900, 230, "Distributed stator winding", a)
    s += callout(520, 402, 300, 350, "Embedded V-magnet", a, "end")
    s += callout(700, 585, 930, 610, "Rotor lamination stack", a)
    s += dim_h(325, 875, 830, "Ø outer", a)
    s += footer()
    return s


def ill_torque_motor():
    a = PALETTE["green"]
    s = header(a, "Torque Motor", "High pole-count, large-bore direct-drive torque motor")
    s += motor_base(a)
    s += annulus(600, 500, 320, 240, "url(#metal)", "#1f5147", 2)
    s += teeth(600, 500, 240, 26, 36, "#1d3a35")
    s += coils(600, 500, 282, 36, "#2f6b58", size=13)
    s += annulus(600, 500, 240, 205, "#08120f", "#1f5147", 2)
    s += f'<circle cx="600" cy="500" r="205" fill="url(#metal)" stroke="#2f6b58" stroke-width="2"/>'
    s += surface_magnets(600, 500, 203, 18, h=26)
    s += f'<circle cx="600" cy="500" r="150" fill="#060c0a" stroke="#1f5147" stroke-width="2"/>'
    s += f'<circle cx="600" cy="500" r="150" fill="none" stroke="{a}" stroke-width="1" stroke-dasharray="4 12" opacity="0.5"/>'
    s += center_marks(600, 500, 26, "#2f6b58")
    s += callout(600, 180, 900, 175, "High pole count", a)
    s += callout(420, 330, 250, 300, "Thin radial cross-section", a, "end")
    s += callout(600, 650, 880, 690, "Large inner bore (hollow shaft)", a)
    s += dim_h(280, 920, 825, "Ø 300+ mm class", a)
    s += footer()
    return s


def ill_qdd():
    a = PALETTE["cyan"]
    s = header(a, "Quasi Direct Drive", "Low-ratio planetary stage + high-torque motor")
    s += f"""
  <g>
    <circle cx="390" cy="500" r="215" fill="#0a121c" stroke="#1d2a3a" stroke-width="1.5"/>
    <circle cx="390" cy="500" r="180" fill="url(#metal)" stroke="#31445c" stroke-width="2"/>
    {teeth(390, 500, 180, 24, 18, "#22303f")}
    {coils(390, 500, 150, 18, "#2b5f6b", size=12)}
    <circle cx="390" cy="500" r="96" fill="#0a1018" stroke="#33445a" stroke-width="2"/>
    {surface_magnets(390, 500, 94, 8, h=18)}
    <circle cx="390" cy="500" r="34" fill="#111a24" stroke="#3b4c61" stroke-width="2"/>
    {center_marks(390, 500, 16)}
    <line x1="390" y1="500" x2="760" y2="500" stroke="{a}" stroke-width="16" opacity="0.35"/>
    <line x1="390" y1="500" x2="760" y2="500" stroke="{a}" stroke-width="6"/>
  </g>
"""
    s += f'<circle cx="830" cy="500" r="190" fill="#0a121c" stroke="#1d2a3a" stroke-width="1.5"/>'
    s += ring_gear(830, 500, 178, 150, 48, "#1b2735")
    s += f'<circle cx="830" cy="500" r="150" fill="#070b12"/>'
    s += gear(830, 500, 52, 40, 18, "#2a3a4c", accent=a, hub=20)
    for k in range(3):
        ang = -math.pi / 2 + k * 2 * math.pi / 3
        px = 830 + math.cos(ang) * 96
        py = 500 + math.sin(ang) * 96
        s += gear(px, py, 50, 39, 16, "#243447", accent=a, hub=17)
        s += f'<line x1="830" y1="500" x2="{px:.1f}" y2="{py:.1f}" stroke="{a}" stroke-width="3" opacity="0.5"/>'
    s += center_marks(830, 500, 22)
    s += callout(390, 300, 190, 240, "Motor (high torque)", a, "end")
    s += callout(830, 330, 1000, 250, "Single-stage planetary", a)
    s += callout(760, 560, 1000, 640, "Low ratio ≈ 9:1", a)
    s += f'<text x="600" y="820" fill="#7c93ad" font-size="20" text-anchor="middle" font-family="Arial">Low reduction → high backdrivability, low backlash</text>'
    s += footer()
    return s


def ill_harmonic():
    a = PALETTE["amber"]
    s = header(a, "Harmonic Drive", "Strain wave gear — elliptical wave generator")
    s += f'<circle cx="600" cy="510" r="300" fill="#0b0f16" stroke="#1d2a3a" stroke-width="1.5"/>'
    # circular spline (outer, internal teeth)
    s += annulus(600, 510, 292, 250, "#3a2c12", "#6b5320", 2)
    s += teeth(600, 510, 250, 26, 60, "#4a3818", 0.5, "#0b0f16")
    # flexspline cup (thin, slightly oval offset upward)
    s += f'<ellipse cx="600" cy="498" rx="228" ry="218" fill="none" stroke="#c9a227" stroke-width="9" opacity="0.9"/>'
    s += f'<ellipse cx="600" cy="498" rx="228" ry="218" fill="none" stroke="#f7e08a" stroke-width="2.5" opacity="0.8"/>'
    # external teeth on flexspline (only near major axis)
    for k in range(56):
        ang = 2 * math.pi * k / 56
        x1 = 600 + math.cos(ang) * 228
        y1 = 498 + math.sin(ang) * 218
        x2 = 600 + math.cos(ang) * 242
        y2 = 498 + math.sin(ang) * 232
        s += f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="#e0c060" stroke-width="3" opacity="0.85"/>'
    # wave generator ellipse + bearing
    s += f'<ellipse cx="600" cy="498" rx="196" ry="150" fill="none" stroke="#f59e0b" stroke-width="26" opacity="0.25"/>'
    s += f'<ellipse cx="600" cy="498" rx="196" ry="150" fill="none" stroke="#fbbf24" stroke-width="6"/>'
    s += f'<ellipse cx="600" cy="498" rx="160" ry="118" fill="#0a0f18" stroke="#6b5320" stroke-width="2"/>'
    s += f'<circle cx="600" cy="498" r="46" fill="url(#metal)" stroke="#8a6d2a" stroke-width="2"/>'
    s += center_marks(600, 498, 22, "#8a6d2a")
    s += callout(600, 236, 900, 200, "Circular spline (rigid ring)", a)
    s += callout(378, 620, 210, 700, "Flexspline (flex cup)", a, "end")
    s += callout(720, 410, 950, 380, "Wave generator (elliptical)", a)
    s += callout(600, 640, 940, 680, "Tooth difference: 2 teeth", a)
    s += dim_h(308, 892, 820, "Ø ≈ gearbox body", a)
    s += footer()
    return s


def ill_cycloidal():
    a = PALETTE["violet"]
    s = header(a, "Cycloidal Actuator", "Cycloidal disc reducer — eccentric motion")
    s += f'<circle cx="600" cy="505" r="305" fill="#0b0f16" stroke="#1d2a3a" stroke-width="1.5"/>'
    s += annulus(600, 505, 296, 258, "#2a2140", "#4c3a7a", 2)
    # ring pins
    for k in range(24):
        ang = 2 * math.pi * k / 24
        x = 600 + math.cos(ang) * 268
        y = 505 + math.sin(ang) * 268
        s += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="11" fill="#5b4a8a" stroke="#0b0f16" stroke-width="1.5"/>'
    # cycloid disc
    pts = cycloid_curve(600, 505, 240, 23, 12)
    s += f'<polygon points="{pts}" fill="#3a2f5c" stroke="#8b5cf6" stroke-width="2.5"/>'
    # output pin holes
    for k in range(6):
        ang = 2 * math.pi * k / 6
        x = 600 + math.cos(ang) * 92
        y = 505 + math.sin(ang) * 92
        s += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="24" fill="#0b0f16" stroke="#7c5fbd" stroke-width="2"/>'
    # eccentric cam
    s += f'<circle cx="612" cy="497" r="62" fill="url(#metal)" stroke="#8b5cf6" stroke-width="2"/>'
    s += f'<circle cx="612" cy="497" r="22" fill="#0b0f16" stroke="#a78bfa" stroke-width="2"/>'
    s += f'<line x1="600" y1="505" x2="612" y2="497" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4 4"/>'
    s += callout(600, 238, 900, 200, "Ring pins", a)
    s += callout(390, 620, 210, 690, "Cycloidal disc", a, "end")
    s += callout(660, 460, 950, 430, "Eccentric cam", a)
    s += callout(690, 600, 950, 640, "Output pin holes", a)
    s += footer()
    return s


def ill_planetary():
    a = PALETTE["green"]
    s = header(a, "Planetary Actuator", "Sun–planet–ring gear stage")
    s += f'<circle cx="600" cy="505" r="305" fill="#0b0f16" stroke="#1d2a3a" stroke-width="1.5"/>'
    s += ring_gear(600, 505, 296, 250, 72, "#173a32")
    s += f'<circle cx="600" cy="505" r="250" fill="#070b12"/>'
    s += gear(600, 505, 86, 68, 24, "#2a4a42", accent=a, hub=28)
    for k in range(3):
        ang = -math.pi / 2 + k * 2 * math.pi / 3
        px = 600 + math.cos(ang) * 160
        py = 505 + math.sin(ang) * 160
        s += gear(px, py, 84, 66, 22, "#24413a", accent=a, hub=24)
        s += f'<line x1="600" y1="505" x2="{px:.1f}" y2="{py:.1f}" stroke="{a}" stroke-width="4" opacity="0.45"/>'
    s += f'<circle cx="600" cy="505" r="240" fill="none" stroke="{a}" stroke-width="2" stroke-dasharray="8 14" opacity="0.4"/>'
    s += center_marks(600, 505, 24, "#2f6b58")
    s += callout(600, 430, 330, 300, "Sun gear", a, "end")
    s += callout(740, 380, 960, 320, "Planet gear (×3)", a)
    s += callout(600, 260, 940, 220, "Ring gear (internal teeth)", a)
    s += callout(600, 700, 930, 730, "Carrier", a)
    s += footer()
    return s


# ----------------------------------------------------------------------------
# 2. MAIN CATEGORY SCHEMATICS
# ----------------------------------------------------------------------------

def ill_cat_robot():
    a = PALETTE["cyan"]
    s = header(a, "Robot Motors", "Independent main category — joint actuator chain")
    s += f"""
  <g stroke-linecap="round">
    <line x1="360" y1="300" x2="470" y2="380" stroke="{a}" stroke-width="26" opacity="0.9"/>
    <line x1="470" y1="380" x2="560" y2="330" stroke="{a}" stroke-width="26" opacity="0.75"/>
    <line x1="470" y1="380" x2="520" y2="520" stroke="{a}" stroke-width="26" opacity="0.85"/>
    <line x1="520" y1="520" x2="600" y2="690" stroke="{a}" stroke-width="26" opacity="0.7"/>
    <line x1="600" y1="690" x2="700" y2="720" stroke="{a}" stroke-width="26" opacity="0.55"/>
    <circle cx="360" cy="300" r="34" fill="#0b111a" stroke="{a}" stroke-width="4"/>
    <circle cx="470" cy="380" r="42" fill="#0b111a" stroke="{a}" stroke-width="5"/>
    <circle cx="520" cy="520" r="46" fill="#0b111a" stroke="{a}" stroke-width="5"/>
    <circle cx="600" cy="690" r="34" fill="#0b111a" stroke="{a}" stroke-width="4"/>
    <circle cx="470" cy="380" r="20" fill="{a}" opacity="0.5"/>
    <circle cx="520" cy="520" r="22" fill="{a}" opacity="0.5"/>
    <circle cx="600" cy="690" r="16" fill="{a}" opacity="0.5"/>
    <path d="M470 380 m-60 0 a60 60 0 0 1 60 -60" fill="none" stroke="{a}" stroke-width="2" stroke-dasharray="5 6" opacity="0.6"/>
  </g>
"""
    s += callout(470, 380, 760, 300, "Shoulder / hip actuator", a)
    s += callout(520, 520, 800, 470, "Knee actuator", a)
    s += callout(600, 690, 820, 660, "Ankle actuator", a)
    s += callout(360, 300, 250, 230, "Torso connection", a, "end")
    s += f'<text x="760" y="760" fill="#7c93ad" font-size="20" font-family="Arial">Motor + gearbox + encoder + torque sensor</text>'
    s += footer()
    return s


def ill_cat_electric():
    a = PALETTE["violet"]
    s = header(a, "Electric Motors", "Induction motor — side cross-section schematic")
    s += f"""
  <g>
    <rect x="230" y="300" width="740" height="400" rx="26" fill="url(#metal)" stroke="#3b4c61" stroke-width="2"/>
    <rect x="270" y="330" width="660" height="340" rx="16" fill="#0a0f16" stroke="#2a3546" stroke-width="2"/>
    <rect x="300" y="360" width="120" height="280" rx="8" fill="#2a2140" stroke="#4c3a7a" stroke-width="2"/>
    <rect x="780" y="360" width="120" height="280" rx="8" fill="#2a2140" stroke="#4c3a7a" stroke-width="2"/>
    <rect x="420" y="415" width="360" height="170" rx="18" fill="#3a2a18" stroke="#6b5320" stroke-width="2"/>
    <line x1="470" y1="415" x2="470" y2="585" stroke="#8a6d2a" stroke-width="3"/>
    <line x1="530" y1="415" x2="530" y2="585" stroke="#8a6d2a" stroke-width="3"/>
    <line x1="590" y1="415" x2="590" y2="585" stroke="#8a6d2a" stroke-width="3"/>
    <line x1="650" y1="415" x2="650" y2="585" stroke="#8a6d2a" stroke-width="3"/>
    <line x1="710" y1="415" x2="710" y2="585" stroke="#8a6d2a" stroke-width="3"/>
    <rect x="560" y="240" width="80" height="120" rx="8" fill="#1b2430" stroke="#3b4c61" stroke-width="2"/>
    <rect x="580" y="585" width="40" height="90" fill="#1b2430" stroke="#3b4c61" stroke-width="2"/>
    <line x1="140" y1="500" x2="420" y2="500" stroke="#94a3b8" stroke-width="10"/>
    <line x1="780" y1="500" x2="1060" y2="500" stroke="#94a3b8" stroke-width="10"/>
  </g>
"""
    s += callout(360, 380, 200, 300, "Stator winding", a, "end")
    s += callout(600, 470, 900, 420, "Squirrel-cage rotor", a)
    s += callout(600, 300, 860, 250, "Terminal box", a)
    s += callout(600, 640, 880, 690, "Shaft", a)
    s += footer()
    return s


def ill_cat_auto():
    a = PALETTE["green"]
    s = header(a, "Automotive Engines", "Internal combustion engine — cylinder / crank schematic")
    s += f"""
  <g>
    <rect x="300" y="250" width="600" height="330" rx="20" fill="url(#metal)" stroke="#3b4c61" stroke-width="2"/>
    <rect x="350" y="285" width="120" height="230" rx="10" fill="#0a0f16" stroke="#2a3546" stroke-width="2"/>
    <rect x="540" y="285" width="120" height="230" rx="10" fill="#0a0f16" stroke="#2a3546" stroke-width="2"/>
    <rect x="730" y="285" width="120" height="230" rx="10" fill="#0a0f16" stroke="#2a3546" stroke-width="2"/>
    <rect x="370" y="315" width="80" height="80" rx="6" fill="#2a3a4c" stroke="#5b7288" stroke-width="2"/>
    <rect x="560" y="315" width="80" height="80" rx="6" fill="#2a3a4c" stroke="#5b7288" stroke-width="2"/>
    <rect x="750" y="315" width="80" height="80" rx="6" fill="#2a3a4c" stroke="#5b7288" stroke-width="2"/>
    <line x1="410" y1="395" x2="430" y2="560" stroke="#94a3b8" stroke-width="12"/>
    <line x1="600" y1="395" x2="600" y2="560" stroke="#94a3b8" stroke-width="12"/>
    <line x1="790" y1="395" x2="770" y2="560" stroke="#94a3b8" stroke-width="12"/>
    <circle cx="600" cy="610" r="90" fill="none" stroke="#64748b" stroke-width="18"/>
    <circle cx="600" cy="610" r="26" fill="#1b2430" stroke="#94a3b8" stroke-width="3"/>
    <line x1="600" y1="520" x2="600" y2="700" stroke="#94a3b8" stroke-width="10"/>
  </g>
"""
    s += callout(410, 340, 240, 260, "Piston", a, "end")
    s += callout(600, 330, 900, 260, "Combustion chamber", a)
    s += callout(600, 610, 900, 660, "Crankshaft", a)
    s += callout(790, 430, 940, 420, "Connecting rod", a)
    s += footer()
    return s


def ill_cat_hydraulic():
    a = PALETTE["amber"]
    s = header(a, "Hydraulic & Pneumatic", "Double-acting cylinder — cross-section")
    s += f"""
  <g>
    <rect x="220" y="380" width="760" height="220" rx="24" fill="url(#metal)" stroke="#3b4c61" stroke-width="2"/>
    <rect x="245" y="405" width="710" height="170" rx="14" fill="#0a0f16" stroke="#2a3546" stroke-width="2"/>
    <rect x="380" y="420" width="70" height="140" rx="8" fill="#2a3a4c" stroke="#5b7288" stroke-width="2"/>
    <line x1="415" y1="420" x2="415" y2="560" stroke="{a}" stroke-width="4"/>
    <line x1="415" y1="490" x2="1000" y2="490" stroke="#94a3b8" stroke-width="18"/>
    <rect x="250" y="430" width="120" height="120" rx="6" fill="{a}" opacity="0.18"/>
    <rect x="960" y="430" width="60" height="120" rx="6" fill="{a}" opacity="0.12"/>
    <line x1="150" y1="450" x2="250" y2="450" stroke="{a}" stroke-width="14"/>
    <line x1="150" y1="530" x2="250" y2="530" stroke="#64748b" stroke-width="14"/>
    <circle cx="150" cy="490" r="26" fill="#0b111a" stroke="{a}" stroke-width="3"/>
    <rect x="1010" y="470" width="60" height="40" rx="6" fill="#1b2430" stroke="#3b4c61" stroke-width="2"/>
  </g>
"""
    s += callout(415, 470, 300, 300, "Piston", a, "end")
    s += callout(600, 470, 700, 300, "Cylinder body", a)
    s += callout(170, 450, 210, 690, "Pressure inlet", a)
    s += callout(1000, 490, 930, 700, "Rod", a)
    s += footer()
    return s


def ill_cat_center():
    a = PALETTE["cyan"]
    s = header(a, "Robot Motors & Actuators", "Independent research center — actuator families")
    s += f'<circle cx="600" cy="500" r="150" fill="#0b111a" stroke="{a}" stroke-width="3"/>'
    s += f'<circle cx="600" cy="500" r="120" fill="none" stroke="{a}" stroke-width="1" stroke-dasharray="6 8" opacity="0.5"/>'
    s += f'<text x="600" y="486" fill="{a}" font-size="26" text-anchor="middle" font-family="Arial" font-weight="700">ACTUATOR</text>'
    s += f'<text x="600" y="520" fill="#7c93ad" font-size="20" text-anchor="middle" font-family="Arial">families</text>'
    labels = ["BLDC", "PMSM", "QDD", "Harmonic", "Cycloidal", "Planetary"]
    for i, name in enumerate(labels):
        ang = -math.pi / 2 + i * math.pi / 3
        x = 600 + math.cos(ang) * 280
        y = 500 + math.sin(ang) * 250
        s += f'<line x1="{600+math.cos(ang)*150:.1f}" y1="{500+math.sin(ang)*150:.1f}" x2="{x:.1f}" y2="{y:.1f}" stroke="{a}" stroke-width="2" opacity="0.4"/>'
        s += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="58" fill="#0d1620" stroke="{a}" stroke-width="2"/>'
        s += f'<text x="{x:.1f}" y="{y+7:.1f}" fill="#d7e6f5" font-size="19" text-anchor="middle" font-family="Arial">{name}</text>'
    s += footer()
    return s


# ----------------------------------------------------------------------------
# 3. JOINT SCHEMATICS
# ----------------------------------------------------------------------------

def joint_schematic(accent, title, subtitle, kind):
    s = header(accent, title, subtitle)
    s += f'<circle cx="600" cy="520" r="290" fill="#0a1018" stroke="#1d2a3a" stroke-width="1.5"/>'

    def link(x1, y1, x2, y2, w=54):
        return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#2a3a4c" stroke-width="{w}" stroke-linecap="round"/>'

    def joint(cx, cy, r=58):
        return (
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#0b111a" stroke="{accent}" stroke-width="4"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r*0.45:.0f}" fill="{accent}" opacity="0.35"/>'
            f'<circle cx="{cx}" cy="{cy}" r="{r*0.18:.0f}" fill="{accent}"/>'
        )

    if kind == "hip":
        s += link(560, 300, 560, 470, 70)
        s += link(600, 520, 700, 720, 58)
        s += joint(600, 520, 62)
        s += f'<path d="M470 520 a130 130 0 0 1 130 -130" fill="none" stroke="{accent}" stroke-width="2" stroke-dasharray="6 8" opacity="0.6"/>'
        s += callout(600, 520, 850, 420, "Hip joint (3 DOF)", accent)
        s += callout(660, 640, 880, 680, "Thigh link", accent)
    elif kind == "knee":
        s += link(560, 300, 560, 480, 64)
        s += link(600, 520, 620, 760, 52)
        s += joint(600, 520, 58)
        s += f'<path d="M480 560 a120 120 0 0 1 60 -100" fill="none" stroke="{accent}" stroke-width="2" stroke-dasharray="6 8" opacity="0.6"/>'
        s += callout(600, 520, 850, 440, "Knee joint (1 DOF)", accent)
        s += callout(610, 700, 860, 720, "Lower leg", accent)
    elif kind == "ankle":
        s += link(580, 300, 580, 520, 58)
        s += joint(600, 550, 48)
        s += f'<path d="M520 640 L760 640 L700 700 L520 700 Z" fill="#1b2735" stroke="{accent}" stroke-width="3"/>'
        s += f'<line x1="600" y1="550" x2="600" y2="640" stroke="{accent}" stroke-width="3" opacity="0.6"/>'
        s += callout(600, 550, 850, 460, "Ankle joint (2 DOF)", accent)
        s += callout(680, 670, 880, 730, "Foot sole", accent)
    elif kind == "shoulder":
        s += link(520, 330, 600, 450, 70)
        s += link(640, 500, 760, 640, 54)
        s += joint(620, 480, 60)
        s += f'<path d="M500 470 a140 140 0 0 1 140 -140" fill="none" stroke="{accent}" stroke-width="2" stroke-dasharray="6 8" opacity="0.6"/>'
        s += callout(620, 480, 870, 380, "Shoulder joint (3 DOF)", accent)
        s += callout(720, 600, 900, 660, "Upper arm", accent)
    elif kind == "elbow":
        s += link(560, 300, 560, 480, 58)
        s += link(600, 520, 660, 760, 50)
        s += joint(600, 520, 52)
        s += f'<path d="M510 560 a100 100 0 0 1 50 -90" fill="none" stroke="{accent}" stroke-width="2" stroke-dasharray="6 8" opacity="0.6"/>'
        s += callout(600, 520, 850, 430, "Elbow joint (1–2 DOF)", accent)
        s += callout(640, 700, 860, 730, "Forearm", accent)
    elif kind == "wrist":
        s += link(580, 320, 580, 500, 48)
        s += joint(600, 540, 44)
        s += f'<rect x="530" y="600" width="140" height="120" rx="14" fill="#1b2735" stroke="{accent}" stroke-width="3"/>'
        s += f'<line x1="560" y1="600" x2="560" y2="720" stroke="{accent}" stroke-width="2" opacity="0.5"/>'
        s += f'<line x1="600" y1="600" x2="600" y2="720" stroke="{accent}" stroke-width="2" opacity="0.5"/>'
        s += f'<line x1="640" y1="600" x2="640" y2="720" stroke="{accent}" stroke-width="2" opacity="0.5"/>'
        s += callout(600, 540, 850, 450, "Wrist joint (2–3 DOF)", accent)
        s += callout(650, 660, 870, 700, "Hand / gripper", accent)
    elif kind == "waist":
        s += f'<rect x="470" y="280" width="260" height="170" rx="18" fill="#1b2735" stroke="{accent}" stroke-width="3"/>'
        s += joint(600, 500, 56)
        s += link(600, 520, 600, 730, 70)
        s += f'<path d="M470 500 a130 130 0 0 1 130 130" fill="none" stroke="{accent}" stroke-width="2" stroke-dasharray="6 8" opacity="0.6"/>'
        s += callout(600, 500, 850, 420, "Waist joint (rotation)", accent)
        s += callout(600, 380, 870, 320, "Upper torso", accent)
    elif kind == "neck":
        s += f'<circle cx="600" cy="360" r="86" fill="#1b2735" stroke="{accent}" stroke-width="3"/>'
        s += f'<circle cx="570" cy="345" r="10" fill="{accent}"/><circle cx="630" cy="345" r="10" fill="{accent}"/>'
        s += f'<path d="M560 390 q40 28 80 0" fill="none" stroke="{accent}" stroke-width="4"/>'
        s += joint(600, 510, 46)
        s += link(600, 530, 600, 700, 60)
        s += callout(600, 510, 850, 450, "Neck joint (2–3 DOF)", accent)
        s += callout(600, 350, 870, 300, "Head", accent)
    elif kind == "hand":
        s += joint(600, 430, 46)
        s += f'<rect x="500" y="490" width="200" height="150" rx="18" fill="#1b2735" stroke="{accent}" stroke-width="3"/>'
        for i in range(4):
            x = 520 + i * 44
            s += f'<rect x="{x}" y="640" width="26" height="110" rx="12" fill="#243447" stroke="{accent}" stroke-width="2"/>'
        s += f'<rect x="700" y="560" width="90" height="26" rx="12" fill="#243447" stroke="{accent}" stroke-width="2"/>'
        s += callout(600, 560, 850, 500, "Hand (grasp)", accent)
        s += callout(560, 690, 380, 750, "Fingers", accent, "end")
    else:  # fingers
        s += joint(520, 420, 38)
        s += link(540, 440, 640, 540, 40)
        s += joint(660, 560, 32)
        s += link(680, 580, 760, 660, 34)
        s += joint(780, 680, 28)
        s += callout(520, 420, 760, 340, "MCP joint", accent)
        s += callout(660, 560, 900, 520, "PIP joint", accent)
        s += callout(780, 680, 940, 660, "DIP joint", accent)
        s += callout(600, 500, 380, 640, "Phalanges", accent, "end")

    s += dim_v(300, 720, 300, "joint chain", accent)
    s += footer()
    return s


# ----------------------------------------------------------------------------
# 4. COMPONENT SCHEMATICS
# ----------------------------------------------------------------------------

def ill_encoder():
    a = PALETTE["cyan"]
    s = header(a, "Encoder", "Optical incremental encoder — disc and reader")
    s += f'<circle cx="560" cy="500" r="230" fill="#0a121c" stroke="#1d2a3a" stroke-width="2"/>'
    s += f'<circle cx="560" cy="500" r="200" fill="url(#metal)" stroke="#31445c" stroke-width="2"/>'
    for k in range(120):
        ang = 2 * math.pi * k / 120
        x1 = 560 + math.cos(ang) * 150
        y1 = 500 + math.sin(ang) * 150
        x2 = 560 + math.cos(ang) * 196
        y2 = 500 + math.sin(ang) * 196
        s += f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="#0b111a" stroke-width="4"/>'
    s += f'<circle cx="560" cy="500" r="130" fill="#0b111a" stroke="#33445a" stroke-width="2"/>'
    s += f'<circle cx="560" cy="500" r="40" fill="#111a24" stroke="{a}" stroke-width="3"/>'
    s += f'<rect x="700" y="440" width="180" height="120" rx="14" fill="#101a24" stroke="{a}" stroke-width="3"/>'
    s += f'<rect x="720" y="470" width="60" height="60" rx="8" fill="{a}" opacity="0.25" stroke="{a}" stroke-width="2"/>'
    s += f'<line x1="700" y1="500" x2="660" y2="500" stroke="{a}" stroke-width="3" stroke-dasharray="6 5"/>'
    s += callout(560, 500, 300, 300, "Disc (slotted)", a, "end")
    s += callout(810, 470, 940, 360, "Optical reader", a)
    s += callout(560, 700, 840, 740, "19-bit resolution example (TALOS)", a)
    s += footer()
    return s


def ill_torque_sensor():
    a = PALETTE["amber"]
    s = header(a, "Torque Sensor", "On-shaft strain gauge bridge")
    s += f'<rect x="180" y="440" width="840" height="120" rx="24" fill="url(#metal)" stroke="#3b4c61" stroke-width="2"/>'
    s += f'<rect x="420" y="410" width="360" height="180" rx="18" fill="#141d28" stroke="{a}" stroke-width="3"/>'
    for k in range(4):
        x = 460 + k * 80
        s += f'<rect x="{x}" y="430" width="26" height="60" rx="4" fill="{a}" opacity="0.75" transform="rotate(-35 {x+13} 460)"/>'
        s += f'<rect x="{x}" y="510" width="26" height="60" rx="4" fill="{a}" opacity="0.75" transform="rotate(35 {x+13} 540)"/>'
    s += f'<path d="M450 600 L560 640 L670 600 L730 660" fill="none" stroke="{a}" stroke-width="2.5"/>'
    s += f'<circle cx="730" cy="660" r="8" fill="{a}"/>'
    s += callout(600, 430, 900, 330, "Strain gauges", a)
    s += callout(600, 620, 880, 720, "Signal conditioning", a)
    s += callout(300, 500, 210, 680, "Shaft", a, "end")
    s += footer()
    return s


def ill_driver():
    a = PALETTE["green"]
    s = header(a, "Driver (FOC)", "Field-oriented control board — power stage")
    s += f'<rect x="220" y="300" width="760" height="380" rx="20" fill="#0d1a15" stroke="{a}" stroke-width="2"/>'
    s += f'<rect x="260" y="340" width="300" height="200" rx="12" fill="#10241d" stroke="#2f6b58" stroke-width="2"/>'
    for i in range(3):
        s += f'<rect x="{290+i*90}" y="380" width="60" height="90" rx="6" fill="#1b3a30" stroke="{a}" stroke-width="2"/>'
        s += f'<text x="{320+i*90}" y="435" fill="{a}" font-size="18" text-anchor="middle" font-family="Arial">FET</text>'
    s += f'<rect x="620" y="360" width="300" height="120" rx="10" fill="#10241d" stroke="#2f6b58" stroke-width="2"/>'
    s += f'<text x="770" y="410" fill="#cfe8dd" font-size="20" text-anchor="middle" font-family="Arial">MCU / FOC</text>'
    s += f'<text x="770" y="445" fill="#7c93ad" font-size="16" text-anchor="middle" font-family="Arial">PWM · current loop</text>'
    for i in range(6):
        s += f'<circle cx="{300+i*120}" cy="620" r="14" fill="#1b2430" stroke="{a}" stroke-width="2"/>'
    s += callout(770, 400, 950, 330, "Control processor", a)
    s += callout(320, 430, 200, 300, "Power switches", a, "end")
    s += callout(600, 620, 880, 700, "Phase outputs", a)
    s += footer()
    return s


def ill_gearbox():
    a = PALETTE["violet"]
    s = header(a, "Gearbox", "Gearbox — speed / torque conversion")
    s += gear(420, 500, 190, 158, 28, "#2a3a4c", accent=a, hub=50)
    s += gear(760, 500, 110, 88, 16, "#3a2f5c", accent=a, hub=30)
    s += f'<circle cx="420" cy="500" r="26" fill="#0b111a" stroke="{a}" stroke-width="2"/>'
    s += f'<circle cx="760" cy="500" r="18" fill="#0b111a" stroke="{a}" stroke-width="2"/>'
    s += f'<path d="M420 500 m-230 0 a230 230 0 0 1 60 -120" fill="none" stroke="{a}" stroke-width="2" stroke-dasharray="6 8" opacity="0.5"/>'
    s += callout(420, 500, 250, 300, "Input (motor)", a, "end")
    s += callout(760, 500, 940, 380, "Output (joint)", a)
    s += f'<text x="600" y="760" fill="#7c93ad" font-size="20" text-anchor="middle" font-family="Arial">ratio = input speed / output speed · torque inversely proportional</text>'
    s += footer()
    return s


def ill_bearing():
    a = PALETTE["steel"]
    s = header(a, "Bearing", "Ball bearing — cross-section")
    s += annulus(600, 500, 280, 220, "#1b2735", a, 2)
    s += annulus(600, 500, 180, 120, "#1b2735", a, 2)
    for k in range(12):
        ang = 2 * math.pi * k / 12
        x = 600 + math.cos(ang) * 200
        y = 500 + math.sin(ang) * 200
        s += f'<circle cx="{x:.1f}" cy="{y:.1f}" r="30" fill="url(#metal)" stroke="#cbd5e1" stroke-width="2"/>'
        s += f'<circle cx="{x-8:.1f}" cy="{y-8:.1f}" r="10" fill="#e2e8f0" opacity="0.35"/>'
    s += f'<circle cx="600" cy="500" r="120" fill="#070b12" stroke="#334155" stroke-width="2"/>'
    s += center_marks(600, 500, 26, "#475569")
    s += callout(600, 300, 880, 240, "Outer race", a)
    s += callout(400, 500, 230, 420, "Inner race", a, "end")
    s += callout(660, 660, 920, 710, "Ball", a)
    s += footer()
    return s


def ill_brake():
    a = PALETTE["rose"]
    s = header(a, "Brake", "Electromagnetic disc brake")
    s += f'<circle cx="560" cy="500" r="240" fill="#0b111a" stroke="#3b4c61" stroke-width="2"/>'
    s += f'<circle cx="560" cy="500" r="220" fill="#1b2735" stroke="{a}" stroke-width="3"/>'
    for k in range(36):
        ang = 2 * math.pi * k / 36
        x1 = 560 + math.cos(ang) * 120
        y1 = 500 + math.sin(ang) * 120
        x2 = 560 + math.cos(ang) * 210
        y2 = 500 + math.sin(ang) * 210
        s += f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="#0b111a" stroke-width="6"/>'
    s += f'<circle cx="560" cy="500" r="110" fill="#111a24" stroke="{a}" stroke-width="3"/>'
    s += f'<circle cx="560" cy="500" r="34" fill="#0b111a" stroke="#64748b" stroke-width="3"/>'
    s += f'<rect x="700" y="380" width="150" height="240" rx="12" fill="#1b2430" stroke="{a}" stroke-width="3"/>'
    s += f'<rect x="660" y="460" width="50" height="80" rx="8" fill="{a}" opacity="0.4" stroke="{a}" stroke-width="2"/>'
    s += callout(560, 500, 260, 300, "Brake disc", a, "end")
    s += callout(760, 420, 940, 340, "Caliper / coil", a)
    s += footer()
    return s


def ill_battery():
    a = PALETTE["green"]
    s = header(a, "Battery", "Lithium cell pack — series/parallel")
    s += f'<rect x="230" y="300" width="740" height="380" rx="24" fill="#0a1512" stroke="{a}" stroke-width="2"/>'
    for row in range(2):
        for col in range(5):
            x = 280 + col * 130
            y = 350 + row * 160
            s += f'<rect x="{x}" y="{y}" width="100" height="120" rx="14" fill="#12241f" stroke="{a}" stroke-width="2"/>'
            s += f'<rect x="{x+30}" y="{y-10}" width="40" height="14" rx="4" fill="{a}" opacity="0.7"/>'
            s += f'<rect x="{x+18}" y="{y+30}" width="64" height="60" rx="6" fill="{a}" opacity="0.15"/>'
    s += callout(600, 360, 880, 300, "Cell (3.6–4.2 V)", a)
    s += callout(600, 640, 880, 700, "Series/parallel connection", a)
    s += footer()
    return s


def ill_cooling():
    a = PALETTE["cyan"]
    s = header(a, "Cooling", "Finned housing + airflow")
    s += f'<rect x="380" y="300" width="300" height="380" rx="16" fill="url(#metal)" stroke="#3b4c61" stroke-width="2"/>'
    for k in range(7):
        x = 380 + k * 44
        s += f'<rect x="{x}" y="280" width="18" height="420" rx="6" fill="#2a3a4c" stroke="#4b5f75" stroke-width="1.5"/>'
    for k in range(4):
        y = 380 + k * 70
        s += f'<path d="M220 {y} q60 -22 120 0" fill="none" stroke="{a}" stroke-width="3" opacity="0.75"/>'
        s += f'<path d="M820 {y} q60 -22 120 0" fill="none" stroke="#f59e0b" stroke-width="3" opacity="0.7"/>'
    s += callout(530, 300, 880, 240, "Fins", a)
    s += callout(280, 400, 200, 300, "Cold air", a, "end")
    s += callout(880, 470, 980, 560, "Hot air", "#f59e0b")
    s += footer()
    return s


def ill_shaft():
    a = PALETTE["steel"]
    s = header(a, "Shaft", "Stepped shaft — bearing and coupling zones")
    s += f'<rect x="180" y="470" width="840" height="60" fill="url(#metal)" stroke="#3b4c61" stroke-width="2"/>'
    s += f'<rect x="300" y="440" width="180" height="120" rx="10" fill="url(#metal)" stroke="{a}" stroke-width="2"/>'
    s += f'<rect x="640" y="455" width="140" height="90" rx="8" fill="url(#metal)" stroke="{a}" stroke-width="2"/>'
    s += f'<rect x="900" y="450" width="120" height="100" rx="8" fill="url(#metal)" stroke="{a}" stroke-width="2"/>'
    s += f'<line x1="180" y1="500" x2="1020" y2="500" stroke="{a}" stroke-width="1" stroke-dasharray="10 8" opacity="0.6"/>'
    s += callout(390, 440, 300, 330, "Bearing seat", a, "end")
    s += callout(710, 455, 830, 350, "Coupling", a)
    s += callout(960, 450, 960, 700, "Output end", a)
    s += footer()
    return s


def ill_imu():
    a = PALETTE["violet"]
    s = header(a, "IMU", "Inertial measurement unit — axes")
    s += f'<rect x="420" y="360" width="360" height="300" rx="20" fill="#141d28" stroke="{a}" stroke-width="3"/>'
    s += f'<rect x="450" y="390" width="120" height="120" rx="8" fill="#1f2b3a" stroke="{a}" stroke-width="2"/>'
    s += f'<text x="510" y="460" fill="{a}" font-size="18" text-anchor="middle" font-family="Arial">MEMS</text>'
    for i in range(5):
        s += f'<rect x="{600}" y="{400+i*36}" width="140" height="16" rx="4" fill="#2a3a4c"/>'
    s += f'<line x1="600" y1="620" x2="760" y2="620" stroke="#f43f5e" stroke-width="4"/>'
    s += f'<line x1="600" y1="620" x2="600" y2="470" stroke="#10b981" stroke-width="4"/>'
    s += f'<line x1="600" y1="620" x2="700" y2="690" stroke="#00d4ff" stroke-width="4"/>'
    s += f'<text x="770" y="626" fill="#f43f5e" font-size="20" font-family="Arial">X</text>'
    s += f'<text x="588" y="458" fill="#10b981" font-size="20" font-family="Arial">Z</text>'
    s += f'<text x="706" y="710" fill="#00d4ff" font-size="20" font-family="Arial">Y</text>'
    s += callout(510, 450, 280, 350, "Accelerometer + gyroscope", a, "end")
    s += callout(670, 470, 900, 400, "Sensor fusion", a)
    s += footer()
    return s


def ill_generic():
    a = PALETTE["steel"]
    s = header(a, "Component", "Technical component schematic")
    s += f'<rect x="330" y="330" width="540" height="360" rx="24" fill="#0e141c" stroke="{a}" stroke-width="2" stroke-dasharray="8 8"/>'
    s += f'<circle cx="600" cy="510" r="110" fill="none" stroke="{a}" stroke-width="2"/>'
    s += f'<circle cx="600" cy="510" r="60" fill="none" stroke="{a}" stroke-width="2"/>'
    s += center_marks(600, 510, 24, a)
    s += callout(600, 400, 880, 360, "Component body", a)
    s += callout(600, 620, 880, 690, "Mounting interface", a)
    s += footer()
    return s


# ----------------------------------------------------------------------------

def write(name, folder, content):
    path = os.path.join(IMG, folder, name + ".svg")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">')
        f.write(content)
        f.write("</svg>")
    print("  ", os.path.relpath(path, ROOT))


def main():
    print("Motor schematics:")
    write("frameless-bldc", "motors", ill_frameless_bldc())
    write("pmsm", "motors", ill_pmsm())
    write("torque-motor", "motors", ill_torque_motor())
    write("quasi-direct-drive", "motors", ill_qdd())
    write("harmonic-drive", "motors", ill_harmonic())
    write("cycloidal", "motors", ill_cycloidal())
    write("planetary", "motors", ill_planetary())

    print("Category schematics:")
    write("robot-motorlari", "categories", ill_cat_robot())
    write("elektrik-motorlari", "categories", ill_cat_electric())
    write("otomotiv-motorlari", "categories", ill_cat_auto())
    write("hidrolik-pnomatik", "categories", ill_cat_hydraulic())
    write("robot-motors-actuators", "categories", ill_cat_center())

    print("Joint schematics:")
    joints = [
        ("hip", "Hip Joint", "Joint with 3 degrees of freedom", "hip"),
        ("knee", "Knee Joint", "Single-axis hinge joint", "knee"),
        ("ankle", "Ankle Joint", "Two-axis joint", "ankle"),
        ("shoulder", "Shoulder Joint", "Joint with 3 degrees of freedom", "shoulder"),
        ("elbow", "Elbow Joint", "Single-axis joint", "elbow"),
        ("wrist", "Wrist Joint", "Multi-axis joint", "wrist"),
        ("waist", "Waist Joint", "Rotation joint", "waist"),
        ("neck", "Neck Joint", "Head orientation joint", "neck"),
        ("hand", "Hand Joint", "Grasping interface", "hand"),
        ("fingers", "Fingers", "Multi-joint finger chain", "fingers"),
    ]
    for jid, name, sub, kind in joints:
        write(jid, "joints", joint_schematic(PALETTE["cyan"], name, sub, kind))

    print("Component schematics:")
    write("encoder", "components", ill_encoder())
    write("torque-sensor", "components", ill_torque_sensor())
    write("driver", "components", ill_driver())
    write("gearbox", "components", ill_gearbox())
    write("bearing", "components", ill_bearing())
    write("brake", "components", ill_brake())
    write("battery", "components", ill_battery())
    write("cooling", "components", ill_cooling())
    write("shaft", "components", ill_shaft())
    write("imu", "components", ill_imu())
    write("generic", "components", ill_generic())


if __name__ == "__main__":
    main()
