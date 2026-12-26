# Drawing helpers shared by the second set of teaching drawings (copied from essentials/figs.py, 25 Dec 2026).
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
