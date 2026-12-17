"""Original schematic drawings for the MBBS spotters page. Teaching drawings, not to scale.
Builds on osce_draw.py helpers. Usage: python3 -I spot_draw.py <outdir>  (writes spot-<name>.svg)"""
import math, random, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import osce_draw as o
from osce_draw import svg, grad, fundus_bg, vessels, disc_small, flame, cws, clip_circle, eye_front, small_eye, face, SKIN, W, H

S = {}

# ---------- reused drawings ----------
S['glaucomatous-cupping'] = o.d_glauc_disc
S['crao-cherry-red-spot'] = o.d_crao
S['crvo'] = o.d_crvo
S['dendritic-ulcer'] = o.d_dendrite
S['papilloedema'] = o.d_papill
S['optic-atrophy'] = o.d_atrophy
S['posterior-synechiae'] = o.d_synech
S['leukocoria'] = o.d_leuko
S['congenital-ptosis'] = o.d_ptosis

# ---------- helpers ----------
def lid_closeup(extra_upper='', extra_lower='', extra_eye='', pupil=9):
    """Large single eye with lids, for lid lesions."""
    s = f'<rect width="{W}" height="{H}" fill="{SKIN}"/>'
    s += '<path d="M120 70 Q240 40 360 70" stroke="#6b4a33" stroke-width="10" fill="none" stroke-linecap="round"/>'
    s += small_eye(240, 160, pupil=pupil, scale=2.6)
    s += extra_eye
    # lid crease and lashes
    s += '<path d="M100 132 Q240 70 380 132" fill="none" stroke="#c99a78" stroke-width="2.5"/>'
    for i in range(15):
        x = 118 + i * 17
        y = 160 - 70 * math.sin(math.pi * (x - 101) / 278) * 0.95
        s += f'<path d="M{x} {y:.0f} q-2 -12 -8 -18" stroke="#3a2a20" stroke-width="2" fill="none"/>'
    s += extra_upper + extra_lower
    return s

def front(**kw):
    random.seed(kw.pop('seed', 3))
    return eye_front(**kw)

def fundus(seed=5, pale=False, disc_kw=None, vkw=None, extra='', gid='fb', disc=True):
    random.seed(seed)
    s = fundus_bg(pale=pale, gid=gid) + clip_circle('c' + gid) + f'<g clip-path="url(#c{gid})">'
    s += vessels(330, 145, **(vkw or {}))
    if disc:
        s += disc_small(330, 145, **(disc_kw or {}))
    # macula and fovea
    s += '<circle cx="200" cy="148" r="26" fill="#a8441d" opacity="0.35"/><circle cx="200" cy="148" r="3" fill="#fff3e0" opacity="0.8"/>'
    s += extra + '</g>'
    return s

def dots(n, cx, cy, rx, ry, r, col, seed=0, avoid=None, op=1.0):
    random.seed(seed)
    s = ''
    for _ in range(n):
        x = cx + random.uniform(-rx, rx); y = cy + random.uniform(-ry, ry)
        if avoid and math.hypot(x - avoid[0], y - avoid[1]) < avoid[2]:
            continue
        s += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="{col}" opacity="{op}"/>'
    return s

# ---------- lids ----------
def chalazion():
    up = '<ellipse cx="270" cy="105" rx="34" ry="24" fill="#ecbd98" stroke="#d6a27c" stroke-width="2"/><ellipse cx="262" cy="98" rx="12" ry="7" fill="#f6d6bd" opacity="0.8"/>'
    return svg(lid_closeup(extra_upper=up), 'Drawing of an upper eyelid with a smooth, painless lump away from the lid margin')
S['chalazion'] = chalazion

def stye():
    up = ('<ellipse cx="300" cy="122" rx="24" ry="17" fill="#e3876e" opacity="0.9"/>'
          '<circle cx="303" cy="128" r="6" fill="#f3e27a" stroke="#d9b84a" stroke-width="1"/>'
          '<path d="M270 110 q30 -16 62 4" stroke="#d65a5a" stroke-width="2" fill="none" opacity="0.6"/>')
    return svg(lid_closeup(extra_upper=up), 'Drawing of an upper eyelid with a red, tender swelling at the lid margin pointing at a lash')
S['stye'] = stye

def proptosis():
    eyes = small_eye(170, 140, pupil=8) + small_eye(310, 138, pupil=8, scale=1.3, lower_up=-22)
    # scleral show above and below the right iris
    s = face(eyes)
    return svg(s, 'Drawing of a face with one eye pushed forward, showing white sclera above and below the iris')
S['proptosis'] = proptosis

# ---------- conjunctiva ----------
def pterygium():
    extra = ('<path d="M52 120 Q120 108 180 132 Q190 145 180 158 Q120 182 52 170Z" fill="#e9a8a0" opacity="0.85"/>'
             '<path d="M150 128 Q178 140 186 145 Q178 150 150 162Z" fill="#f1c0b8"/>'
             + ''.join(f'<path d="M{60 + i * 12} {124 + i * 1.2} Q{120 + i * 4} {140} {176} 145" stroke="#c0453b" stroke-width="1.2" fill="none" opacity="0.7"/>' for i in range(8)))
    return svg(front(extra_top=extra), 'Drawing of a triangular fleshy growth from the inner white of the eye onto the cornea')
S['pterygium'] = pterygium

def pinguecula():
    extra = '<ellipse cx="128" cy="146" rx="30" ry="16" fill="#efe2a8" opacity="0.95" stroke="#d8c47a" stroke-width="1.2"/>'
    extra += '<path d="M70 140 Q100 138 112 144" stroke="#d65a5a" stroke-width="1" fill="none" opacity="0.6"/>'
    return svg(front(extra_top=extra), 'Drawing of a small yellowish raised spot on the white of the eye beside the cornea, not crossing onto it')
S['pinguecula'] = pinguecula

def bitot_spot():
    extra = '<path d="M316 140 L372 120 L376 168Z" fill="#f2efe0" stroke="#d9d2b0" stroke-width="1.2"/>'
    extra += dots(26, 350, 145, 18, 16, 2.2, '#ffffff', seed=4)
    extra += '<rect x="0" y="0" width="480" height="300" fill="#e8dcc8" opacity="0.18"/>'
    return svg(front(extra_top=extra), 'Drawing of a dry, foamy, triangular white patch on the outer white of the eye')
S['bitot-spot'] = bitot_spot

def subconjunctival_haemorrhage():
    extra = '<path d="M300 90 Q380 80 410 130 Q420 190 350 210 Q312 200 306 170 Q320 140 300 90Z" fill="#c8211d" opacity="0.92"/>'
    return svg(front(extra_top=extra), 'Drawing of a flat bright red patch on the white of the eye, sparing the cornea')
S['subconjunctival-haemorrhage'] = subconjunctival_haemorrhage

def symblepharon():
    s = f'<rect width="{W}" height="{H}" fill="{SKIN}"/>'
    s += '<ellipse cx="240" cy="130" rx="180" ry="95" fill="#fbf6f1"/>'
    s += '<circle cx="240" cy="110" r="60" fill="#7a5230"/><circle cx="240" cy="110" r="20" fill="#111"/>'
    s += '<path d="M0 0 L480 0 L480 110 Q240 -10 0 110Z" fill="' + SKIN + '"/>'
    # everted lower lid showing the inner pink lining
    s += '<path d="M60 215 Q240 300 420 215 L420 230 Q240 320 60 230Z" fill="#e48c86"/>'
    s += '<path d="M60 205 Q240 250 420 205 L420 215 Q240 300 60 215Z" fill="#f0b0a8"/>'
    for x in (180, 250, 310):
        s += f'<path d="M{x - 14} 192 Q{x} 205 {x - 6} 240 L{x + 10} 240 Q{x + 14} 205 {x + 14} 190Z" fill="#f3c6bf" stroke="#d98f86" stroke-width="1.2"/>'
    s += '<path d="M0 300 L480 300 L480 230 Q240 330 0 230Z" fill="' + SKIN + '"/>'
    return svg(s, 'Drawing of the lower eyelid pulled down, showing bands of tissue joining the lid lining to the eyeball')
S['symblepharon'] = symblepharon

def trachoma_arlt_line():
    s = f'<rect width="{W}" height="{H}" fill="{SKIN}"/>'
    s += '<path d="M60 170 Q240 300 420 170 L420 170 Q240 210 60 170Z" fill="#fbf6f1"/>'
    s += '<path d="M90 170 Q240 230 390 170" fill="#7a5230" opacity="0.0"/>'
    # everted upper lid: tarsal conjunctiva
    s += '<path d="M60 170 Q240 210 420 170 Q430 110 360 70 Q240 40 120 70 Q50 110 60 170Z" fill="#e79a90"/>'
    s += dots(70, 240, 110, 150, 45, 3.2, '#f5c9b8', seed=7, op=0.8)
    s += '<path d="M100 118 Q240 132 380 116" stroke="#fbf6ee" stroke-width="7" fill="none" stroke-linecap="round"/>'
    s += '<path d="M60 170 Q240 210 420 170" stroke="#b9805c" stroke-width="2" fill="none"/>'
    return svg(s, 'Drawing of an everted upper eyelid with a horizontal white scar line on its inner surface')
S['trachoma-arlt-line'] = trachoma_arlt_line

# ---------- cornea ----------
def corneal_ulcer_with_hypopyon():
    extra = ('<ellipse cx="232" cy="128" rx="28" ry="24" fill="#f7f3e6" stroke="#e8dcbc" stroke-width="3"/>'
             '<ellipse cx="232" cy="128" rx="36" ry="32" fill="#eef2f2" opacity="0.45"/>'
             '<path d="M180 196 Q240 222 300 196 L300 196 Z" fill="#fbf7ea"/><path d="M178 192 L302 192 Q290 214 240 217 Q190 214 178 192Z" fill="#f6f1e2"/>')
    return svg(front(pupil=16, injected=True, ciliary=True, extra_top=extra), 'Drawing of a red eye with a white corneal ulcer and a level of white pus at the bottom of the front chamber')
S['corneal-ulcer-with-hypopyon'] = corneal_ulcer_with_hypopyon

def corneal_opacity_leucoma():
    extra = '<path d="M196 120 Q220 92 262 100 Q300 112 296 150 Q292 188 250 192 Q206 196 192 166 Q180 140 196 120Z" fill="#f1f1ec"/><path d="M186 118 Q220 82 268 92 Q312 108 306 152 Q300 200 248 202 Q196 204 182 168 Q170 138 186 118Z" fill="#f1f1ec" opacity="0.4"/>'
    return svg(front(extra_top=extra), 'Drawing of a dense white scar in the centre of the cornea hiding the pupil')
S['corneal-opacity-leucoma'] = corneal_opacity_leucoma

def adherent_leucoma():
    # pupil peaked towards the scar, with iris drawn up to it
    extra_iris = '<path d="M226 152 Q240 110 254 152 Q264 170 240 172 Q216 170 226 152Z" fill="#111"/>'
    extra_top = ('<ellipse cx="262" cy="108" rx="30" ry="24" fill="#f4f4f0"/>'
                 '<path d="M240 118 Q250 112 258 112" stroke="#5a3a20" stroke-width="5" fill="none"/>'
                 '<ellipse cx="262" cy="108" rx="40" ry="32" fill="#f4f4f0" opacity="0.35"/>')
    return svg(front(pupil=0, extra_iris=extra_iris, extra_top=extra_top), 'Drawing of a white corneal scar with the iris stuck to it, pulling the pupil towards the scar')
S['adherent-leucoma'] = adherent_leucoma

def keratoconus_munson_sign():
    s = f'<rect width="{W}" height="{H}" fill="{SKIN}"/>'
    # eye looking down: lower lid indented by the cone
    s += '<path d="M70 130 Q240 70 410 130 Q330 150 280 160 L240 214 L200 160 Q150 150 70 130Z" fill="#fbf6f1" stroke="#b9805c" stroke-width="2"/>'
    s += '<path d="M150 132 Q240 120 330 132 L240 200Z" fill="#7a5230" opacity="0.9"/>'
    s += '<path d="M70 130 Q150 150 200 160 L240 214 L280 160 Q330 150 410 130" fill="none" stroke="#b9805c" stroke-width="4"/>'
    s += '<path d="M60 128 Q240 40 420 128 L420 0 L60 0Z" fill="' + SKIN + '"/>'
    s += '<path d="M80 122 Q240 50 400 122" fill="none" stroke="#3a2a20" stroke-width="3"/>'
    s += '<path d="M240 232 l-8 14 m8 -14 l8 14 m-8 -14 v30" stroke="#7a5a44" stroke-width="2" fill="none"/>'
    s += '<text x="256" y="256" font-size="12" fill="#7a5a44" font-family="Arial">Looking down: V-shaped lower lid</text>'
    return svg(s, 'Drawing of an eye looking down, with the cone-shaped cornea pushing the lower lid into a V shape')
S['keratoconus-munson-sign'] = keratoconus_munson_sign

def arcus_senilis():
    extra = '<circle cx="240" cy="145" r="66" fill="none" stroke="#eef0f2" stroke-width="9" opacity="0.9"/>'
    return svg(front(iris='#5b3a1e', extra_top=extra), 'Drawing of a grey-white ring in the outer cornea with a clear band between it and the edge of the cornea')
S['arcus-senilis'] = arcus_senilis

def kayser_fleischer_ring():
    extra = ('<path d="M174 145 A66 66 0 0 1 306 145" fill="none" stroke="#9a6b1c" stroke-width="10" opacity="0.85"/>'
             '<path d="M174 145 A66 66 0 0 0 306 145" fill="none" stroke="#b07d26" stroke-width="7" opacity="0.65"/>')
    return svg(front(iris='#6b6f4a', extra_top=extra), 'Drawing of a golden-brown ring at the edge of the cornea, most marked at the top and bottom')
S['kayser-fleischer-ring'] = kayser_fleischer_ring

# ---------- lens ----------
def mature_cataract():
    extra = '<circle cx="240" cy="145" r="30" fill="#f2f0e8"/><circle cx="234" cy="139" r="12" fill="#ffffff" opacity="0.6"/>'
    return svg(front(pupil=30, extra_top=extra), 'Drawing of a pearly white pupil due to a fully white lens')
S['mature-cataract'] = mature_cataract

def morgagnian_cataract():
    extra = ('<circle cx="240" cy="145" r="34" fill="#efece0"/>'
             '<ellipse cx="240" cy="163" rx="20" ry="15" fill="#a9772f"/>')
    return svg(front(pupil=34, extra_top=extra), 'Drawing of a milky white lens with a brown nucleus sunk to the bottom')
S['morgagnian-cataract'] = morgagnian_cataract

def pseudophakia():
    extra = ('<circle cx="240" cy="145" r="28" fill="none" stroke="#cfe3f5" stroke-width="2.2" opacity="0.9"/>'
             '<path d="M214 132 Q200 105 230 96" stroke="#cfe3f5" stroke-width="2" fill="none" opacity="0.7"/>'
             '<path d="M266 158 Q280 185 250 194" stroke="#cfe3f5" stroke-width="2" fill="none" opacity="0.7"/>'
             '<circle cx="226" cy="134" r="5" fill="#fff" opacity="0.8"/><circle cx="252" cy="154" r="3" fill="#fff" opacity="0.6"/>')
    return svg(front(pupil=34, extra_top=extra), 'Drawing of a dilated pupil with the shiny edge of an artificial lens visible')
S['pseudophakia'] = pseudophakia

def aphakia():
    extra = '<path d="M233 98 L247 98 L245 110 L235 110Z" fill="#111"/>'
    return svg(front(pupil=24, extra_top=extra), 'Drawing of a very black pupil with no lens reflections and a small surgical gap in the upper iris')
S['aphakia'] = aphakia

def subluxated_lens():
    extra = ('<circle cx="262" cy="120" r="34" fill="#cfd6d8" opacity="0.55"/>'
             '<path d="M232 136 A34 34 0 0 0 290 136" fill="none" stroke="#e8eef0" stroke-width="3"/>'
             + ''.join(f'<path d="M{240 + 30 * math.cos(a):.0f} {145 + 30 * math.sin(a):.0f} L{262 + 34 * math.cos(a):.0f} {120 + 34 * math.sin(a):.0f}" stroke="#e8eef0" stroke-width="1" opacity="0.8"/>' for a in [math.pi * (0.15 + i * 0.07) for i in range(10)]))
    return svg(front(pupil=40, extra_top=extra), 'Drawing of a dilated pupil with the edge of a displaced lens and its stretched fibres visible')
S['subluxated-lens'] = subluxated_lens

# ---------- iris, anterior chamber ----------
def hyphaema():
    extra = '<path d="M176 180 L304 180 Q296 208 240 214 Q184 208 176 180Z" fill="#b51f1a"/><path d="M176 180 L304 180" stroke="#8e1712" stroke-width="2"/>'
    return svg(front(injected=True, extra_top=extra), 'Drawing of an eye with a level of blood at the bottom of the front chamber')
S['hyphaema'] = hyphaema

def iris_coloboma():
    extra_iris = '<path d="M226 152 L196 214 Q210 222 222 218 L254 152Z" fill="#111" transform="rotate(-18 240 145)"/>'
    return svg(front(extra_iris=extra_iris), 'Drawing of a keyhole-shaped pupil with a gap in the lower inner iris')
S['iris-coloboma'] = iris_coloboma

# ---------- fundus ----------
def normal_fundus():
    return svg(fundus(), 'Drawing of a normal fundus with the optic disc, blood vessels and macula')
S['normal-fundus'] = normal_fundus

def npdr():
    random.seed(21)
    e = dots(22, 230, 145, 95, 90, 2.2, '#b0161a', seed=21)
    for i in range(10):
        x = random.uniform(150, 300); y = random.uniform(70, 220)
        e += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{random.uniform(4, 7):.1f}" fill="#8f1515" opacity="0.9"/>'
    for i in range(14):
        a = random.uniform(0, 2 * math.pi); r = random.uniform(22, 40)
        e += f'<circle cx="{200 + r * math.cos(a):.0f}" cy="{148 + r * math.sin(a):.0f}" r="{random.uniform(2, 3.6):.1f}" fill="#f7e27a"/>'
    return svg(fundus(seed=21, extra=e, gid='np'), 'Drawing of a fundus with small red dots, blot haemorrhages and yellow exudates')
S['non-proliferative-diabetic-retinopathy'] = npdr

def pdr():
    e = dots(16, 230, 145, 95, 90, 2.2, '#b0161a', seed=22)
    nv = ''
    random.seed(23)
    for i in range(16):
        a = random.uniform(0, 2 * math.pi)
        nv += f'<path d="M330 145 q{12 * math.cos(a + 0.6):.0f} {12 * math.sin(a + 0.6):.0f} {24 * math.cos(a):.0f} {24 * math.sin(a):.0f}" stroke="#d0261f" stroke-width="1.2" fill="none"/>'
    e += '<path d="M160 230 Q200 200 250 236 L250 300 L160 300Z" fill="#9d1712" opacity="0.75"/>'
    return svg(fundus(seed=22, extra=e + nv, gid='pd'), 'Drawing of a fundus with a tangle of fine new vessels on the optic disc and a patch of bleeding below')
S['proliferative-diabetic-retinopathy'] = pdr

def prp_laser_scars():
    random.seed(24)
    e = ''
    for ring_r in (78, 96, 114):
        for k in range(int(ring_r / 6)):
            a = k * 2 * math.pi / int(ring_r / 6) + ring_r
            x = 240 + ring_r * math.cos(a) * 1.05; y = 145 + ring_r * math.sin(a)
            e += f'<circle cx="{x:.0f}" cy="{y:.0f}" r="4.5" fill="#f3e6cf"/><circle cx="{x:.0f}" cy="{y:.0f}" r="2.6" fill="#3a2516"/>'
    return svg(fundus(seed=24, extra=e, gid='pr'), 'Drawing of a fundus with rows of round pigmented laser scars in the periphery, sparing the centre')
S['prp-laser-scars'] = prp_laser_scars

def hypertensive_retinopathy():
    random.seed(25)
    e = ''
    for x, y, a in ((300, 110, 200), (290, 190, 160), (260, 92, 210), (360, 200, 120), (250, 205, 150)):
        e += flame(x, y, a, 16)
    for x, y in ((270, 120), (280, 175), (240, 100)):
        e += cws(x, y, 1.2)
    # AV nipping where artery crosses vein
    e += '<circle cx="286" cy="117" r="7" fill="#e07b4a"/>'
    return svg(fundus(seed=25, vkw={'thin': True}, extra=e, gid='ht'), 'Drawing of a fundus with narrow arteries, nipping at a crossing, flame haemorrhages and cotton-wool spots')
S['hypertensive-retinopathy'] = hypertensive_retinopathy

def retinitis_pigmentosa():
    random.seed(26)
    e = ''
    for i in range(46):
        a = random.uniform(0, 2 * math.pi); r = random.uniform(70, 120)
        x = 230 + r * math.cos(a); y = 145 + r * math.sin(a) * 0.95
        d = f'M{x:.0f} {y:.0f}'
        for j in range(4):
            d += f' l{random.uniform(-9, 9):.0f} {random.uniform(-9, 9):.0f} m{random.uniform(-4, 4):.0f} {random.uniform(-4, 4):.0f}'
        e += f'<path d="{d}" stroke="#2a1a10" stroke-width="2.4" stroke-linecap="round" fill="none"/>'
    return svg(fundus(seed=26, vkw={'thin': True, 'dil': 0.6}, disc_kw={'pale': True, 'cd': 0.2}, extra=e, gid='rp'), 'Drawing of a fundus with a pale waxy disc, thin vessels and bone-spicule pigment in the mid-periphery')
S['retinitis-pigmentosa'] = retinitis_pigmentosa

def retinal_detachment():
    e = ('<path d="M110 20 Q200 60 300 40 L340 0 L110 0Z" fill="#c9c3b8" opacity="0.0"/>'
         '<path d="M100 60 Q170 110 250 80 Q320 60 370 90 L370 0 L100 0Z" fill="#cdc6ba" opacity="0.92"/>')
    for i in range(6):
        e += f'<path d="M{130 + i * 38} {20 + (i % 2) * 8} q12 30 -4 {58 - i * 3}" stroke="#a9a196" stroke-width="2" fill="none"/>'
    e += '<path d="M250 38 q22 -18 40 4 q-16 12 -20 0 q-6 -10 -20 -4Z" fill="#c0441d"/>'
    return svg(fundus(seed=27, extra=e, gid='rd'), 'Drawing of a fundus with a grey, folded, raised retina in the upper half and a horseshoe-shaped tear')
S['retinal-detachment'] = retinal_detachment

def wet_amd():
    e = ('<ellipse cx="200" cy="148" rx="34" ry="28" fill="#8f1515" opacity="0.85"/>'
         '<ellipse cx="202" cy="146" rx="18" ry="15" fill="#7d8a6c" opacity="0.9"/>'
         + ''.join(f'<circle cx="{200 + 44 * math.cos(a):.0f}" cy="{148 + 38 * math.sin(a):.0f}" r="3" fill="#f7e27a"/>' for a in [i * 0.5 for i in range(12)]))
    return svg(fundus(seed=28, extra=e, gid='am'), 'Drawing of a fundus with a grey-green membrane at the macula surrounded by blood and yellow exudates')
S['wet-amd'] = wet_amd

def myopic_fundus():
    random.seed(29)
    e = ''.join(f'<path d="M{random.uniform(110, 360):.0f} {random.uniform(30, 260):.0f} q{random.uniform(-30, 30):.0f} {random.uniform(-10, 10):.0f} {random.uniform(-50, 50):.0f} {random.uniform(-14, 14):.0f}" stroke="#8a3a17" stroke-width="5" opacity="0.35" fill="none"/>' for _ in range(40))
    e += '<path d="M312 124 A22 26 0 0 0 312 168 Q300 146 312 124Z" fill="#f6ead8"/>'
    e += '<circle cx="205" cy="150" r="6" fill="#2a1a10" opacity="0.8"/>'
    return svg(fundus(seed=29, extra=e, disc_kw={'cd': 0.3}, gid='my'), 'Drawing of a myopic fundus with a striped tessellated background, a crescent beside the disc and a small dark macular spot')
S['myopic-fundus'] = myopic_fundus

if __name__ == '__main__':
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    for k, f in S.items():
        random.seed(sum(map(ord, k)))
        open(os.path.join(out, f'spot-{k}.svg'), 'w').write(f())
    print(len(S))
