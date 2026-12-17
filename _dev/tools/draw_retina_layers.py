#!/usr/bin/env python3
"""Original 'Layers of the retina' teaching chart (SVG). Output path = argv[1]."""
import sys, math, random
random.seed(7)
W = 1600
NAVY, RED, CREAM, YEL, GREY = '#1D2E7A', '#C8302C', '#FFFCF5', '#E3D94A', '#5f6b7a'
FONT = "Inter, 'Helvetica Neue', Arial, sans-serif"
o = []
def t(x, y, s, size=24, fill=NAVY, weight=400, anchor='start', italic=False):
    st = ' font-style="italic"' if italic else ''
    o.append(f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" font-weight="{weight}" text-anchor="{anchor}"{st}>{s}</text>')
def rect(x, y, w, h, fill, extra=''):
    o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" {extra}/>')

# ---------- title + mnemonic ----------
t(W/2, 78, 'LAYERS OF THE RETINA', 54, RED, 800, 'middle')
t(W/2, 122, 'In order from the vitreous to the choroid, with the clinical pearls that go with each layer', 25, GREY, 400, 'middle')
o.append(f'<line x1="50" y1="148" x2="{W-50}" y2="148" stroke="{YEL}" stroke-width="5"/>')
rect(50, 168, W-100, 150, '#F4F7FB', 'rx="14" stroke="#cfd9e6"')
t(80, 208, 'MNEMONIC', 22, RED, 800)
words = [('I', 'n'), ('N', 'ew'), ('G', 'eneration'), ('I', 't'), ('I', 's'), ('O', 'nly'), ('O', 'ver'), ('E', 'ating'), ('R', 'ice'), ('P', 'udding')]
abbr = ['ILM', 'NFL', 'GCL', 'IPL', 'INL', 'OPL', 'ONL', 'ELM', 'Rods+cones', 'RPE']
x = 80
for (a, b), ab in zip(words, abbr):
    o.append(f'<text x="{x}" y="262" font-size="36" fill="{NAVY}" font-weight="700"><tspan fill="{RED}">{a}</tspan>{b}</text>')
    t(x + 2, 298, ab, 18, GREY, 600)
    x += max(len(a + b) * 21 + 34, len(ab) * 11 + 30)

# ---------- layer stack ----------
X0, BW = 190, 430          # band x and width
TX = X0 + BW + 30          # name column
PX = 1030                  # pearl column
rows = [
 # key, num, name, abbr, height, colour, pearl lines
 ('vit', '', 'Vitreous', '', 100, '#EEF4FA', ['Preretinal (subhyaloid) haemorrhage: caught', 'in front of the ILM, boat-shaped with a', 'flat fluid level.']),
 ('ilm', '1', 'Internal limiting membrane', 'ILM', 76, '#E9DDC4', ['Footplates of Müller cells. Peeled in', 'macular hole and ERM surgery.']),
 ('nfl', '2', 'Nerve fibre layer', 'NFL', 104, '#FBE7E7', ['Ganglion cell axons heading to the optic', 'nerve. Flame haemorrhages and cotton wool', 'spots. Thins in glaucoma (OCT RNFL).']),
 ('gcl', '3', 'Ganglion cell layer', 'GCL', 110, '#F6EDF6', ['Ganglion cell bodies: several cells thick', 'around the fovea, absent at the foveola.', 'OCT ganglion cell map in glaucoma.']),
 ('ipl', '4', 'Inner plexiform layer', 'IPL', 92, '#FFF3E2', ['Wiring: bipolar cells pass the signal to', 'ganglion and amacrine cells.']),
 ('inl', '5', 'Inner nuclear layer', 'INL', 110, '#F2EAF4', ['Bipolar, horizontal, amacrine, Müller nuclei.', 'Dot and blot haemorrhages, microaneurysms,', 'cystoid macular oedema cysts.']),
 ('opl', '6', 'Outer plexiform layer', 'OPL', 98, '#FFF3E2', ['Wiring: photoreceptors meet bipolar cells.', 'At the macula = Henle fibres: hard exudates,', 'macular star, CME petals.']),
 ('onl', '7', 'Outer nuclear layer', 'ONL', 104, '#E7F4F3', ['Nuclei of the rods and cones.', 'Thins as photoreceptors are lost.']),
 ('elm', '8', 'External limiting membrane', 'ELM', 70, '#D9EEEC', ['Müller cell and photoreceptor junctions.', 'A thin bright line on OCT.']),
 ('pr', '9', 'Photoreceptor layer', 'Rods + cones', 140, '#E3F2F0', ['Inner and outer segments of rods and cones.', 'OCT ellipsoid zone: when it breaks, vision', 'drops in many macular diseases.']),
 ('srs', '', 'Subretinal space', '', 60, '#FFFFFF', ['Subretinal fluid and blood collect here', '(retinal detachment, CNV, CSCR).']),
 ('rpe', '10', 'Retinal pigment epithelium', 'RPE', 84, '#F7D9D2', ['Pumps fluid, recycles outer segments.', 'Drusen lie under it; sub-RPE blood looks', 'dark, almost black.']),
 ('bm', '', "Bruch's membrane", '', 40, '#C9B9A6', ['Breaks: angioid streaks, lacquer cracks, CNV.']),
 ('ch', '', 'Choroid', '', 100, '#F1C9C2', ['Choriocapillaris feeds the outer retina', '(photoreceptors and RPE).']),
]
y = 360
t(X0, y - 14, 'VITREOUS SIDE (light enters here)', 19, GREY, 700)
ys = {}
for key, num, name, ab, h, col, pearls in rows:
    ys[key] = (y, h)
    stroke = ' stroke="#d5dbe3"' if key != 'srs' else ' stroke="#9fb3c8" stroke-dasharray="6 5"'
    rect(X0, y, BW, h, col, stroke)
    cy = y + h / 2
    o.append(f'<clipPath id="c{key}"><rect x="{X0}" y="{y}" width="{BW}" height="{h}"/></clipPath><g clip-path="url(#c{key})">')
    # pattern per layer
    if key == 'vit':
        for i in range(9):
            xx = X0 + 20 + i * 50
            o.append(f'<path d="M{xx} {cy+10} q12 -18 24 0 t24 0" fill="none" stroke="#c2d2e3" stroke-width="2"/>')
    elif key in ('ilm', 'elm'):
        o.append(f'<line x1="{X0}" y1="{cy}" x2="{X0+BW}" y2="{cy}" stroke="{"#8a6d3b" if key=="ilm" else "#2f8f86"}" stroke-width="7"/>')
        for i in range(10):
            xx = X0 + 25 + i * 46
            o.append(f'<path d="M{xx-12} {cy} L{xx} {cy+(14 if key=="ilm" else -14)} L{xx+12} {cy}" fill="#E9A23B" opacity=".75"/>')
    elif key == 'nfl':
        for i in range(5):
            yy = y + 18 + i * 17
            o.append(f'<path d="M{X0+10} {yy} C{X0+150} {yy-6} {X0+300} {yy+6} {X0+BW-10} {yy-3}" fill="none" stroke="#D9878B" stroke-width="4" stroke-linecap="round"/>')
    elif key == 'gcl':
        for i in range(5):
            xx = X0 + 50 + i * 92
            o.append(f'<circle cx="{xx}" cy="{cy}" r="34" fill="#E7B5D0" stroke="#B8649A" stroke-width="2"/><circle cx="{xx}" cy="{cy}" r="11" fill="#B8649A"/>')
    elif key in ('ipl', 'opl'):
        for i in range(12):
            xx = X0 + 20 + i * 38
            o.append(f'<path d="M{xx} {y+8} q10 {h/3} 0 {h/2} t6 {h/2-16}" fill="none" stroke="#E9A23B" stroke-width="3"/>')
            o.append(f'<path d="M{xx+8} {cy} l14 -10 M{xx+8} {cy} l14 10" stroke="#7B4A9A" stroke-width="2.5"/>')
    elif key == 'inl':
        for i in range(8):
            xx = X0 + 32 + i * 58
            colr = '#8E4A86' if i % 3 else '#E39A3B'
            o.append(f'<ellipse cx="{xx}" cy="{cy}" rx="22" ry="27" fill="{colr}" opacity=".85"/><circle cx="{xx}" cy="{cy}" r="7" fill="#fff" opacity=".6"/>')
    elif key == 'onl':
        for r_ in range(2):
            for i in range(14):
                xx = X0 + 22 + i * 33 + (16 if r_ else 0)
                if xx > X0 + BW - 14: continue
                o.append(f'<circle cx="{xx}" cy="{y + 32 + r_ * 40}" r="14" fill="#3AA89B" opacity=".85"/>')
    elif key == 'pr':
        for i in range(14):
            xx = X0 + 22 + i * 33
            if i % 3 == 1:   # cone
                o.append(f'<path d="M{xx-11} {y+10} L{xx+11} {y+10} L{xx+11} {y+70} L{xx+4} {y+h-10} L{xx-4} {y+h-10} L{xx-11} {y+70} Z" fill="#2E7FA8"/>')
            else:            # rod
                o.append(f'<rect x="{xx-6}" y="{y+10}" width="12" height="{h-20}" rx="5" fill="#3AA89B"/><rect x="{xx-6}" y="{y+72}" width="12" height="{h-82}" rx="4" fill="#1F6F66"/>')
    elif key == 'rpe':
        for i in range(8):
            xx = X0 + i * 59
            o.append(f'<rect x="{xx+3}" y="{y+10}" width="53" height="{h-20}" rx="6" fill="#C4584A"/><circle cx="{xx+29}" cy="{cy}" r="9" fill="#7A2A22"/>')
    elif key == 'bm':
        for k, c_ in enumerate(['#8C7660', '#B7A48E', '#8C7660']):
            o.append(f'<line x1="{X0}" y1="{y+10+k*10}" x2="{X0+BW}" y2="{y+10+k*10}" stroke="{c_}" stroke-width="4"/>')
    elif key == 'ch':
        for i in range(7):
            xx = X0 + 40 + i * 66
            o.append(f'<ellipse cx="{xx}" cy="{cy+6}" rx="26" ry="20" fill="#D9534F" stroke="#9E2A26" stroke-width="2"/>')
    o.append('</g>')
    # number + name
    if num:
        o.append(f'<circle cx="{TX+20}" cy="{cy}" r="19" fill="{NAVY}"/>')
        t(TX + 20, cy + 7, num, 20, '#fff', 700, 'middle')
    nx = TX + (50 if num else 4)
    if ab:
        t(nx, cy - 4, name, 21 if len(name) > 22 else 23, NAVY, 700)
        t(nx, cy + 22, ab, 19, RED, 700)
    else:
        t(nx, cy + 8, name, 23, GREY, 700, italic=True)
    # pearls
    for k, line in enumerate(pearls):
        t(PX, cy - (len(pearls) - 1) * 12.5 + k * 25 + 7, line, 19.5, '#26324a')
    y += h
t(X0, y + 30, 'CHOROID SIDE (outer)', 19, GREY, 700)

# haemorrhage markers on the right edge of the stack
def flame(xc, yc):
    o.append(f'<path d="M{xc-30} {yc+6} C{xc-10} {yc-14} {xc+12} {yc-10} {xc+34} {yc-2} C{xc+14} {yc+2} {xc-4} {yc+12} {xc-30} {yc+6} Z" fill="#C8302C"/>')
yv, hv = ys['vit']; o.append(f'<path d="M{X0+BW-130} {yv+hv-42} h84 a42 38 0 0 1 -84 0 Z" fill="#C8302C"/><line x1="{X0+BW-134}" y1="{yv+hv-42}" x2="{X0+BW-42}" y2="{yv+hv-42}" stroke="#7A1714" stroke-width="3"/>')
yn, hn = ys['nfl']; flame(X0 + BW - 60, yn + hn / 2)
yi, hi = ys['inl']; o.append(f'<circle cx="{X0+BW-50}" cy="{yi+hi/2}" r="17" fill="#C8302C"/><circle cx="{X0+BW-95}" cy="{yi+hi/2+8}" r="8" fill="#C8302C"/>')
yo, ho = ys['opl']; o.append(''.join(f'<circle cx="{X0+BW-90+dx}" cy="{yo+ho/2+dy}" r="7" fill="#E8C33A" stroke="#a88a12"/>' for dx, dy in [(0,0),(16,-8),(30,4),(46,-6),(22,12)]))
ys_, hs = ys['srs']; o.append(f'<ellipse cx="{X0+BW-80}" cy="{ys_+hs/2}" rx="62" ry="15" fill="#C8302C" opacity=".9"/>')
yr, hr = ys['rpe']; o.append(f'<path d="M{X0+BW-150} {yr+hr-6} q60 -60 120 0 Z" fill="#3a1a1a"/>')
for k in ('opl',):
    pass

# blood supply brackets (left)
def bracket(y1, y2, label1, label2, col):
    o.append(f'<path d="M{X0-18} {y1+4} h-16 v{y2-y1-8} h16" fill="none" stroke="{col}" stroke-width="4"/>')
    ym = (y1 + y2) / 2
    o.append(f'<text transform="translate({X0-62},{ym}) rotate(-90)" text-anchor="middle" font-size="19" font-weight="700" fill="{col}">{label1}</text>')
    o.append(f'<text transform="translate({X0-86},{ym}) rotate(-90)" text-anchor="middle" font-size="17" fill="{col}">{label2}</text>')
y_ilm = ys['ilm'][0]; y_inl_end = ys['inl'][0] + ys['inl'][1]
bracket(y_ilm, y_inl_end, 'Central retinal artery', 'feeds the inner retina', '#2E5DA8')
y_onl = ys['onl'][0]; y_rpe_end = ys['rpe'][0] + ys['rpe'][1]
bracket(y_onl, y_rpe_end, 'Choroid', 'feeds the outer retina', '#B03A2E')
t(X0 - 40, ys['opl'][0] + ys['opl'][1] / 2 + 6, 'OPL: watershed', 15, GREY, 600, 'end')

# legend for markers
ly = y + 60
o.append(f'<line x1="50" y1="{ly}" x2="{W-50}" y2="{ly}" stroke="{YEL}" stroke-width="5"/>')
t(60, ly + 44, 'WHERE IS THE BLOOD? (red marks in the chart)', 24, RED, 800)
leg = [('Boat-shaped', 'preretinal, in front of the ILM'), ('Flame', 'nerve fibre layer'), ('Dot and blot', 'inner nuclear / outer plexiform'),
       ('Hard exudates (yellow)', 'outer plexiform'), ('Red blob', 'subretinal, under the photoreceptors'), ('Dark mound', 'sub-RPE, above Bruch')]
for i, (a, b) in enumerate(leg):
    cx = 60 + (i % 3) * 500; cy = ly + 86 + (i // 3) * 36
    o.append(f'<text x="{cx}" y="{cy}" font-size="20" fill="#26324a"><tspan font-weight="700" fill="{NAVY}">{a}:</tspan> {b}</text>')

# tips boxes
by = ly + 180
tips = [
 ('Light in, signal out', ['Light passes through every layer to', 'reach the rods and cones at the back.', 'The signal then travels forward:', 'photoreceptor → bipolar → ganglion', 'cell → optic nerve.']),
 ('Nuclear = cells, plexiform = wires', ['The three "nuclear" layers (GCL, INL,', 'ONL) hold cell bodies. The two', '"plexiform" layers (IPL, OPL) are the', 'synapses in between. They alternate:', 'cells, wires, cells, wires, cells.']),
 ('OCT: wires bright, nuclei dark', ['NFL, IPL, OPL, ELM, ellipsoid zone', 'and RPE are bright (hyperreflective).', 'GCL, INL and ONL are dark. Count', 'bright and dark bands from the top to', 'name any layer on a scan.']),
]
bw = (W - 100 - 2 * 24) / 3
for i, (head, lines) in enumerate(tips):
    bx = 50 + i * (bw + 24)
    rect(bx, by, bw, 236, '#F4F7FB', 'rx="14" stroke="#cfd9e6"')
    t(bx + 22, by + 42, head, 23, RED, 800)
    for k, l in enumerate(lines):
        t(bx + 22, by + 82 + k * 30, l, 19.5, '#26324a')
by2 = by + 260
rect(50, by2, W - 100, 108, '#FFF8EC', 'rx="14" stroke="#efd9b0"')
t(72, by2 + 40, 'Inner vs outer:', 22, RED, 800)
t(250, by2 + 40, '"inner" always means towards the vitreous, "outer" towards the choroid. So the inner nuclear', 21, '#26324a')
t(72, by2 + 74, 'layer sits closer to the vitreous than the outer nuclear layer. Some books number the layers from the RPE; learn the order, not the number.', 19.5, '#26324a')

H = by2 + 180
o.append(f'<line x1="50" y1="{H-58}" x2="{W-50}" y2="{H-58}" stroke="{YEL}" stroke-width="5"/>')
o.append(f'<text x="{W/2}" y="{H-20}" font-size="24" text-anchor="middle" fill="{NAVY}"><tspan fill="{RED}" font-weight="700">Dr Dhaval Patel, MD (AIIMS)</tspan>  ·  <tspan font-weight="700">sadbhaavclinic.com</tspan>  ·  RPC Rounds Blog</text>')

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="{FONT}">'
       f'<title>Layers of the retina: order, mnemonic and clinical pearls</title><rect width="{W}" height="{H}" fill="{CREAM}"/>' + ''.join(o) + '</svg>')
open(sys.argv[1], 'w', encoding='utf-8').write(svg)
print(W, H)
