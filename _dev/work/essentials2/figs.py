# Original teaching drawings, second set: everyday topics that were missing or had no picture (25 Dec 2026).
# Usage: python3 figs.py <output folder>      writes one .svg per figure. No outside images are used.
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from figlib import *
SK, SK2 = '#EBC5AE', '#C99478'; RED = '#C5392F'; INK = '#3B1405'
cs, sn = math.cos, math.sin
def lab(x, y, s, a='start', f=INK): return tag(x, y, s, a, f)
def ptr(x1, y1, x2, y2, f=INK): return point(x1, y1, x2, y2, f)
def vessels(cx, cy, r0, r1, a0, a1, n, col=RED, sw=1.8, seed=1):
    rnd = random.Random(seed); o = ''
    for i in range(n):
        a = a0 + (a1 - a0) * (i + .5) / n + rnd.uniform(-.04, .04); m = (r0 + r1) / 2; k = rnd.uniform(-.09, .09)
        o += P(f'M{cx+r1*cs(a):.1f},{cy+r1*sn(a):.1f} Q{cx+m*cs(a+k):.1f},{cy+m*sn(a+k):.1f} {cx+r0*cs(a):.1f},{cy+r0*sn(a):.1f}', s=col, sw=sw)
    return o
def front(x, y, w, h, red=0, col=RED, r=52, pupil=18, blue=False, white='#FBF3EE'):
    """whole eye seen from the front, filling the panel"""
    cx, cy = x + w / 2, y + h / 2
    if blue: return R(x, y, w, h, '#0B1638') + EL(cx, cy, 118, 64, '#1E3A8C') + C(cx, cy, r, '#122559', 'stroke="#3557B5" stroke-width="2"') + C(cx, cy, pupil, '#070D22')
    o = R(x, y, w, h, SK) + EL(cx, cy, 122, 65, white)
    if red: o += clip(EL(cx, cy, 122, 65, '#000'), vessels(cx, cy, r + 2, 122, 0, 6.283, red, col))
    return o + C(cx, cy, r, 'url(#iris)', 'stroke="#5A3A22" stroke-width="1.5"') + C(cx, cy, pupil, '#0B0B0D') + EL(cx - 9, cy - 10, 4, 3, '#FFFFFF')

# ---------- lid margin, seen close: eye above, margin across, lashes below ----------
def margin(x, y, w, h, lash=1, gap=(), pore='#F0DDB0', skin=SK, edge='#E9A695', tilt=0):
    my = y + 56; o = R(x, y, w, h, skin) + P(f'M{x},{y} H{x+w} V{my-16} Q{x+w/2},{my+4} {x},{my-16} Z', '#F8E4DE')
    o += P(f'M{x},{my-16} Q{x+w/2},{my+4} {x+w},{my-16} V{my+8} Q{x+w/2},{my+28} {x},{my+8} Z', edge)
    yy = lambda t: my - 16 + 20 * (1 - ((t - w / 2) / (w / 2)) ** 2) * .5 * 2 * .5
    for i in range(13): t = 12 + i * 20.6; o += C(x + t, yy(t) + 8, 2.6, pore, 'stroke="#B9705E" stroke-width=".8"')
    if lash:
        for i in range(24):
            t = 6 + i * 11.3
            if any(a <= t <= b for a, b in gap): continue
            o += P(f'M{x+t:.1f},{yy(t)+23:.1f} q{(t-w/2)*.05:.1f},{20} {(t-w/2)*.16:.1f},{38}', s='#2A1A12', sw=2.2)
    return o, yy
def lidm(k):
    def f(x, y, w, h):
        rnd = random.Random(3); gap = ((86, 128), (190, 214)) if k == 'staph' else ()
        o, yy = margin(x, y, w, h, gap=gap, pore={'plug': '#F7EFD8', 'paste': '#F7EFD8'}.get(k, '#F0DDB0'), edge='#DD7F70' if k in ('plug', 'paste', 'staph') else '#E9A695')
        base = [6 + i * 11.3 for i in range(24)]
        if k == 'ok': o += ptr(x + 60, y + 20, x + 75, yy(75) + 4) + lab(x + 8, y + 16, 'clear oil at each opening')
        if k == 'staph':
            for t in base:
                if not any(a <= t <= b for a, b in gap): o += poly([(x + t - 5, yy(t) + 27), (x + t + 5, yy(t) + 25), (x + t + 3, yy(t) + 32), (x + t - 3, yy(t) + 33)], '#E8D9A0', 'stroke="#B59B4A" stroke-width=".8"')
            o += lab(x + 107, y + h - 8, 'lashes missing', 'middle') + ptr(x + 107, y + h - 22, x + 107, yy(107) + 34)
        if k == 'seb': o += ''.join(EL(x + t + rnd.uniform(-3, 3), yy(t) + 30 + rnd.uniform(-3, 16), 5, 3, '#F5E3A6', 'opacity=".9"') for t in base for _ in (0, 1))
        if k == 'demo': o += ''.join(R(x + t - 3.2, yy(t) + 22, 6.4, 12, '#F4F1E6', 'rx="3" stroke="#A9A48F" stroke-width=".8" opacity=".93"') for t in base)
        if k == 'plug':
            for i in range(13): t = 12 + i * 20.6; o += C(x + t, yy(t) + 7, 4, '#FBF3DA', 'stroke="#B98F5A"')
            o += vessels(x + w / 2, y - 330, 392, 412, 1.25, 1.9, 22, '#B3261E', 1.5)
        if k == 'paste':
            for i in range(13): t = 12 + i * 20.6; o += P(f'M{x+t},{yy(t)+7} q4,-7 -1,-12 q-5,-4 1,-10', s='#F9EFC4', sw=4.2)
            o += lab(x + 8, y + h - 8, 'press the lid: this is the test')
        return o
    return f
b, h = grid([('Healthy margin', ['Pores open, oil like water,', 'lash bases clean'], lidm('ok')), ('Staphylococcal', ['Hard crusts at the lash base,', 'lost or white lashes, sore edge'], lidm('staph')),
             ('Seborrhoeic', ['Soft greasy flakes; dandruff on', 'scalp and brows. Lashes stay'], lidm('seb')), ('Demodex', ['Clear sleeves round the lash base.', 'Look down to see the upper lid'], lidm('demo')),
             ('Plugged meibomian glands', ['Capped pores, fine vessels', 'crossing the margin'], lidm('plug')), ('Toothpaste oil', ['Thick oil on pressing: advanced', 'gland disease; think of rosacea'], lidm('paste'))], 138)
save('lid-margin-six-pictures', h, b, 'Six pictures of the lid margin in blepharitis and meibomian gland disease')

# ---------- conjunctivitis ----------
def conj(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; rnd = random.Random(11)
        if k in ('foll', 'pap', 'giant', 'memb'):
            o = R(x, y, w, h, SK) + P(f'M{x+10},{y+h-22} Q{x+12},{y+16} {cx},{y+14} Q{x+w-12},{y+16} {x+w-10},{y+h-22} Q{cx},{y+h-2} {x+10},{y+h-22}Z', '#E58F83' if k != 'foll' else '#EDA79B'); ins = lambda a, c: ((a - cx) / 118) ** 2 + ((c - cy - 4) / 50) ** 2 < 1
            if k == 'foll':
                for i in range(26):
                    a, c = cx - 104 + (i % 9) * 26 + (13 if (i // 9) % 2 else 0), cy - 26 + (i // 9) * 27
                    if ins(a, c): o += C(a, c, 10.5, '#F9DAD0', 'stroke="#C5392F" stroke-width="1.8"') + EL(a - 3, c - 3, 3, 2, '#FFFFFF')
            if k == 'pap':
                for i in range(130):
                    a, c = cx - 112 + (i % 17) * 14 + (7 if (i // 17) % 2 else 0), cy - 40 + (i // 17) * 12.5
                    if ins(a, c): o += C(a, c, 5.6, '#D65A50') + C(a, c, 1.7, '#8E1410')
            if k == 'giant':
                for i in range(24):
                    a, c = cx - 102 + (i % 6) * 41 + (20 if (i // 6) % 2 else 0), cy - 30 + (i // 6) * 25
                    if ins(a, c): o += R(a - 18, c - 11, 36, 22, '#EFB1A6', 'rx="7" stroke="#A8382F" stroke-width="1.8"')
                o += ''.join(P(f'M{cx-60+i*50},{cy-20+i*11} q14,10 32,4', s='#F6F1DC', sw=3.5) for i in range(3))
            if k == 'memb': o += P(f'M{cx-84},{cy-8} Q{cx-30},{cy-30} {cx+30},{cy-12} Q{cx+86},{cy-14} {cx+76},{cy+16} Q{cx+10},{cy+34} {cx-60},{cy+22} Z', '#F4E9C6', '#C9B47E', 2) + ''.join(C(cx + a, cy + c, 3, '#9E1713') for a, c in ((-92, -6), (-40, -31), (60, -20), (88, 12), (0, 38)))
            return o
        o = front(x, y, w, h, 38 if k == 'pus' else 26)
        if k == 'pus': o += P(f'M{cx-112},{cy+22} Q{cx-50},{cy+44} {cx},{cy+48} Q{cx+60},{cy+46} {cx+108},{cy+24} Q{cx+60},{cy+66} {cx},{cy+66} Q{cx-70},{cy+66} {cx-112},{cy+22}Z', '#EAD983', '#C2AC48', 1.5) + P(f'M{cx+112},{cy+14} q14,10 6,34', s='#EAD983', sw=9)
        if k == 'sei': o += ''.join(EL(cx + q * cs(a), cy + q * sn(a), 5, 4.4, '#EDEFF2', 'opacity=".92" filter="url(#b1)"') for q, a in [(8, .3), (20, 1.4), (22, 2.6), (24, 4), (27, 5.4), (36, .5), (37, 2), (36, 3.2), (38, 4.7), (12, 4.4)])
        return o
    return f
b, h = grid([('Follicles', ['Pale bumps, vessels round them.', 'Viral, chlamydial, drop toxicity'], conj('foll')), ('Papillae', ['Red bumps, vessel in the centre.', 'Allergic, bacterial, lens wear'], conj('pap')),
             ('Cobblestones, upper lid', ['Vernal or lens-related. Look for', 'a shield ulcer on the cornea'], conj('giant')), ('Copious pus', ['Returns minutes after wiping:', 'gonococcus. Same-day treatment'], conj('pus')),
             ('Pseudomembrane', ['Peels off. Severe adenovirus.', 'Remove it: it scars'], conj('memb')), ('Subepithelial infiltrates', ['Second week onward. Glare and', 'blur; do not stain'], conj('sei'))], 140)
save('conjunctivitis-six-signs', h, b, 'Six signs that separate the types of conjunctivitis')

# ---------- superficial and immune keratitis ----------
def sk(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; o = front(x, y, w, h, 0 if k in ('thy', 'ghost') else 0)
        arcv = lambda a0, a1, n, c=RED, s=1: clip(EL(cx, cy, 122, 65, '#000'), vessels(cx, cy, 53, 118, a0, a1, n, c, 2, s))
        if k == 'marg':
            o += arcv(.1, 1.0, 11) + arcv(2.2, 3.0, 11, s=4)
            for a in (.55, 2.6): o += P(f'M{cx+40*cs(a-.36):.1f},{cy+40*sn(a-.36):.1f} Q{cx+45*cs(a):.1f},{cy+45*sn(a):.1f} {cx+40*cs(a+.36):.1f},{cy+40*sn(a+.36):.1f}', s='#FBF6E6', sw=9)
            o += lab(x + 8, y + 17, 'clear gap to the limbus') + ptr(x + 218, y + 22, cx + 46 * cs(.32), cy + 46 * sn(.32))
        if k == 'phly': o += arcv(-.35, .45, 15) + EL(cx + 50, cy + 2, 9, 8, '#F6E7C2', 'stroke="#B8862F" stroke-width="1.5"') + P(f'M{cx+42},{cy+2} L{cx+16},{cy+1}', s='#F6E7C2', sw=5, extra='opacity=".6"') + lab(x + w - 8, y + 17, 'nodule and leash of vessels', 'end')
        if k == 'thy':
            for q, a in [(6, .5), (17, 2), (20, 3.6), (22, 5.2), (28, .9), (30, 2.8), (31, 4.4)]: o += ''.join(C(cx + q * cs(a) + 3 * cs(z), cy + q * sn(a) + 3 * sn(z), 1.7, '#F3F5F7') for z in (0, 1.25, 2.5, 3.8, 5)) + C(cx + q * cs(a), cy + q * sn(a), 1.8, '#FFFFFF')
            o += lab(x + 8, y + 17, 'the eye is white')
        if k == 'slk': o += arcv(-2.25, -.9, 26) + arcv(-2.2, -.95, 18, '#9E1713', 3) + ''.join(C(cx + a, cy - 47 + abs(a) * .22, 1.8, '#E63BA0') for a in range(-26, 27, 5)) + ''.join(C(cx + a, cy - 55 + abs(a) * .12, 1.8, '#E63BA0') for a in range(-30, 31, 5))
        if k == 'ghost': o += EL(cx, cy, 40, 36, '#E8EAEC', 'opacity=".55" filter="url(#b3)"') + ''.join(P(f'M{cx+51*cs(a):.1f},{cy+51*sn(a):.1f} L{cx+26*cs(a):.1f},{cy+26*sn(a):.1f} M{cx+38*cs(a):.1f},{cy+38*sn(a):.1f} L{cx+27*cs(a+.35):.1f},{cy+27*sn(a+.35):.1f}', s='#FFFFFF', sw=1.6) for a in [i * .7 for i in range(9)])
        if k == 'puk': o += arcv(-.9, .9, 24, '#9E1713') + P(f'M{cx+30},{cy-42} Q{cx+68},{cy} {cx+30},{cy+42} Q{cx+48},{cy} {cx+30},{cy-42}Z', '#E9E2CF', '#8E1410', 2) + lab(x + 8, y + 17, 'no gap, cornea thinning')
        return o
    return f
b, h = grid([('Marginal keratitis', ['Staph lids. Where lid meets limbus:', '2, 4, 8 and 10 o’clock'], sk('marg')), ('Phlycten', ['Child or young adult. Ask about TB', 'as well as the lids'], sk('phly')),
             ('Thygeson', ['Crumb-like grey dots in the', 'epithelium that come and go'], sk('thy')), ('Superior limbic (SLK)', ['Lift the lid, look down. Check', 'the thyroid'], sk('slk')),
             ('Old interstitial keratitis', ['Deep empty "ghost" vessels, haze.', 'Syphilis test'], sk('ghost')), ('Danger: peripheral ulcer', ['PUK: pain, overhanging or melting', 'edge. Look for vasculitis today'], sk('puk'))], 140)
save('superficial-immune-keratitis', h, b, 'Marginal keratitis, phlycten, Thygeson, SLK, interstitial keratitis and peripheral ulcerative keratitis')

# ---------- PVD ----------
def pvd(k):
    def f(x, y, w, h):
        cx, cy, r = x + w / 2, y + h / 2, h / 2 - 8; o = R(x, y, w, h, '#F3F7FC') + C(cx, cy, r, '#FFF7EC', 'stroke="#C4602B" stroke-width="5"') + P(f'M{cx-r+9},{cy-30} Q{cx-r-13},{cy} {cx-r+9},{cy+30}', '#DCEBFA', '#7C8FA3', 2) + EL(cx - r + 17, cy, 7, 19, '#E9E3C8', 'stroke="#B9AE80"') + R(cx + r - 2, cy - 7, 22, 14, '#F1A56B')
        gel = '#BFE0FF'; e = 'stroke="#3B6FA5" stroke-width="2" opacity=".85"'
        if k == 'on': o += C(cx + 4, cy, r - 7, gel, e) + EL(cx - r + 17, cy, 7, 19, '#E9E3C8', 'stroke="#B9AE80"') + T(cx + 6, cy + 5, 'gel', 15, 400, '#23466B', 'middle')
        if k == 'part': o += P(f'M{cx-r+28},{cy-34} Q{cx-6},{cy-r+4} {cx+24},{cy-r+11} Q{cx+16},{cy-10} {cx+r-6},{cy} Q{cx+18},{cy+18} {cx+4},{cy+r-10} Q{cx-30},{cy+r-8} {cx-r+28},{cy+34} Z', gel, '#3B6FA5', 2) + P(f'M{cx+24},{cy-r+3} l10,14 l8,-10', s='#B3261E', sw=3.5) + ptr(x + w - 40, y + 26, cx + 38, cy - r + 13, '#8A3B12') + lab(x + w - 6, y + 20, 'pull', 'end', '#8A3B12')
        if k == 'full': o += P(f'M{cx-r+28},{cy-34} Q{cx-8},{cy-r+6} {cx+10},{cy-r+24} Q{cx+30},{cy} {cx+10},{cy+r-24} Q{cx-8},{cy+r-6} {cx-r+28},{cy+34} Z', gel, '#3B6FA5', 2) + EL(cx + 21, cy, 4, 9, 'none', 'stroke="#5F6B7A" stroke-width="3"') + ptr(x + w - 44, y + h - 22, cx + 27, cy + 6, '#33414F') + lab(x + w - 4, y + h - 8, 'Weiss ring', 'end', '#33414F')
        if k == 'dust': o += P(f'M{cx-r+28},{cy-34} Q{cx-8},{cy-r+6} {cx+10},{cy-r+24} Q{cx+30},{cy} {cx+10},{cy+r-24} Q{cx-8},{cy+r-6} {cx-r+28},{cy+34} Z', gel, '#3B6FA5', 2) + ''.join(C(cx - r + 34 + (i * 37 % 34), cy - 30 + (i * 23 % 60), 1.9, '#6B3410') for i in range(26)) + lab(x + 6, y + h - 8, 'brown dust', 'start', '#6B3410')
        return o
    return f
b, h = grid([('1. Gel attached', ['Youth. The gel fills the eye and', 'touches the retina'], pvd('on')), ('2. Gel pulling away', ['Flashes. Where it sticks, the retina', 'can tear: lattice, vessels'], pvd('part')),
             ('3. Complete PVD', ['A ring floater from the disc.', 'Does not rule out a tear'], pvd('full')), ('4. Pigment in the front gel', ['Shafer sign: find the tear.', 'Look behind the lens first'], pvd('dust'))], 142)
save('pvd-four-steps', h, b, 'Posterior vitreous detachment in four steps, side view of the eye')
def per(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2 + 8; rnd = random.Random(4); o = R(x, y, w, h, '#C9682F')
        o += P(f'M{x},{y} H{x+w} V{y+14} ' + ' '.join(f'Q{x+w-17-i*34},{y+30} {x+w-34-i*34},{y+14}' for i in range(8)) + ' Z', '#5B2E16')
        o += ''.join(P(f'M{x+a},{y+h} Q{x+a+c},{cy} {x+a+c*2},{y+30}', s='#8A1F1B', sw=s) for a, c, s in ((40, -8, 4), (226, 12, 4), (130, 6, 2.5)))
        if k == 'lat': o += EL(cx, cy, 86, 18, '#A54E22', 'opacity=".7"') + ''.join(L(cx + a, cy - 14, cx + a + 14, cy + 14, '#FFF1DC', 2) + L(cx + a + 14, cy - 14, cx + a, cy + 14, '#FFF1DC', 1.4) for a in range(-76, 62, 22)) + ''.join(EL(cx + rnd.uniform(-78, 78), cy + rnd.uniform(-13, 13), 5, 3.4, '#2E1508') for _ in range(12))
        if k == 'hst': o += P(f'M{cx-26},{cy-20} Q{cx},{cy+46} {cx+26},{cy-20} Q{cx},{cy-6} {cx-26},{cy-20}Z', '#8E1410', '#FFF1DC', 2.5) + P(f'M{cx-26},{cy-20} Q{cx},{cy-6} {cx+26},{cy-20} L{cx+8},{cy+8} Q{cx},{cy+12} {cx-8},{cy+8} Z', '#EFC9A6', '#FFF1DC', 1.5) + tag(x + 8, y + h - 8, 'flap still being pulled')
        if k == 'oper': o += C(cx, cy + 6, 14, '#8E1410', 'stroke="#FFF1DC" stroke-width="2"') + EL(cx + 34, cy - 14, 13, 9, '#EFC9A6', 'stroke="#FFF1DC"') + EL(cx + 38, cy - 2, 13, 7, '#7A3413', 'opacity=".45" filter="url(#b1)"') + tag(x + 8, y + h - 8, 'plug floating free')
        if k == 'hole': o += EL(cx, cy, 80, 17, '#A54E22', 'opacity=".7"') + ''.join(C(cx + a, cy + c, q, '#8E1410', 'stroke="#FFF1DC" stroke-width="1.6"') for a, c, q in ((-44, 1, 8), (-6, -3, 6), (36, 2, 9))) + ''.join(EL(cx + rnd.uniform(-74, 74), cy + rnd.uniform(-13, 13), 4, 3, '#2E1508') for _ in range(6)) + tag(x + 8, y + h - 8, 'no flap, no pull')
        if k == 'pave': o += ''.join(EL(cx + a, cy + c, q, q * .85, '#F7E3BE', 'stroke="#3A1C0C" stroke-width="2.4"') + P(f'M{cx+a-q*.6},{cy+c+3} Q{cx+a},{cy+c-5} {cx+a+q*.6},{cy+c+2}', s='#C2542B', sw=2) for a, c, q in ((-78, 4, 13), (-46, -2, 16), (-10, 3, 14), (24, -3, 15), (58, 4, 13), (88, -1, 11)))
        if k == 'wwp': o += P(f'M{x},{y+34} H{x+w} V{cy+20} Q{x+200},{cy-4} {x+150},{cy+26} Q{x+90},{cy+42} {x+50},{cy+14} Q{x+20},{cy+2} {x},{cy+16} Z', '#F0DCC4', extra='opacity=".62"') + ''.join(P(f'M{x+a},{cy} Q{x+a+2},{cy-20} {x+a+4},{y+32}', s='#8A1F1B', sw=2.6) for a in (34, 236))
        return o
    return f
b, h = grid([('Lattice', ['Oval band along the ora, white', 'lines, pigment. 6–10% of people'], per('lat')), ('Horseshoe tear', ['With new symptoms: laser or cryo', 'at once'], per('hst')),
             ('Operculated hole', ['Pull has gone. Usually watch;', 'treat if a vessel still pulls on it'], per('oper')), ('Round holes in lattice', ['Common, often found by chance.', 'Usually watch and warn'], per('hole')),
             ('Paving-stone patches', ['Harmless. Pale squares with', 'choroidal vessels showing'], per('pave')), ('White without pressure', ['Harmless sheen with a sharp edge.', 'Vessels run normally over it'], per('wwp'))], 132)
save('peripheral-retina-six-lesions', h, b, 'Six peripheral retinal lesions: which to treat and which to leave')

# ---------- after cataract surgery ----------
def pc(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; o = front(x, y, w, h, 14 if k in ('fold', 'frag') else 34 if k == 'endo' else 0, blue=(k == 'leak'), pupil=20)
        if k == 'fold': o += C(cx, cy, 51, '#DDE6EE', 'opacity=".5"') + ''.join(P(f'M{cx+a},{cy-44} Q{cx+a+7},{cy-12} {cx+a*.6},{cy+16}', s='#FFFFFF', sw=1.8, extra='opacity=".9"') for a in (-28, -17, -6, 6, 17, 28)) + lab(x + 8, y + 17, 'folds lead from the wound')
        if k == 'leak': o += C(cx + 34, cy - 34, 5, '#0A1230') + P(f'M{cx+34},{cy-34} Q{cx+28},{cy} {cx+32},{cy+52} L{cx+42},{cy+52} Q{cx+38},{cy} {cx+38},{cy-34}Z', '#10204A') + P(f'M{cx+30},{cy-36} Q{cx+22},{cy} {cx+27},{cy+54} M{cx+40},{cy-36} Q{cx+43},{cy} {cx+47},{cy+54}', s='#9BFF6A', sw=5) + tag(x + 8, y + 17, 'dark stream in green dye')
        if k == 'iris': o += P(f'M{cx+14},{cy-16} L{cx+40},{cy-40} L{cx+18},{cy+2} Z', '#0B0B0D') + EL(cx + 42, cy - 41, 11, 7, '#4A2C17', 'stroke="#1E0F06" stroke-width="1.5" transform="rotate(45 %g %g)"' % (cx + 42, cy - 41)) + lab(x + 8, y + 17, 'pupil points at the wound')
        if k == 'frag': o += P(f'M{cx-9},{cy+38} L{cx+6},{cy+34} L{cx+14},{cy+42} L{cx+2},{cy+48} Z', '#F4E3A8', '#A8842F', 1.5) + EL(cx + 3, cy + 34, 26, 16, '#DDE6EE', 'opacity=".55" filter="url(#b3)"') + lab(x + w - 6, y + h - 6, 'chip in the lower angle', 'end')
        if k == 'endo': o += C(cx, cy, 51, '#E9E5D2', 'opacity=".45"') + clip(C(cx, cy, 51, '#000'), R(cx - 52, cy + 33, 104, 20, '#FBF1C6')) + lab(x + 8, y + 17, 'pain, falling vision, level of pus')
        if k == 'pco': o = R(x, y, w, h, '#1A1210') + C(cx, cy, 62, '#5B3A22') + C(cx, cy, 54, 'url(#glow)') + C(cx, cy, 45, 'none', 'stroke="#FFE2C2" stroke-width="2" opacity=".8"') + ''.join(C(cx + q * cs(a), cy + q * sn(a), s, '#B9561F', 'stroke="#FFD3A6" stroke-width="1"') for q, a, s in [(6, 1, 6), (16, 2.4, 7), (17, 4.2, 6), (20, .2, 8), (28, 1.5, 7), (30, 3.3, 8), (32, 5.2, 7), (36, 2.6, 5), (38, .8, 6)]) + tag(x + 8, y + 17, 'pearls in the red glow')
        return o
    return f
b, h = grid([('Corneal folds', ['Day 1, hard lens. Check pressure.', 'Clears in days to weeks'], pc('fold')), ('Wound leak', ['Low pressure, shallow chamber.', 'Do the Seidel test'], pc('leak')),
             ('Iris in the wound', ['Same-day return to theatre'], pc('iris')), ('Retained lens chip', ['Lower corneal oedema that will not', 'clear: do gonioscopy'], pc('frag')),
             ('Endophthalmitis', ['Tap and inject now; do not wait', 'for the morning'], pc('endo')), ('Capsule opacity', ['Months to years. Look at the', 'macula before the YAG'], pc('pco'))], 140)
save('after-cataract-surgery-signs', h, b, 'Six signs to look for after cataract surgery')

# ---------- lacrimal ----------
b = T(2, 19, 'Where is the swelling? Right side, seen from the front', 17, 700, '#1D4E89') + R(0, 28, W, 300, '#F6DFD0', 'rx="8"')
b += P('M40,150 Q130,84 226,152 Q130,208 40,150 Z', '#FFFFFF', '#8C5A44', 2.5) + clip(P('M40,150 Q130,84 226,152 Q130,208 40,150 Z', '#000'), C(128, 146, 34, 'url(#iris)') + C(128, 146, 13, '#0B0B0D')) + EL(222, 152, 8, 7, '#E58F83')
b += P('M330,28 Q420,120 470,328 L560,328 L560,28 Z', '#EFCDB9') + T(486, 60, 'nose', 15.5, 400, '#6B4632')
b += P('M204,134 V122 Q236,112 266,140 M204,170 V182 Q236,190 266,150', s='#3B6FA5', sw=6) + P('M266,120 Q284,112 290,128 L292,196 Q296,216 290,236 L298,300', s='#3B6FA5', sw=13) + P('M266,120 Q284,112 290,128 L292,190', s='#8FC0EA', sw=20) + C(204, 136, 3.4, '#17324E') + C(204, 169, 3.4, '#17324E')
b += L(228, 152, 350, 146, '#8A6D2F', 6, 'opacity=".75"') + T(356, 150, 'medial canthal tendon', 15.5, 700, '#6B5113')
def num(cx, cy, n, c): return C(cx, cy, 14, c) + T(cx, cy + 6, n, 17, 700, '#FFFFFF', 'middle')
b += EL(210, 182, 15, 10, '#C5392F', 'opacity=".45"') + num(186, 206, '1', '#B3261E') + EL(300, 190, 34, 28, '#C5392F', 'opacity=".45"') + num(352, 196, '2', '#B3261E') + EL(296, 92, 24, 18, '#5B2A6E', 'opacity=".45"') + num(338, 86, '3', '#5B2A6E')
b += T(24, 60, 'puncta and canaliculi', 15.5, 400, '#23466B') + L(120, 66, 200, 126, '#23466B', 1.2) + T(318, 268, 'duct, opens under', 15.5, 400, '#23466B') + T(318, 287, 'the lower turbinate', 15.5, 400, '#23466B')
yy = 354
for n, c, hd, tx in (('1', '#B3261E', 'Canaliculitis', 'Red pouting punctum, yellow grains on pressing. Sac not swollen.'), ('2', '#B3261E', 'Dacryocystitis', 'Tender lump below the tendon; pus comes back through the punctum.'), ('3', '#5B2A6E', 'Lump above the tendon', 'Not simple infection: think of a sac tumour. Scan it.')):
    b += num(16, yy, n, c) + T(40, yy + 1, hd, 16.5, 700, '#1D4E89') + T(40, yy + 21, tx, 15, 400, '#33414F'); yy += 50
save('lacrimal-swelling-where', yy - 14, b, 'Lacrimal drainage: where canaliculitis, dacryocystitis and a sac tumour show')

# ---------- incidental fundus findings ----------
def inc(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; rnd = random.Random(7); B_ = '#2A1610'
        ves = P(f'M{x},{y+24} Q{cx},{y+44} {x+w},{y+14}', s='#8A1F1B', sw=5) + P(f'M{x},{y+h-18} Q{cx},{y+h-46} {x+w},{y+h-26}', s='#8A1F1B', sw=5); o = R(x, y, w, h, '#C9682F')
        if k == 'chrpe': o += EL(cx, cy, 40, 34, B_, 'stroke="#F0C79A" stroke-width="3"') + ''.join(EL(cx + a, cy + c, q, q * .8, '#E9B98A') for a, c, q in ((-14, -8, 6), (12, 9, 8), (16, -12, 4))) + ves + tag(x + 8, y + h - 8, 'flat, sharp, pale windows')
        if k == 'bear': o += ''.join(EL(cx + a, cy + c, q, q * .75, B_) for a, c, q in ((-70, 26, 5), (-60, 10, 7), (-44, 20, 6), (-26, -2, 9), (-8, 14, 8), (8, -12, 11), (28, 8, 12), (48, -22, 14), (66, 6, 16), (92, -14, 17)))
        if k == 'fap': o += ves + ''.join(f'<g transform="rotate({g} {cx+a:g} {cy+c:g})">' + EL(cx + a, cy + c, 17, 10, B_) + poly([(cx + a + 14, cy + c), (cx + a + 34, cy + c - 9), (cx + a + 34, cy + c + 9)], '#E6C09A', 'opacity=".9"') + '</g>' for a, c, g in ((-66, 20, 20), (-6, -22, -30), (46, 26, 60), (78, -14, 160)))
        if k == 'naev': o += EL(cx, cy, 44, 32, '#6E5648', 'filter="url(#b1)" opacity=".92"') + ''.join(C(cx + rnd.uniform(-26, 26), cy + rnd.uniform(-18, 18), 2.6, '#F7D98A') for _ in range(9)) + ves + tag(x + 8, y + h - 8, 'slate grey, soft edge, drusen')
        if k == 'myel':
            o += ves + C(cx, cy, 25, '#F3BC85') + C(cx, cy, 9, '#FCEFC9')
            for s_ in (-1, 1): o += poly([(cx - 24, cy + s_ * 8), (cx + 24, cy + s_ * 8)] + [(cx + 44 - i * 7, cy + s_ * (52 + (i % 2) * 11)) for i in range(13)], '#FFFBEF', 'opacity=".95"')
            o += tag(x + 8, y + 17, 'feathery edge, hides vessels')
        if k == 'ast': o = R(x, y, w, h, '#A44E22') + EL(cx + 40, cy, 24, 26, '#E8A56C', 'opacity=".6" filter="url(#b3)"') + ''.join(C(x + rnd.uniform(6, w - 6), y + rnd.uniform(6, h - 6), rnd.uniform(1.6, 4), '#FFF6D2') for _ in range(95))
        if k == 'ang':
            dx = cx + 40; o += C(dx, cy, 38, '#E0A273', 'opacity=".55"') + ''.join(P(f'M{dx+22*cs(a):.1f},{cy+22*sn(a):.1f} L{dx+58*cs(a+.12):.1f},{cy+58*sn(a+.12):.1f} L{dx+92*cs(a-.05):.1f},{cy+92*sn(a-.05):.1f} L{dx+170*cs(a+.06):.1f},{cy+170*sn(a+.06):.1f}', s='#5E1D12', sw=q) for a, q in ((.4, 5), (1.7, 4), (2.6, 6), (3.5, 5), (4.6, 4), (5.6, 4))) + ves + C(dx, cy, 22, '#F3BC85') + C(dx, cy, 9, '#FCEFC9') + tag(x + 8, y + h - 8, 'cracks under the vessels')
        if k == 'scar': o += ves + P(f'M{cx-34},{cy-12} Q{cx-16},{cy-36} {cx+16},{cy-28} Q{cx+42},{cy-8} {cx+30},{cy+20} Q{cx},{cy+36} {cx-26},{cy+22} Z', '#F8EFD8', B_, 8) + ''.join(EL(cx + a, cy + c, 6, 4, B_) for a, c in ((-8, -6), (12, 6), (2, 14))) + tag(x + 8, y + h - 8, 'white scar, black edge')
        return o
    return f
b, h = grid([('CHRPE, single', ['Harmless. Photograph once'], inc('chrpe')), ('Bear tracks', ['Groups in one sector. Harmless'], inc('bear')),
             ('Many, both eyes, fish-tail ends', ['Ask about bowel cancer in the family'], inc('fap')), ('Choroidal naevus', ['Photo, OCT and yearly review'], inc('naev')),
             ('Myelinated nerve fibres', ['Harmless. Matching field gap possible'], inc('myel')), ('Asteroid hyalosis', ['Swings back after the eye moves'], inc('ast')),
             ('Angioid streaks', ['Avoid injury; check skin and blood'], inc('ang')), ('Old toxoplasma scar', ['Active only if fluffy white at the edge'], inc('scar'))], 130, 1)
save('incidental-fundus-findings', h, b, 'Eight fundus findings met by chance')

# ---------- minor injuries ----------
def inj(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; rnd = random.Random(2)
        o = front(x, y, w, h, {'irit': 26, 'fb': 14}.get(k, 0), blue=k in ('res', 'uv'), pupil=26 if k == 'irit' else 18)
        if k == 'sch': o = R(x, y, w, h, SK) + EL(cx, cy, 122, 65, '#FBF3EE') + clip(EL(cx, cy, 122, 65, '#000'), P(f'M{cx+30},{cy-50} Q{cx+90},{cy-60} {cx+130},{cy-20} V{cy+50} Q{cx+80},{cy+66} {cx+36},{cy+46} Z', '#B3130F')) + C(cx, cy, 52, 'url(#iris)', 'stroke="#5A3A22" stroke-width="1.5"') + C(cx, cy, 18, '#0B0B0D') + lab(x + 8, y + 17, 'flat red, clear edge')
        if k == 'fb': o += C(cx + 22, cy + 16, 12, '#B5651D', 'opacity=".65" filter="url(#b1)"') + C(cx + 22, cy + 16, 4.6, '#161616') + lab(x + 8, y + 17, 'rust ring round the speck')
        if k == 'res': o += P(f'M{cx-22},{cy+12} Q{cx},{cy+2} {cx+20},{cy+14} Q{cx+16},{cy+34} {cx-4},{cy+34} Q{cx-24},{cy+30} {cx-22},{cy+12}Z', '#9BFF6A', extra='opacity=".85"') + P(f'M{cx-28},{cy+8} Q{cx},{cy-6} {cx+27},{cy+9}', s='#C8D6E8', sw=4) + tag(x + 8, y + 17, 'loose, wrinkled edge')
        if k == 'uv': o += ''.join(C(cx + a, cy + c, 1.7, '#9BFF6A') for a, c in ((rnd.uniform(-100, 100), rnd.uniform(-19, 19)) for _ in range(170)) if (a / 112) ** 2 + (c / 60) ** 2 < 1)
        if k == 'irit': o += C(cx, cy, 14, 'none', 'stroke="#8A5A34" stroke-width="3" stroke-dasharray="4 2.5"') + ''.join(C(cx + rnd.uniform(-44, 44), cy + rnd.uniform(-40, 40), 1.3, '#FFFFFF') for _ in range(40)) + lab(x + 8, y + 17, 'pigment ring on the lens')
        if k == 'dial': o += P(f'M{cx+14},{cy-13} Q{cx+7},{cy} {cx+14},{cy+13} Q{cx-20},{cy+22} {cx-18},{cy} Q{cx-20},{cy-22} {cx+14},{cy-13}Z', '#0B0B0D') + P(f'M{cx+30},{cy-42} Q{cx+68},{cy} {cx+30},{cy+42} Q{cx+38},{cy} {cx+30},{cy-42}Z', '#0B0B0D') + C(cx + 12, cy, 10, '#7A4E2E') + lab(x + 8, y + 17, 'pupil flat on one side')
        return o
    return f
b, h = grid([('Subconjunctival haemorrhage', ['Can you see its back edge? If not', 'after injury, think fracture'], inj('sch')), ('Metal foreign body', ['Hammering or drilling: exclude a', 'fragment inside the eye'], inj('fb')),
             ('Recurrent erosion', ['Pain on waking, months after a', 'scratch. May be healed when seen'], inj('res')), ('Welder’s flash', ['Both eyes, 6–12 hours later.', 'Dots between the lids'], inj('uv')),
             ('Traumatic iritis', ['Deep ache, light hurts. Vossius', 'ring, cells, large or small pupil'], inj('irit')), ('Iridodialysis', ['Iris torn from its root. Look for', 'hyphaema and angle recession'], inj('dial'))], 140)
save('minor-eye-injuries-six', h, b, 'Six minor eye injuries and the trap in each')

# ---------- lids for ptosis, palsies and squints ----------
def eye(cx, cy, w=84, up=26, lo=22, dx=0, dy=0, r=25, pup=9, crease=16, skin=SK2, refl=True, brow=False, rx=None):
    a = P(f'M{cx-w/2:g},{cy:g} Q{cx:g},{cy-2*up:g} {cx+w/2:g},{cy:g} Q{cx:g},{cy+2*lo:g} {cx-w/2:g},{cy:g} Z', '#FFFFFF')
    o = a + clip(a, C(cx + dx, cy + dy, r, 'url(#iris)') + C(cx + dx, cy + dy, pup, '#0B0B0D') + (C(cx if rx is None else rx, cy + min(dy, 0) * .0, 2.8, '#FFFFFF') if refl else ''))
    o += P(f'M{cx-w/2:g},{cy:g} Q{cx:g},{cy-2*up:g} {cx+w/2:g},{cy:g}', s='#4A2A1A', sw=3.4) + P(f'M{cx-w/2:g},{cy:g} Q{cx:g},{cy+2*lo:g} {cx+w/2:g},{cy:g}', s=skin, sw=2)
    if crease: o += P(f'M{cx-w/2+4:g},{cy-crease*.7:g} Q{cx:g},{cy-2*up-crease:g} {cx+w/2-4:g},{cy-crease*.7:g}', s=skin, sw=1.8)
    return o
AR = '#1D4E89'
def dim(x1, y1, x2, y2): return point((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, AR) + point((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, AR)
def pto(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2 - 20, y + h / 2 + 4; o = R(x, y, w, h, '#F8E3D7')
        if k == 'mrd': o += eye(cx, cy, 180, 34, 34, 0, 0, 44, 15, 14) + L(cx, cy - 34, cx + 96, cy - 34, AR, 1.2, 'stroke-dasharray="4 3"') + L(cx, cy, cx + 96, cy, AR, 1.2, 'stroke-dasharray="4 3"') + dim(cx + 88, cy - 34, cx + 88, cy) + T(cx + 98, cy - 12, '4–5', 17, 700, AR) + T(cx + 98, cy + 5, 'mm', 15, 400, AR)
        if k == 'pfh': o += eye(cx, cy, 180, 34, 34, 0, 0, 44, 15, 14) + L(cx, cy - 34, cx + 96, cy - 34, AR, 1.2, 'stroke-dasharray="4 3"') + L(cx, cy + 34, cx + 96, cy + 34, AR, 1.2, 'stroke-dasharray="4 3"') + dim(cx + 88, cy - 34, cx + 88, cy + 34) + T(cx + 98, cy, '8–12', 17, 700, AR) + T(cx + 98, cy + 18, 'mm', 15, 400, AR)
        if k == 'lev':
            for j, (xx, u, d, t) in enumerate(((x + 62, 4, 16, 'look down'), (x + 168, 32, -14, 'look up'))): o += eye(xx, cy + 6, 92, u, 26, 0, d, 25, 9, 10, refl=False) + T(xx, y + h - 8, t, 15, 400, '#33414F', 'middle')
            o += R(x + 228, y + 22, 16, 96, '#FFF6D8', 'stroke="#9A7B2D"') + ''.join(L(x + 228, y + 28 + i * 8, x + (240 if i % 5 == 0 else 235), y + 28 + i * 8, '#5B4612', 1.2) for i in range(12)) + L(x + 62, cy + 2, x + 228, cy + 2, AR, 1.2, 'stroke-dasharray="4 3"') + L(x + 168, cy - 26, x + 228, cy - 26, AR, 1.2, 'stroke-dasharray="4 3"') + dim(x + 252, cy - 26, x + 252, cy + 2) + EL(x + 115, y + 16, 60, 11, '#E3AE8F', 'stroke="#B77A58"') + T(x + 115, y + 21, 'thumb on brow', 14, 700, INK, 'middle')
        if k == 'crease': o += eye(cx, cy + 16, 180, 5, 24, 0, 14, 44, 15, 0, refl=False) + P(f'M{cx-84},{cy+6} Q{cx},{cy-46} {cx+84},{cy+6}', s='#A9694A', sw=3) + dim(cx + 92, cy - 20, cx + 92, cy + 11) + L(cx, cy - 20, cx + 96, cy - 20, AR, 1.2, 'stroke-dasharray="4 3"') + L(cx, cy + 11, cx + 96, cy + 11, AR, 1.2, 'stroke-dasharray="4 3"') + T(cx + 102, cy - 1, '7–10', 16, 700, AR) + T(cx + 102, cy + 16, 'mm', 15, 400, AR)
        return o
    return f
b, h = grid([('MRD1', ['Light reflex to upper lid edge. If the', 'lid covers the reflex, it is negative'], pto('mrd')), ('Fissure height', ['Edge to edge, looking straight', 'ahead'], pto('pfh')),
             ('Levator function', ['Block the brow. Over 12 mm good,', 'under 5 mm poor'], pto('lev')), ('Skin crease', ['Look down. High crease: loose', 'tendon. No crease: from birth'], pto('crease'))], 140)
save('ptosis-four-measurements', h, b, 'Four measurements in every ptosis')

# ---------- lid position, side view ----------
def lidp(k):
    def f(x, y, w, h):
        gx, gy = x + 66, y + h / 2 - 18; o = R(x, y, w, h, '#F3F7FC') + C(gx, gy, 72, '#FFFFFF', 'stroke="#9FB0C2" stroke-width="3"') + P(f'M{gx+56},{gy-46} Q{gx+96},{gy} {gx+56},{gy+46}', '#DCEBFA', '#7C8FA3', 2.5)
        ang = {'ent': -34, 'ect': 44}.get(k, 0); px, py = gx + 88, y + h - 6
        lash = lambda q, xx=14, yy=4: P(f'M{px+xx},{py-74+yy} q{q[0]},{q[1]} {q[2]},{q[3]}', s='#2A1A12', sw=2.6)
        lid = P(f'M{px-10},{py+8} Q{px-14},{py-40} {px-6},{py-74} Q{px+4},{py-82} {px+14},{py-74} Q{px+20},{py-36} {px+30},{py+8} Z', '#EBC5AE', '#8C5A44', 2) + P(f'M{px-7},{py-4} Q{px-9},{py-40} {px-2},{py-70}', s='#D9695C', sw=5) + P(f'M{px+4},{py-20} V{py-66}', s='#F7E9C9', sw=7)
        out = lash((14, -4, 26, -16)) + lash((14, 0, 28, -8), 14, 8)
        if k in ('ok', 'ent', 'ect'): o += f'<g transform="rotate({ang} {px+6} {py-14})">{lid}{out}</g>'
        if k == 'tri': o += lid + out + lash((-10, -10, -26, -14), 12, 0) + lash((-12, -4, -28, -4), 12, 3)
        if k == 'dis': o += lid + out + P(f'M{px+3},{py-78} q-8,-10 -22,-12 M{px+3},{py-78} q-10,-4 -24,-2', s='#7A3B1E', sw=2.4)
        if k == 'epi': o += lid + P(f'M{px+12},{py-30} Q{px+44},{py-66} {px+18},{py-88} Q{px+4},{py-90} {px+10},{py-74} Z', '#E3AE8F', '#8C5A44', 2) + P(f'M{px+8},{py-78} q-4,-14 -14,-24 M{px+5},{py-78} q-8,-10 -19,-16', s='#2A1A12', sw=2.6)
        t = {'ok': 'edge flat on the eye', 'ent': 'edge rolls in', 'ect': 'red lining shows', 'tri': 'edge normal', 'dis': 'second row of lashes', 'epi': 'skin fold rides up'}[k]
        return o + T(x + w - 8, y + 20, t, 15, 700, INK, 'end')
    return f
b, h = grid([('Normal', ['Side view of the lower lid: lashes', 'point away'], lidp('ok')), ('Entropion', ['Ask the patient to squeeze: it', 'appears. Stain the cornea'], lidp('ent')),
             ('Ectropion', ['Watering: the punctum no longer', 'touches the eye'], lidp('ect')), ('Trichiasis', ['Lashes misdirected, lid position', 'normal. Look for scars, trachoma'], lidp('tri')),
             ('Distichiasis', ['Extra lashes from the oil gland', 'openings'], lidp('dis')), ('Epiblepharon', ['Asian children. Often settles;', 'operate if the cornea stains'], lidp('epi'))], 136)
save('eyelid-malposition-side-view', h, b, 'Side view of the lower lid: normal, entropion, ectropion, trichiasis, distichiasis, epiblepharon')

# ---------- lid lumps ----------
def lump(k):
    def f(x, y, w, h):
        gap = ((96, 176),) if k in ('bcc', 'seb', 'scc') else (); o, yy = margin(x, y, w, h, gap=gap); cx = x + 136; cy = y + 78; rnd = random.Random(5)
        if k == 'bcc': o += EL(cx, cy, 40, 26, '#F3D3C4', 'stroke="#FFF5EE" stroke-width="4"') + EL(cx, cy, 40, 26, 'none', 'stroke="#C99478" stroke-width="1"') + EL(cx, cy + 2, 16, 10, '#8E2A1E') + ''.join(P(f'M{cx+38*cs(a):.1f},{cy+24*sn(a):.1f} Q{cx+28*cs(a+.2):.1f},{cy+18*sn(a+.2):.1f} {cx+19*cs(a):.1f},{cy+13*sn(a):.1f}', s='#C5392F', sw=1.5) for a in (.3, 1.1, 2, 2.9, 3.8, 4.6, 5.5)) + lab(x + 8, y + h - 7, 'pearly rolled edge')
        if k == 'scc': o += P(f'M{cx-46},{cy-14} Q{cx-20},{cy-30} {cx+10},{cy-22} Q{cx+48},{cy-20} {cx+44},{cy+8} Q{cx+20},{cy+28} {cx-14},{cy+24} Q{cx-50},{cy+16} {cx-46},{cy-14}Z', '#D8806B') + ''.join(poly([(cx + a, cy + c), (cx + a + 11, cy + c - 3), (cx + a + 8, cy + c + 7)], '#F6E6BE', 'stroke="#B08B45" stroke-width=".8"') for a, c in ((-36, -8), (-20, -16), (0, -14), (18, -10), (28, 4), (8, 8), (-12, 10), (-30, 8))) + lab(x + 8, y + h - 7, 'scale and crust')
        if k == 'seb': o += P(f'M{cx-52},{cy-18} Q{cx},{cy-28} {cx+52},{cy-18} Q{cx+48},{cy+16} {cx},{cy+20} Q{cx-48},{cy+16} {cx-52},{cy-18}Z', '#F2D079', '#C08A2E', 1.5, 'opacity=".92"') + vessels(cx, cy, 8, 44, 0, 6.28, 9, '#C5392F', 1.4) + lab(x + 8, y + h - 7, 'yellow, thick, no lashes')
        if k == 'mel': o += P(f'M{cx-40},{cy-6} Q{cx-22},{cy-26} {cx},{cy-16} Q{cx+26},{cy-28} {cx+40},{cy-4} Q{cx+30},{cy+20} {cx+6},{cy+12} Q{cx-20},{cy+28} {cx-40},{cy-6}Z', '#3A1D14') + EL(cx + 18, cy - 4, 12, 9, '#7A3B22') + EL(cx - 20, cy + 4, 9, 7, '#12080A') + lab(x + 8, y + h - 7, 'uneven colour and edge')
        if k == 'nae': o += EL(cx, cy - 4, 24, 18, '#A9704C', 'stroke="#7A4B2E" stroke-width="1.5"') + EL(cx - 7, cy - 10, 6, 4, '#D3A07C') + ''.join(P(f'M{cx+a},{cy+8} q0,16 {a*.2:.0f},26', s='#2A1A12', sw=2.2) for a in (-12, 0, 12)) + lab(x + 8, y + h - 7, 'smooth, lashes grow through')
        if k == 'cha': o += EL(cx, cy + 14, 40, 26, '#E7A892', 'filter="url(#b1)"') + EL(cx - 10, cy + 5, 12, 7, '#F6D5C6', 'filter="url(#b1)"') + lab(x + 8, y + h - 7, 'lashes intact, skin slides over')
        return o
    return f
b, h = grid([('Chalazion', ['Firm, painless, in the tarsus. Third', 'time in one place: biopsy'], lump('cha')), ('Naevus', ['Same for years. Photograph it'], lump('nae')),
             ('Basal cell carcinoma', ['Lower lid, inner corner. Slow, digs', 'deep, hardly ever spreads'], lump('bcc')), ('Squamous cell carcinoma', ['Grows in months. Feel the nodes in', 'front of the ear and in the neck'], lump('scc')),
             ('Sebaceous carcinoma', ['Commonest lid cancer in Indian series.', 'Looks like chalazion or blepharitis'], lump('seb')), ('Melanoma', ['Change in size, colour or bleeding:', 'refer the same week'], lump('mel'))], 138)
save('eyelid-lumps-benign-or-not', h, b, 'Six eyelid lumps: two benign and four malignant')

# ---------- nerve palsies ----------
def pair(x, y, w, RE, LE, title):
    o = R(x, y, w, 88, '#F8E3D7', 'rx="8"') + T(x + w / 2, y - 7, title, 15, 700, '#33414F', 'middle'); d = dict(w=92, up=24, lo=21, r=22, pup=7, crease=12, refl=False)
    return o + eye(x + 70, y + 46, **{**d, **RE}) + eye(x + w - 70, y + 46, **{**d, **LE})
b = ''; y = 0
for nm, sub, a, c in (
    ('Right third nerve palsy', 'Lid down, eye down and out. Large pupil: aneurysm until proved otherwise, scan now.', ('Straight ahead', dict(up=8, dx=-19, dy=7, pup=12, crease=20), {}), ('Looking to the left', dict(up=8, dx=-6, dy=5, pup=12, crease=20), dict(dx=22))),
    ('Right fourth nerve palsy', 'Right eye higher, worse on looking left and down. Head tilts to the left.', ('Straight ahead', dict(dy=-7), {}), ('Looking left and down', dict(dx=20, dy=-3, up=20), dict(dx=20, dy=12, up=12))),
    ('Right sixth nerve palsy', 'Eye turned in, cannot move out. Look at both discs for swelling.', ('Straight ahead', dict(dx=15), {}), ('Looking to the right', dict(dx=0), dict(dx=-22)))):
    b += T(2, y + 19, nm, 17.5, 700, '#1D4E89') + T(2, y + 40, sub, 14, 400) + pair(0, y + 68, 272, a[1], a[2], a[0]) + pair(288, y + 68, 272, c[1], c[2], c[0]); y += 176
b += T(2, y + 8, 'You are facing the patient: their right eye is on your left.', 15, 700, '#8A3B12')
save('nerve-palsies-three-four-six', y + 18, b, 'Right third, fourth and sixth nerve palsy in straight gaze and in the gaze that shows it')

# ---------- fundus panels ----------
def flames(dx, dy, r0, r1, a0, a1, n, seed, blot=0):
    rnd = random.Random(seed); o = ''
    for _ in range(n):
        a, q = rnd.uniform(a0, a1), rnd.uniform(r0, r1); l = rnd.uniform(5, 11)
        o += P(f'M{dx+q*cs(a):.1f},{dy+q*sn(a):.1f} L{dx+(q+l)*cs(a+.05):.1f},{dy+(q+l)*sn(a+.05):.1f}', s='#7A0C0C', sw=rnd.uniform(2.4, 4.4))
    for _ in range(blot): a, q = rnd.uniform(a0, a1), rnd.uniform(r0 + 12, r1); o += C(dx + q * cs(a), dy + q * sn(a), rnd.uniform(2.5, 5), '#6B0A0A')
    return o
def cws(dx, dy, pts): return ''.join(EL(dx + q * cs(a), dy + q * sn(a), 7, 5, '#FFF6E2', 'filter="url(#b1)" opacity=".95"') for a, q in pts)
def rvo(k):
    def f(x, y, w, h):
        cx, cy, r = x + w / 2, y + h / 2, 72; dx = cx + r * .34; c0 = C(cx, cy, r, '#000'); o = fund(cx, cy, r, fov=True)
        if k == 'b': s = flames(dx, cy, 22, 92, 3.45, 4.75, 46, 2, 10) + cws(dx, cy, ((3.9, 38), (4.4, 46)))
        if k == 'h': s = flames(dx, cy, 16, 96, .1, 3.0, 66, 3, 14) + cws(dx, cy, ((1.0, 34), (2.2, 48), (2.7, 66)))
        if k == 'n': s = flames(dx, cy, 16, 96, 0, 6.28, 48, 4, 14)
        if k == 'i': s = flames(dx, cy, 12, 98, 0, 6.28, 150, 5, 34) + cws(dx, cy, ((.7, 30), (1.8, 40), (2.7, 44), (3.7, 40), (4.6, 34), (5.6, 28), (3.2, 74))) + EL(dx, cy, 13, 14, '#D98452', 'filter="url(#b1)"')
        return o + clip(c0, s)
    return f
b, h = grid([('Branch (BRVO)', ['One quadrant, tip at a vessel', 'crossing. Usually upper temporal'], rvo('b')), ('Hemiretinal', ['Upper or lower half. Follow it like', 'a central occlusion'], rvo('h')),
             ('Central, non-ischaemic', ['All four quadrants, vision often', 'better than 6/60, no RAPD'], rvo('n')), ('Central, ischaemic', ['Dense blood, many white patches,', 'RAPD, poor vision: watch the iris'], rvo('i'))], 152, 2, '#141017')
save('retinal-vein-occlusion-four', h, b, 'Branch, hemiretinal, non-ischaemic and ischaemic central retinal vein occlusion')
def rao_(k):
    def f(x, y, w, h):
        cx, cy, r = x + w / 2, y + h / 2, 72; fx, fy = cx - r * .12, cy + r * .03; dx = cx + r * .34; c0 = C(cx, cy, r, '#000'); o = C(cx, cy, r, 'url(#fun)'); pale = '#F1DFC2'
        if k == 'c': o += clip(c0, EL(fx, cy, 60, 56, pale, 'filter="url(#b7)" opacity=".95"')) + fund(cx, cy, r, fill='none', fov=False) + C(fx, fy, 9, '#C0251B', 'filter="url(#b1)"') + tag(x + 6, y + 18, 'cherry-red spot')
        if k == 's': o += clip(c0, EL(fx, cy, 60, 56, pale, 'filter="url(#b7)" opacity=".95"') + P(f'M{dx-6},{cy-7} Q{fx+8},{cy-20} {fx-16},{fy-8} Q{fx-20},{fy+12} {fx+2},{fy+12} Q{dx-10},{cy+12} {dx-6},{cy-7}Z', '#D26A34', extra='filter="url(#b1)"')) + fund(cx, cy, r, fill='none', fov=False) + tag(x + 6, y + 18, 'pink island')
        if k == 'b': o += clip(c0, P(f'M{dx},{cy} Q{fx+10},{cy-6} {cx-r},{cy-4} V{cy-r} H{cx+20} Z', pale, extra='filter="url(#b3)" opacity=".9"')) + fund(cx, cy, r, fill='none') + ''.join(R(cx + a, cy + c, 6, 4, '#FFE27A', 'stroke="#9A6A00"') for a, c in ((-6, -42),)) + point(x + 60, y + 24, cx - 8, cy - 41) + tag(x + 6, y + 18, 'yellow plaque')
        if k == 'o': o += clip(c0, C(cx, cy, r, pale, 'opacity=".96"')) + fund(cx, cy, r, fill='none', fov=False) + tag(x + 6, y + 18, 'no red spot')
        return o
    return f
b, h = grid([('Central artery (CRAO)', ['Counting fingers or worse, RAPD.', 'The whitening fades over weeks'], rao_('c')), ('Cilioretinal artery spared', ['Small island of good vision,', 'about a quarter of eyes'], rao_('s')),
             ('Branch artery (BRAO)', ['Half-field loss, sharp edge.', 'Look for the embolus'], rao_('b')), ('Ophthalmic artery', ['Light perception or none, choroid', 'pale too. Think giant cell arteritis'], rao_('o'))], 152, 2, '#141017')
save('retinal-artery-occlusion-four', h, b, 'Central, cilioretinal-sparing, branch and ophthalmic artery occlusion')
def hyp(k):
    def f(x, y, w, h):
        cx, cy, r = x + w / 2, y + h / 2, 72; dx = cx + r * .34; c0 = C(cx, cy, r, '#000')
        if k == 'av':
            o = R(x, y, w, h, '#C9682F') + P(f'M{x},{cy+44} Q{cx-46},{cy+20} {cx-14},{cy+9}', s='#7E1F1A', sw=13) + P(f'M{cx+14},{cy-9} Q{cx+50},{cy-26} {x+w},{cy-46}', s='#7E1F1A', sw=13) + poly([(cx - 18, cy + 3), (cx - 6, cy + 5), (cx - 15, cy + 16)], '#7E1F1A') + poly([(cx + 18, cy - 3), (cx + 6, cy - 5), (cx + 15, cy - 16)], '#7E1F1A')
            return o + P(f'M{cx-52},{y} Q{cx-10},{cy-20} {cx+6},{cy+10} T{cx+70},{y+h}', s='#C97B3A', sw=9) + P(f'M{cx-52},{y} Q{cx-10},{cy-20} {cx+6},{cy+10} T{cx+70},{y+h}', s='#FFE3B0', sw=2.6) + tag(x + 8, y + 20, 'artery: copper shine') + tag(x + w - 8, y + h - 10, 'vein pinched', 'end')
        o = fund(cx, cy, r)
        if k == 'mod': o += clip(c0, flames(dx, cy, 18, 62, 1.6, 4.7, 20, 8, 6) + cws(dx, cy, ((2.0, 38), (4.1, 40), (3.6, 64), (2.6, 70))))
        if k == 'mal': o += clip(c0, EL(dx, cy, 17, 19, '#EFAE74', 'filter="url(#b1)"') + flames(dx, cy, 12, 44, 0, 6.28, 30, 9) + cws(dx, cy, ((2.2, 34), (4.2, 36)))) + ''.join(L(cx - r * .12 + 6 * cs(a), cy + 2 + 6 * sn(a), cx - r * .12 + 17 * cs(a), cy + 2 + 17 * sn(a), '#FFF0A0', 2.2, 'stroke-dasharray="3 2"') for a in [i * .52 for i in range(12)])
        if k == 'cho': o += clip(c0, EL(cx - 10, cy + 6, 38, 30, '#E8B98C', 'opacity=".45" filter="url(#b3)"')) + ''.join(C(cx + a, cy + c, 4, '#F6E08A', 'stroke="#5B2E16" stroke-width="1.6"') for a, c in ((-46, -14), (-30, 26), (-52, 14), (-8, 40), (4, -44), (-26, -36), (22, 36), (-6, -26)))
        return o
    return f
b, h = grid([('Mild: crossing changes', ['Narrow arteries, veins pinched.', 'Years of raised pressure'], hyp('av')), ('Moderate', ['Flame bleeds, cotton wool spots.', 'Measure the pressure now'], hyp('mod')),
             ('Malignant', ['Swollen discs, macular star, both', 'eyes. Same-day medical admission'], hyp('mal')), ('Choroidopathy', ['Elschnig spots, fluid under the', 'retina. Pregnancy, kidney crisis'], hyp('cho'))], 152, 2, '#141017')
save('hypertensive-retinopathy-four', h, b, 'Hypertensive retinopathy: mild, moderate, malignant and choroidopathy')
def csc(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2
        if k == 'fun': return R(x, y, w, h, '#C9682F') + EL(cx, cy, 58, 50, '#DA8448', 'stroke="#FFD9AE" stroke-width="2.5"') + C(cx, cy, 13, '#8F3B17', 'opacity=".45" filter="url(#b3)"') + ''.join(C(cx + a, cy + c, 1.6, '#FFF0C0') for a, c in ((-22, 20), (-10, 28), (14, 24), (26, 14))) + P(f'M{x},{y+14} Q{cx},{y+4} {x+w},{y+20} M{x},{y+h-12} Q{cx},{y+h} {x+w},{y+h-16}', s='#7E1F1A', sw=6) + tag(x + 6, y + h - 8, 'smooth round blister')
        o = R(x, y, w, h, '#45484D') + P(f'M{x},{y+14} Q{cx},{y+4} {x+w},{y+20} M{x},{y+h-12} Q{cx},{y+h} {x+w},{y+h-16}', s='#D8DBDF', sw=5) + C(cx, cy, 18, '#2A2C30', 'filter="url(#b7)"')
        if k == 'ink': o += C(cx + 22, cy - 6, 15, '#FFFFFF', 'filter="url(#b3)"') + C(cx + 22, cy - 6, 6, '#FFFFFF')
        if k == 'smoke': o += C(cx, cy, 55, 'none', 'stroke="#7D8187" stroke-width="2"') + P(f'M{cx+4},{cy+24} V{cy-20} Q{cx},{cy-32} {cx-28},{cy-32} Q{cx-34},{cy-44} {cx+4},{cy-45} Q{cx+42},{cy-44} {cx+36},{cy-32} Q{cx+10},{cy-32} {cx+10},{cy-20} V{cy+24} Z', '#FFFFFF', extra='filter="url(#b1)"') + C(cx + 6, cy + 26, 6, '#FFFFFF')
        if k == 'chr': o = R(x, y, w, h, '#6A6D72') + P(f'M{cx-24},{cy-26} Q{cx+8},{cy-42} {cx+30},{cy-18} Q{cx+34},{cy+20} {cx+42},{y+h} H{cx-14} Q{cx-16},{cy+14} {cx-24},{cy-26}Z', '#26282B', '#D6D9DD', 4, 'filter="url(#b1)"') + P(f'M{x},{y+14} Q{cx},{y+4} {x+w},{y+20}', s='#2B2D31', sw=6) + tag(x + 6, y + 18, 'track runs downwards')
        return o
    return f
b, h = grid([('Fundus: acute', ['Fluid under the macula. OCT shows', 'it best, with a thick choroid'], csc('fun')), ('Angiogram: ink blot', ['One dot that slowly spreads. The', 'usual leak'], csc('ink')),
             ('Angiogram: smokestack', ['Rises, then opens like an umbrella.', 'About 1 in 10'], csc('smoke')), ('Autofluorescence: chronic', ['Dark track where fluid has run', 'down for months or years'], csc('chr'))], 140)
save('central-serous-four', h, b, 'Central serous chorioretinopathy: fundus, two leak patterns and the chronic track')

# ---------- squint: corneal reflexes ----------
def sq(dR, k=''):
    def f(x, y, w, h):
        cy = y + h / 2; o = R(x, y, w, h, '#F8E3D7'); d = dict(w=100, up=28, lo=24, r=27, pup=10, crease=12); a, c = x + 68, x + w - 68
        o += eye(a, cy, **d, dx=dR, rx=a) + eye(c, cy, **d, dx=0, rx=c)
        if k == 'ps': o += P(f'M{a+30},{cy-34} Q{a+22},{cy} {a+42},{cy+22} L{a+60},{cy+20} V{cy-34} Z', '#F0CDB9', '#C99478', 2) + P(f'M{c-30},{cy-34} Q{c-22},{cy} {c-42},{cy+22} L{c-60},{cy+20} V{cy-34} Z', '#F0CDB9', '#C99478', 2)
        return o
    return f
b, h = grid([('Straight', ['Reflexes match, slightly nasal in', 'both eyes'], sq(0)), ('Looks crossed, is not', ['Wide skin folds hide the white.', 'Reflexes match, cover test normal'], sq(0, 'ps')),
             ('Esotropia, about 15°', ['Reflex at the pupil edge,', 'about 30 prism dioptres'], sq(9)), ('Esotropia, about 30°', ['Reflex half way across the iris,', 'about 60 prism dioptres'], sq(17)),
             ('Esotropia, about 45°', ['Reflex at the limbus, about 90', 'prism dioptres'], sq(26)), ('Exotropia', ['Reflex on the nose side. Often only', 'when tired: test far away'], sq(-13))], 108)
save('squint-corneal-reflexes', h, b, 'Corneal light reflexes: straight eyes, pseudosquint, esotropia of three sizes and exotropia')

# ---------- gonioscopy ----------
b = T(2, 19, 'What you see in the lens, from cornea down to iris', 17, 700, '#1D4E89')
bands = [('#CFE3F2', 40, 'Cornea', 'the slit beam splits into two lines'), ('#FFFFFF', 7, 'Schwalbe’s line', 'where the two lines meet'), ('#E9DCC4', 24, 'Meshwork, front part', 'pale, does not filter much'), ('#9A6B43', 20, 'Meshwork, pigmented part', 'where fluid drains'), ('#FDFBF2', 10, 'Scleral spur', 'bright white line: find this first'), ('#6F6257', 26, 'Ciliary body band', 'wide after injury: recession'), ('#8A5A34', 50, 'Iris', 'flat, bowed forward or bowed back?')]
yy = 28; pic = ''
for c, hh, n, t in bands:
    pic += R(0, yy, 190, hh, c); my = yy + hh / 2; yy += hh
pic += ''.join(P(f'M{i*17+6},{yy} Q{i*17+2},{yy-24} {i*17+9},{yy-49}', s='#5E3A1F', sw=2) for i in range(11)) + P('M70,28 L92,69', s='#5E86AD', sw=2.5) + P('M118,28 L92,69', s='#5E86AD', sw=2.5)
b += clip(R(0, 28, 190, 177, '#000', 'rx="8"'), pic)
ys = [44, 70, 92, 115, 138, 160, 188]; yb = 28
for (c, hh, n, t), ly in zip(bands, ys): b += L(190, yb + hh / 2, 208, ly - 4, '#8796A6', 1.2) + T(212, ly, n, 15, 700) + T(212 + max(len(n) * 8 + 6, 68), ly, t, 13.2, 400, '#33414F'); yb += hh
yo = 240; b += T(2, yo - 10, 'How wide is it? Side view with Shaffer grade', 17, 700, '#1D4E89')
for i, (gr, an, t1, t2) in enumerate((('Grade 4', 42, 'ciliary band seen', 'cannot close'), ('Grade 2', 20, 'meshwork only', 'can close'), ('Grade 1', 9, 'top line only', 'closure likely'), ('Grade 0', 0, 'nothing seen', 'closed: press on it'))):
    x = i * 142; ax, ay = x + 22, yo + 74; a = math.radians(an)
    g = R(x, yo, 134, 104, '#F3F7FC') + P(f'M{x-4},{ay+6} L{ax},{ay-2} Q{x+70},{ay-66} {x+140},{ay-70} L{x+140},{ay-54} Q{x+74},{ay-50} {ax+8},{ay+2} Z', '#DCEBFA', '#7C8FA3', 2) + P(f'M{ax+3},{ay-7} L{ax+13},{ay-15}', s='#9A6B43', sw=6)
    base = 36; ex, ey = ax + 104, ay - (104 * math.tan(math.radians(base - an * .8)) if an < 42 else 2)
    if an == 0: g += P(f'M{ax},{ay+4} Q{ax+22},{ay-24} {ax+44},{ay-36} Q{ax+72},{ay-34} {ax+108},{ay-10}', s='#8A5A34', sw=8)
    else: g += P(f'M{ax},{ay+6} Q{ax+30},{ay+6-(42-an)*.95:.1f} {ax+108},{ay-8-(42-an)*.35:.1f}', s='#8A5A34', sw=8)
    b += clip(R(x, yo, 134, 104, '#000', 'rx="8"'), g) + T(x + 2, yo + 124, f'{gr}: {an}°' if an else gr, 15.5, 700) + TL(x + 2, yo + 143, [t1, t2], 14)
save('gonioscopy-angle-structures', yo + 172, b, 'Angle structures from cornea to iris, and four angle widths')

# ---------- red eye: episcleritis and scleritis ----------
def scl(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; o = R(x, y, w, h, SK) + EL(cx, cy, 122, 65, '#FBF3EE'); E0 = EL(cx, cy, 122, 65, '#000')
        if k == 'epi': s = vessels(cx, cy, 52, 124, -.55, .55, 22, '#E0463B', 1.8)
        if k == 'dif': s = EL(cx, cy, 122, 65, '#B4566B', 'opacity=".5"') + vessels(cx, cy, 50, 124, 0, 6.28, 44, '#8E1D3A', 2.8) + vessels(cx, cy, 60, 120, .1, 6.2, 24, '#D0453C', 1.3, 4)
        if k == 'nod': s = vessels(cx, cy, 52, 124, -.8, .8, 24, '#8E1D3A', 2.6) + EL(cx + 86, cy - 4, 23, 19, '#C24F62', 'stroke="#7A1330" stroke-width="2"') + EL(cx + 79, cy - 11, 8, 5, '#EBA7B0')
        if k == 'nec': s = vessels(cx, cy, 52, 124, -1.1, 1.1, 34, '#7A1330', 2.8) + P(f'M{cx+62},{cy-24} Q{cx+92},{cy-32} {cx+102},{cy-8} Q{cx+100},{cy+18} {cx+78},{cy+18} Q{cx+58},{cy+2} {cx+62},{cy-24}Z', '#F7F1E6', '#7A1330', 2) + EL(cx + 82, cy - 4, 13, 12, '#4B5C86', 'filter="url(#b1)"')
        o += clip(E0, s) + C(cx, cy, 50, 'url(#iris)', 'stroke="#5A3A22" stroke-width="1.5"') + C(cx, cy, 17, '#0B0B0D') + EL(cx - 9, cy - 10, 4, 3, '#FFFFFF')
        if k == 'nec': o += lab(x + 6, y + 17, 'white dead patch, blue shows through')
        return o
    return f
b, h = grid([('Episcleritis', ['Bright red sector, vessels slide.', 'Phenylephrine turns it white'], scl('epi')), ('Diffuse scleritis', ['Deep bluish red, all round. Wakes', 'the patient at night'], scl('dif')),
             ('Nodular scleritis', ['Tender lump that does not move', 'over the sclera'], scl('nod')), ('Necrotising scleritis', ['Risk to eye and life: vasculitis', 'tests and rheumatology today'], scl('nec'))], 140)
save('episcleritis-scleritis-four', h, b, 'Episcleritis and three kinds of anterior scleritis')

# ---------- herpes and look-alikes ----------
def hsv(k):
    def f(x, y, w, h):
        cx, cy = x + w / 2, y + h / 2; G = '#8CFF5A'; o = front(x, y, w, h, 16 if k == 'disc' else 0, blue=k != 'disc')
        if k in ('den', 'geo'):
            tr = [((-26, 26), (-6, 4)), ((-6, 4), (16, -22)), ((-6, 4), (-28, -10)), ((4, -8), (28, -2)), ((-16, 15), (-34, 12)), ((16, -22), (6, -38)), ((-16, 15), (-6, 32))]
            if k == 'den': o += ''.join(L(cx + a, cy + b_, cx + c, cy + d, G, 4, 'stroke-linecap="round"') for (a, b_), (c, d) in tr) + ''.join(C(cx + a, cy + b_, 5, G) for a, b_ in [(-26, 26), (-28, -10), (28, -2), (-34, 12), (6, -38), (-6, 32)]) + tag(x + 6, y + 18, 'end bulbs')
            else: o += P(f'M{cx-32},{cy+8} L{cx-24},{cy-4} L{cx-34},{cy-16} L{cx-14},{cy-20} L{cx-4},{cy-36} L{cx+8},{cy-24} L{cx+28},{cy-26} L{cx+22},{cy-8} L{cx+36},{cy+4} L{cx+18},{cy+12} L{cx+14},{cy+30} L{cx-2},{cy+20} L{cx-20},{cy+28} Z', G, '#C9FFAE', 3) + tag(x + 6, y + 18, 'steroid drops do this')
        if k == 'zos': o += ''.join(P(f'M{cx+a},{cy+b_} q{c},{d} {c*2},{d*.4:.0f}', s='#C9E9B4', sw=6, extra='opacity=".85"') for a, b_, c, d in ((-40, -14, 7, 12), (-20, 14, 9, -10), (14, -30, 6, 13), (20, 8, 8, 12), (-6, -8, 6, -12))) + tag(x + 6, y + 18, 'tapered ends, stuck on')
        if k == 'aca': o += ''.join(L(cx + 52 * cs(a), cy + 52 * sn(a), cx + 32 * cs(a + .05), cy + 32 * sn(a + .05), '#DCE7F5', 2.4) for a in (.4, 1.6, 2.7, 3.9, 5.3)) + P(f'M{cx-22},{cy+6} Q{cx-8},{cy-6} {cx+4},{cy+4} T{cx+26},{cy-2} M{cx-4},{cy+0} Q{cx-6},{cy-16} {cx+4},{cy-24}', s=G, sw=3, extra='stroke-dasharray="7 3"') + tag(x + 6, y + 18, 'nerves look thick')
        if k == 'heal': o += P(f'M{cx-26},{cy-4} L{cx},{cy} L{cx+22},{cy-16} M{cx},{cy} L{cx+6},{cy+26}', s=G, sw=2.4) + tag(x + 6, y + 18, 'thin line, gone in a day')
        if k == 'disc': o += C(cx, cy, 30, '#E6EDF3', 'opacity=".75" filter="url(#b1)"') + ''.join(C(cx + q * cs(a), cy + q * sn(a), 1.9, '#6B5A3A') for q, a in ((6, 0), (12, 1), (14, 2.2), (15, 3.5), (18, 4.6), (20, .4), (21, 2.8), (22, 5.4))) + lab(x + 6, y + 17, 'round swelling, deposits behind')
        return o
    return f
b, h = grid([('True dendrite', ['Herpes simplex. Cornea numb.', 'Antiviral, no steroid'], hsv('den')), ('Geographic ulcer', ['A dendrite that has spread.', 'Antiviral for longer'], hsv('geo')),
             ('Zoster pseudodendrite', ['Raised mucus, stains poorly.', 'Look for the rash'], hsv('zos')), ('Early Acanthamoeba', ['Lens wearer, severe pain. Herpes', 'treatment fails: scrape'], hsv('aca')),
             ('Healing abrasion', ['Where the edges meet. Ask about', 'an injury'], hsv('heal')), ('Disciform keratitis', ['Swollen disc, no ulcer. Steroid', 'WITH antiviral cover'], hsv('disc'))], 140)
save('dendrite-or-look-alike', h, b, 'True dendrite, geographic ulcer, three look-alikes and disciform keratitis')

# ---------- orbital infection, axial section ----------
def orb(k):
    def f(x, y, w, h):
        cx = x + 118; gy = y + (52 if k in ('n', 'pre') else 40); o = R(x, y, w, h, '#EFE6DC')
        o += poly([(x + 178, y + 34), (x + 240, y + 34), (x + 240, y + h - 8), (x + 160, y + h - 8)], '#D8E3EC' if k in ('n',) else '#D9CC9A', 'stroke="#7C6A55" stroke-width="3"') + ''.join(L(x + 176 - i * 5, y + 58 + i * 26, x + 240, y + 58 + i * 26, '#9A8A74', 1.5) for i in range(3))
        o += poly([(x + 44, y + 40), (x + 176, y + 36), (x + 158, y + h - 6), (x + 138, y + h - 6)], '#F7E7B8' if k in ('n', 'pre') else '#EDB79A') + P(f'M{x+44},{y+40} L{x+138},{y+h-4}', s='#7C6A55', sw=4) + P(f'M{x+177},{y+36} L{x+159},{y+h-4}', s='#7C6A55', sw=3)
        o += L(x + 146, y + h, cx + 2, gy + 26, '#F1A56B', 7) + P(f'M{cx+26},{gy+12} Q{x+170},{y+90} {x+154},{y+h-8} M{cx-26},{gy+14} Q{x+90},{y+90} {x+142},{y+h-8}', s='#B0564A', sw=6) + C(cx, gy, 31, '#FFFFFF', 'stroke="#7C8FA3" stroke-width="3"') + P(f'M{cx-16},{gy-27} Q{cx},{gy-46} {cx+16},{gy-27}', '#DCEBFA', '#7C8FA3', 2.5)
        lid = '#D9483C' if k != 'n' else SK; o += P(f'M{x+40},{y+38} Q{cx-30},{gy-52} {cx},{gy-46} Q{cx+32},{gy-52} {x+178},{y+34}', s=lid, sw=11 if k != 'n' else 6)
        pus = 'stroke="#8A6D1C" stroke-width="2"'
        if k == 'sub': o += P(f'M{x+175},{y+48} Q{x+138},{y+72} {x+165},{y+106}Z', '#E9D24F', '#8A6D1C', 2)
        if k == 'abs': o += EL(x + 104, y + 98, 17, 13, '#E9D24F', pus)
        if k == 'cav': o += EL(x + 150, y + h - 5, 34, 13, '#7A1330', 'stroke="#3E0A1A" stroke-width="2"') + tag(x + 6, y + h - 8, 'clot in the sinus')
        if k == 'n': o += lab(x + 210, y + 26, 'ethmoid', 'middle', '#33414F') + lab(x + 6, y + h - 10, 'orbit, seen from above', f='#33414F')
        return o
    return f
b, h = grid([('Normal', ['A paper-thin wall lies between the', 'orbit and the ethmoid sinus'], orb('n')), ('I. Preseptal', ['Lid only. Eye moves, sees and', 'sits normally'], orb('pre')),
             ('II. Orbital cellulitis', ['Eye pushed forward, moves badly,', 'hurts to move'], orb('orb')), ('III. Subperiosteal abscess', ['Pus along the inner wall. Eye', 'pushed out and to the side'], orb('sub')),
             ('IV. Orbital abscess', ['Pus inside the orbit. Eye fixed,', 'vision falling'], orb('abs')), ('V. Cavernous sinus clot', ['Second eye joins in, nerve palsies,', 'drowsy. ICU'], orb('cav'))], 146)
save('orbital-cellulitis-chandler', h, b, 'Chandler groups of orbital infection, seen from above')
print(len(SEEN), 'drawings')
