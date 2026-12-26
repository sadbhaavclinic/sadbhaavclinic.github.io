# Original teaching drawings, third batch: the 19 topics that completed the set (25 Dec 2026).
# Usage: python3 figs2.py <output folder>. It also redraws the 22 drawings in figs.py, whose helpers it uses.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figs import *
BG = '#F3F7FC'; exp = math.exp
def capt(x, y, h, s, f=INK): return tag(x + 8, y + h - 8, s, 'start', f)
def smooth(fn, a, b, n=40): return [(a + (b - a) * i / n, fn(a + (b - a) * i / n)) for i in range(n + 1)]

# ---------- 1. angle closure: front of the eye in section ----------
def acl(k):
    def f(x, y, w, h):
        cx = x + w / 2; ay = y + 78; hw = 104; o = R(x, y, w, h, BG)
        lift = {'open': 0, 'block': 0, 'plat': 0, 'lens': 14, 'syn': 0, 'behind': 26}[k]; ly = ay + 24 - lift
        thick = 34 if k == 'lens' else 26
        if k == 'behind': o += EL(cx, ay + 58, 112, 32, '#CFE6FB', 'stroke="#3B6FA5" stroke-width="1.5"') + ''.join(ptr(cx + a, y + h - 20, cx + a, y + h - 42, '#1D4E89') for a in (-66, 0, 66))
        o += EL(cx, ly, 58 if k != 'lens' else 62, thick, '#FFF3CF', 'stroke="#C9A64A" stroke-width="2"')
        o += P(f'M{cx-hw-24},{ay+20} L{cx-hw},{ay} Q{cx},{ay-112} {cx+hw},{ay} L{cx+hw+24},{ay+20}', s='#7C8FA3', sw=9) + P(f'M{cx-hw},{ay} Q{cx},{ay-112} {cx+hw},{ay}', s='#DCEBFA', sw=6)
        for s in (-1, 1):
            X = lambda q: cx + s * q
            o += C(X(hw - 5), ay - 1, 5, '#9A6B43') + EL(X(hw - 4), ay + 16, 15, 10, '#C98F7A', 'stroke="#8C5A44"')
            d = {'open': f'M{X(hw-6)},{ay+8} Q{X(66)},{ay-2} {X(24)},{ay-2}',
                 'block': f'M{X(hw-6)},{ay+6} Q{X(84)},{ay-32} {X(56)},{ay-26} Q{X(36)},{ay-16} {X(24)},{ay-2}',
                 'plat': f'M{X(hw-6)},{ay+4} Q{X(90)},{ay-22} {X(76)},{ay-16} Q{X(60)},{ay-4} {X(24)},{ay-3}',
                 'lens': f'M{X(hw-6)},{ay+5} Q{X(80)},{ay-24} {X(52)},{ay-24} Q{X(34)},{ay-24} {X(24)},{ay-22}',
                 'syn': f'M{X(hw-8)},{ay-9} Q{X(84)},{ay-24} {X(74)},{ay-16} Q{X(56)},{ay-4} {X(24)},{ay-2}',
                 'behind': f'M{X(hw-6)},{ay+2} Q{X(84)},{ay-30} {X(56)},{ay-34} Q{X(38)},{ay-34} {X(24)},{ay-32}'}[k]
            o += P(d, s='#8A5A34', sw=8)
            if k == 'syn': o += C(X(hw - 10), ay - 9, 6, '#B3261E')
            if k == 'plat': o += EL(X(84), ay + 4, 9, 11, '#C98F7A', 'stroke="#8C5A44"')
            if k == 'block': o += ptr(X(44), ay + 6, X(66), ay - 12, '#1D4E89')
        return o + capt(x, y, h, {'open': 'space at both corners', 'block': 'fluid trapped behind the iris', 'plat': 'root pushed forward', 'lens': 'big lens, no room', 'syn': 'red: iris stuck to the wall', 'behind': 'pushed from behind'}[k])
    return f
b, h = grid([('Open angle', ['Flat iris. The meshwork is free'], acl('open')), ('Pupil block', ['Commonest. Iris bows forward.', 'Laser iridotomy equalises it'], acl('block')),
             ('Plateau iris', ['Deep centre, crowded edge. Still', 'closes after a patent iridotomy'], acl('plat')), ('Lens too big or forward', ['Older, hypermetropic. Removing', 'the lens opens the angle'], acl('lens')),
             ('Stuck (synechiae)', ['Does not open on pressing. Laser', 'will not free it'], acl('syn')), ('Pushed from behind', ['Misdirection, effusion, topiramate.', 'NO pilocarpine: use atropine'], acl('behind'))], 146)
save('angle-closure-six-mechanisms', h, b, 'Six side views: open angle, pupil block, plateau iris, lens, synechiae and pushing from behind')

# ---------- OCT of the macula ----------
def octm(x, y, w, h, inner=None, onl=None, gap=None, ez=None, base=None, flat=False):
    """inner(t), onl(t): thickness in px; gap=(a,b): hole at outer retina; ez=(a,b): missing outer line. t runs -1 to 1."""
    cx = x + w / 2; by = y + (base or h - 26); inner = inner or (lambda t: 40 * (1 - exp(-(t / .24) ** 2))); onl = onl or (lambda t: 24 + 9 * exp(-(t / .16) ** 2))
    X = lambda t: cx + t * (w / 2 + 2); seg = [(-1, 1)] if not gap else [(-1, gap[0]), (gap[1], 1)]; o = ''
    for a, c in seg:
        fr = lambda q0, q1, col: poly([(X(t), by - 5 - onl(t) - inner(t) * q1) for t, _ in smooth(lambda t: 0, a, c)] + [(X(t), by - 5 - onl(t) - inner(t) * q0) for t, _ in smooth(lambda t: 0, c, a)], col)
        o += poly([(X(t), by - 5 - onl(t)) for t, _ in smooth(lambda t: 0, a, c)] + [(X(c), by), (X(a), by)], '#39424E')
        o += fr(0, .14, '#C9D1DA') + fr(.14, .45, '#5B6673') + fr(.45, .86, '#98A3AF') + fr(.86, 1.02, '#EDF1F5')
        o += pline([(X(t), by - 13 - (4 * exp(-(t / .1) ** 2) if not gap and not flat else 0)) for t, _ in smooth(lambda t: 0, a, c) if not (ez and ez[0] < t < ez[1])], '#D5DCE4', 1.6)
    o += R(x, by - 6, w, 7, '#F4F7FA') + R(x, by + 1, w, h, '#55606C', 'opacity=".7"')
    return o, X, by
Y = '#FFE27A'
def mh(k):
    def f(x, y, w, h):
        cx = x + w / 2; o = R(x, y, w, h, '#0D1420'); std = lambda t: 40 * (1 - exp(-(t / .24) ** 2))
        cuff = lambda t: 34 + 16 * exp(-((abs(t) - .26) / .17) ** 2)
        cyst = lambda X, by, pts: ''.join(EL(X(t), by - dy, rx, ry, '#0D1420', 'stroke="#77828F"') for t, dy, rx, ry in pts)
        if k == 'vma': a, X, by = octm(x, y, w, h); o += a + P(f'M{x},{y+18} Q{X(-.45)},{y+22} {X(-.22)},{by-66} M{x+w},{y+18} Q{X(.45)},{y+22} {X(.22)},{by-66}', s='#9FD8FF', sw=2.4)
        if k == 'vmt': a, X, by = octm(x, y, w, h, lambda t: 40 * (1 - .75 * exp(-(t / .12) ** 2)) + 4, lambda t: 24 + 16 * exp(-(t / .16) ** 2)); o += a + cyst(X, by, ((0, 27, 13, 12),)) + P(f'M{x},{y+14} Q{X(-.4)},{y+18} {X(-.05)},{by-56} M{x+w},{y+14} Q{X(.4)},{y+18} {X(.05)},{by-56}', s='#9FD8FF', sw=2.4)
        if k == 'small':
            a, X, by = octm(x, y, w, h, cuff, gap=(-.09, .09)); o += a + cyst(X, by, ((-.2, 40, 9, 6), (.2, 40, 9, 6))) + P(f'M{x},{y+12} Q{X(-.4)},{y+14} {X(-.12)},{by-66} M{x+w},{y+12} Q{X(.4)},{y+14} {X(.12)},{by-66}', s='#9FD8FF', sw=2.4) + L(X(-.09), by - 26, X(.09), by - 26, Y, 2.6)
        if k == 'large':
            a, X, by = octm(x, y, w, h, cuff, gap=(-.24, .24)); o += a + cyst(X, by, ((-.4, 42, 12, 7), (.4, 42, 12, 7), (-.33, 24, 6, 5), (.33, 24, 6, 5))) + point(cx, by - 30, X(-.23), by - 30, Y) + point(cx, by - 30, X(.23), by - 30, Y) + tag(cx, by - 38, 'width', 'middle')
        if k == 'lam': a, X, by = octm(x, y, w, h, lambda t: 40 - 40 * exp(-((t) / .2) ** 4), lambda t: 24 - 6 * exp(-(t / .2) ** 4)); o += a
        if k == 'pseudo': a, X, by = octm(x, y, w, h, lambda t: 50 - 50 * exp(-(t / .13) ** 4), lambda t: 24); o += a + P(f'M{x},{by-83} L{X(-.17)},{by-82} M{X(.17)},{by-82} L{x+w},{by-83}', s='#FF8A73', sw=3.4)
        return o + tag(x + 8, y + h - 6, {'vma': 'pit normal', 'vmt': 'pit pulled up, cyst', 'small': 'gel still pulling', 'large': 'measure the narrowest part', 'lam': 'base still covered', 'pseudo': 'red line: membrane'}[k])
    return f
b, h = grid([('Adhesion (VMA)', ['Gel attached, retina normal. Leave', 'it alone'], mh('vma')), ('Traction (VMT)', ['Pit distorted. Some let go on', 'their own: watch if vision is good'], mh('vmt')),
             ('Small hole with traction', ['Full thickness, 250 µm or less.', 'Best chance of closing'], mh('small')), ('Large hole', ['Over 400 µm. Swollen, lifted edges.', 'Peel; a flap is often added'], mh('large')),
             ('Lamellar hole', ['Undermined edges, outer retina', 'intact. Rarely needs surgery'], mh('lam')), ('Pseudohole', ['Membrane makes a steep pit.', 'No tissue is missing'], mh('pseudo'))], 142)
save('macular-hole-six-oct', h, b, 'Six OCT drawings: adhesion, traction, small and large macular hole, lamellar hole and pseudohole')

def erm(k):
    def f(x, y, w, h):
        cx = x + w / 2; o = R(x, y, w, h, '#0D1420'); rnd = random.Random(4)
        prof = {1: (lambda t: 44 - 32 * exp(-(t / .2) ** 2), None), 2: (lambda t: 48 - 8 * exp(-(t / .2) ** 2), lambda t: 24 + 14 * exp(-(t / .2) ** 2)), 3: (lambda t: 54 + 6 * exp(-(t / .3) ** 2), lambda t: 24 + 4 * exp(-(t / .2) ** 2)), 4: (lambda t: 60 + 9 * exp(-(t / .4) ** 2), lambda t: 24)}[k]
        a, X, by = octm(x, y, w, h, *prof); o += a; top = lambda t: by - 5 - (prof[1] or (lambda t: 24 + 9 * exp(-(t / .16) ** 2)))(t) - prof[0](t)
        if k == 2: o += ''
        if k == 3: o += P(f'M{X(-.5)},{by-47} Q{cx},{by-42} {X(.5)},{by-47}', s=Y, sw=5)
        if k == 4:
            o += ''.join(EL(X(rnd.uniform(-.75, .75)), by - rnd.uniform(32, 78), rnd.uniform(8, 15), rnd.uniform(3, 6), rnd.choice(('#98A3AF', '#5B6673', '#C9D1DA')), 'opacity=".9"') for _ in range(60)) + EL(X(-.2), by - 50, 9, 6, '#0D1420') + EL(X(.28), by - 60, 8, 5, '#0D1420')
        for u, v in (((-1, -.22), (.22, 1)) if k == 1 else ((-1, 1),)): o += pline([(X(t), top(t) - 3 + (2.5 * math.sin(t * 34) if k > 1 else 0)) for t, _ in smooth(lambda t: 0, u, v, 90)], '#FF8A73', 3.2)
        return o + tag(x + 8, y + h - 6, {1: 'pit present', 2: 'no pit, layers clear', 3: 'yellow: inner layers cross the centre', 4: 'layers cannot be traced'}[k])
    return f
b, h = grid([('Stage 1', ['Membrane (red line), pit kept.', 'Vision usually good: watch'], erm(1)), ('Stage 2', ['Pit gone, outer layer stretched up.', 'Review; treat if distortion troubles'], erm(2)),
             ('Stage 3', ['Inner layers run across the fovea.', 'Vision lower: discuss surgery'], erm(3)), ('Stage 4', ['Thick and disorganised. Improves', 'less: say so before surgery'], erm(4))], 142)
save('epiretinal-membrane-four-oct', h, b, 'Four OCT stages of epiretinal membrane')

# ---------- swollen discs ----------
def disc(x, y, w, h, r=36, edge='#F0B27A', blur=0, cup=0, col='#F3C98E', bg='#C4602B', ves=1, seed=2, hide=0, nv=1.0, vc='#7E1F1A'):
    cx, cy = x + w / 2, y + h / 2 - 4; o = R(x, y, w, h, bg)
    if blur: o += C(cx, cy, r + blur, edge, 'opacity=".8" filter="url(#b7)"')
    o += C(cx, cy, r, col, 'filter="url(#b3)"' if blur else 'stroke="#E9B877" stroke-width="1.5"')
    if cup: o += C(cx, cy, cup, '#FFF6DF')
    if ves:
        for sg in (-1, 1):
            for s, a, wd, c in ((-1, 1.2, 5, vc), (-1, .8, 3.2, '#B8322A'), (1, 1.15, 4.4, vc), (1, .75, 3, '#B8322A')):
                p = [(cx + s * (2.5 + a * 13 * q ** 2), cy + sg * q * 24) for q in [i * .12 for i in range(27)]]
                keep = p if not hide else [(px, py) for px, py in p if math.hypot(px - cx, py - cy) > r + hide]
                o += pline(keep, c, wd * nv)
    return o, cx, cy
def fl(cx, cy, r0, r1, n, a0=0, a1=6.283, seed=3): return flames(cx, cy, r0, r1, a0, a1, n, seed)
def sd(k):
    def f(x, y, w, h):
        if k == 'on': o, cx, cy = disc(x, y, w, h, blur=12, col='#F2B482', edge='#EDA36C')
        if k == 'retro': o, cx, cy = disc(x, y, w, h, cup=13, col='#F3BC85')
        if k == 'naion': o, cx, cy = disc(x, y, w, h, blur=12, col='#F0A878', edge='#E89A66'); o += P(f'M{cx-37},{cy+4} A37,37 0 0 0 {cx+37},{cy+4} Z', '#F8E6C6', extra='filter="url(#b3)"') + fl(cx, cy, 32, 46, 8, 3.5, 5.9)
        if k == 'aaion': o, cx, cy = disc(x, y, w, h, blur=14, col='#FFFBF0', edge='#F7EBCF'); o += ''.join(EL(cx + a, cy + c, 13, 8, '#FFF9EA', 'filter="url(#b1)"') for a, c in ((-62, -18), (-48, 38), (58, 26)))
        if k == 'pap': o, cx, cy = disc(x, y, w, h, r=42, blur=17, col='#EE9A6A', edge='#E79A66', hide=2, nv=1.25); o += fl(cx, cy, 38, 62, 16) + ''.join(P(f'M{cx-s*0-66-i*6},{cy-26} Q{cx-72-i*6},{cy} {cx-66-i*6},{cy+26}', s='#E7A877', sw=2) for i in range(3) for s in (1,))
        if k == 'drus': o, cx, cy = disc(x, y, w, h, r=38, col='#F0C08A'); o += ''.join(C(cx + a, cy + c, q, '#FFF0BE', 'stroke="#D9B463" stroke-width="1.2"') for a, c, q in ((-26, -14, 9), (-10, -28, 8), (12, -25, 9), (28, -8, 8), (24, 14, 9), (4, 26, 9), (-18, 22, 10), (-32, 6, 7)))
        return o + tag(x + 8, y + h - 7, {'on': 'pink, mild swelling', 'retro': 'disc looks normal', 'naion': 'one part pale, small bleeds', 'aaion': 'chalky white, cotton wool', 'pap': 'both eyes, vessels hidden', 'drus': 'lumpy edge, vessels clear'}[k])
    return f
b, h = grid([('Optic neuritis, front', ['Young, pain on moving the eye,', 'colour lost, bleeds uncommon'], sd('on')), ('Optic neuritis, behind', ['About two in three. RAPD is the only', 'sign. "Patient and doctor see nothing"'], sd('retro')),
             ('NAION', ['Over 50, wakes with it, painless.', 'Small cup in the other eye'], sd('naion')), ('Giant cell arteritis', ['Severe loss, over 60, jaw pain.', 'Steroid now, tests today'], sd('aaion')),
             ('Papilloedema', ['Vision good early, headache.', 'Blood pressure, then scan'], sd('pap')), ('Drusen: not swollen', ['Stays the same for years. Glows on', 'autofluorescence'], sd('drus'))], 142)
save('swollen-disc-six-causes', h, b, 'Six optic discs: optic neuritis, retrobulbar neuritis, NAION, giant cell arteritis, papilloedema and drusen')

# ---------- amblyopia ----------
def specs(a, c, cy, thick=None, col='#33414F', bif=False):
    o = ''.join(R(q - 54, cy - 37, 108, 74, '#CFE6FB', f'rx="22" stroke="{col}" stroke-width="4" fill-opacity=".18"') for q in (a, c)) + P(f'M{a+54},{cy-8} Q{(a+c)/2},{cy-18} {c-54},{cy-8}', s=col, sw=4)
    if thick: o += R(thick - 48, cy - 31, 96, 62, 'none', 'rx="18" stroke="#6FA3D8" stroke-width="6" opacity=".75"')
    if bif: o += ''.join(P(f'M{q-50},{cy+10} H{q+50}', s='#1D4E89', sw=2) for q in (a, c))
    return o
def two(x, y, w, h, A=None, B=None, bg='#F8E3D7'):
    cy = y + h / 2 - 4; a, c = x + 70, x + w - 70; d = dict(w=96, up=26, lo=22, r=25, pup=9, crease=12)
    return R(x, y, w, h, bg) + eye(a, cy, **{**d, 'rx': a, **(A or {})}) + eye(c, cy, **{**d, 'rx': c, **(B or {})}), a, c, cy
def amb(k):
    def f(x, y, w, h):
        if k == 'sq': o, a, c, cy = two(x, y, w, h, dict(dx=14))
        if k == 'an': o, a, c, cy = two(x, y, w, h); o += specs(a, c, cy, a)
        if k == 'dep': o, a, c, cy = two(x, y, w, h, dict(up=9, crease=0), None); o = R(x, y, w, h, '#F8E3D7') + eye(a, cy, w=96, up=9, lo=22, r=25, pup=9, crease=0) + eye(c, cy, w=96, up=26, lo=22, r=25, pup=11, crease=12) + C(c, cy, 11, '#E8ECF0', 'stroke="#9AA6B2"')
        if k == 'pat': o, a, c, cy = two(x, y, w, h); o += P(f'M{c-50},{cy} Q{c-44},{cy-40} {c},{cy-42} Q{c+46},{cy-40} {c+50},{cy} Q{c+42},{cy+40} {c},{cy+42} Q{c-44},{cy+38} {c-50},{cy} Z', '#E3AE8F', '#B77A58', 2) + specs(a, c, cy, a)
        return o + capt(x, y, h, {'sq': 'one eye always turned', 'an': 'one strong lens, eyes look normal', 'dep': 'droopy lid or white pupil', 'pat': 'skin patch under the glasses'}[k])
    return f
b, h = grid([('Squint', ['Always the same eye. An alternating', 'squint seldom causes amblyopia'], amb('sq')), ('Unequal glasses', ['Looks normal, found late. Every child', 'needs drops before refraction'], amb('an')),
             ('Something in the way', ['The worst kind. Clear the view first,', 'within weeks in a baby'], amb('dep')), ('Treatment', ['Glasses all day. Patch the BETTER', 'eye. Check both eyes each visit'], amb('pat'))], 128)
save('amblyopia-three-causes-one-plan', h, b, 'Three causes of amblyopia and patching of the better eye')

# ---------- hyphaema ----------
def hyp2(k):
    def f(x, y, w, h):
        o = front(x, y, w, h, 14); cx, cy = x + w / 2, y + h / 2; r = 51; bl = '#9E1713'
        lev = {1: .24, 2: .43, 3: .72}.get(k)
        if lev: o += clip(C(cx, cy, r, '#000'), R(cx - r, cy + r - 2 * r * lev, 2 * r, 2 * r, bl, 'opacity=".94"')) + L(cx - 78, cy + r - 2 * r * lev, cx + 78, cy + r - 2 * r * lev, '#1D4E89', 1.4, 'stroke-dasharray="4 3"')
        if k == 0: rnd = random.Random(8); o += ''.join(C(cx + rnd.uniform(-34, 34), cy + rnd.uniform(-34, 34), 1.6, '#E0442F') for _ in range(46))
        if k == 4: o += C(cx, cy, r, '#2B0707')
        if k == 5: o += C(cx, cy, r, '#8A6A2B', 'opacity=".9" filter="url(#b1)"') + C(cx, cy, r, 'none', 'stroke="#D9E2EA" stroke-width="5"')
        return o
    return f
b, h = grid([('Micro', ['Floating red cells only. Still a', 'hyphaema: same advice'], hyp2(0)), ('Grade 1', ['Less than one third of the', 'front chamber'], hyp2(1)), ('Grade 2', ['One third to one half'], hyp2(2)), ('Grade 3', ['More than half. Pressure problems', 'are common'], hyp2(3)),
             ('Grade 4: total, black', ['"Eight ball": clotted, no oxygen.', 'High risk. Think of surgery early'], hyp2(4)), ('Blood-stained cornea', ['Too late. Brown disc, clears from', 'the edge over months to years'], hyp2(5))], 138)
save('hyphaema-grades', h, b, 'Hyphaema grades from micro to total, and corneal blood staining')

# ---------- open globe ----------
def glb(k):
    def f(x, y, w, h):
        cx, cy, r = x + w / 2 + 14, y + h / 2 + 1, 50; o = R(x, y, w, h, BG); A = lambda a: (cx + r * cs(a), cy + r * sn(a))
        def arc(a0, a1, col, sw): p = [A(a0 + (a1 - a0) * i / 30) for i in range(31)]; return pline(p, col, sw)
        if k == 'zone':
            for a0, a1, col in ((2.62, 3.66, '#2E7D4F'), (2.05, 2.62, '#D99A1C'), (3.66, 4.23, '#D99A1C'), (-2.05, 2.05, '#B3261E')): o += arc(a0, a1, col, 10)
            o += T(cx - r - 14, cy + 5, 'I', 18, 700, '#2E7D4F', 'end') + T(cx - 52, cy - 47, 'II', 18, 700, '#8A5E08', 'end') + T(cx + r + 12, cy + 5, 'III', 18, 700, '#B3261E') + EL(cx - 32, cy, 9, 20, '#FFF3CF', 'stroke="#C9A64A"')
            return o + capt(x, y, h, 'front to back')
        o += C(cx, cy, r, '#FFF7EC', 'stroke="#C4602B" stroke-width="4"') + arc(2.62, 3.66, '#8FB4D6', 7) + EL(cx - 32, cy, 9, 20, '#FFF3CF', 'stroke="#C9A64A"') + R(cx + r - 1, cy - 7, 20, 14, '#F1A56B')
        gapc = lambda a, col=BG: C(*A(a), 7, col)
        if k == 'rup': px, py = A(-1.95); o += gapc(-1.95) + P(f'M{px-3},{py+8} q-14,-18 4,-26 q18,2 6,24 Z', '#8E2A1E', '#5E1710', 1.5) + ptr(x + 14, cy, cx - r - 8, cy, '#1D4E89') + T(x + 8, cy - 12, 'blunt', 15, 700, '#1D4E89')
        if k == 'pen': o += gapc(3.3) + ptr(x + 12, y + 28, A(3.3)[0] + 14, A(3.3)[1] + 3, '#1D4E89')
        if k == 'perf': o += gapc(3.3) + gapc(.5) + ptr(x + 12, cy - 34, A(.5)[0] + 34, A(.5)[1] + 16, '#1D4E89')
        if k == 'iofb': o += gapc(3.3) + L(x + 12, cy - 34, cx + 20, cy + 22, '#1D4E89', 1.8, 'stroke-dasharray="5 4"') + poly([(cx + 18, cy + 18), (cx + 34, cy + 22), (cx + 28, cy + 34), (cx + 16, cy + 30)], '#33414F')
        if k == 'lam': px, py = A(3.0); o += poly([(px - 7, py - 8), (px + 1, py), (px - 7, py + 8)], BG) + ptr(x + 12, py, px - 10, py, '#1D4E89')
        return o + capt(x, y, h, {'rup': 'bursts inside out', 'pen': 'one wound, way in only', 'perf': 'in and out: two wounds', 'iofb': 'something left inside', 'lam': 'part thickness: closed globe'}[k])
    return f
b, h = grid([('Zones', ['Cornea and limbus; first 5 mm of', 'sclera; further back. III is worst'], glb('zone')), ('Rupture', ['Fist, ball, fall. Breaks where weak:', 'limbus, muscle insertions, old wounds'], glb('rup')),
             ('Penetrating', ['Sharp object. Look for a peaked pupil', 'and iris in the wound'], glb('pen')), ('Foreign body inside', ['Hammer and chisel. CT, never MRI', 'if it may be iron'], glb('iofb')),
             ('Perforating', ['Exit wound at the back often heals', 'by itself; do not force it'], glb('perf')), ('Lamellar cut', ['Not open. Seidel test negative; still', 'check depth all along'], glb('lam'))], 142)
save('open-globe-types-and-zones', h, b, 'Open globe injury: three zones, rupture, penetrating, foreign body, perforating and lamellar wound')

# ---------- orbital fracture, coronal CT style ----------
def obf(k):
    def f(x, y, w, h):
        if k == 'gaze':
            o, a, c, cy = two(x, y, w, h, dict(dy=1, up=22), dict(dy=-15, up=30), '#F8E3D7'); return o + capt(x, y, h, 'looking up: right eye stays')
        cx, cy = x + w / 2, y + 62; o = R(x, y, w, h, '#0D1420') + R(x, y + 116, w, h - 116, '#1A2230'); bone = '#EEF2F6'
        o += EL(cx, cy, 66, 50, '#39424E')
        for a, c, rx, ry in ((0, -38, 15, 5), (0, 38, 15, 5), (-52, 0, 5, 14), (52, 0, 5, 14)):
            if k == 'trap' and c == 38: continue
            if k == 'floor' and c == 38: c = 46
            if k == 'med' and a == -52: a = -60
            o += EL(cx + a, cy + c, rx, ry, '#AEB8C2')
        o += C(cx, cy, 25, '#8B96A2') + C(cx, cy, 8, '#C9D1DA')
        fl0 = P(f'M{cx-42},{cy+42} Q{cx},{cy+58} {cx+42},{cy+42}', s=bone, sw=5)
        side = P(f'M{cx-42},{cy+42} Q{cx-76},{cy+20} {cx-70},{cy-14}', s=bone, sw=4); rest = P(f'M{cx-70},{cy-14} Q{cx-56},{cy-50} {cx},{cy-54} Q{cx+58},{cy-50} {cx+70},{cy-4} Q{cx+72},{cy+26} {cx+42},{cy+42}', s=bone, sw=7)
        if k == 'floor': o += P(f'M{cx-24},{cy+46} Q{cx-20},{cy+76} {cx},{cy+78} Q{cx+22},{cy+74} {cx+22},{cy+46} Z', '#39424E') + EL(cx, cy + 58, 13, 7, '#AEB8C2') + side + rest + P(f'M{cx-42},{cy+42} L{cx-24},{cy+48} M{cx+42},{cy+42} L{cx+24},{cy+48} M{cx-24},{cy+50} l4,20 M{cx+24},{cy+50} l-4,20', s=bone, sw=5)
        if k == 'trap': o += side + rest + fl0 + EL(cx, cy + 60, 7, 9, '#D8DEE5') + P(f'M{cx-6},{cy+36} L{cx},{cy+54} L{cx+6},{cy+36}', '#AEB8C2')
        if k == 'med': o += rest + fl0 + P(f'M{cx-42},{cy+42} Q{cx-62},{cy+32} {cx-68},{cy+18} M{cx-70},{cy-14} L{cx-69},{cy-10}', s=bone, sw=4) + P(f'M{cx-64},{cy-16} Q{cx-92},{cy-10} {cx-88},{cy+4} Q{cx-86},{cy+18} {cx-64},{cy+18}Z', '#39424E') + EL(cx - 72, cy + 2, 6, 14, '#AEB8C2')
        return o + tag(x + 8, y + h - 7, {'floor': 'fat hangs into the sinus', 'trap': 'muscle caught in a thin crack', 'med': 'ethmoid side, air in the orbit'}[k])
    return f
b, h = grid([('Open floor fracture', ['Adult. Wait up to 2 weeks for swelling', 'to settle, then decide'], obf('floor')), ('Trapdoor: a child', ['CT may look almost normal. Free the', 'muscle within 24 to 48 hours'], obf('trap')),
             ('Medial wall', ['Eye may not move out well. No nose', 'blowing: air enters the orbit'], obf('med')), ('The sign that decides', ['Cannot look up, feels sick, slow', 'pulse, white eye: emergency'], obf('gaze'))], 166)
save('orbital-fracture-four-pictures', h, b, 'Orbital floor fracture, trapdoor fracture, medial wall fracture, and an eye that cannot look up')

# ---------- nystagmus traces ----------
def nys(k):
    def f(x, y, w, h):
        o = R(x, y, w, h, BG); my = y + 60; o += L(x + 12, my, x + w - 12, my, '#C6D2DF', 1.2, 'stroke-dasharray="4 4"'); x0 = x + 14; W0 = w - 28; p = []
        def saw(fn, n=5, A=26, up=1):
            q = []
            for i in range(n):
                for j in range(13): t = j / 12; q.append((x0 + (i + t * .86) * W0 / n, my + up * A * (1 - 2 * fn(t))))
                q.append((x0 + (i + 1) * W0 / n, my + up * A))
            return q
        if k == 'pend': p = [(x0 + W0 * i / 160, my + 24 * math.sin(i / 160 * 6.283 * 6)) for i in range(161)]
        if k == 'jerk': p = saw(lambda t: t)
        if k == 'inf': p = saw(lambda t: (exp(3 * t) - 1) / (exp(3) - 1))
        if k == 'lat': p = saw(lambda t: (1 - exp(-3 * t)) / (1 - exp(-3)))
        if k == 'gaze':
            for i, (a, d) in enumerate(((22, 'left'), (0, 'centre'), (22, 'right'))):
                cx = x0 + W0 * (i + .5) / 3; o += T(cx, my + 50, d, 14, 700, '#33414F', 'middle'); q = []
                for j in range(4): q += [(cx - 34 + j * 17, my + (a if i == 0 else -a)), (cx - 34 + j * 17 + 15, my - (a if i == 0 else -a) * .3)]
                o += pline(q, '#1D4E89', 2.8)
            return o
        if k == 'down':
            o += pline([(X, Y_) for X, Y_ in saw(lambda t: t, 5, 24, 1)], '#1D4E89', 2.8)
            return o + ptr(x + w - 24, my - 22, x + w - 24, my + 26, RED) + capt(x, y, h, 'fast phase towards the feet')
        o += pline(p, '#1D4E89', 2.8)
        return o + capt(x, y, h, {'pend': 'same speed both ways', 'jerk': 'straight slow phase', 'inf': 'slow phase speeds up', 'lat': 'slow phase slows down'}[k])
    return f
b, h = grid([('Pendular', ['Poor vision from infancy, or acquired', 'in MS and palatal tremor'], nys('pend')), ('Vestibular jerk', ['Beats one way. Inner ear: less when', 'fixing; does not change direction'], nys('jerk')),
             ('Infantile', ['Horizontal in every gaze, null point,', 'head turn, no moving-world feeling'], nys('inf')), ('Latent (fusion loss)', ['Starts on covering one eye. Goes with', 'early squint. Test with fogging'], nys('lat')),
             ('Gaze-evoked', ['Beats to the side you look. Drugs,', 'alcohol, cerebellum'], nys('gaze')), ('Downbeat', ['Worse looking down and sideways.', 'MRI of the skull base'], nys('down'))], 122)
save('nystagmus-six-traces', h, b, 'Six eye movement traces: pendular, vestibular, infantile, latent, gaze-evoked and downbeat')

# ---------- papilloedema grades ----------
def fri(k):
    def f(x, y, w, h):
        if k == 6: o, cx, cy = disc(x, y, w, h, r=36, col='#F4F1E8', nv=.7); o += ''.join(C(cx + a, cy + c, 1.6, '#FFFDF0') for a, c in ((-54, 4), (-60, 12), (-50, 18), (-64, -4)))
        else:
            o, cx, cy = disc(x, y, w, h, r=34 + k * 2, blur=(0, 0, 8, 12, 15, 20)[k], col='#EFA877' if k < 5 else '#EC9468', edge='#EBA16E', hide=0, nv=1 + k * .06); r = 34 + k * 2
            if k == 1: o += P(f'M{cx+22},{cy-34} A40,40 0 1 0 {cx+22},{cy+34}', s='#F0C79A', sw=9, extra='opacity=".75" filter="url(#b1)"')
            if k == 2: o += C(cx, cy, 44, 'none', 'stroke="#F0C79A" stroke-width="9" opacity=".7" filter="url(#b1)"')
            if k == 3: o += ''.join(EL(cx + a, cy + c, 9, 7, '#EFA877', 'filter="url(#b1)"') for a, c in ((-24, 34), (24, -34))) + fl(cx, cy, 40, 50, 5)
            if k == 4: o += C(cx, cy, 30, '#EFA877', 'filter="url(#b3)" opacity=".95"') + fl(cx, cy, 38, 56, 10)
            if k == 5: o += C(cx, cy, 52, '#EC9468', 'filter="url(#b3)"') + fl(cx, cy, 44, 66, 22) + ''.join(EL(cx + a, cy + c, 10, 6, '#FFF3DA', 'filter="url(#b1)"') for a, c in ((-52, -22), (46, 36)))
        return o + tag(x + 8, y + h - 7, {1: 'gap on the outer side', 2: 'full ring', 3: 'one vessel hidden at the edge', 4: 'vessel hidden on the disc', 5: 'all vessels hidden', 6: 'flat, pale, thin vessels'}[k])
    return f
b, h = grid([('Grade 1', ['C-shaped haze. The outer edge is', 'still sharp'], fri(1)), ('Grade 2', ['Haze all the way round'], fri(2)), ('Grade 3', ['A main vessel disappears as it', 'leaves the disc'], fri(3)), ('Grade 4', ['A main vessel disappears on the', 'disc itself'], fri(4)),
             ('Grade 5', ['Dome-shaped, everything covered'], fri(5)), ('Late: do not be reassured', ['Swelling gone because the nerve', 'fibres are dead. Check the field'], fri(6))], 140)
save('papilloedema-five-grades', h, b, 'Papilloedema grades 1 to 5 and the pale disc that follows')

# ---------- trabeculectomy blebs ----------
def blb(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2 + 34; r = 62; o = R(x, y, w, h, '#F7E9E2') + clip(R(x, y, w, h, '#000'), C(cx, cy, r, 'url(#iris)', 'stroke="#5A3A22" stroke-width="1.5"') + C(cx, cy, 20, '#0B0B0D')) + EL(cx, cy - 53, 5, 3.6, '#0B0B0D')
        ves = lambda n, a0=3.5, a1=5.9, sd=1, c=RED: vessels(cx, cy, r + 3, r + 58, a0, a1, n, c, 1.6, sd)
        dome = lambda rx, ry, col, ex='': EL(cx, cy - 74, rx, ry, col, ex)
        if k == 'good': o += ves(9) + dome(92, 25, '#FBF6F0', 'opacity=".8" stroke="#D9C4B4" stroke-width="1.5"') + ''.join(C(cx + a, cy - 74 + c, 2.4, '#FFFFFF', 'stroke="#C9B8AA" stroke-width=".8"') for a, c in ((-60, 0), (-40, -10), (-22, 4), (0, -12), (20, 6), (44, -8), (62, 2), (-10, 12), (32, 12)))
        if k == 'leak': o = R(x, y, w, h, '#0B1638') + C(cx, cy, r, '#122559', 'stroke="#3557B5" stroke-width="2"') + C(cx, cy, 20, '#070D22') + EL(cx, cy - 74, 74, 16, '#27409A') + P(f'M{cx+22},{cy-72} q10,20 4,46 q-2,22 6,48 l10,0 q-10,-28 -6,-48 q2,-24 -8,-48 Z', '#B9F542', extra='opacity=".95"') + C(cx + 24, cy - 74, 6, '#0B1638'); return o + tag(x + 8, y + 18, 'bright stream: leak')
        if k == 'enc': o += dome(50, 30, '#F3CFC2', 'stroke="#A8382F" stroke-width="2.5"') + clip(EL(cx, cy - 74, 50, 30, '#000'), vessels(cx, cy - 74, 6, 50, 0, 6.28, 16, RED, 1.8))
        if k == 'flat': o += ves(22) + ves(16, sd=5, c='#9E1713') + L(cx - 20, cy - 66, cx + 20, cy - 66, '#8C5A44', 2)
        if k == 'isc': o += ves(8) + dome(44, 22, '#FFFFFF', 'stroke="#AEB8C2" stroke-width="2"') + EL(cx - 12, cy - 81, 11, 6, '#EAF2FA')
        if k == 'inf': o += ves(34) + ves(24, sd=7, c='#9E1713') + dome(46, 24, '#F4E39C', 'stroke="#B3261E" stroke-width="3"') + clip(C(cx, cy, r, '#000'), R(cx - r, cy + 22, 2 * r, 60, '#F6EFC4'))
        return o
    return f
b, h = grid([('Working well', ['Low, wide, pale, tiny cysts.', 'Pressure at target'], blb('good')), ('Leaking', ['Strip of fluorescein, no pressing,', 'then press gently'], blb('leak')),
             ('Flat, red, pressure high', ['Scarring early. Massage, cut a', 'suture, more steroid, 5-FU'], blb('flat')), ('Tense dome (encapsulated)', ['Weeks 2 to 8. Drops first; often', 'settles; needle if not'], blb('enc')),
             ('Thin white cyst', ['Late after mitomycin. Can leak and', 'let bacteria in, years later'], blb('isc')), ('Infected bleb', ['Red eye, white bleb: EMERGENCY.', 'Look for cells and hypopyon'], blb('inf'))], 144)
save('trabeculectomy-six-blebs', h, b, 'Six trabeculectomy blebs: working, leaking, scarring, encapsulated, thin cystic and infected')

# ---------- corneal graft ----------
def grf(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; R0, rg = 60, 42
        if k == 'lam':
            o = R(x, y, w, h, BG) + P(f'M{x+14},{cy+38} Q{cx},{cy-86} {x+w-14},{cy+38}', s='#BFD9F0', sw=20) + P(f'M{x+44},{cy+20} Q{cx-10},{cy-42} {cx+30},{cy-19} Q{cx+48},{cy-4} {cx+50},{cy+16}', s='#D98A2B', sw=5) + ptr(cx - 6, cy + 48, cx + 38, cy + 4, '#8A3B12')
            return o + capt(x, y, h, 'edge hanging down')
        o = R(x, y, w, h, SK) + EL(cx, cy, 124, 68, '#FBF3EE')
        if k in ('rej', 'inf', 'loose'): o += clip(EL(cx, cy, 124, 68, '#000'), vessels(cx, cy, R0 + 2, 124, 0, 6.283, 30))
        o += C(cx, cy, R0, 'url(#iris)', 'stroke="#5A3A22" stroke-width="1.5"') + C(cx, cy, 17, '#0B0B0D') + C(cx, cy, rg, 'none', 'stroke="#E9EEF3" stroke-width="2.6"')
        n = 16
        for i in range(n):
            a = 6.283 * (i + .5) / n
            if k == 'loose' and i == 1: a1 = a; o += P(f'M{cx+(rg-9)*cs(a)},{cy+(rg-9)*sn(a)} q14,-10 {20*cs(a)+4:.1f},{20*sn(a)+6:.1f}', s='#33414F', sw=2.2) + EL(cx + rg * cs(a), cy + rg * sn(a), 11, 8, '#FFFBEA', 'filter="url(#b1)"'); continue
            if k == 'open' and i in (3, 4): continue
            hot = k == 'tight' and i in (3, 4, 11, 12)
            o += L(cx + (rg - 9) * cs(a), cy + (rg - 9) * sn(a), cx + (rg + 9) * cs(a), cy + (rg + 9) * sn(a), Y if hot else '#1E2A36', 3.4 if hot else 1.8)
        if k == 'rej': o += clip(C(cx, cy, rg, '#000'), R(cx - rg, cy - 4, 90, 60, '#E4EAF0', 'opacity=".6"')) + pline([(cx - 40 + i * 4, cy - 4 + 3 * math.sin(i * 1.3)) for i in range(21)], '#FFFFFF', 3.4)
        if k == 'open': o += EL(cx + 3, cy + rg + 2, 20, 9, '#0B0B0D', 'stroke="#8E2A1E" stroke-width="3"') + EL(cx + 3, cy + rg + 6, 11, 5, '#6B3A1E')
        if k == 'tight': o += L(cx, cy - 60, cx, cy + 60, Y, 1.6, 'stroke-dasharray="5 4"')
        return o
    return f
b, h = grid([('Quiet graft', ['Clear, sutures buried, white eye.', 'Check pressure and suture list'], grf('ok')), ('Loose suture', ['Same day: remove it, scrape if white,', 'antibiotic drops, more steroid'], grf('loose')),
             ('Rejection line', ['Line of white cells, cloudy behind it.', 'Hourly steroid drops, start today'], grf('rej')), ('Which suture to cut', ['Steep axis on topography (yellow).', 'One or two at a time, then wait'], grf('tight')),
             ('Wound opens', ['Minor blow or soon after removal,', 'even years later. Shield, theatre'], grf('open')), ('DMEK or DSAEK edge', ['OCT shows the gap. Small: watch.', 'Large or central: new air bubble'], grf('lam'))], 144)
save('corneal-graft-six-findings', h, b, 'Corneal graft: quiet, loose suture, rejection line, tight sutures, wound opening and detached lamellar graft')

# ---------- childhood squint patterns ----------
def csq(k):
    def f(x, y, w, h):
        if k == 'inf': o, a, c, cy = two(x, y, w, h, dict(dx=23), dict(dx=0))
        if k == 'acc0': o, a, c, cy = two(x, y, w, h, dict(dx=15))
        if k == 'acc1': o, a, c, cy = two(x, y, w, h); o += specs(a, c, cy)
        if k == 'near': o, a, c, cy = two(x, y, w, h, dict(dx=16, dy=5), dict(dx=-3, dy=5)); o += specs(a, c, cy, bif=True)
        if k == 'part': o, a, c, cy = two(x, y, w, h, dict(dx=10)); o += specs(a, c, cy)
        if k == 'ixt': o, a, c, cy = two(x, y, w, h, dict(dx=-16))
        return o + capt(x, y, h, {'inf': 'large, constant, before 6 months', 'acc0': 'without glasses', 'acc1': 'same child, with glasses', 'near': 'with glasses, looking at a toy', 'part': 'still turned in full glasses', 'ixt': 'drifts out when tired, in sun'}[k])
    return f
b, h = grid([('Infantile esotropia', ['Low plus. Looks right with the left', 'eye. Surgery'], csq('inf')), ('Accommodative: before', ['Age 2 to 4, long-sighted, comes and', 'goes at first'], csq('acc0')),
             ('Accommodative: after', ['Full plus all day. Do not operate for', 'the part that glasses correct'], csq('acc1')), ('Worse for near', ['Straight far, crossed near: high AC/A.', 'Bifocal is one option'], csq('near')),
             ('Partly accommodative', ['Surgery for what is left with the', 'glasses on'], csq('part')), ('Intermittent exotropia', ['Score control 0 to 5 at every visit;', 'treat for loss of control'], csq('ixt'))], 128)
save('childhood-squint-patterns', h, b, 'Childhood squint: infantile, accommodative before and after glasses, near excess, partly accommodative and intermittent exotropia')

# ---------- ectopia lentis ----------
def ecl(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; pr = 40; o = R(x, y, w, h, SK) + EL(cx, cy, 126, 68, '#FBF3EE') + C(cx, cy, 60, 'url(#iris)', 'stroke="#5A3A22" stroke-width="1.5"')
        px, py = (cx + 16, cy + 12) if k == 'pup' else (cx, cy); pr = 24 if k == 'pup' else 40; o += C(px, py, pr, '#D9602F')
        lx, ly, lr = {'mar': (cx + 16, cy - 24, 46), 'hom': (cx - 14, cy + 26, 46), 'sph': (cx, cy + 3, 33), 'tra': (cx + 4, cy + 22, 46), 'pup': (cx - 14, cy - 18, 42), 'ac': (cx, cy + 6, 40)}[k]
        zon = ''
        if k in ('mar', 'sph'): zon = ''.join(L(lx + lr * cs(a), ly + lr * sn(a), lx + (lr + 26) * cs(a), ly + (lr + 26) * sn(a), '#FFF6D8', 1.3) for a in [(.4 if k == 'mar' else 0) + i * (.16 if k == 'mar' else .33) for i in range(15 if k == 'mar' else 19)])
        len_ = C(lx, ly, lr, '#F0B06A', 'opacity=".8" stroke="#5E2A10" stroke-width="3"')
        if k == 'ac': o += C(cx, cy, 24, '#0B0B0D') + C(lx, ly, lr, '#FFF3CF', 'opacity=".72" stroke="#C9A64A" stroke-width="4"')
        else: o += clip(C(px, py, pr, '#000'), zon + len_)
        if k == 'tra': o += clip(C(px, py, pr, '#000'), P(f'M{cx-30},{cy-30} q18,8 30,-2 q14,-6 22,8 q-4,14 -22,10 q-20,6 -30,-16Z', '#E3EEF8', extra='opacity=".85"'))
        return o
    return f
b, h = grid([('Marfan syndrome', ['Up and out, fibres stretched but', 'there. Echo of the aorta'], ecl('mar')), ('Homocystinuria', ['Down and in, fibres gone. Clots:', 'test before any anaesthetic'], ecl('hom')),
             ('Small round lens', ['Weill-Marchesani: short, stiff', 'fingers. Pupil block'], ecl('sph')), ('After injury', ['One eye, gel in the front, shaking', 'iris, angle recession'], ecl('tra')),
             ('Ectopia lentis et pupillae', ['Pupil and lens move opposite ways.', 'Heart usually normal'], ecl('pup')), ('Lens in the front chamber', ['Lie flat, dilate, push back, then', 'constrict. Surgery if it fails'], ecl('ac'))], 142)
save('ectopia-lentis-six', h, b, 'Displaced lens: Marfan, homocystinuria, microspherophakia, injury, ectopia lentis et pupillae and lens in the anterior chamber')

# ---------- aniridia and anterior segment dysgenesis ----------
def asd(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; o = R(x, y, w, h, SK) + EL(cx, cy, 126, 68, '#FBF3EE'); r = 58; ir = 'url(#iris)'; ed = 'stroke="#5A3A22" stroke-width="1.5"'
        if k == 'ani': o += C(cx, cy, r, '#7A4A2A', ed) + C(cx, cy, 53, '#C4552B') + C(cx + 2, cy + 3, 36, 'none', 'stroke="#7E2F14" stroke-width="2.5"') + ''.join(EL(cx + 51 * cs(a), cy + 51 * sn(a), 9, 4, '#D9E0E6', f'opacity=".75" transform="rotate({math.degrees(a):.0f} {cx+51*cs(a):.1f} {cy+51*sn(a):.1f})"') for a in (.1, .5, 2.7, 3.1, 3.5, 5.9))
        if k == 'rie': o += C(cx, cy, r, ir, ed) + C(cx, cy, r - 6, 'none', 'stroke="#FFFFFF" stroke-width="3"') + EL(cx - 22, cy + 10, 10, 17, '#0B0B0D') + P(f'M{cx+20},{cy-28} q16,8 10,24 q-12,2 -14,-10 Z', '#0B0B0D') + ''.join(L(cx + 40 * cs(a), cy + 40 * sn(a), cx + 52 * cs(a), cy + 52 * sn(a), '#C08A5C', 4) for a in (-.9, -.5, .3, .8, 2.3, 2.8, 3.6))
        if k == 'pet': o += C(cx, cy, r, ir, ed) + C(cx, cy, 18, '#0B0B0D') + C(cx, cy, 33, '#EEF2F5', 'opacity=".93" filter="url(#b3)"') + ''.join(P(f'M{cx+38*cs(a)},{cy+38*sn(a)} L{cx+24*cs(a+.1)},{cy+24*sn(a+.1)}', s='#C08A5C', sw=4) for a in (.4, 1.2, 2.4, 3.3, 4.5))
        if k == 'col': o += C(cx, cy, r, ir, ed) + P(f'M{cx-17},{cy-6} A18,18 0 1 1 {cx+17},{cy-6} L{cx+9},{cy+55} Q{cx},{cy+59} {cx-9},{cy+55} Z', '#0B0B0D')
        if k == 'ice': o += C(cx, cy, r, ir, ed) + EL(cx + 32, cy - 6, 11, 15, '#0B0B0D') + P(f'M{cx-34},{cy-18} q18,-6 24,10 q-4,22 -18,20 q-14,-14 -6,-30Z', '#0B0B0D') + P(f'M{cx-4},{cy+28} q14,2 12,14 q-12,4 -16,-4Z', '#0B0B0D')
        if k == 'emb': o += C(cx, cy, r, ir, ed) + C(cx, cy, 18, '#0B0B0D') + P(f'M{cx+44},{cy-28} A52,52 0 0 1 {cx+44},{cy+28} M{cx-44},{cy-28} A52,52 0 0 0 {cx-44},{cy+28}', s='#FFFFFF', sw=3.4)
        return o + ''
    return f
b, h = grid([('Aniridia', ['Whole lens edge visible, cloudy limbus.', 'Kidney scans if WT1 is missing'], asd('ani')), ('Coloboma', ['Keyhole, lower and inner. Look at the', 'fundus for the rest of it'], asd('col')),
             ('Posterior embryotoxon', ['White line inside the limbus. Often', 'normal by itself'], asd('emb')), ('Axenfeld-Rieger', ['Strands, pulled pupil, holes. Teeth,', 'navel, heart. Half get glaucoma'], asd('rie')),
             ('Peters anomaly', ['Central white cornea from birth. Look', 'behind it; examine the body'], asd('pet')), ('ICE syndrome: not congenital', ['ONE eye, young adult, no family', 'history, "beaten metal" endothelium'], asd('ice'))], 142)
save('aniridia-and-look-alikes', h, b, 'Aniridia, coloboma, posterior embryotoxon, Axenfeld-Rieger, Peters anomaly and ICE syndrome')

# ---------- persistent fetal vasculature ----------
def pfv(k):
    def f(x, y, w, h):
        cx, cy, r = x + w / 2, y + h / 2 - 2, 56
        if k == 'front': return front(x, y, w, h, 0, r=50, pupil=36) + C(cx, cy, 25, '#F2EEE4', 'filter="url(#b1)"') + vessels(cx, cy, 3, 23, 0, 6.28, 9, RED, 1.6) + ''.join(P(f'M{cx+23*cs(a):.1f},{cy+23*sn(a):.1f} L{cx+37*cs(a):.1f},{cy+37*sn(a):.1f}', s='#6B3A1E', sw=5) for a in [i * .52 for i in range(12)])
        o = R(x, y, w, h, BG) + C(cx, cy, r, '#FFF7EC', 'stroke="#C4602B" stroke-width="5"') + P(f'M{cx-r+8},{cy-28} Q{cx-r-14},{cy} {cx-r+8},{cy+28}', '#DCEBFA', '#7C8FA3', 2) + R(cx + r - 2, cy - 7, 22, 14, '#F1A56B') + EL(cx - 34, cy, 10, 22, '#FFF3CF', 'stroke="#C9A64A" stroke-width="2"')
        if k == 'ant': o += P(f'M{cx-24},{cy-22} Q{cx-14},{cy} {cx-24},{cy+22}', s='#E9E2D0', sw=8) + P(f'M{cx-20},{cy} Q{cx},{cy+6} {cx+14},{cy+2}', s=RED, sw=4)
        if k == 'post': o += poly([(cx + r - 3, cy - 12), (cx - 4, cy - 3), (cx - 22, cy - 7), (cx - 22, cy + 7), (cx - 4, cy + 4), (cx + r - 3, cy + 12)], '#E9D9B8', 'stroke="#B08B45" stroke-width="1.5"') + P(f'M{cx+r-4},{cy} L{cx-20},{cy}', s=RED, sw=3)
        if k == 'mit': o += C(cx - 23, cy + 6, 4.5, '#33414F') + P(f'M{cx+r-3},{cy} q-12,-5 -18,2', s='#8A7A5C', sw=3)
        return o + capt(x, y, h, {'ant': 'plaque behind the lens', 'post': 'stalk and fold from the disc', 'mit': 'tiny leftovers only'}[k])
    return f
b, h = grid([('From the front', ['Small eye, white pupil, ciliary', 'processes pulled inwards'], pfv('front')), ('Front type', ['Fair chance if operated early and', 'the retina is normal'], pfv('ant')),
             ('Back type', ['Vision usually poor whatever is', 'done. Ultrasound shows the stalk'], pfv('post')), ('Harmless remnants', ['Mittendorf dot, Bergmeister papilla.', 'No treatment'], pfv('mit'))], 140)
save('persistent-fetal-vasculature-four', h, b, 'Persistent fetal vasculature: front view, anterior type, posterior type and harmless remnants')

# ---------- albinism and foveal hypoplasia ----------
def alb(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2
        if k == 'iris':
            rnd = random.Random(6); o = R(x, y, w, h, '#1A1210') + C(cx, cy, 58, '#B45532') + C(cx, cy, 58, '#6E88A6', 'opacity=".38"') + ''.join(L(cx + 22 * cs(a), cy + 22 * sn(a), cx + 56 * cs(a + .05), cy + 56 * sn(a + .05), '#E9824C', 2.4, 'opacity=".75"') for a in [i * .21 for i in range(30)]) + C(cx, cy, 40, 'none', 'stroke="#8A2F18" stroke-width="2"') + C(cx, cy, 19, '#F06A3A')
            return o + tag(x + 8, y + 18, 'light shines through')
        if k == 'fun':
            o, dx, dy = disc(x, y, w, h, r=20, bg='#EFA270', col='#F9DDAE', nv=.8); return clip(R(x, y, w, h, '#000'), R(x, y, w, h, '#EFA270') + ''.join(P(f'M{x-10},{y+12+i*19} q50,-16 100,4 t100,-4 t100,6', s='#D9733F', sw=5, extra='opacity=".6"') for i in range(8)) + ''.join(P(f'M{x+w-64},{cy} Q{x+w-90},{cy+s*62} {x-4},{cy+s*44}', s='#9E1713', sw=4) for s in (-1, 1)) + C(x + w - 64, cy, 17, '#F9DDAE')) + tag(x + 8, y + h - 8, 'choroid vessels show')
        if k == 'chi':
            o = R(x, y, w, h, BG)
            for s, c1 in ((-1, '#1D4E89'), (1, '#B3261E')):
                X0 = cx + s * 62; o += C(X0, y + 26, 17, '#FFF7EC', f'stroke="{c1}" stroke-width="3"')
                o += P(f'M{X0-s*5},{y+44} Q{X0-s*12},{y+66} {cx},{y+74} Q{cx-s*48},{y+88} {cx-s*62},{y+118}', s=c1, sw=7) + P(f'M{X0+s*6},{y+44} Q{X0+s*2},{y+74} {X0+s*10},{y+118}', s=c1, sw=1.8)
            return o + T(cx, y + h - 6, 'most fibres cross', 14.5, 700, INK, 'middle')
        inn = {'n': None, 'g1': lambda t: 40 - 26 * exp(-(t / .24) ** 2), 'g4': lambda t: 42}[k]; on = {'n': None, 'g1': None, 'g4': lambda t: 22}[k]
        a, X, by = octm(x, y, w, h, inn, on, flat=k == 'g4'); return R(x, y, w, h, '#0D1420') + a + tag(x + 8, y + h - 6, {'n': 'deep pit, tall outer layer', 'g1': 'shallow pit, inner layers stay', 'g4': 'no pit, flat outer layer'}[k])
    return f
b, h = grid([('Iris glow', ['Dark room, thin slit through the', 'pupil. Do it before dilating'], alb('iris')), ('Pale fundus', ['No foveal ring reflex. Vessels run', 'close to the centre'], alb('fun')),
             ('OCT: normal fovea', ['Compare: inner layers moved aside'], alb('n')), ('OCT: mild (grade 1)', ['Vision can be near normal'], alb('g1')),
             ('OCT: severe (grade 4)', ['The grade predicts vision better', 'than the skin or iris does'], alb('g4')), ('Crossed wiring', ['Too many fibres cross. VEP shows it.', 'Explains squint, poor stereopsis'], alb('chi'))], 142)
save('albinism-fovea-six', h, b, 'Albinism: iris glow, pale fundus, normal and abnormal foveal OCT, and misrouted optic nerve fibres')

# ---------- ocular ischaemic syndrome ----------
def ois(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2
        if k == 'neck':
            o = R(x, y, w, h, BG) + P(f'M{cx-10},{y+h} V{y+84} Q{cx-12},{y+60} {cx-40},{y+38} L{cx-52},{y} M{cx+6},{y+84} Q{cx+16},{y+52} {cx+50},{y+34} L{cx+60},{y}', s='#C5392F', sw=24) + EL(cx - 23, y + 60, 10, 14, '#F4E39C', 'stroke="#B08B45" stroke-width="2"') + EL(cx - 31, y + 40, 8, 10, '#F4E39C', 'stroke="#B08B45" stroke-width="2"')
            return o + ptr(x + 58, y + 78, cx - 38, y + 58, '#1D4E89') + T(x + 6, y + 96, 'narrow internal', 14.5, 700, '#1D4E89') + T(x + 6, y + 113, 'carotid', 14.5, 700, '#1D4E89') + T(x + w - 8, y + 90, 'to the face', 14, 400, INK, 'end')
        if k == 'iris':
            o = front(x, y, w, h, 16, r=52, pupil=24); return o + vessels(cx, cy, 25, 36, 0, 6.28, 16, '#E0442F', 2.2, 4) + vessels(cx, cy, 40, 52, .4, 5.8, 10, '#E0442F', 1.8, 9)
        rnd = random.Random(12); bg = R(x, y, w, h, '#0D1420') + C(cx, cy, 104, 'url(#fun)'); o = bg; dx = cx + 34; tort = k == 'crvo'
        for sg in (-1, 1):
            for wd, c, sp, end in ((6.5 if tort else 5, '#7E1F1A', 58, -96), (2 if not tort else 2.6, '#B8322A', 38, -88), (5, '#7E1F1A', 50, 66), (2, '#B8322A', 34, 62)):
                p = [(dx + end * q * 1.05, cy + sg * (sp * (1 - (1 - q) ** 2)) + (4.5 * math.sin(q * 26) if tort and wd > 4 else 0)) for q in [i / 40 for i in range(41)]]
                o += pline(p, c, wd)
        o += C(dx, cy, 15 if not tort else 19, '#F6D79A' if not tort else '#EE9A6A', 'filter="url(#b1)"')
        if k == 'ois':
            for _ in range(26):
                a = rnd.uniform(0, 6.283); q = rnd.uniform(62, 88); X_, Y_ = cx + q * cs(a), cy + q * sn(a)
                if y + 8 < Y_ < y + h - 8: o += C(X_, Y_, rnd.uniform(2.2, 4.2), '#7A0C0C')
            o += ''.join(C(cx + a, cy + s * 58, 3.4, '#7A0C0C') for a in (-66, -48, -20, 10, 40, 62) for s in (-1, 1))
        else: o += flames(dx, cy, 20, 90, 0, 6.283, 70, 5) + ''.join(EL(cx + a, cy + c, 9, 6, '#FFF3DA', 'filter="url(#b1)"') for a, c in ((-10, -38), (4, 40), (64, -24)))
        return clip(R(x, y, w, h, '#000'), o) + tag(x + 8, y + h - 8, {'ois': 'blots half way out', 'crvo': 'flames everywhere, swollen disc'}[k])
    return f
b, h = grid([('Ocular ischaemia', ['Thin arteries, wide straight veins.', 'Disc not swollen. One eye'], ois('ois')), ('Central vein occlusion', ['Wide WINDING veins, bleeds from the', 'disc outwards'], ois('crvo')),
             ('Iris new vessels', ['In about two thirds. The pressure may', 'be low even with a closed angle'], ois('iris')), ('The cause', ['Carotid narrowed by 90% or more.', 'Same week: doppler and stroke team'], ois('neck'))], 144)
save('ocular-ischaemia-or-vein-occlusion', h, b, 'Ocular ischaemic syndrome compared with central retinal vein occlusion, iris new vessels and carotid narrowing')

# ---------- gaze palsies ----------
b = ''; y = 0; S0 = {}
rows = [('Right internuclear ophthalmoplegia (INO)', 'Right eye will not turn in. Left eye turns out and jerks. Both turn in for near.', ('Looking to the left', dict(dx=2), dict(dx=22)), ('Looking to the right', dict(dx=-22), dict(dx=-20))),
        ('One-and-a-half syndrome, right side', 'Right gaze lost, plus right INO. One movement is left: the left eye turns out.', ('Looking to the right', {}, {}), ('Looking to the left', dict(dx=1), dict(dx=22))),
        ('Parinaud syndrome (back of the midbrain)', 'Cannot look up; eyes jerk inwards on trying. Wide lids. Large pupils react to near only.', ('Asked to look up', dict(dx=6, dy=0, up=33, pup=12), dict(dx=-6, dy=0, up=33, pup=12)), ('Looking down', dict(dy=13, up=16, pup=12), dict(dy=13, up=16, pup=12))),
        ('Skew deviation', 'One eye higher, no muscle fits. Often less when lying flat. With vertigo: brainstem stroke.', ('Sitting up', dict(dy=-8, up=28), dict(dy=4)), ('Lying flat', dict(dy=-2), dict(dy=0)))]
for nm, sub, a, c in rows:
    b += T(2, y + 19, nm, 17.5, 700, '#1D4E89') + T(2, y + 40, sub, 13.6, 400) + pair(0, y + 68, 272, a[1], a[2], a[0]) + pair(288, y + 68, 272, c[1], c[2], c[0]); y += 176
b += T(2, y + 8, 'You are facing the patient: their right eye is on your left.', 15, 700, '#8A3B12')
save('gaze-palsies-four', y + 18, b, 'INO, one-and-a-half syndrome, Parinaud syndrome and skew deviation')
