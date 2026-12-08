"""Original schematic drawings for OSCE spot stations (inline SVG). Teaching drawings, not to scale."""
import math, random
W, H = 480, 300
FT = 'font-family="Arial" '

def svg(body, label, bg='#ffffff'):
    return (f'<svg viewBox="0 0 {W} {H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="{label}" '
            f'style="width:100%;height:auto;display:block;background:{bg};border-radius:6px">'
            f'{body}<text x="10" y="{H-8}" font-size="10" fill="#8a96a3" {FT}>RPC Rounds · schematic drawing, not to scale</text></svg>')

def grad(id_, stops, radial=True, extra=''):
    tag = 'radialGradient' if radial else 'linearGradient'
    s = ''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o, c in stops)
    return f'<defs><{tag} id="{id_}" {extra}>{s}</{tag}></defs>'

# ---------- fundus helpers ----------
def fundus_bg(cx=240, cy=145, r=130, pale=False, gid='fg'):
    stops = [(0, '#f3b48a'), (0.7, '#e07b4a'), (1, '#a8441d')] if not pale else [(0, '#f1e3d6'), (0.6, '#e6c3a7'), (1, '#b86a45')]
    return grad(gid, stops) + f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="url(#{gid})"/>'

def vessels(dx, dy, scale=1.0, art='#d9442b', vein='#8f1d1d', thin=False, tort=False, dil=1.0):
    """arcades from a disc at (dx,dy) going left (temporal)"""
    s = ''
    for sgn in (-1, 1):
        for kind, col, w, off in (('v', vein, 4.2 * dil, 6), ('a', art, 2.6 if not thin else 1.2, -6)):
            w = w * scale
            o = off * sgn
            if tort and kind == 'v':
                d = (f'M{dx} {dy + o * 0.3} q-30 {sgn * -14} -55 {sgn * 34} t-50 {sgn * 30} t-50 {sgn * 12} t-40 {sgn * -6}')
            else:
                d = (f'M{dx} {dy + o * 0.3} C{dx - 40} {dy + sgn * 60} {dx - 120} {dy + sgn * 85} {dx - 210} {dy + sgn * 55 + o}')
            s += f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{w:.1f}" stroke-linecap="round"/>'
            # nasal branch
            d2 = f'M{dx} {dy} C{dx + 20} {dy + sgn * 30} {dx + 40} {dy + sgn * 60} {dx + 60} {dy + sgn * 95 + o}'
            s += f'<path d="{d2}" fill="none" stroke="{col}" stroke-width="{w * 0.7:.1f}" stroke-linecap="round"/>'
    return s

def disc_small(x, y, r=17, cd=0.35, pale=False, swollen=False):
    if swollen:
        return (f'<circle cx="{x}" cy="{y}" r="{r + 9}" fill="#f0a77a" opacity="0.8"/>'
                f'<circle cx="{x}" cy="{y}" r="{r + 3}" fill="#f6c39a"/>')
    rim = '#f9ece0' if pale else '#f6c59a'
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="{rim}" stroke="#f9dcc0" stroke-width="1.5"/>'
            f'<ellipse cx="{x + 2}" cy="{y}" rx="{r * cd}" ry="{r * cd * 1.1}" fill="#fff6ea"/>')

def flame(x, y, ang, L=14, col='#9e1b1b'):
    a = math.radians(ang)
    x2, y2 = x + L * math.cos(a), y + L * math.sin(a)
    px, py = -math.sin(a) * 3, math.cos(a) * 3
    return f'<path d="M{x:.1f} {y:.1f} Q{x + px + (x2 - x) / 2:.1f} {y + py + (y2 - y) / 2:.1f} {x2:.1f} {y2:.1f} Q{x - px + (x2 - x) / 2:.1f} {y - py + (y2 - y) / 2:.1f} {x:.1f} {y:.1f}Z" fill="{col}" opacity="0.9"/>'

def cws(x, y, s=1):
    return f'<ellipse cx="{x}" cy="{y}" rx="{7 * s}" ry="{4.5 * s}" fill="#fffbe8" opacity="0.85"/>'

def clip_circle(id_, cx=240, cy=145, r=130):
    return f'<defs><clipPath id="{id_}"><circle cx="{cx}" cy="{cy}" r="{r}"/></clipPath></defs>'

# ---------- anterior segment helpers ----------
def eye_front(cx=240, cy=145, iris='#7a5230', pupil=22, injected=False, ciliary=False, hazy=False, extra_iris='', extra_top='', lids=True, ptosis=0):
    s = ''
    s += f'<ellipse cx="{cx}" cy="{cy}" rx="190" ry="105" fill="#fbf6f1"/>'
    if injected:
        for i in range(26):
            a = random.uniform(0, 2 * math.pi)
            r1 = random.uniform(80, 95)
            r2 = random.uniform(140, 180)
            s += f'<path d="M{cx + r1 * math.cos(a):.0f} {cy + r1 * math.sin(a) * 0.95:.0f} L{cx + r2 * math.cos(a + 0.1):.0f} {cy + r2 * math.sin(a + 0.1) * 0.6:.0f}" stroke="#d65a5a" stroke-width="1.4" opacity="0.7"/>'
    if ciliary:
        s += f'<circle cx="{cx}" cy="{cy}" r="88" fill="none" stroke="#c43c3c" stroke-width="14" opacity="0.45"/>'
    s += grad('irisg', [(0, '#c49a6c'), (0.55, iris), (1, '#3d2615')])
    s += f'<circle cx="{cx}" cy="{cy}" r="72" fill="url(#irisg)"/>'
    for i in range(36):
        a = i * math.pi / 18
        s += f'<path d="M{cx + (pupil + 4) * math.cos(a):.1f} {cy + (pupil + 4) * math.sin(a):.1f} L{cx + 68 * math.cos(a + 0.05):.1f} {cy + 68 * math.sin(a + 0.05):.1f}" stroke="#4a2e18" stroke-width="0.7" opacity="0.5"/>'
    s += extra_iris
    if pupil:
        s += f'<circle cx="{cx}" cy="{cy}" r="{pupil}" fill="#111"/>'
    s += extra_top
    if hazy:
        s += f'<circle cx="{cx}" cy="{cy}" r="80" fill="#e9f1f6" opacity="0.45"/>'
    s += f'<circle cx="{cx - 22}" cy="{cy - 24}" r="6" fill="#fff" opacity="0.85"/>'
    if lids:
        top = cy - 105 + ptosis
        s += (f'<path d="M0 0 L{W} 0 L{W} {cy} Q{cx + 190} {top - 10} {cx} {top} Q{cx - 190} {top - 10} 0 {cy}Z" fill="#e7b48f"/>'
              f'<path d="M0 {H} L{W} {H} L{W} {cy} Q{cx + 190} {cy + 115} {cx} {cy + 105} Q{cx - 190} {cy + 115} 0 {cy}Z" fill="#e7b48f"/>'
              f'<path d="M{cx - 190} {cy - 2} Q{cx} {top - 22} {cx + 190} {cy - 2}" fill="none" stroke="#b9805c" stroke-width="2"/>')
    return s

SKIN = '#f0c7a5'
def small_eye(cx, cy, pupil=8, ptosis=0, reflex_dx=0, white=False, scale=1.0, iris_dx=0, lower_up=0):
    rx, ry = 52 * scale, 28 * scale
    s = f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="#fbf6f1" stroke="#b9805c" stroke-width="1.5"/>'
    s += f'<circle cx="{cx + iris_dx}" cy="{cy}" r="{20 * scale}" fill="#7a5230"/>'
    s += f'<circle cx="{cx + iris_dx}" cy="{cy}" r="{pupil * scale}" fill="{"#f4f1e8" if white else "#111"}"/>'
    s += f'<circle cx="{cx + reflex_dx}" cy="{cy - 2}" r="{3 * scale}" fill="#fff"/>'
    if ptosis:
        s += f'<path d="M{cx - rx - 4} {cy} Q{cx} {cy - ry - 8 + ptosis} {cx + rx + 4} {cy} L{cx + rx + 4} {cy - ry - 30} L{cx - rx - 4} {cy - ry - 30}Z" fill="{SKIN}"/>'
    else:
        s += f'<path d="M{cx - rx - 4} {cy} Q{cx} {cy - ry - 14} {cx + rx + 4} {cy} L{cx + rx + 4} {cy - ry - 30} L{cx - rx - 4} {cy - ry - 30}Z" fill="{SKIN}"/>'
    s += f'<path d="M{cx - rx - 4} {cy + 2} Q{cx} {cy + ry + 12 - lower_up} {cx + rx + 4} {cy + 2} L{cx + rx + 4} {cy + ry + 30} L{cx - rx - 4} {cy + ry + 30}Z" fill="{SKIN}"/>'
    return s

def face(eyes):
    s = '<ellipse cx="240" cy="160" rx="210" ry="150" fill="#f0c7a5"/>'
    s += '<path d="M120 70 Q175 55 210 72 M270 72 Q305 55 360 70" stroke="#6b4a33" stroke-width="7" fill="none" stroke-linecap="round"/>'
    s += eyes
    s += '<path d="M240 140 L228 200 Q240 210 252 200" fill="none" stroke="#c99a78" stroke-width="2"/>'
    return s

def octbg():
    return '<rect x="0" y="0" width="480" height="300" fill="#0d0d0d"/>'

# ---------- the drawings ----------
D = {}

def d_glauc_disc():
    s = grad('og', [(0, '#f0a06d'), (1, '#b9531f')]) + '<rect width="480" height="300" fill="url(#og)"/>'
    s += '<path d="M150 150 a95 100 0 1 1 0 1 Z" fill="#f2c39e" opacity="0.6" transform="translate(-6 -4)"/>'
    s += '<ellipse cx="250" cy="148" rx="92" ry="104" fill="#f5b68c" stroke="#f8d9bd" stroke-width="3"/>'
    s += '<path d="M168 112 A92 104 0 0 0 176 210 Q160 160 168 112Z" fill="#d9c4a8" opacity="0.9"/>'
    s += '<path d="M200 70 Q268 52 300 92 Q318 150 296 228 Q262 252 226 224 Q190 160 200 70Z" fill="#fff3e2"/>'
    s += '<path d="M300 92 Q308 160 296 228" fill="none" stroke="#e6b89a" stroke-width="2"/>'
    for sgn in (-1, 1):
        s += f'<path d="M294 150 L296 {150 + sgn * 70} L306 {150 + sgn * 84} L310 {150 + sgn * 110} Q300 {150 + sgn * 140} 220 {150 + sgn * 150}" fill="none" stroke="#8f1d1d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
        s += f'<path d="M310 {150 + sgn * 110} Q340 {150 + sgn * 130} 400 {150 + sgn * 140}" fill="none" stroke="#8f1d1d" stroke-width="4.5" stroke-linecap="round"/>'
        s += f'<path d="M288 150 L290 {150 + sgn * 74} L300 {150 + sgn * 88} L302 {150 + sgn * 104} Q290 {150 + sgn * 130} 230 {150 + sgn * 136}" fill="none" stroke="#d9442b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
    s += flame(214, 236, 100, 18, '#a01818')
    return svg(s, 'Drawing of an optic disc close-up for identification')
D['the-glaucomatous-disc'] = d_glauc_disc

def d_hfa():
    s = '<rect width="480" height="300" fill="#fff"/>'
    s += '<line x1="240" y1="20" x2="240" y2="270" stroke="#999"/><line x1="40" y1="145" x2="440" y2="145" stroke="#999"/>'
    rows = {21: [-9, -3, 3, 9], 15: [-15, -9, -3, 3, 9, 15], 9: [-21, -15, -9, -3, 3, 9, 15, 21], 3: [-27, -21, -15, -9, -3, 3, 9, 15, 21]}
    pts = []
    for yv, xs in rows.items():
        for xv in xs:
            pts.append((xv, yv)); pts.append((xv, -yv))
    for xv, yv in pts:
        if (xv, yv) in ((15, -3), (15, 3)):
            continue
        x, y = 240 + xv * 7.2, 145 - yv * 5.6
        ecc = math.hypot(xv, yv)
        dark = 0
        if yv > 0 and 6 < ecc < 24 and xv < 9: dark = 3 if ecc > 10 else 2
        if yv > 0 and xv <= -21: dark = 3
        if yv > 0 and (xv, yv) in ((3, 3), (9, 9)): dark = 1
        if dark == 0:
            s += f'<rect x="{x - 9}" y="{y - 9}" width="18" height="18" fill="url(#dot)"/>'
        else:
            col = ['#fff', '#bbb', '#666', '#111'][dark]
            s += f'<rect x="{x - 9}" y="{y - 9}" width="18" height="18" fill="{col}"/>'
    s = '<defs><pattern id="dot" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.7" fill="#888"/></pattern></defs>' + s
    s += f'<text x="350" y="34" font-size="13" {FT}fill="#333">Grey scale</text>'
    return svg(s, 'Drawing of a visual field grey scale printout')
D['humphrey-24-2-field'] = d_hfa

def d_gonio():
    s = '<rect width="480" height="300" fill="#1b1b1b"/>'
    def panel(ox, open_):
        q = f'<defs><clipPath id="gp{ox}"><rect x="{ox}" y="40" width="200" height="200" rx="10"/></clipPath></defs><g clip-path="url(#gp{ox})">'
        q += f'<rect x="{ox}" y="40" width="200" height="200" fill="#b9c9d6"/>'
        if open_:
            bands = [('#f4f0e6', 128, 136), ('#c9b9a6', 136, 150), ('#5a4636', 150, 166), ('#f1ede4', 166, 172), ('#3b2f2a', 172, 194), ('#6b4a2e', 194, 260)]
        else:
            bands = [('#f4f0e6', 128, 136), ('#6b4a2e', 136, 260)]
        for col, y0, y1 in bands:
            q += f'<path d="M{ox} {y1} Q{ox + 100} {y1 - 18} {ox + 200} {y1} L{ox + 200} {y0} Q{ox + 100} {y0 - 18} {ox} {y0}Z" fill="{col}"/>'
        if not open_:
            q += f'<path d="M{ox} 150 Q{ox + 100} 124 {ox + 200} 150" stroke="#4d3520" stroke-width="3" fill="none"/>'
        q += '</g>'
        q += f'<rect x="{ox}" y="40" width="200" height="200" rx="10" fill="none" stroke="#888" stroke-width="2"/>'
        q += f'<text x="{ox + 100}" y="262" text-anchor="middle" font-size="13" {FT}fill="#ddd">{"With indentation" if open_ else "Without indentation"}</text>'
        return q
    return svg(s + panel(25, False) + panel(255, True), 'Drawing of gonioscopic views of the inferior angle', bg='#1b1b1b')
D['gonioscopy'] = d_gonio

def d_bleb():
    random.seed(4)
    s = eye_front(pupil=18, injected=True, lids=False)
    s += '<path d="M150 70 Q240 10 330 70 Q300 92 240 92 Q180 92 150 70Z" fill="#f6f9fb" stroke="#d6e2ea" stroke-width="2"/>'
    for x, y, r in ((200, 60, 9), (226, 50, 11), (256, 54, 10), (282, 64, 8), (240, 74, 7)):
        s += f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffffff" stroke="#c9d8e3"/>'
    s += '<path d="M232 74 L248 74 L246 96 L234 96Z" fill="#111"/>'
    s += '<path d="M262 66 Q270 90 268 120" stroke="#5cff7a" stroke-width="3" fill="none" opacity="0.85"/>'
    s += '<path d="M0 0 L480 0 L480 40 Q240 -10 0 40Z" fill="#e7b48f"/>'
    s += f'<path d="M0 {H} L{W} {H} L{W} 150 Q430 260 240 250 Q50 260 0 150Z" fill="#e7b48f"/>'
    return svg(s, 'Drawing of the upper part of an eye after glaucoma surgery')
D['trabeculectomy-bleb'] = d_bleb

def d_aac():
    random.seed(7)
    s = eye_front(pupil=0, injected=True, ciliary=True, hazy=False,
                  extra_iris='<ellipse cx="240" cy="145" rx="34" ry="27" fill="#141414"/>')
    s += '<circle cx="240" cy="145" r="82" fill="#e3edf3" opacity="0.5"/>'
    return svg(s, 'Drawing of a red eye with a hazy cornea')
D['acute-angle-closure'] = d_aac

def d_oct_amd():
    s = octbg()
    s += '<path d="M20 120 Q140 118 200 132 Q240 150 280 132 Q340 118 460 120 L460 170 L20 170Z" fill="#6f6f6f"/>'
    s += '<path d="M20 120 Q140 118 200 132 Q240 150 280 132 Q340 118 460 120" fill="none" stroke="#d9d9d9" stroke-width="3"/>'
    for y, c in ((140, '#3a3a3a'), (152, '#9a9a9a'), (162, '#2c2c2c')):
        s += f'<path d="M20 {y} Q240 {y + 12} 460 {y}" fill="none" stroke="{c}" stroke-width="5"/>'
    s += '<path d="M150 200 Q240 120 330 200Z" fill="#4c4c4c"/>'
    s += '<path d="M150 200 Q240 120 330 200" fill="none" stroke="#e6e6e6" stroke-width="5"/>'
    s += '<path d="M190 170 Q240 150 290 170 Q240 178 190 170Z" fill="#050505"/>'
    for x, y, rx, ry in ((210, 140, 10, 7), (262, 138, 12, 8), (236, 130, 8, 6)):
        s += f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="#080808"/>'
    s += '<path d="M20 200 L150 200 M330 200 L460 200" stroke="#e6e6e6" stroke-width="5"/>'
    s += '<rect x="20" y="206" width="440" height="40" fill="#5a5a5a" opacity="0.7"/>'
    return svg(s, 'Drawing of an OCT scan through the macula', bg='#0d0d0d')
D['oct-in-wet-amd'] = d_oct_amd

def d_oct_mh():
    s = octbg()
    s += '<path d="M20 110 Q160 106 205 112 L215 200 L265 200 L275 112 Q320 106 460 110 L460 200 L20 200Z" fill="#6f6f6f"/>'
    s += '<path d="M20 110 Q160 106 205 112 L215 200 M265 200 L275 112 Q320 106 460 110" fill="none" stroke="#dcdcdc" stroke-width="3"/>'
    for x, y in ((195, 150), (186, 170), (285, 150), (294, 168), (200, 182), (280, 184)):
        s += f'<ellipse cx="{x}" cy="{y}" rx="8" ry="10" fill="#060606"/>'
    s += '<path d="M220 80 Q240 72 262 82" stroke="#cfcfcf" stroke-width="4" fill="none"/>'
    s += '<path d="M20 200 L460 200" stroke="#e8e8e8" stroke-width="5"/><rect x="20" y="206" width="440" height="40" fill="#5a5a5a" opacity="0.7"/>'
    return svg(s, 'Drawing of an OCT scan through the macula', bg='#0d0d0d')
D['macular-hole'] = d_oct_mh

def d_crao():
    s = fundus_bg(pale=True, gid='crao') + clip_circle('cc')
    s += '<g clip-path="url(#cc)">' + vessels(330, 145, thin=True, art='#e06a50', vein='#a8433a', dil=0.7)
    s += disc_small(330, 145, cd=0.3) + '<circle cx="190" cy="148" r="11" fill="#c0211a"/></g>'
    return svg(s, 'Drawing of a fundus')
D['central-retinal-artery-occlusion'] = d_crao

def d_crvo():
    random.seed(11)
    s = fundus_bg(gid='crvo') + clip_circle('cv') + '<g clip-path="url(#cv)">'
    s += vessels(330, 145, tort=True, dil=1.5)
    for i in range(70):
        a = random.uniform(0, 2 * math.pi); r = random.uniform(20, 125)
        x, y = 330 - 90 + r * math.cos(a) * 1.2 + 60, 145 + r * math.sin(a)
        s += flame(x, y, math.degrees(a) + 180, random.uniform(8, 16))
    for x, y in ((280, 110), (300, 185), (250, 150)):
        s += cws(x, y)
    s += disc_small(330, 145, swollen=True) + '</g>'
    return svg(s, 'Drawing of a fundus')
D['central-retinal-vein-occlusion'] = d_crvo

def d_hst():
    s = grad('pf', [(0, '#e88d5a'), (1, '#c4602f')], radial=False, extra='x1="0" y1="0" x2="1" y2="0"') + '<rect width="480" height="300" fill="url(#pf)"/>'
    s += '<path d="M0 60 Q200 80 480 50" stroke="#8f1d1d" stroke-width="4" fill="none"/><path d="M0 240 Q240 220 480 250" stroke="#d9442b" stroke-width="2.5" fill="none"/>'
    s += '<ellipse cx="150" cy="80" rx="40" ry="18" fill="#8f1d1d" opacity="0.35"/>'
    s += '<path d="M200 110 Q250 70 300 110 Q322 150 300 190 L284 180 Q300 150 284 122 Q250 98 216 122 Q200 150 216 180 L200 190 Q178 150 200 110Z" fill="#7a1f12"/>'
    s += '<path d="M216 122 Q250 98 284 122 Q300 150 284 180 Q250 196 216 180 Q200 150 216 122Z" fill="#e9c9b2"/>'
    return svg(s, 'Drawing of the peripheral retina')
D['horseshoe-retinal-tear'] = d_hst

def d_bscan():
    s = '<rect width="480" height="300" fill="#000"/>'
    s += '<path d="M240 10 L60 250 Q240 300 420 250Z" fill="#050505" stroke="#222"/>'
    s += '<path d="M90 214 Q240 290 390 214" fill="none" stroke="#e8e8e8" stroke-width="7"/>'
    s += '<path d="M120 206 Q170 160 236 254 Q300 160 360 206" fill="none" stroke="#d0d0d0" stroke-width="4"/>'
    s += '<path d="M230 256 L226 290 M248 256 L252 290" stroke="#444" stroke-width="10"/>'
    s += '<path d="M150 60 Q240 30 330 60" fill="none" stroke="#9a9a9a" stroke-width="3"/>'
    random.seed(8)
    for i in range(160):
        y = random.uniform(70, 200); x = 240 + random.uniform(-1, 1) * (y - 10) * 0.7
        s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{random.uniform(0.8, 2.2):.1f}" fill="#8a8a8a" opacity="0.7"/>'
    return svg(s, 'Drawing of a B-scan ultrasound', bg='#000')
D['b-scan-ultrasound'] = d_bscan

def d_kc():
    s = '<rect width="480" height="300" fill="#fff"/>'
    cols = ['#1b3fa0', '#2f6fd6', '#3fb0d9', '#47c27a', '#d7e04a', '#f3a33a', '#e5522e', '#a51a1a']
    s += f'<circle cx="220" cy="145" r="120" fill="{cols[1]}"/>'
    shapes = [(2, 0, 10, 100, 110), (3, 0, 25, 82, 88), (4, 4, 40, 64, 66), (5, 8, 52, 48, 46), (6, 10, 60, 32, 30), (7, 12, 64, 17, 16)]
    for ci, dx, dy, rx, ry in shapes:
        s += f'<ellipse cx="{220 + dx}" cy="{145 + dy}" rx="{rx}" ry="{ry}" fill="{cols[ci]}"/>'
    for i, c in enumerate(cols):
        s += f'<rect x="380" y="{40 + i * 24}" width="26" height="22" fill="{c}"/>'
    s += f'<text x="412" y="56" font-size="12" {FT}fill="#333">flat</text><text x="412" y="222" font-size="12" {FT}fill="#333">steep</text>'
    return svg(s, 'Drawing of an axial curvature corneal topography map')
D['keratoconus-topography'] = d_kc

def d_fungal():
    random.seed(3)
    infil = '<ellipse cx="232" cy="135" rx="34" ry="28" fill="#e7e1d2" opacity="0.95"/>'
    for i in range(22):
        a = random.uniform(0, 2 * math.pi); r = random.uniform(28, 46)
        infil += f'<path d="M{232 + 28 * math.cos(a):.0f} {135 + 24 * math.sin(a):.0f} L{232 + r * math.cos(a + 0.12):.0f} {135 + r * 0.85 * math.sin(a + 0.12):.0f}" stroke="#e2dccc" stroke-width="2"/>'
    for x, y in ((290, 110), (180, 170), (280, 175)):
        infil += f'<circle cx="{x}" cy="{y}" r="5" fill="#ebe5d6"/>'
    hyp = '<path d="M172 196 Q240 222 308 196 L300 206 Q240 226 180 206Z" fill="#f7f3e8"/>'
    s = eye_front(pupil=16, injected=True, extra_top=infil + '<ellipse cx="236" cy="150" rx="22" ry="12" fill="#d9d2c0" opacity="0.8"/>')
    return svg(s, 'Drawing of an eye with a corneal infection')
D['fungal-keratitis'] = d_fungal

def d_dendrite():
    s = '<rect width="480" height="300" fill="#0b1d4d"/><circle cx="240" cy="145" r="120" fill="#13307a" opacity="0.8"/>'
    br = 'M170 160 L215 140 L245 150 L285 120 L320 128 M215 140 L205 110 M245 150 L262 182 M285 120 L292 92'
    s += f'<path d="{br}" stroke="#4dff6a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    for x, y in ((170, 160), (320, 128), (205, 110), (262, 182), (292, 92)):
        s += f'<circle cx="{x}" cy="{y}" r="6.5" fill="#4dff6a"/>'
    return svg(s, 'Drawing of a cornea stained with fluorescein under cobalt blue light', bg='#0b1d4d')
D['herpes-simplex-keratitis'] = d_dendrite

def field_pair(left_dark, right_dark):
    s = '<rect width="480" height="300" fill="#fff"/>'
    for cx, lab, side in ((130, 'Left eye', left_dark), (350, 'Right eye', right_dark)):
        s += f'<circle cx="{cx}" cy="140" r="90" fill="#fff" stroke="#333" stroke-width="1.5"/>'
        if side == 'L':
            s += f'<path d="M{cx} 50 A90 90 0 0 0 {cx} 230Z" fill="#222"/>'
        elif side == 'R':
            s += f'<path d="M{cx} 50 A90 90 0 0 1 {cx} 230Z" fill="#222"/>'
        s += f'<line x1="{cx - 95}" y1="140" x2="{cx + 95}" y2="140" stroke="#888"/><line x1="{cx}" y1="45" x2="{cx}" y2="235" stroke="#888"/>'
        s += f'<text x="{cx}" y="260" text-anchor="middle" font-size="14" {FT}fill="#333">{lab}</text>'
    return s

D['bitemporal-hemianopia'] = lambda: svg(field_pair('L', 'R'), 'Drawing of visual field charts of both eyes')

def d_papill():
    random.seed(5)
    s = grad('og2', [(0, '#f0a06d'), (1, '#b9531f')]) + '<rect width="480" height="300" fill="url(#og2)"/>'
    s += '<circle cx="250" cy="150" r="118" fill="#f0a77a" opacity="0.7"/><circle cx="250" cy="150" r="96" fill="#f5c09a"/>'
    for sgn in (-1, 1):
        s += f'<path d="M250 150 Q266 {150 + sgn * 70} 300 {150 + sgn * 100} T330 {150 + sgn * 150}" fill="none" stroke="#7d1515" stroke-width="9" stroke-linecap="round" opacity="0.9"/>'
        s += f'<path d="M250 150 Q226 {150 + sgn * 70} 200 {150 + sgn * 110} T150 {150 + sgn * 150}" fill="none" stroke="#d9442b" stroke-width="4" stroke-linecap="round"/>'
    s += '<circle cx="250" cy="150" r="70" fill="#f6c7a3" opacity="0.75"/>'
    for a in (20, 70, 160, 200, 290, 330):
        r = math.radians(a)
        s += flame(250 + 104 * math.cos(r), 150 + 104 * math.sin(r), a, 20)
    s += cws(170, 110, 1.4) + cws(330, 200, 1.3)
    return svg(s, 'Drawing of an optic disc close-up for identification')
D['papilloedema'] = d_papill

def d_atrophy():
    s = grad('og3', [(0, '#f0a06d'), (1, '#b9531f')]) + '<rect width="480" height="300" fill="url(#og3)"/>'
    s += '<ellipse cx="250" cy="150" rx="90" ry="100" fill="#f3d2b3" stroke="#ffffff" stroke-width="3"/><path d="M250 50 A90 100 0 0 0 250 250 Q236 150 250 50Z" fill="#fdf8f0"/><path d="M250 50 Q236 150 250 250 Q270 150 250 50Z" fill="#f8e6d2"/>'
    s += '<ellipse cx="256" cy="150" rx="34" ry="38" fill="#ffffff"/>'
    for sgn in (-1, 1):
        s += f'<path d="M262 150 Q270 {150 + sgn * 70} 300 {150 + sgn * 110} T330 {150 + sgn * 160}" fill="none" stroke="#9c2a2a" stroke-width="3.5" stroke-linecap="round"/>'
        s += f'<path d="M258 150 Q240 {150 + sgn * 70} 210 {150 + sgn * 110} T160 {150 + sgn * 160}" fill="none" stroke="#e06a50" stroke-width="1.6" stroke-linecap="round"/>'
    return svg(s, 'Drawing of an optic disc close-up for identification')
D['optic-atrophy'] = d_atrophy

def d_horner():
    eyes = small_eye(170, 140, pupil=6, ptosis=14, lower_up=6) + small_eye(310, 140, pupil=11)
    return svg(face(eyes), 'Drawing of a face showing both eyes')
D['horner-syndrome'] = d_horner

def hess_grid(ox, oy, pts, lab):
    s = f'<rect x="{ox}" y="{oy}" width="190" height="190" fill="#fff" stroke="#444"/>'
    for i in range(1, 8):
        s += f'<line x1="{ox + i * 23.75}" y1="{oy}" x2="{ox + i * 23.75}" y2="{oy + 190}" stroke="#d6dde4"/><line x1="{ox}" y1="{oy + i * 23.75}" x2="{ox + 190}" y2="{oy + i * 23.75}" stroke="#d6dde4"/>'
    ref = [(-1, -1), (0, -1), (1, -1), (1, 0), (1, 1), (0, 1), (-1, 1), (-1, 0)]
    cx, cy = ox + 95, oy + 95
    s += '<path d="' + ' '.join(('M' if i == 0 else 'L') + f'{cx + x * 47.5} {cy + y * 47.5}' for i, (x, y) in enumerate(ref)) + 'Z" fill="none" stroke="#9aa6b2" stroke-dasharray="4 3"/>'
    s += '<path d="' + ' '.join(('M' if i == 0 else 'L') + f'{cx + x:.1f} {cy + y:.1f}' for i, (x, y) in enumerate(pts)) + 'Z" fill="none" stroke="#c0392b" stroke-width="2"/>'
    for x, y in pts:
        s += f'<circle cx="{cx + x:.1f}" cy="{cy + y:.1f}" r="3" fill="#c0392b"/>'
    s += f'<text x="{ox + 95}" y="{oy + 210}" text-anchor="middle" font-size="13" {FT}fill="#333">{lab}</text>'
    return s

def d_hess():
    k = 47.5
    lt = [(-k, -k), (0, -k), (k * 1.3, -k * 1.15), (k * 1.4, 0), (k * 1.3, k * 1.15), (0, k), (-k, k), (-k, 0)]
    rt = [(-k * 0.85, -k * 0.85), (0, -k * 0.85), (k * 0.45, -k * 0.75), (k * 0.4, 0), (k * 0.45, k * 0.75), (0, k * 0.85), (-k * 0.85, k * 0.85), (-k * 0.85, 0)]
    s = '<rect width="480" height="300" fill="#fff"/>' + hess_grid(25, 25, lt, 'Left eye field') + hess_grid(265, 25, rt, 'Right eye field')
    return svg(s, 'Drawing of a Hess chart of both eyes')
D['hess-chart'] = d_hess

def d_kps():
    random.seed(9)
    kp = ''
    for i in range(16):
        y = random.uniform(160, 205); x = 240 + random.uniform(-1, 1) * (y - 150) * 1.1
        r = random.uniform(4, 8) * (y - 140) / 60
        kp += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="#f6f0dc" stroke="#e2d6b4"/>'
    s = eye_front(pupil=20, injected=True, extra_top=kp)
    return svg(s, 'Drawing of an eye seen at the slit lamp')
D['keratic-precipitates'] = d_kps

def d_hypopyon():
    random.seed(2)
    s = eye_front(pupil=18, injected=True, ciliary=True,
                  extra_top='<path d="M172 192 Q240 230 308 192 L308 192 L172 192Z" fill="#fbf7ea"/><path d="M168 188 L312 188 Q300 214 240 218 Q180 214 168 188Z" fill="#f6f1e2"/>')
    return svg(s, 'Drawing of a red eye')
D['hypopyon'] = d_hypopyon

def d_synech():
    pts = []
    for i in range(72):
        a = i * math.pi / 36
        r = 40 if i % 12 in (0, 1, 6, 7) else 46 + 3 * math.sin(i)
        if i % 12 in (0, 6): r = 26
        pts.append((240 + r * math.cos(a), 145 + r * math.sin(a)))
    d = 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts) + 'Z'
    extra = f'<path d="{d}" fill="#111"/>' + ''.join(f'<circle cx="{240 + 33 * math.cos(a):.0f}" cy="{145 + 33 * math.sin(a):.0f}" r="3" fill="#5a3a20"/>' for a in (0, math.pi / 1.0, math.pi / 3, 4 * math.pi / 3))
    s = eye_front(pupil=0, extra_top=extra)
    return svg(s, 'Drawing of a dilated pupil seen at the slit lamp')
D['posterior-synechiae'] = d_synech

def d_hirsch():
    # patient's left eye (image right) turned in: iris moves towards the nose (image left); light reflex stays put, so it lies temporal on the cornea
    eyes = small_eye(170, 140, pupil=8, reflex_dx=-2, iris_dx=16) + small_eye(310, 140, pupil=8, reflex_dx=0)
    return svg(face(eyes), 'Drawing of a face showing the corneal light reflexes')
D['hirschberg-and-krimsky'] = d_hirsch

def d_leuko():
    eyes = small_eye(170, 140, pupil=9, white=True, iris_dx=12) + small_eye(310, 140, pupil=9)
    return svg(face(eyes), 'Drawing of a child\'s face showing both pupils')
D['leukocoria'] = d_leuko

def d_worth():
    s = '<rect width="480" height="300" fill="#222"/>'
    s += '<rect x="140" y="40" width="200" height="200" rx="14" fill="#3a3a3a" stroke="#666"/>'
    for (x, y, c) in ((240, 80, '#e53935'), (180, 140, '#43a047'), (300, 140, '#43a047'), (240, 200, '#ffffff')):
        s += f'<circle cx="{x}" cy="{y}" r="22" fill="{c}"/>'
    s += '<rect x="230" y="240" width="20" height="40" fill="#555"/>'
    return svg(s, 'Drawing of a four-light test torch', bg='#222')
D['worth-four-dot-test'] = d_worth

def d_ptosis():
    eyes = small_eye(170, 140, pupil=8) + small_eye(310, 140, pupil=8, ptosis=26)
    s = face(eyes)
    return svg(s, 'Drawing of a face showing both upper eyelids')
D['ptosis-assessment'] = d_ptosis

def d_floor():
    s = '<rect width="480" height="300" fill="#000"/>'
    for cx in (150, 330):
        s += f'<ellipse cx="{cx}" cy="110" rx="80" ry="72" fill="#2a2a2a" stroke="#e8e8e8" stroke-width="7"/>'
        s += f'<circle cx="{cx}" cy="100" r="30" fill="#6d6d6d"/>'
        s += f'<path d="M{cx - 70} 200 L{cx - 70} 270 L{cx + 60} 270 L{cx + 60} 200" fill="#0a0a0a" stroke="#e8e8e8" stroke-width="6"/>'
    s += '<path d="M290 178 L370 178" stroke="#000" stroke-width="12"/><path d="M290 178 L310 180 M350 182 L370 178" stroke="#e8e8e8" stroke-width="6"/>'
    s += '<path d="M312 176 Q330 222 350 178Z" fill="#6d6d6d"/>'
    s += '<path d="M240 40 L240 270" stroke="#bbbbbb" stroke-width="8"/>'
    return svg(s, 'Drawing of a coronal CT scan of the orbits', bg='#000')
D['orbital-floor-fracture'] = d_floor

def d_bcc():
    s = '<rect width="480" height="300" fill="#f0c7a5"/>'
    s += small_eye(240, 110, pupil=9, scale=2.2)
    s += '<ellipse cx="300" cy="200" rx="46" ry="30" fill="#f6dccb" stroke="#f9efe6" stroke-width="5"/>'
    s += '<ellipse cx="300" cy="202" rx="20" ry="12" fill="#a8432f"/>'
    for d in ('M262 186 q10 6 18 2', 'M320 182 q8 8 16 4', 'M268 214 q12 -4 20 4', 'M318 220 q6 -6 14 -2'):
        s += f'<path d="{d}" stroke="#c0392b" stroke-width="1.2" fill="none"/>'
    return svg(s, 'Drawing of a lower eyelid lesion')
D['eyelid-basal-cell-carcinoma'] = d_bcc

def d_pxf():
    extra = ('<circle cx="240" cy="145" r="58" fill="#2a2a2a"/>'
             '<circle cx="240" cy="145" r="54" fill="#d9d5c8" opacity="0.85"/><circle cx="240" cy="145" r="40" fill="#2a2a2a"/>'
             '<circle cx="240" cy="145" r="22" fill="#d9d5c8" opacity="0.9"/>')
    s = eye_front(pupil=0, extra_top=extra)
    return svg(s, 'Drawing of a dilated pupil seen at the slit lamp')
D['pseudoexfoliation'] = d_pxf

def d_toric():
    s = '<rect width="480" height="300" fill="#fff"/>'
    s += '<path d="M290 110 Q330 70 380 76 Q430 84 428 130 Q412 100 380 96 Q340 94 314 124Z" fill="#eaf4ff" stroke="#1D4E89" stroke-width="2"/>'
    s += '<g transform="rotate(180 240 150)"><path d="M290 110 Q330 70 380 76 Q430 84 428 130 Q412 100 380 96 Q340 94 314 124Z" fill="#eaf4ff" stroke="#1D4E89" stroke-width="2"/></g>'
    s += '<circle cx="240" cy="150" r="70" fill="#eaf4ff" stroke="#1D4E89" stroke-width="2.4"/>'
    for dx in (-60, -52, -44, 44, 52, 60):
        s += f'<circle cx="{240 + dx}" cy="150" r="2.6" fill="#1D4E89"/>'
    return svg(s, 'Drawing of an intraocular lens')
D['toric-iol'] = d_toric

