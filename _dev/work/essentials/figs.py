# Original teaching drawings for the Residency Essentials pages (25 Dec 2026).
# Usage: python3 -I figs.py <output folder>      writes one .svg per figure. No outside images are used.
import sys, os, math, random, html
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
W = 560; PW = 272; GAP = 16
E = lambda s: html.escape(s, quote=True)
def T(x, y, s, z=16, w=400, f='#22303F', a='start'):
    return f'<text x="{x:g}" y="{y:g}" font-size="{z}" font-weight="{w}" fill="{f}" text-anchor="{a}">{E(s)}</text>'
def TL(x, y, lines, z=15.5, f='#33414F', a='start', lh=19): return ''.join(T(x, y + i * lh, s, z, 400, f, a) for i, s in enumerate(lines))
def C(x, y, r, f, extra=''): return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:g}" fill="{f}" {extra}/>'
def EL(x, y, rx, ry, f, extra=''): return f'<ellipse cx="{x:.1f}" cy="{y:.1f}" rx="{rx:g}" ry="{ry:g}" fill="{f}" {extra}/>'
def R(x, y, w, h, f, extra=''): return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" fill="{f}" {extra}/>'
def P(d, f='none', s='none', sw=1, extra=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{sw:g}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'
def L(x1, y1, x2, y2, s='#22303F', sw=1.5, extra=''): return f'<line x1="{x1:g}" y1="{y1:g}" x2="{x2:g}" y2="{y2:g}" stroke="{s}" stroke-width="{sw:g}" {extra}/>'
def poly(pts, f, extra=''): return f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}" fill="{f}" {extra}/>'
def pline(pts, s, sw): return f'<polyline points="{" ".join(f"{x:.1f},{y:.1f}" for x, y in pts)}" fill="none" stroke="{s}" stroke-width="{sw:g}" stroke-linejoin="round" stroke-linecap="round"/>'
DEFS = '''<defs><radialGradient id="fun" cx="50%" cy="50%" r="55%"><stop offset="0" stop-color="#D9743A"/><stop offset=".75" stop-color="#C4602B"/><stop offset="1" stop-color="#94431C"/></radialGradient>
<radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFB070"/><stop offset=".8" stop-color="#EE7E3A"/><stop offset="1" stop-color="#C95A1E"/></radialGradient>
<radialGradient id="iris" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#6B4326"/><stop offset="1" stop-color="#8A5A34"/></radialGradient>
<filter id="b1" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="1.4"/></filter><filter id="b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter><filter id="b7" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter></defs>'''
SEEN = {}
def save(name, h, body, title):
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {h:g}" width="{W}" height="{h:g}" font-family="Roboto,Arial,Helvetica,sans-serif" role="img"><title>{E(title)}</title>{DEFS}<rect width="{W}" height="{h:g}" fill="#FFFFFF"/>{body}</svg>'
    open(os.path.join(OUT, name + '.svg'), 'w', encoding='utf-8').write(s); SEEN[name] = h
_c = [0]
def clip(shape, body):
    _c[0] += 1; i = f'k{_c[0]}'
    return f'<clipPath id="{i}">{shape}</clipPath><g clip-path="url(#{i})">{body}</g>'
def grid(items, ph, cap=2, pic_bg='#0D1420'):
    """items: (heading, [caption lines], fn(x,y,w,h)->svg). Two columns."""
    out = ''; rowh = 28 + ph + 8 + cap * 19 + 14
    for i, (hd, cp, fn) in enumerate(items):
        x = (i % 2) * (PW + GAP); y = (i // 2) * rowh
        out += T(x + 2, y + 19, hd, 17, 700, '#1D4E89')
        out += clip(R(x, y + 28, PW, ph, '#000', 'rx="8"'), R(x, y + 28, PW, ph, pic_bg) + fn(x, y + 28, PW, ph))
        out += TL(x + 2, y + 28 + ph + 19, cp)
    return out, ((len(items) + 1) // 2) * rowh
def tag(x, y, s, a='start', f='#FFE27A'):
    halo = 'stroke="#0B111B" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke"' if f.upper() in ('#FFE27A', '#FFFFFF', '#9FD8FF') else 'stroke="#FFF6EE" stroke-width="3" stroke-linejoin="round" paint-order="stroke"'
    return T(x, y, s, 14.5, 700, f, a).replace('<text ', f'<text {halo} ')
def point(x1, y1, x2, y2, f='#FFE27A'):
    an = math.atan2(y2 - y1, x2 - x1); a = [(x2, y2), (x2 - 8 * math.cos(an - .45), y2 - 8 * math.sin(an - .45)), (x2 - 8 * math.cos(an + .45), y2 - 8 * math.sin(an + .45))]
    return L(x1, y1, x2, y2, f, 1.6) + poly(a, f)

# ---------- front of the eye ----------
def eyefront(cx, cy, r=62, dark=False, pupil=24, iris='url(#iris)', sclera=None):
    sc = sclera or ('#26303C' if dark else '#F4EFEA')
    return EL(cx, cy, r * 1.95, r * 1.16, sc) + C(cx, cy, r, iris if not dark else '#33261C') + C(cx, cy, pupil, '#0A0A0C')
# ---------- 1 slit-lamp illumination ----------
def ill(kind):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; o = ''
        if kind == 'diffuse': o = eyefront(cx, cy) + EL(cx - 22, cy - 24, 9, 6, '#FFFFFF', 'opacity=".85"')
        if kind == 'section': o = eyefront(cx, cy, dark=True) + P(f'M{cx-34},{cy-58} Q{cx-52},{cy} {cx-34},{cy+58}', s='#CFE6FF', sw=4) + P(f'M{cx+6},{cy-26} Q{cx-6},{cy} {cx+6},{cy+26}', s='#D8C89A', sw=6, extra='opacity=".8"') + point(x + 46, y + 26, cx - 44, cy - 24) + tag(x + 8, y + 20, 'cornea') + point(x + w - 50, y + 28, cx + 8, cy - 14) + tag(x + w - 8, y + 22, 'lens', 'end')
        if kind == 'block': o = eyefront(cx, cy, dark=True) + P(f'M{cx-46},{cy-52} Q{cx-62},{cy} {cx-46},{cy+52} L{cx-20},{cy+58} Q{cx-34},{cy} {cx-20},{cy-58} Z', '#BFD8F2', extra='opacity=".72"') + EL(cx - 40, cy + 8, 9, 7, '#FFFFFF', 'filter="url(#b1)"') + point(x + 44, y + h - 20, cx - 46, cy + 14) + tag(x + 8, y + h - 10, 'scar')
        if kind == 'cone':
            rnd = random.Random(4); o = eyefront(cx, cy, dark=True, pupil=34) + EL(cx - 44, cy, 7, 13, '#D6E9FF') + poly([(cx - 38, cy - 11), (cx + 10, cy - 8), (cx + 10, cy + 8), (cx - 38, cy + 11)], '#7E93AD', 'opacity=".45"') + EL(cx + 14, cy, 6, 11, '#E3D3A2')
            o += ''.join(C(cx - 34 + rnd.random() * 40, cy - 8 + rnd.random() * 16, 1.5, '#FFFFFF') for _ in range(16)) + point(cx - 10, y + 30, cx - 12, cy - 9) + tag(cx - 10, y + 22, 'cells drift in the dark gap', 'middle')
        if kind == 'retro':
            o = eyefront(cx, cy, dark=True, pupil=40) + C(cx, cy, 40, 'url(#glow)')
            o += ''.join(poly([(cx + 40 * math.cos(a - .1), cy + 40 * math.sin(a - .1)), (cx + 18 * math.cos(a), cy + 18 * math.sin(a)), (cx + 40 * math.cos(a + .1), cy + 40 * math.sin(a + .1))], '#4A2210') for a in (.3, 1.1, 2.0, 2.6, 4.2, 5.4))
        if kind == 'scatter':
            o = eyefront(cx, cy, dark=True) + C(cx, cy, 62, 'none', 'stroke="#FFE9B8" stroke-width="5" opacity=".75" filter="url(#b1)"') + EL(cx - 62, cy, 9, 15, '#FFF3D0') + EL(cx + 4, cy + 4, 20, 15, '#D9E4F2', 'opacity=".5" filter="url(#b3)"') + point(x + w - 52, y + h - 24, cx + 20, cy + 12) + tag(x + w - 8, y + h - 10, 'faint haze', 'end')
        return o
    return f
b, h = grid([('Diffuse light', ['Low power. Lids, conjunctiva,', 'the whole picture first'], ill('diffuse')), ('Optic section', ['Very thin beam. How deep is it?', 'How deep is the chamber?'], ill('section')),
             ('Parallelepiped', ['Beam 1–2 mm wide. Size, texture', 'and edge of a corneal lesion'], ill('block')), ('Conical beam', ['1 × 1 mm, brightest light, dark', 'room. Count cells, grade flare'], ill('cone')),
             ('Retroillumination', ['Light back from the fundus. Cortical', 'and subcapsular lens opacity'], ill('retro')), ('Sclerotic scatter', ['Beam on the limbus. Faint central', 'haze or oedema lights up'], ill('scatter'))], 150)
save('slit-lamp-illumination', h, b, 'Six slit-lamp illumination methods and what each one shows')
# ---------- applanation mires ----------
def mire(r=34, w=7, dy=0, col='#8DFF5A', dr=0, D=None):
    def f(x, y, ww, h):
        cx, cy = x + ww / 2, y + h / 2 + dy; D0 = 2 * 34 - 7 if D is None else D; a, bb = cx - D0 / 2, cx + D0 / 2
        o = C(x + ww / 2, y + h / 2, 66, '#16357F') + L(x + ww / 2 - 66, y + h / 2, x + ww / 2 + 66, y + h / 2, '#0D2050', 1)
        up = clip(R(x, y, ww, h / 2, '#000'), C(a, cy, r, 'none', f'stroke="{col}" stroke-width="{w}"')); lo = clip(R(x, y + h / 2, ww, h / 2, '#000'), C(bb, cy, r + dr, 'none', f'stroke="{col}" stroke-width="{w}"'))
        return o + up + lo
    return f
b, h = grid([('End point: read now', ['Inner edges just touch;', 'halves equal in size'], mire()), ('Rings apart', ['Force too low:', 'turn the drum up'], mire(r=24)), ('Rings overlap', ['Force too high:', 'turn the drum down'], mire(r=43)),
             ('Thick rings', ['Too much tear or dye: reads', 'falsely high. Dry and repeat'], mire(r=36, w=17, D=2 * 36 - 17)), ('Thin rings', ['Too little fluorescein: reads', 'falsely low. Add dye, repeat'], mire(r=34, w=2.5, D=65.5)), ('Unequal halves', ['Prism off centre: move the slit', 'lamp towards the larger half'], mire(dy=-13))], 144)
save('applanation-mires', h, b, 'Goldmann applanation mires: the correct end point and five errors')
# ---------- 2 indirect ophthalmoscopy ----------
y0 = 0; b = T(2, 19, 'One straight line: eye, lens, pupil, depressor', 17, 700, '#1D4E89') + R(0, 28, W, 196, '#F3F7FC', 'rx="8"')
ex, ey, er = 440, 122, 66
ax, ay = 92, 176; bx, by = ex + 48, ey - 47   # visual axis runs up to the superior periphery
b += L(ax, ay, bx, by, '#E08A1E', 2.5, 'stroke-dasharray="7 5"')
b += C(ex, ey, er, '#FFFFFF', 'stroke="#7C8FA3" stroke-width="5"') + P(f'M{ex-60},{ey-29} Q{ex-88},{ey+4} {ex-57},{ey+34}', '#DCEBFA', '#7C8FA3', 3) + EL(ex - 42, ey + 3, 9, 24, '#E9E3C8', 'stroke="#B9AE80"')
b += P(f'M{ex-54},{ey-34} L{ex-57},{ey-11}', s='#7A4B28', sw=6) + P(f'M{ex-57},{ey+18} L{ex-51},{ey+38}', s='#7A4B28', sw=6)
b += EL(bx + 1, by + 1, 16, 9, '#C4602B', f'transform="rotate(42 {bx+1:g} {by+1:g})"') + P(f'M{bx+7},{by-6} L{bx+30},{by-28}', s='#5F6B7A', sw=7)
b += EL(300, 146, 7, 30, '#BFE0FF', 'stroke="#3B6FA5" stroke-width="2" transform="rotate(-13 300 146)"') + C(78, 178, 22, '#F2D3B8', 'stroke="#B98B66"') + R(66, 160, 38, 15, '#2C3A4A', 'rx="4"') + R(100, 163, 10, 10, '#2C3A4A')
b += TL(20, 54, ['Your eye and headset']) + L(80, 60, 80, 150, '#8796A6', 1) + TL(246, 54, ['20D lens, about', '5 cm from the eye']) + L(294, 78, 297, 114, '#8796A6', 1) + T(396, 214, 'Dilated pupil', 15.5) + L(410, 200, 386, 142, '#8796A6', 1) + T(552, 46, 'Depressor', 15.5, 400, '#33414F', 'end')
yy = 252; b += T(2, yy, 'What you see in the lens', 17, 700, '#1D4E89') + T(290, yy, 'Where it really is', 17, 700, '#1D4E89')
def fund(cx, cy, r, disc=True, right=True, ves=True, fov=True, fill='url(#fun)', rot=False):
    s = 1 if right else -1; dx = cx + s * r * .34
    o = C(cx, cy, r, fill)
    if ves:
        for sg in (-1, 1):
            o += P(f'M{dx:.1f},{cy:.1f} C{dx-s*r*.05:.1f},{cy+sg*r*.5:.1f} {cx-s*r*.2:.1f},{cy+sg*r*.62:.1f} {cx-s*r*.75:.1f},{cy+sg*r*.42:.1f}', s='#7E1F1A', sw=max(1.6, r * .045))
            o += P(f'M{dx+s*2:.1f},{cy:.1f} C{dx+s*r*.02:.1f},{cy+sg*r*.42:.1f} {cx-s*r*.1:.1f},{cy+sg*r*.52:.1f} {cx-s*r*.62:.1f},{cy+sg*r*.3:.1f}', s='#B8322A', sw=max(1.1, r * .028))
            o += P(f'M{dx:.1f},{cy:.1f} Q{dx+s*r*.2:.1f},{cy+sg*r*.4:.1f} {dx+s*r*.42:.1f},{cy+sg*r*.5:.1f}', s='#7E1F1A', sw=max(1.2, r * .034))
    if fov: o += C(cx - s * r * .12, cy + r * .03, r * .1, '#8F3B17', 'opacity=".55" filter="url(#b1)"')
    if disc: o += EL(dx, cy, r * .115, r * .13, '#F6D79A') + C(dx, cy, r * .05, '#FFF3D6')
    return o
def tearmark(x, y, up=True):
    s = -1 if up else 1
    return P(f'M{x-9},{y} Q{x},{y+s*20} {x+9},{y}' if False else f'M{x-9},{y-s*8} Q{x},{y+s*18} {x+9},{y-s*8} Z', '#7A0F0F', '#FFFFFF', 1.5)
cy = yy + 82; g = fund(136, cy, 68)
b += f'<g transform="rotate(180 136 {cy})">{fund(136, cy, 68)}{tearmark(172, cy-46, False)}</g>' + fund(424, cy, 68) + tearmark(460, cy - 46, False)
b += TL(2, yy + 172, ['Upside down and reversed:', 'the tear looks lower left']) + TL(290, yy + 172, ['The tear is in the upper right', 'of the fundus (right eye: nasal)'])
save('indirect-ophthalmoscopy-alignment', yy + 206, b, 'Indirect ophthalmoscopy: alignment for scleral depression, and the inverted image')

# ---------- 3 OCT ----------
def octp(kind):
    def f(x, y, w, h):
        rnd = random.Random(hash(kind) % 1 + len(kind) * 7); N = 68; X = [i * w / (N - 1) for i in range(N)]; m = w / 2
        g = lambda t, c, s, a: a * math.exp(-((t - c) / s) ** 2)
        rpe = [h * .70 for _ in X]; top = [h * .30 + g(t, m, 26, 27) - g(t, m - 62, 40, 5) - g(t, m + 62, 40, 5) for t in X]; srf = [0] * N; ez = [1] * N; rp = [1] * N; thin = 0; under = [0] * N
        if kind == 'drusen': under = [g(t, 78, 11, 13) + g(t, 118, 8, 9) + g(t, 160, 13, 16) + g(t, 205, 9, 9) for t in X]
        if kind == 'wet': under = [g(t, 150, 34, 26) for t in X]; srf = [g(t, 92, 24, 15) for t in X]; top = [a - g(t, 140, 60, 20) - 2 for a, t in zip(top, X)]
        if kind == 'dme': top = [h * .30 - g(t, m, 62, 22) + g(t, m, 10, 2) for t in X]; srf = [g(t, m, 20, 8) for t in X]
        if kind == 'csc': srf = [g(t, m, 52, 32) for t in X]; top = [a - s * .95 for a, s in zip(top, srf)]; under = [g(t, 178, 9, 8) for t in X]
        if kind == 'erm': top = [h * .29 + 3 * math.sin(t / 5.2) - g(t, m, 60, 9) for t in X]
        if kind == 'ga': ez = [0 if 88 < t < 190 else 1 for t in X]; rp = [0 if 88 < t < 190 else 1 for t in X]
        if kind == 'rp': ez = [1 if abs(t - m) < 34 else 0 for t in X]; thin = 1
        if kind == 'rd': srf = [max(0, (t - 96) * .42 + 5 * math.sin(t / 13)) if t > 96 else 0 for t in X]
        rpt = [a - u for a, u in zip(rpe, under)]; bot = [a - s for a, s in zip(rpt, srf)]
        if kind == 'rd': top = [h * .30 + g(t, 60, 24, 24) - s * .8 for t, s in zip(X, srf)]; bot = [max(tt + 30, bb) if t > 96 else bb for tt, bb, t in zip(top, bot, X)]
        th = [max(6, bb - tt) for bb, tt in zip(bot, top)]; pts = lambda ys: [(x + t, y + v) for t, v in zip(X, ys)]; band = lambda a, c, col, e='': poly(pts(a) + pts(c)[::-1], col, e)
        lay = lambda q: [tt + q * hh for tt, hh in zip(top, th)]
        chd = 46 if kind == 'csc' else 34; o = band(rpe, [v + chd for v in rpe], '#6E6E70') + ''.join(EL(x + rnd.random() * w, y + rpe[0] + 9 + rnd.random() * (chd - 14), 4 + rnd.random() * (8 if kind == 'csc' else 5), 2.5 + rnd.random() * 3, '#2B2B2E') for _ in range(26))
        on0 = .56 if not thin else .78
        o += band(lay(0), lay(.16), '#D8D8D8') + band(lay(.16), lay(.34), '#9B9B9D') + band(lay(.34), lay(.46), '#5C5C60') + band(lay(.46), lay(on0), '#A8A8AA') + band(lay(on0), lay(1), '#38383C')
        if kind != 'rp': o += pline(pts([bb - .13 * hh for bb, hh in zip(bot, th)]), '#8A8A8D', 1)
        seg = [];
        for i in range(N):
            if ez[i]: seg.append((x + X[i], y + bot[i] - 5))
            elif seg: o += pline(seg, '#EDEDED', 2.6); seg = []
        if seg: o += pline(seg, '#EDEDED', 2.6)
        if any(u > 2 for u in under): o += band(rpt, rpe, '#77777A' if kind != 'wet' else '#8E8E90')
        seg = []
        for i in range(N):
            if rp[i]: seg.append((x + X[i], y + rpt[i]))
            elif seg: o += pline(seg, '#FFFFFF', 4.5); seg = []
        if seg: o += pline(seg, '#FFFFFF', 4.5)
        cyst = lambda a, c, rx, ry: EL(x + a, y + c, rx, ry, '#0A0A0D')
        if kind == 'normal': o += tag(x + 8, y + 20, 'vitreous') + point(x + 196, y + 26, x + 176, y + 47) + tag(x + 266, y + 22, 'nerve fibre layer', 'end') + tag(x + 8, y + h - 10, 'choroid') + point(x + 236, y + h - 16, x + 226, y + rpe[0] + 4) + tag(x + 266, y + h - 4, 'RPE', 'end') + tag(x + m, y + 38, 'foveal pit', 'middle')
        if kind == 'drusen': o += point(x + 160, y + h - 18, x + 160, y + rpe[0] - 5) + tag(x + 160, y + h - 5, 'drusen under the RPE', 'middle')
        if kind == 'wet': o += cyst(186, 58, 8, 6) + cyst(203, 63, 6, 5) + cyst(170, 54, 5, 4) + tag(x + 8, y + 20, 'fluid under retina') + point(x + 56, y + 26, x + 88, y + rpe[0] - 8) + tag(x + 266, y + 20, 'cysts', 'end') + point(x + 240, y + 26, x + 204, y + 57) + tag(x + 150, y + h - 6, 'PED with new vessels', 'middle') + point(x + 150, y + h - 20, x + 150, y + rpe[0] - 10)
        if kind == 'dme': o += ''.join(cyst(a, c, rx, ry) for a, c, rx, ry in [(120, 50, 8, 12), (137, 47, 9, 15), (155, 51, 7, 11), (100, 58, 6, 7), (174, 58, 6, 7), (84, 62, 4, 4), (190, 63, 4, 4)]) + ''.join(C(x + a, y + c, 2, '#FFFFFF') for a, c in [(70, 60), (208, 56), (214, 62), (64, 66)]) + tag(x + 8, y + 18, 'cysts') + point(x + 44, y + 20, x + 118, y + 44) + tag(x + 266, y + 18, 'exudate', 'end') + point(x + 226, y + 24, x + 212, y + 52)
        if kind == 'csc': o += tag(x + m, y + 88, 'clear fluid', 'middle', '#9FD8FF') + tag(x + 8, y + h - 5, 'thick choroid')
        if kind == 'erm': o += pline([(x + a, y + b_ - 2.5) for a, b_ in zip(X, [h * .285 + 2 * math.sin(t / 5.2) - g(t, m, 60, 9) for t in X])], '#FFFFFF', 3) + tag(x + m, y + 16, 'bright membrane, wrinkled retina', 'middle')
        if kind == 'hole': o += poly([(x + m - 26, y + 18), (x + m + 26, y + 18), (x + m + 17, y + 62), (x + m + 24, y + rpe[0] - 2), (x + m - 24, y + rpe[0] - 2), (x + m - 17, y + 62)], '#0D1420') + cyst(100, 58, 8, 8) + cyst(172, 58, 8, 8) + EL(x + m, y + 16, 17, 4, '#B9B9BB') + tag(x + 190, y + 18, 'operculum') + tag(x + m, y + h - 8, 'gap down to the RPE', 'middle')
        if kind == 'ga': o += ''.join(R(x + 90 + i * 12, y + rpe[0] + 2, 7, 40, '#D5D5D7', 'opacity=".55"') for i in range(9)) + tag(x + m, y + h - 6, 'light passes into the choroid', 'middle') + tag(x + m, y + 18, 'outer retina and RPE lost', 'middle')
        if kind == 'rp': o += tag(x + m, y + h - 8, 'ellipsoid zone left only here', 'middle') + point(x + m, y + h - 22, x + m, y + rpe[0] - 2)
        if kind == 'rd': o += tag(x + 196, y + 82, 'subretinal fluid', 'middle', '#9FD8FF') + tag(x + 8, y + h - 8, 'fovea still attached') + point(x + 60, y + h - 22, x + 60, y + rpe[0] + 2)
        return o
    return f
b, h = grid([('Normal macula', ['Smooth pit, unbroken outer lines'], octp('normal')), ('Drusen (dry AMD)', ['Bumps beneath a lifted RPE'], octp('drusen')), ('Wet AMD', ['Fluid in or under the retina, PED'], octp('wet')), ('Diabetic macular oedema', ['Cysts, bright dots, thick centre'], octp('dme')),
             ('Central serous (CSC)', ['Smooth dome, no cysts in acute cases'], octp('csc')), ('Epiretinal membrane', ['Pit lost, surface pulled into folds'], octp('erm')), ('Full-thickness hole', ['Every layer missing at the fovea'], octp('hole')), ('Geographic atrophy', ['Outer layers gone, choroid lit up'], octp('ga')),
             ('Retinitis pigmentosa', ['Outer retina thins from outside in'], octp('rp')), ('Shallow detachment', ['Is the fovea on or off?'], octp('rd'))], 136, 1)
save('oct-ten-patterns', h, b, 'Ten OCT patterns every resident should recognise')

# ---------- 4 visual fields ----------
def vf(kind, eye='R'):
    def f(x, y, w, h):
        def one(cx, cy, r, k, eye):
            s = 1 if eye == 'R' else -1; D = '#22252B'; o = C(cx, cy, r, '#EEF0F2'); d = ''
            if k == 'nasal': d = P(f'M{cx-s*r:g},{cy} L{cx-s*r*.34:.1f},{cy} Q{cx-s*r*.5:.1f},{cy-r*.45:.1f} {cx-s*r*.95:.1f},{cy-r*.5:.1f} Z', D, extra='filter="url(#b1)"')
            if k == 'arc': d = P(f'M{cx+s*r*.5:.1f},{cy-r*.05:.1f} C{cx+s*r*.42:.1f},{cy-r*.55:.1f} {cx-s*r*.2:.1f},{cy-r*.62:.1f} {cx-s*r*1.02:.1f},{cy-r*.42:.1f} L{cx-s*r*1.02:.1f},{cy} L{cx-s*r*.24:.1f},{cy} C{cx-s*r*.2:.1f},{cy-r*.2:.1f} {cx+s*r*.25:.1f},{cy-r*.3:.1f} {cx+s*r*.42:.1f},{cy} Z', D, extra='filter="url(#b1)"')
            if k == 'end': d = R(cx - r, cy - r, 2 * r, 2 * r, D) + C(cx, cy, r * .2, '#EEF0F2', 'filter="url(#b1)"') + EL(cx + s * r * .74, cy + r * .12, r * .17, r * .3, '#B8BCC2', 'filter="url(#b1)"')
            if k == 'alt': d = R(cx - r, cy, 2 * r, r, D)
            if k == 'cen': d = C(cx, cy, r * .3, D, 'filter="url(#b1)"')
            if k == 'temp': d = R(cx if s > 0 else cx - r, cy - r, r, 2 * r, D)
            if k == 'left': d = R(cx - r, cy - r, r, 2 * r, D)
            if k == 'junc': d = C(cx, cy, r * .62, D, 'filter="url(#b3)"')
            if k == 'supT': d = poly([(cx, cy), (cx, cy - r), (cx + s * r, cy - r), (cx + s * r, cy)], D)
            if k == 'pie': d = R(cx - r, cy - r, r, r, D)
            if k == 'mac': d = R(cx - r, cy - r, r, 2 * r, D) + C(cx, cy, r * .2, '#EEF0F2')
            if k == 'rim': d = C(cx, cy, r * .93, 'none', f'stroke="{D}" stroke-width="{r*.17:.1f}" stroke-dasharray="{r*2.1:.0f} {r*.5:.0f}" filter="url(#b1)"')
            o += clip(C(cx, cy, r, '#000'), d) if d else ''
            if k not in ('end', 'temp'): o += EL(cx + s * r * .5, cy + 2, r * .075, r * .1, D)
            return o + C(cx, cy, r, 'none', 'stroke="#51606F" stroke-width="1.5"') + L(cx - r, cy, cx + r, cy, '#6C7A88', .9) + L(cx, cy - r, cx, cy + r, '#6C7A88', .9)
        cy = y + h / 2
        if isinstance(kind, tuple): return one(x + 70, cy - 6, 56, kind[0], 'L') + one(x + w - 70, cy - 6, 56, kind[1], 'R') + T(x + 70, y + h - 8, 'left eye', 14, 400, '#4A5868', 'middle') + T(x + w - 70, y + h - 8, 'right eye', 14, 400, '#4A5868', 'middle')
        return one(x + w / 2, cy, 66, kind, 'R')
    return f
b, h = grid([('Nasal step', ['Early glaucoma. Stops at the', 'horizontal line, nasal side'], vf('nasal')), ('Arcuate defect', ['Glaucoma. Arches from the blind', 'spot; look for a lower rim notch'], vf('arc')),
             ('Advanced glaucoma', ['Central and temporal islands left.', 'Switch to a 10-2 test'], vf('end')), ('Altitudinal defect', ['NAION, branch artery occlusion.', 'Whole half, sharp edge'], vf('alt')),
             ('Central scotoma', ['Optic neuritis, toxic or', 'hereditary nerve, macula'], vf('cen')), ('Rim artefact', ['Trial lens edge, not disease.', 'Re-centre the lens and repeat'], vf('rim')),
             ('Bitemporal hemianopia', ['Chiasm. Scan the pituitary'], vf(('temp', 'temp'))), ('Junctional scotoma', ['Left nerve meets chiasm: check', 'the "good" eye upper temporal field'], vf(('junc', 'supT'))),
             ('Left homonymous', ['Right side of the brain, behind', 'the chiasm. Same side in both'], vf(('left', 'left'))), ('Left upper quadrant', ['Right temporal lobe', '("pie in the sky")'], vf(('pie', 'pie')))], 150, 2, '#F3F6F9')
save('visual-field-patterns', h, b, 'Visual field patterns: glaucoma, optic nerve, chiasm and visual pathway')

# ---------- 5 FFA ----------
rows = [('Leakage', ['Grows and blurs.', 'CMO, new vessels'], 'leak'), ('Pooling', ['Fills a space, edge', 'stays sharp. PED, CSC'], 'pool'), ('Staining', ['Late glow, same size.', 'Scar, drusen'], 'stain'), ('Window defect', ['Bright early, fades', 'with the choroid. GA'], 'window'), ('Blocking', ['Dark throughout, matches', 'blood or pigment'], 'block'), ('Filling defect', ['Dark: no vessels there.', 'Capillary dropout'], 'fill')]
def ffa(k, late):
    def f(cx, cy, r):
        bg = '#3A3D42' if not late else '#4A4D52'; v = '#D8DBDF' if not late else '#8F9398'; o = R(cx - 90, cy - 60, 180, 120, bg)
        ves = ''.join(P(d, s=v, sw=sw) for d, sw in [(f'M{cx+88},{cy-6} C{cx+50},{cy-52} {cx-20},{cy-52} {cx-90},{cy-40}', 4), (f'M{cx+88},{cy+6} C{cx+50},{cy+52} {cx-20},{cy+52} {cx-90},{cy+40}', 4), (f'M{cx+30},{cy-44} Q{cx+22},{cy-26} {cx+20},{cy-12}', 1.8), (f'M{cx-20},{cy+48} Q{cx-24},{cy+30} {cx-18},{cy+16}', 1.8), (f'M{cx-48},{cy-46} Q{cx-44},{cy-26} {cx-34},{cy-14}', 1.8), (f'M{cx+44},{cy+40} Q{cx+34},{cy+22} {cx+24},{cy+14}', 1.8)])
        s = ''
        if k == 'leak': s = ''.join(C(cx + 12 * math.cos(a), cy + 12 * math.sin(a), 3, '#F4F4F4') for a in [i * .9 for i in range(7)]) if not late else ''.join(EL(cx + 17 * math.cos(a), cy + 17 * math.sin(a), 13, 8, '#FFFFFF', f'opacity=".9" filter="url(#b1)" transform="rotate({math.degrees(a):.0f} {cx+17*math.cos(a):.1f} {cy+17*math.sin(a):.1f})"') for a in [i * math.pi / 3 for i in range(6)]) + C(cx, cy, 30, '#FFFFFF', 'opacity=".25" filter="url(#b7)"')
        if k == 'pool': s = C(cx, cy, 25, '#8D9196' if not late else '#FFFFFF')
        if k == 'stain': s = P(f'M{cx-26},{cy-8} Q{cx-6},{cy-26} {cx+18},{cy-14} Q{cx+32},{cy+4} {cx+12},{cy+18} Q{cx-20},{cy+22} {cx-26},{cy-8}Z', '#5B5F65' if not late else '#E9EAEC')
        if k == 'window': s = P(f'M{cx-30},{cy-4} Q{cx-18},{cy-26} {cx+6},{cy-20} Q{cx+34},{cy-18} {cx+28},{cy+6} Q{cx+10},{cy+26} {cx-16},{cy+18} Z', '#F6F6F6' if not late else '#6D7177')
        if k == 'fill': s = P(f'M{cx-46},{cy-30} Q{cx-6},{cy-34} {cx+10},{cy-14} Q{cx+2},{cy+18} {cx-30},{cy+22} Q{cx-58},{cy+4} {cx-46},{cy-30}Z', '#17191C')
        if k == 'block': return o + ves + P(f'M{cx-38},{cy-26} Q{cx-2},{cy-58} {cx+30},{cy-34} Q{cx+46},{cy-4} {cx+22},{cy+18} Q{cx-24},{cy+24} {cx-38},{cy-26}Z', '#08090A')
        return o + s + (ves if k != 'fill' else ves)
    return f
b = T(196, 18, 'Early (under 30 s)', 16, 700, '#1D4E89') + T(384, 18, 'Late (5–10 min)', 16, 700, '#1D4E89'); y = 28
for i, (n, cp, k) in enumerate(rows):
    b += T(2, y + 30, n, 17, 700, '#1D4E89') + TL(2, y + 54, cp, 15)
    for j, xx in enumerate((196, 384)): b += clip(R(xx, y, 176, 110, '#000', 'rx="8"'), ffa(k, j)(xx + 88, y + 55, 30))
    y += 122
save('ffa-six-patterns', y, b, 'Six fluorescein angiogram patterns, early and late')

# ---------- 6 B-scan ----------
def bs(k):
    def f(x, y, w, h):
        cx, cy, r = x + 128, y + h / 2, 64; rnd = random.Random(9); o = R(x, y, w, h, '#050608')
        fat = [(cx + (r + 6) * math.cos(a), cy + (r + 6) * math.sin(a)) for a in [math.radians(d) for d in range(-72, 73, 6)]]
        o += pline(fat, '#8F9296', 22) + pline([(cx + r * math.cos(a), cy + r * math.sin(a)) for a in [math.radians(d) for d in range(-86, 87, 6)]], '#F2F2F2', 6)
        o += poly([(cx + r - 1, cy - 5), (x + w, cy - 17), (x + w, cy + 17), (cx + r - 1, cy + 5)], '#050608') + P(f'M{x+20},{cy-30} Q{x+40},{cy} {x+20},{cy+30}', s='#B9BBBE', sw=5) + R(x, cy - 34, 12, 68, '#5F6B7A')
        disc = (cx + r - 3, cy); ln = lambda d, sw, c='#F5F5F5': P(d, s=c, sw=sw)
        if k == 'pvd': o += ln(f'M{cx+10},{cy-60} C{cx+40},{cy-34} {cx+34},{cy-6} {cx+42},{cy+6} S{cx+30},{cy+36} {cx+6},{cy+60}', 1.6, '#9EA3A8') + tag(x + 34, y + 20, 'thin, not at disc') + point(x + 96, y + 26, cx + 28, cy - 32)
        if k == 'rd': o += ln(f'M{cx-10},{cy-62} C{cx+6},{cy-30} {cx+14},{cy-30} {cx+30},{cy-16} S{disc[0]-10},{cy-8} {disc[0]},{cy-3}', 4.5) + ln(f'M{cx-10},{cy+62} C{cx+2},{cy+36} {cx+18},{cy+24} {cx+30},{cy+16} S{disc[0]-10},{cy+6} {disc[0]},{cy+3}', 4.5) + tag(x + 262, y + 20, 'held at the disc', 'end') + point(x + 214, y + 26, disc[0] - 2, cy - 7)
        if k == 'cd': o += ln(f'M{cx-24},{cy-58} Q{cx+2},{cy+2} {cx+50},{cy-38}', 5.5) + ln(f'M{cx-24},{cy+58} Q{cx+2},{cy-2} {cx+50},{cy+38}', 5.5) + tag(x + 262, y + 20, 'stops short of disc', 'end') + point(x + 226, y + 26, cx + 50, cy - 34)
        if k == 'vh': o += ''.join(C(cx - 44 + rnd.random() * 96, cy - 42 + rnd.random() * 84, 1 + rnd.random() * 1.6, '#A9ADB2', f'opacity="{.4+rnd.random()*.6:.2f}"') for _ in range(150))
        if k == 'mel': o += P(f'M{cx+34},{cy-54} C{cx+26},{cy-40} {cx+18},{cy-44} {cx-2},{cy-36} C{cx-16},{cy-20} {cx-2},{cy+2} {cx+16},{cy-8} C{cx+32},{cy-12} {cx+40},{cy-18} {cx+56},{cy-26} Z', '#3E4247', '#E8E8E8', 3) + tag(x + 30, y + 20, 'collar-stud shape') + tag(x + 30, y + 146, 'dark inside') + point(x + 80, y + 132, cx + 6, cy - 6)
        if k == 'hae': o += P(f'M{cx+38},{cy-50} Q{cx+14},{cy-34} {cx+22},{cy-20} Q{cx+34},{cy-8} {cx+60},{cy-14} Z', '#D9DBDE', '#FFFFFF', 2.5) + tag(x + 30, y + 146, 'bright all through') + point(x + 96, y + 132, cx + 30, cy - 16)
        if k == 'dd': o += EL(cx + r - 5, cy, 7, 8, '#FFFFFF') + poly([(cx + r + 2, cy - 7), (x + w, cy - 20), (x + w, cy + 20), (cx + r + 2, cy + 7)], '#000') + tag(x + 30, y + 146, 'bright spot + shadow') + point(x + 130, y + 132, cx + r - 12, cy + 7)
        if k == 'normal': o += tag(x + 30, y + 20, 'black, echo-free vitreous') + tag(x + 262, y + 146, 'nerve shadow', 'end') + point(x + 232, y + 132, x + 232, cy + 12) + tag(x + 2, y + 146, 'probe')
        return o
    return f
b, h = grid([('Normal eye', ['Smooth wall; nerve shadow marks', 'the disc'], bs('normal')), ('Posterior vitreous detachment', ['Thin and faint. Swings freely and', 'keeps moving after the eye stops'], bs('pvd')), ('Retinal detachment', ['Bright, folded, tethered at the disc', 'and ora. Moves stiffly'], bs('rd')), ('Choroidal detachment', ['Thick smooth domes that hardly', 'move; "kissing" when large'], bs('cd')),
             ('Vitreous haemorrhage', ['Moving dots. Now look for a tear', 'or detachment behind it'], bs('vh')), ('Choroidal melanoma', ['Low to medium reflectivity, hollow', 'look, vessels inside'], bs('mel')), ('Choroidal haemangioma', ['Smooth dome, high reflectivity', 'throughout'], bs('hae')), ('Optic disc drusen', ['Still bright when the gain is', 'turned right down'], bs('dd'))], 158)
save('bscan-eight-patterns', h, b, 'Eight B-scan ultrasound patterns')
b = ''; w3 = 176
for i, (n, cp, k) in enumerate([('Transverse', ['Probe parallel to the', 'limbus. Sweep to find', 'the lesion and its width'], 't'), ('Longitudinal', ['Marker towards the', 'cornea. Shows disc to', 'ora along one clock hour'], 'l'), ('Axial', ['Through the lens. Easy', 'landmark, poorest image', 'behind a dense lens'], 'a')]):
    x = i * (w3 + 16); cx, cy = x + w3 / 2, 104
    b += T(x + 2, 19, n, 17, 700, '#1D4E89') + R(x, 28, w3, 152, '#F3F7FC', 'rx="8"') + EL(cx, cy, 74, 54, '#FFFFFF', 'stroke="#C9B7A6" stroke-width="2"') + C(cx, cy, 30, '#8A5A34') + C(cx, cy, 12, '#111')
    px, py, pw, ph = {'t': (cx, cy + 44, 50, 16), 'l': (cx, cy + 50, 16, 46), 'a': (cx, cy, 50, 16)}[k]
    b += R(px - pw / 2, py - ph / 2, pw, ph, '#1D4E89', 'rx="5" opacity=".9"') + (C(px + pw / 2 - 7, py, 4, '#FFE27A') if k != 'l' else C(px, py - ph / 2 + 7, 4, '#FFE27A')) + TL(x + 2, 200, cp, 15)
    if k == 't': b += P(f'M{cx-52},{cy+22} Q{cx},{cy+66} {cx+52},{cy+22}', s='#E08A1E', sw=2, extra='stroke-dasharray="5 4"')
b += T(2, 268, 'The scan shows the wall opposite the probe:', 15, 700, '#8A3B12') + T(2, 288, 'probe at 6 gives a picture of 12 o’clock. Dot = marker.', 15, 700, '#8A3B12')
save('bscan-probe-positions', 298, b, 'B-scan probe positions: transverse, longitudinal and axial')

# ---------- 7 cataract ----------
def cat(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; r = 58; rnd = random.Random(3); o = C(cx, cy, r + 14, '#5B3A22')
        retro = k in ('cort', 'psc', 'polar')
        o += C(cx, cy, r, 'url(#glow)' if retro else '#0C0E12')
        if k == 'nuc': o += C(cx, cy, 47, '#3A2F14') + EL(cx, cy, 36, 38, '#B98A2B', 'filter="url(#b3)"') + EL(cx, cy, 24, 26, '#8C5A17', 'filter="url(#b3)"') + tag(x + 8, y + 18, 'yellow to brown centre')
        if k == 'cort':
            for a in [i * .52 + rnd.random() * .3 for i in range(12)]:
                q = 16 + rnd.random() * 20; o += poly([(cx + r * math.cos(a - .12), cy + r * math.sin(a - .12)), (cx + q * math.cos(a), cy + q * math.sin(a)), (cx + r * math.cos(a + .12), cy + r * math.sin(a + .12))], '#3C1A0A')
            o += tag(x + 8, y + 18, 'spokes from the edge')
        if k == 'psc': o += P(f'M{cx-20},{cy-10} Q{cx-6},{cy-24} {cx+12},{cy-16} Q{cx+26},{cy-2} {cx+14},{cy+14} Q{cx-6},{cy+24} {cx-20},{cy+10} Q{cx-28},{cy} {cx-20},{cy-10}Z', '#3C1A0A', extra='opacity=".85"') + ''.join(C(cx - 22 + rnd.random() * 44, cy - 20 + rnd.random() * 40, 2.4, '#5A2A12') for _ in range(26)) + tag(x + 8, y + 18, 'granular central plaque')
        if k == 'polar': o += ''.join(C(cx, cy, q, 'none', 'stroke="#3C1A0A" stroke-width="2.5"') for q in (23, 17)) + C(cx, cy, 11, '#241006') + tag(x + 8, y + 18, 'dense round plaque, rings')
        if k == 'white': o += C(cx, cy, r, '#F2F1EC') + ''.join(L(cx, cy, cx + r * math.cos(a), cy + r * math.sin(a), '#D5D3C9', 2) for a in (.4, 2.5, 4.6)) + tag(x + 8, y + 18, 'no red glow at all')
        if k == 'pxf': o += C(cx, cy, 24, '#8FA0B0', 'opacity=".55"') + C(cx, cy, 51, 'none', 'stroke="#C9D5E0" stroke-width="13" stroke-dasharray="16 4" opacity=".8"') + ''.join(C(cx + 59 * math.cos(a), cy + 59 * math.sin(a), 2.6, '#FFFFFF') for a in [i * .42 for i in range(15)]) + tag(x + 8, y + 18, 'disc, clear ring, frosted rim')
        return o
    return f
b, h = grid([('Nuclear sclerosis', ['Slit beam. Myopic shift; distance', 'worse than near'], cat('nuc')), ('Cortical', ['Retroillumination. Glare; often little', 'loss until the centre is reached'], cat('cort')), ('Posterior subcapsular', ['Retroillumination. Glare and poor', 'reading; young, steroids, diabetes'], cat('psc')), ('Posterior polar', ['Weak or open capsule below: no', 'hydrodissection'], cat('polar')),
             ('White (mature) cataract', ['No fundus view: B-scan, check light', 'projection, stain the capsule'], cat('white')), ('Pseudoexfoliation', ['Look before you miss it: weak zonules,', 'small pupil, raised pressure'], cat('pxf'))], 146)
save('cataract-types', h, b, 'Cataract types at the slit lamp and the warning signs next to them')

# ---------- 8 dry eye staining ----------
def stain(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; r = 56; rnd = random.Random(12); o = R(x, y, w, h, '#0B1638') + EL(cx, cy, 118, 66, '#1E3A8C') + C(cx, cy, r, '#122559', 'stroke="#3557B5" stroke-width="2"') + C(cx, cy, 18, '#070D22')
        def dots(n, ok, col='#9BFF6A'):
            o = ''; c = 0; t = 0
            while c < n and t < 6000:
                t += 1; a, b_ = rnd.uniform(-112, 112), rnd.uniform(-60, 60)
                if (a / 116) ** 2 + (b_ / 63) ** 2 < 1 and ok(a, b_, math.hypot(a, b_)): o += C(cx + a, cy + b_, rnd.uniform(1.2, 2.1), col); c += 1
            return o
        if k == 'inter': o += dots(120, lambda a, b_, q: abs(b_) < 17 and q > 20)
        if k == 'inf': o += dots(110, lambda a, b_, q: q < r - 2 and b_ > 24)
        if k == 'band': o += dots(100, lambda a, b_, q: q < r - 2 and 14 < b_ < 34) + EL(cx, cy + 27, 34, 4, '#9BFF6A', 'opacity=".5" filter="url(#b1)"')
        if k == 'sup': o += dots(120, lambda a, b_, q: b_ < -26)
        if k == 'dif': o += dots(210, lambda a, b_, q: q < r - 2)
        if k == 'fil': o += dots(35, lambda a, b_, q: q < r - 2) + ''.join(P(f'M{cx+a},{cy+b_} q{3*s},{8} {-1*s},{17}', s='#C8FF9E', sw=2.6) + C(cx + a, cy + b_, 3.2, '#C8FF9E') for a, b_, s in [(-30, -14, 1), (-12, 20, -1), (24, -24, 1), (34, 10, -1), (4, -36, 1)])
        return o
    return f
b, h = grid([('Between the lids', ['Aqueous deficiency, Sjögren:', 'conjunctiva stains first'], stain('inter')), ('Lower third', ['Lid margin disease, MGD, drop or', 'ointment pooling'], stain('inf')), ('Horizontal band', ['Incomplete blink or eyes open', 'in sleep. Watch the blink'], stain('band')), ('Upper cornea', ['Superior limbic keratitis, foreign', 'body under the lid, floppy lid'], stain('sup')),
             ('All over', ['Drop toxicity (preservative), viral,', 'severe dry eye'], stain('dif')), ('Filaments', ['Severe aqueous deficiency, ptosis,', 'patching, exposure'], stain('fil'))], 140)
save('dry-eye-staining-patterns', h, b, 'Corneal staining patterns and what each suggests')

# ---------- 9 cornea ----------
def cor(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; rnd = random.Random(5); G = '#8CFF5A'
        blue = k in ('abr', 'track', 'hsv'); o = ''
        if blue: o = R(x, y, w, h, '#0B1638') + EL(cx, cy, 118, 68, '#1E3A8C') + C(cx, cy, 58, '#122559', 'stroke="#3557B5" stroke-width="2"') + C(cx, cy, 20, '#070D22')
        else:
            o = R(x, y, w, h, '#E9C3B4') + EL(cx, cy, 122, 68, '#F3D9D2') + ''.join(P(f'M{cx+118*math.cos(a):.1f},{cy+64*math.sin(a):.1f} Q{cx+88*math.cos(a+.1):.1f},{cy+62*math.sin(a+.1):.1f} {cx+62*math.cos(a):.1f},{cy+60*math.sin(a):.1f}', s='#C5392F', sw=1.7) for a in [i * .21 for i in range(30)]) + C(cx, cy, 58, 'url(#iris)') + C(cx, cy, 20, '#111')
        if k == 'abr': o += P(f'M{cx-20},{cy-26} Q{cx+10},{cy-38} {cx+30},{cy-16} Q{cx+36},{cy+12} {cx+10},{cy+22} Q{cx-18},{cy+18} {cx-20},{cy-26}Z', G, extra='opacity=".95"') + tag(x + 8, y + 18, 'sharp edge')
        if k == 'track': o += ''.join(L(cx + a, cy - 48 + b_, cx + a + c, cy - 6 + b_, G, 2.6) for a, b_, c in [(-16, 0, 2), (-6, 4, -1), (4, -3, 1), (13, 2, 2), (22, 6, -1)]) + tag(x + 8, y + 18, 'vertical lines, upper half')
        if k == 'hsv':
            tr = [((-26, 26), (-6, 4)), ((-6, 4), (16, -22)), ((-6, 4), (-28, -10)), ((4, -8), (28, -2)), ((-16, 15), (-34, 12)), ((16, -22), (6, -38)), ((-16, 15), (-6, 32))]
            o += ''.join(L(cx + a, cy + b_, cx + c, cy + d, G, 4, 'stroke-linecap="round"') for (a, b_), (c, d) in tr) + ''.join(C(cx + a, cy + b_, 5, G) for a, b_ in [(-26, 26), (-28, -10), (28, -2), (-34, 12), (6, -38), (-6, 32)]) + tag(x + 8, y + 18, 'branches with end bulbs')
        hyp = lambda hh: clip(C(cx, cy, 57, '#000'), R(cx - 60, cy + 57 - hh, 120, hh, '#FFF6CF'))
        if k == 'bact': o += hyp(17) + EL(cx + 6, cy - 6, 24, 20, '#FFFDF0', 'filter="url(#b1)"') + EL(cx + 6, cy - 6, 34, 29, '#FFFDF0', 'opacity=".35" filter="url(#b3)"') + T(x + 8, y + 18, 'dense, wet, quick', 14.5, 700, '#7A1D12') + T(x + 264, y + h - 8, 'hypopyon', 14.5, 700, '#7A1D12', 'end')
        if k == 'fung':
            pts = []
            for i in range(44): a = i / 44 * 2 * math.pi; q = (27 if i % 2 else 17) + rnd.random() * 6; pts.append((cx - 4 + q * math.cos(a), cy - 4 + q * math.sin(a)))
            o += hyp(12) + poly(pts, '#F1EEE0', 'filter="url(#b1)"') + ''.join(C(cx + a, cy + b_, 4.2, '#F1EEE0') for a, b_ in [(36, -18), (32, 22), (-40, 12)]) + T(x + 8, y + 18, 'feathery edge, satellites', 14.5, 700, '#7A1D12')
        if k == 'acan': o += C(cx, cy, 34, 'none', 'stroke="#FBF8EA" stroke-width="10" opacity=".9" filter="url(#b1)"') + ''.join(L(cx + 56 * math.cos(a), cy + 56 * math.sin(a), cx + 42 * math.cos(a + .06), cy + 42 * math.sin(a + .06), '#FBF8EA', 2.4) for a in (.5, 2.4, 3.6, 5.6)) + T(x + 8, y + 18, 'ring, inflamed nerves', 14.5, 700, '#7A1D12')
        return o
    return f
b, h = grid([('Simple abrasion', ['Stains; the stroma under it is clear.', 'Any white spot = ulcer'], cor('abr')), ('Lines from under the lid', ['Evert the upper lid: a particle is', 'still there'], cor('track')), ('Herpes simplex dendrite', ['Low sensation. No steroid drops'], cor('hsv')), ('Bacterial ulcer', ['Hours to days, discharge.', 'Contact lens: Pseudomonas'], cor('bact')),
             ('Fungal ulcer', ['Days to weeks, dry raised surface.', 'Plant matter: do a KOH smear'], cor('fung')), ('Acanthamoeba', ['Lens and tap water. Pain far worse', 'than the signs'], cor('acan'))], 146)
save('corneal-abrasion-or-ulcer', h, b, 'Abrasion, dendrite or ulcer: six corneal pictures')

# ---------- 10 disc ----------
def disc(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; o = R(x, y, w, h, '#C2632F'); rx, ry = (44, 50)
        cup = dict(norm=(0, -2, 15, 16), big=(0, 0, 31, 33), notch=(-1, 5, 25, 33), haem=(0, 0, 25, 30), adv=(0, 0, 40, 46), pale=(0, -2, 14, 15))[k]
        if k == 'big': rx, ry = 54, 60
        if k == 'notch': o += P(f'M{cx-14},{cy+48} Q{cx-60},{cy+58} {x},{y+h-2} L{x},{y+h+14} L{cx-30},{y+h+10} Z', '#7E3414', extra='opacity=".7" filter="url(#b1)"')
        if k == 'adv': o += EL(cx, cy, rx + 12, ry + 10, '#E9C79A', 'opacity=".75" filter="url(#b1)"')
        o += EL(cx, cy, rx, ry, '#F1A56B' if k != 'pale' else '#F6EFDD') + EL(cx + cup[0], cy + cup[1], cup[2], cup[3], '#FCEFC9' if k != 'pale' else '#FFFDF3')
        if k == 'notch': o += P(f'M{cx-18},{cy+22} Q{cx-10},{cy+50} {cx+2},{cy+48} L{cx+8},{cy+30} Z', '#FCEFC9')
        e = 0 if k not in ('adv',) else 1
        for sg in (-1, 1):
            if e: o += P(f'M{cx+30},{cy+sg*6} L{cx+34},{cy+sg*30}', s='#8A1F1B', sw=4) + P(f'M{cx+26},{cy+sg*46} Q{cx+20},{cy+sg*62} {cx+6},{cy+sg*84}', s='#8A1F1B', sw=4)
            else: o += P(f'M{cx+6},{cy} Q{cx+12},{cy+sg*36} {cx-4},{cy+sg*84}', s='#8A1F1B', sw=4.4) + P(f'M{cx+9},{cy} Q{cx+20},{cy+sg*34} {cx+12},{cy+sg*84}', s='#C23A30', sw=2.8)
        t = lambda a, b_, s, an='middle': T(a, b_, s, 14.5, 700, '#3B1405', an)
        if k == 'norm': o += t(cx - 12, cy + 38, 'I') + t(cx - 14, cy - 28, 'S') + t(cx + 34, cy + 5, 'N') + t(cx - 32, cy + 5, 'T')
        if k == 'notch': o += tag(x + 8, y + 18, 'notch at 6–7 o’clock', f='#FFFFFF') + tag(x + 8, y + h - 8, 'nerve layer wedge', f='#FFFFFF')
        if k == 'haem': o += P(f'M{cx-30},{cy+30} Q{cx-38},{cy+44} {cx-50},{cy+56}', s='#8E0F12', sw=6) + tag(x + 8, y + 18, 'splinter bleed on the rim', f='#FFFFFF')
        if k == 'adv': o += tag(x + 8, y + 18, 'vessels vanish, then bend', f='#FFFFFF')
        if k == 'pale': o += tag(x + 8, y + 18, 'rim pale but not lost', f='#FFFFFF')
        if k == 'big': o += tag(x + 8, y + 18, 'big disc, even rim', f='#FFFFFF')
        return o
    return f
b, h = grid([('Healthy rim (ISNT)', ['Inferior thickest, then superior,', 'nasal, temporal'], disc('norm')), ('Large healthy cup', ['Measure the disc: over 2.2 mm tall', 'a 0.7 cup can be normal'], disc('big')), ('Early glaucoma', ['Lower rim lost first: upper', 'field defect'], disc('notch')), ('Disc haemorrhage', ['Easy to miss, gone in weeks.', 'Marks a high risk of progression'], disc('haem')),
             ('Advanced cupping', ['Rim gone to the edge, bayonet', 'vessels, atrophy around the disc'], disc('adv')), ('Not glaucoma: pallor', ['Pale beyond the cup, colour loss:', 'image the nerve and chiasm'], disc('pale'))], 156)
save('glaucoma-disc-signs', h, b, 'Optic disc in glaucoma: healthy, suspicious and damaged')

# ---------- 11 AMD ----------
def amd(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; rnd = random.Random(8); o = R(x, y, w, h, '#C4602B') + P(f'M{x+w},{cy-30} C{cx+60},{y+6} {cx-40},{y+4} {x},{y+22}', s='#7E1F1A', sw=9) + P(f'M{x+w},{cy+34} C{cx+60},{y+h-6} {cx-40},{y+h-6} {x},{y+h-20}', s='#7E1F1A', sw=9) + C(cx, cy, 20, '#8F3B17', 'opacity=".5" filter="url(#b3)"')
        def dr(n, r1, r2, soft=False, R0=46): return ''.join(EL(cx + q * math.cos(a), cy + q * math.sin(a) * .8, s, s * .9, '#F7D98A', 'filter="url(#b1)"' if soft else '') for q, a, s in [(rnd.uniform(4, R0), rnd.uniform(0, 6.28), rnd.uniform(r1, r2)) for _ in range(n)])
        if k == 'rule':
            o = R(x, y, w, h, '#FFF7E8') + R(x + 14, y + 22, 200, 9, '#7E1F1A', 'rx="4"') + T(x + 222, y + 32, 'vein', 14.5, 700) + ''.join(EL(x + a, y + 66, s, s, '#E9B94A', 'stroke="#B98516"') for a, s in [(40, 1.8), (128, 3.4), (220, 7)]) + ''.join(T(x + a, y + 96, s, 14.5, 700, '#22303F', 'middle') for a, s in [(40, 'small'), (128, 'medium'), (220, 'large')]) + ''.join(T(x + a, y + 114, s, 13.5, 400, '#33414F', 'middle') for a, s in [(40, 'under 63 µm'), (128, '63 to 124'), (220, '125 and over')])
        if k == 'small': o += dr(9, 1.5, 2)
        if k == 'early': o += dr(16, 2.6, 3.8)
        if k == 'inter': o += dr(17, 5, 8.5, True) + ''.join(EL(cx + a, cy + b_, 4, 3, '#4A2412') for a, b_ in [(-18, 8), (12, -14), (26, 10)])
        if k == 'ga': o += dr(12, 3, 5, True, 62) + P(f'M{cx-34},{cy-8} Q{cx-20},{cy-32} {cx+10},{cy-28} Q{cx+38},{cy-20} {cx+32},{cy+10} Q{cx+16},{cy+30} {cx-12},{cy+24} Q{cx-36},{cy+16} {cx-34},{cy-8}Z', '#F0BE86') + ''.join(P(f'M{cx-26+i*13},{cy+16-i*3} q8,-14 4,-30', s='#C2542B', sw=2.4) for i in range(4))
        if k == 'wet': o += dr(9, 4, 6, True, 64) + EL(cx, cy, 23, 17, '#7D7A55', 'opacity=".9" filter="url(#b1)"') + P(f'M{cx+16},{cy-22} Q{cx+40},{cy-14} {cx+34},{cy+10} Q{cx+26},{cy+28} {cx+4},{cy+24} Q{cx+26},{cy+6} {cx+16},{cy-22}Z', '#6E0D10') + ''.join(C(cx - 50 + a, cy + b_, 2.4, '#FFF0A0') for a, b_ in [(0, 10), (6, 18), (-4, 22), (10, 26), (3, 30), (16, 32)])
        return o
    return f
b, h = grid([('Measure against a vein', ['A vein at the disc edge is about', '125 µm wide: your ruler'], amd('rule')), ('Normal ageing', ['Only small drusen, no pigment', 'change. 5-year risk about 0.5%'], amd('small')), ('Early AMD', ['Medium drusen, no AMD', 'pigment change'], amd('early')), ('Intermediate AMD', ['Large drusen, or pigment change', 'with medium drusen'], amd('inter')),
             ('Late: geographic atrophy', ['Sharp pale patch, choroidal vessels', 'visible through it'], amd('ga')), ('Late: neovascular (wet)', ['Grey lesion, blood, exudate, fluid.', 'Scan the same day'], amd('wet'))], 132)
save('amd-stages', h, b, 'AMD stages by drusen size and pigment (Beckman classification)')

# ---------- 12 DR ----------
def dr_(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; rnd = random.Random(6); o = R(x, y, w, h, '#C9682F'); vein = lambda e='': P(f'M{x-4},{cy+34} C{x+70},{cy+14} {x+170},{cy+40} {x+w+4},{cy+12}', s='#7E1F1A', sw=9, extra=e); art = P(f'M{x-4},{cy-30} C{x+80},{cy-44} {x+180},{cy-14} {x+w+4},{cy-36}', s='#C23A30', sw=5)
        if k == 'ma': o += art + vein() + ''.join(C(cx + a, cy + b_, 2.3, '#8E0F12') for a, b_ in [(-70, 0), (-44, -10), (-12, 6), (14, -8), (40, 4), (62, -10), (80, 8)])
        if k == 'db': o += art + vein() + ''.join(EL(cx + a, cy + b_, s, s * .8, '#7A0C10', 'filter="url(#b1)"') for a, b_, s in [(-80, -6, 6), (-50, 8, 9), (-20, -8, 5), (8, 6, 10), (36, -10, 7), (64, 4, 8), (90, -8, 5)])
        if k == 'he': o += art + vein() + ''.join(EL(cx + 34 * math.cos(a) + rnd.uniform(-4, 4), cy - 2 + 20 * math.sin(a) + rnd.uniform(-3, 3), rnd.uniform(3, 6), rnd.uniform(2, 4), '#FFEFA0') for a in [i * .42 for i in range(15)]) + C(cx, cy - 2, 3, '#8E0F12')
        if k == 'cws': o += art + vein() + ''.join(EL(cx + a, cy + b_, 16, 10, '#FFF7E0', 'opacity=".92" filter="url(#b3)"') for a, b_ in [(-54, -4), (24, 2), (80, -12)])
        if k == 'vb': o += art + ''.join(EL(x + 12 + i * 23, cy + 24 + 6 * math.sin(i * .9), 13, 8.5 if i % 2 else 5, '#7E1F1A') for i in range(12))
        if k == 'irma': o += art + vein() + P(f'M{cx-30},{cy-30} q-10,14 6,18 q16,6 2,16 q-14,8 4,20', s='#B52A24', sw=2.6) + P(f'M{cx+6},{cy-24} q16,8 2,18 q-14,10 6,16 q14,6 4,18', s='#B52A24', sw=2.6)
        if k in ('nvd', 'nve'):
            o += art + vein(); ox, oy = (cx, cy) if k == 'nvd' else (cx + 20, cy + 6)
            if k == 'nvd': o += EL(cx, cy, 34, 38, '#F6CF93') + EL(cx, cy, 13, 14, '#FFF0CE')
            for i in range(11): a = i * .571; o += P(f'M{ox},{oy} q{14*math.cos(a+.6):.1f},{14*math.sin(a+.6):.1f} {25*math.cos(a):.1f},{25*math.sin(a):.1f} q{8*math.cos(a+1.4):.1f},{8*math.sin(a+1.4):.1f} {7*math.cos(a+2.4):.1f},{7*math.sin(a+2.4):.1f}', s='#A3161B', sw=1.5)
            if k == 'nve': o += P(f'M{x+20},{y+h-24} L{x+128},{y+h-24} Q{x+120},{y+h-2} {x+74},{y+h-2} Q{x+28},{y+h-4} {x+20},{y+h-24}Z', '#6E0D10')
        return o
    return f
b, h = grid([('Microaneurysms', ['Smallest red dots. Alone = mild NPDR'], dr_('ma')), ('Dot and blot haemorrhages', ['Deeper, larger, soft edge'], dr_('db')), ('Hard exudates', ['Yellow, sharp, ring round a leak'], dr_('he')), ('Cotton wool spots', ['Fluffy white: nerve fibre infarct'], dr_('cws')),
             ('Venous beading', ['Sausage-like vein: ischaemia'], dr_('vb')), ('IRMA', ['In the retina, does not cross vessels'], dr_('irma')), ('New vessels at the disc', ['Fine loops on the surface: PDR'], dr_('nvd')), ('New vessels elsewhere', ['Cross vessels, bleed in front: PDR'], dr_('nve'))], 118, 1)
save('diabetic-retinopathy-lesions', h, b, 'Eight lesions of diabetic retinopathy')
def q421(k):
    def f(cx, cy, r):
        rnd = random.Random(2); o = fund(cx, cy, r, fov=False) + L(cx - r, cy, cx + r, cy, '#FFFFFF', 1.5) + L(cx, cy - r, cx, cy + r, '#FFFFFF', 1.5); Q = [(1, -1), (-1, -1), (-1, 1), (1, 1)]
        if k == 4:
            for sx, sy in Q: o += ''.join(C(cx + sx * q * math.cos(a), cy + sy * q * math.sin(a), 2.8, '#5C070B') for q, a in [(rnd.uniform(16, r - 8), rnd.uniform(.12, 1.45)) for _ in range(20)])
        if k == 2:
            for sx, sy in Q[:2]: o += ''.join(EL(cx + sx * (18 + i * 6), cy + sy * (24 + i * 4), 5, 3 if i % 2 else 4.8, '#4C0D10') for i in range(6))
        if k == 1: o += P(f'M{cx-46},{cy+18} q-8,10 6,14 q14,4 2,12 q-10,8 6,14 M{cx-26},{cy+22} q12,6 2,14 q-12,8 6,14', s='#5C070B', sw=2.6)
        return o
    return f
b = ''
for i, (n, a, cp) in enumerate([(4, '4 quadrants', ['20 or more', 'haemorrhages in each']), (2, '2 quadrants', ['definite venous', 'beading']), (1, '1 quadrant', ['prominent IRMA'])]):
    x = i * 192; b += T(x + 88, 19, a, 17, 700, '#1D4E89', 'middle') + q421(n)(x + 88, 112, 80) + TL(x + 88, 214, cp, 15.5, a='middle')
save('diabetic-retinopathy-4-2-1', 244, b + T(280, 0, ''), 'The 4-2-1 rule: any one makes it severe NPDR')

# ---------- 13 RD ----------
def rdx(k):
    def f(x, y, w, h):
        cx, cy, r = x + 92, y + h / 2, 68; o = C(cx, cy, r, '#EAF3FB', 'stroke="#B7791F" stroke-width="9"') + C(cx, cy, r - 5, 'none', 'stroke="#B4382E" stroke-width="3"') + P(f'M{cx-64},{cy-26} Q{cx-92},{cy} {cx-64},{cy+26}', '#DCEBFA', '#7C8FA3', 3) + EL(cx - 44, cy, 10, 25, '#F1EBCF', 'stroke="#B9AE80"') + R(cx + r - 3, cy - 8, 20, 16, '#F6D79A')
        ret = '#D9841C'
        if k == 'rrd': o += P(f'M{cx-26},{cy-56} C{cx-2},{cy-20} {cx+10},{cy-44} {cx+26},{cy-22} S{cx+52},{cy-12} {cx+62},{cy-6}', s=ret, sw=5) + P(f'M{cx-26},{cy-56} A62,62 0 0 1 {cx+62},{cy-6} C{cx+52},{cy-12} {cx+40},{cy-10} {cx+26},{cy-22} C{cx+10},{cy-44} {cx-2},{cy-20} {cx-26},{cy-56}', '#9CC8EE') + P(f'M{cx-26},{cy-56} C{cx-2},{cy-20} {cx+10},{cy-44} {cx+26},{cy-22} S{cx+52},{cy-12} {cx+62},{cy-6}', s=ret, sw=5) + C(cx - 9, cy - 36, 7, '#EAF3FB') + P(f'M{cx-22},{cy-22} L{cx-6},{cy-36}', s='#1D4E89', sw=2.5) + point(cx - 24, cy - 18, cx - 8, cy - 37, '#1D4E89') + pline([(cx - 27, cy + 56), (cx + 20, cy + 60), (cx + 50, cy + 38), (cx + 62, cy + 6)], ret, 5)
        if k == 'trd': o += P(f'M{cx+20},{cy-59} Q{cx+14},{cy-26} {cx+26},{cy-14} Q{cx+40},{cy-4} {cx+62},{cy-5} A62,62 0 0 0 {cx+20},{cy-59}', '#9CC8EE') + P(f'M{cx+20},{cy-59} Q{cx+44},{cy-40} {cx+24},{cy-16} Q{cx+50},{cy-20} {cx+62},{cy-5}', '#EAF3FB', ret, 5) + pline([(cx + 24, cy - 16), (cx + 22, cy + 18)], '#7D858E', 5) + P(f'M{cx+20},{cy+59} Q{cx+44},{cy+40} {cx+22},{cy+18} Q{cx+50},{cy+20} {cx+62},{cy+5}', s=ret, sw=5)
        if k == 'ex': o += P(f'M{cx-26},{cy+56} C{cx-20},{cy+12} {cx+40},{cy+8} {cx+62},{cy+6} A62,62 0 0 1 {cx-26},{cy+56}', '#9CC8EE', ret, 5) + EL(cx + 30, cy + 60, 20, 8, '#8E3B2B') + pline([(cx - 27, cy - 56), (cx + 20, cy - 60), (cx + 50, cy - 38), (cx + 62, cy - 6)], ret, 5)
        return o
    return f
b = ''; y = 0
for n, cp, k in [('Rhegmatogenous: a break', ['Corrugated, billowing, moves', 'with the eye. Pigment in the', 'vitreous, low pressure.', 'Find and seal the break.'], 'rrd'), ('Tractional: a pull', ['Smooth, stiff, tented towards', 'the membrane; never reaches', 'the ora. Diabetes, ROP.', 'Release the traction.'], 'trd'), ('Exudative: a leak', ['Smooth dome; fluid shifts when', 'the patient sits or lies down.', 'VKH, scleritis, tumour, CSC.', 'Treat the cause, not the eye wall.'], 'ex')]:
    b += T(2, y + 19, n, 17, 700, '#1D4E89') + R(0, y + 28, W, 156, '#F6F9FC', 'rx="8"') + rdx(k)(18, y + 28, 200, 156) + TL(250, y + 76, cp, 17, lh=24); y += 198
save('retinal-detachment-three-types', y, b, 'Three types of retinal detachment')
def lin(k):
    def f(x, y, w, h):
        cx, cy, r = x + w / 2, y + h / 2, 68; o = ''
        A = lambda q, hr: (cx + q * math.sin(math.radians(hr * 30)), cy - q * math.cos(math.radians(hr * 30)))
        def sector(h1, h2, mid): pts = [A(r, h1 + (h2 - h1) * i / 30) for i in range(31)]; return poly(pts + mid, '#A9C6DD', 'opacity=".95" stroke="#5E89AB" stroke-width="1.5"')
        o += fund(cx, cy, r, ves=False, fov=False)
        if k == 1: o += sector(.1, 5.4, [(cx + 6, cy + 34), (cx - 4, cy - 10)]); br = (1.0,)
        if k == 2: o += sector(-4.6, 4.4, [(cx + 26, cy + 14), (cx, cy + 24), (cx - 26, cy + 12)]); br = (0,)
        if k == 3: o += sector(3.3, 7.6, [(cx - 14, cy + 34), (cx + 8, cy + 8)]); br = (4.1,)
        if k == 4: o += sector(3.9, 8.1, [(cx - 22, cy + 16), (cx, cy + 34), (cx + 22, cy + 16)]) + pline([A(r - 6, .9), A(r - 6, 1.6), A(r - 6, 2.4), A(r - 6, 3.2), A(r - 6, 4)], '#A9C6DD', 9); br = (.9,)
        if k == 1: z = [A(r, .1 + i * .15) for i in range(11)] + [A(r * .62, 1.6 - i * .3) for i in range(6)]; o += poly(z, '#FFE27A', 'opacity=".55"')
        if k == 2: o += poly([A(r, 0), A(r * .6, 1), A(r * .6, -1)], '#FFE27A', 'opacity=".55"')
        o += EL(cx + 1, cy, 8, 9, '#F6D79A')
        for q in br: a = A(r * .83, q); o += C(a[0], a[1], 6, '#A30F14', 'stroke="#fff" stroke-width="1.5"')
        return o
    return f
b, h = grid([('Upper, one side', ['Break within 1½ clock hours of', 'the highest edge (98%)'], lin(1)), ('Total, or crosses 12', ['Break at 12 o’clock or in the', 'yellow triangle (93%)'], lin(2)), ('Lower, shallow', ['The higher side tells you which', 'side the break is on (95%)'], lin(3)), ('Lower, bullous', ['Fluid has tracked down: look for', 'the break above'], lin(4))], 156, 2, '#F3F6F9')
save('lincoff-rules', h, b, 'Lincoff rules: the shape of the detachment points to the break')

# ---------- 14 uveitis ----------
def cells(n, fl):
    def f(x, y, w, h):
        rnd = random.Random(n + 1); cx, cy = x + w / 2, y + h / 2; s = 118; o = R(x, y, w, h, '#07090D') + R(cx - s / 2, cy - s / 2, s, s, '#C9D8EA', f'opacity="{fl}"') + R(cx - s / 2, cy - s / 2, s, s, 'none', 'stroke="#6C8CB0" stroke-width="1.5"'); pts = []; t = 0
        while len(pts) < n and t < 20000:
            t += 1; p = (cx - s / 2 + 5 + rnd.random() * (s - 10), cy - s / 2 + 5 + rnd.random() * (s - 10))
            if all((p[0] - a) ** 2 + (p[1] - b_) ** 2 > 64 for a, b_ in pts): pts.append(p)
        return o + ''.join(C(a, b_, 2.1, '#FFFFFF') for a, b_ in pts) + T(x + w - 6, y + h - 8, '1 mm', 13, 400, '#9FB6CF', 'end')
    return f
def kp(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; rnd = random.Random(3); o = R(x, y, w, h, '#1A130E') + C(cx, cy, 64, '#4A3220') + C(cx, cy, 20, '#0A0A0A')
        inside = lambda a, b_: math.hypot(a, b_) < 60
        if k == 'fine':
            c = 0
            while c < 90:
                a, b_ = rnd.uniform(-46, 46), rnd.uniform(-10, 58)
                if inside(a, b_) and abs(a) < (b_ + 14) * .8: o += C(cx + a, cy + b_, 1.2, '#E8E3DA'); c += 1
        else: o += ''.join(C(cx + a, cy + b_, s, '#E9DDBE', 'stroke="#C6B587"') for a, b_, s in [(-26, 40, 6), (-10, 30, 5), (-8, 48, 6.5), (8, 42, 6), (24, 44, 5), (14, 26, 4.5), (30, 28, 4), (-28, 24, 4.5), (0, 14, 4)])
        return o
    return f
b, h = grid([('0.5+   (1 to 5 cells)', ['3 cells drawn'], cells(3, .04)), ('1+   (6 to 15)', ['10 cells drawn'], cells(10, .07)), ('2+   (16 to 25)', ['20 cells drawn'], cells(20, .12)), ('3+   (26 to 50)', ['38 cells drawn'], cells(38, .19)), ('4+   (more than 50)', ['64 cells drawn'], cells(64, .28)), ('Fine precipitates', ['Lower triangle: HLA-B27, most acute'], kp('fine')), ('Mutton-fat precipitates', ['TB, sarcoid, VKH, herpes, syphilis'], kp('mut'))], 138, 1)
save('uveitis-cells-and-kps', h, b, 'Anterior chamber cell grades (SUN) drawn to number, and two kinds of keratic precipitate')
print(SEEN)
