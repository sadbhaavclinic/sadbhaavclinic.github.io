"""Original line figures for the yoga pages. A pose is a set of joint angles (0 = right, 90 = up, 180 = left), so limbs always keep
their length. svg(id, who) returns an inline SVG; colours come from css/yoga.css (--sk skin, --tp top, --lg trousers, --hr hair)."""
from math import cos, sin, radians as R
W, H, FLOOR = 240, 200, 182
SIZE = {"adult": dict(t=50, ua=24, fa=24, th=39, sh=38, hd=12.5, nk=17), "child": dict(t=40, ua=18, fa=18, th=28, sh=27, hd=14.5, nk=18)}
def go(p, a, d): return (p[0] + d * cos(R(a)), p[1] - d * sin(R(a)))
f = lambda v: ("%.1f" % v).rstrip("0").rstrip(".")
pt = lambda p: "%s %s" % (f(p[0]), f(p[1]))

# t: hip to neck angle, b: back curve (+ rounds towards the left of travel), h: neck to head angle, front: view from the front,
# arms and legs: far limb first, near limb second; legs are (thigh, shin, foot). up: lift above the floor. prop: chair, wall, cushion, block
P = {
 "tadasana": dict(front=1, t=90, h=90, arms=[(98, 88), (82, 92)], legs=[(-91, -90, 200), (-89, -90, -20)], tiptoe=1),
 "samasthiti": dict(front=1, t=90, h=90, arms=[(-112, -100), (-68, -80)], legs=[(-92, -90, 200), (-88, -90, -20)]),
 "vrikshasana": dict(front=1, t=90, h=90, arms=[(118, 66), (62, 114)], legs=[(-90, -90, 200), (-28, 196, 230)]),
 "trikonasana": dict(front=1, t=22, h=22, arms=[(90, 90), (-90, -92)], legs=[(-122, -122, 180), (-58, -58, 0)]),
 "virabhadrasana": dict(front=1, t=90, h=90, arms=[(180, 180), (0, 0)], legs=[(-148, -150, 180), (-14, -90, 0)], look=1),
 "utkatasana": dict(t=66, h=72, arms=[(62, 62), (56, 58)], legs=[(-22, -112, 0), (-22, -112, 0)]),
 "marjari": dict(t=0, b=-13, h=-42, arms=[(-90, -90), (-90, -90)], legs=[(-90, 180, 180), (-90, 180, 180)]),
 "bitila": dict(t=0, b=11, h=38, arms=[(-90, -90), (-90, -90)], legs=[(-90, 180, 180), (-90, 180, 180)]),
 "shashankasana": dict(t=-16, b=-9, h=-34, arms=[(-10, 2), (-14, 0)], legs=[(-4, 180, 180), (-4, 180, 180)]),
 "parvatasana": dict(t=-46, h=-62, arms=[(-46, -46), (-46, -46)], legs=[(-112, -112, -30), (-112, -112, -30)]),
 "bhujangasana": dict(t=34, b=12, h=62, arms=[(-108, -68), (-108, -68)], legs=[(181, 180, 180), (181, 180, 180)]),
 "shalabhasana": dict(t=2, b=0, h=12, arms=[(182, 181), (184, 182)], legs=[(158, 158, 158), (181, 180, 180)]),
 "makarasana": dict(t=3, b=3, h=20, arms=[(-14, 176), (-20, 172)], legs=[(181, 180, 180), (181, 180, 180)]),
 "setu": dict(t=208, b=-6, h=186, arms=[(-8, 0), (-6, 0)], legs=[(10, -88, 0), (10, -88, 0)]),
 "vakrasana": dict(t=96, h=94, arms=[(-128, -112), (-28, -74)], legs=[(0, 0, 70), (52, -62, 0)], back=1),
 "vajrasana": dict(t=90, h=90, arms=[(-78, -24), (-80, -20)], legs=[(-2, 180, 180), (-2, 180, 180)]),
 "simhasana": dict(t=80, h=80, arms=[(-58, -44), (-62, -46)], legs=[(-2, 180, 180), (-2, 180, 180)], lion=1),
 "bhadrasana": dict(front=1, t=90, h=90, arms=[(-108, -70), (-72, -110)], legs=[(190, -22, 0), (-10, 202, 0)], sit=1),
 "sukhasana": dict(front=1, t=90, h=90, arms=[(-122, -128), (-58, -52)], legs=[(192, -12, 0), (-12, 192, 0)], sit=1),
 "nadi": dict(front=1, t=90, h=90, arms=[(-122, -128), (-50, 104)], legs=[(192, -12, 0), (-12, 192, 0)], sit=1),
 "bhramari": dict(front=1, t=90, h=90, arms=[(200, 52), (-20, 128)], legs=[(192, -12, 0), (-12, 192, 0)], sit=1),
 "belly": dict(front=1, t=90, h=90, arms=[(-125, -5), (-55, 185)], legs=[(192, -12, 0), (-12, 192, 0)], sit=1),
 "pavanmukt": dict(t=182, h=176, arms=[(18, 40), (14, 36)], legs=[(0, 0, 60), (128, -18, 0)]),
 "shavasana": dict(t=180, h=180, arms=[(-8, 0), (-10, 0)], legs=[(0, 0, 70), (0, 0, 60)]),
 "sidelie": dict(t=180, h=178, arms=[(-24, 160), (-30, 20)], legs=[(18, -38, 0), (6, -30, 0)], pillow=1),
 "legschair": dict(t=180, h=180, arms=[(-8, 0), (-10, 0)], legs=[(80, 0, 60), (80, 0, 60)], prop="seat"),
 # with a chair or a wall
 "tada-chair": dict(front=1, t=90, h=90, arms=[(98, 90), (-60, -20)], legs=[(-92, -90, 200), (-88, -90, -20)], prop="chairR"),
 "vriksha-wall": dict(front=1, t=90, h=90, arms=[(-116, -96), (6, 30)], legs=[(-34, 238, 240), (-90, -90, -20)], prop="wall"),
 "half-bend": dict(t=4, h=4, arms=[(-6, -6), (-8, -8)], legs=[(-92, -90, 0), (-90, -90, 0)], prop="chairF"),
 "seat-cat": dict(t=84, b=-9, h=48, arms=[(-54, -20), (-58, -20)], legs=[(0, -90, 0), (0, -90, 0)], prop="seatB"),
 "seat-cow": dict(t=88, b=8, h=104, arms=[(-64, -14), (-66, -14)], legs=[(0, -90, 0), (0, -90, 0)], prop="seatB"),
 "seat-twist": dict(t=92, h=92, arms=[(-120, -150), (-40, -30)], legs=[(0, -90, 0), (0, -90, 0)], prop="seatB", back=1),
 "seat-breathe": dict(t=90, h=90, arms=[(-62, -16), (-64, -14)], legs=[(0, -90, 0), (0, -90, 0)], prop="seatB"),
 "lunge-chair": dict(t=80, h=82, arms=[(-30, -14), (-34, -14)], legs=[(-122, -132, -40), (-36, -92, 0)], prop="chairN"),
 # sun salutation
 "sn1": dict(t=90, h=90, arms=[(-76, 56), (-76, 56)], legs=[(-90, -90, 0), (-90, -90, 0)]),
 "sn2": dict(t=100, b=5, h=112, arms=[(108, 110), (104, 106)], legs=[(-86, -91, 0), (-86, -91, 0)]),
 "sn3": dict(t=-72, b=-6, h=-88, arms=[(-96, -88), (-98, -90)], legs=[(-88, -92, 0), (-88, -92, 0)]),
 "sn4": dict(t=52, b=7, h=66, arms=[(-84, -88), (-86, -90)], legs=[(-150, 180, 180), (32, -100, 0)]),
 "sn6": dict(t=-34, b=7, h=8, arms=[(152, -66), (152, -66)], legs=[(-128, 176, 200), (-128, 176, 200)]),
}
def frame(q, z):
    hip = (0, 0); fr = q.get("front"); neck = go(hip, q["t"], z["t"]); n = q["t"] + 90
    so = 11 if fr else 0; ho = 6 if fr else 0
    sh = go(neck, q["t"] + 180, 5); S = [go(sh, n, so), go(sh, n, -so)]; Hh = [go(hip, n, ho), go(hip, n, -ho)]
    if fr and abs(q["t"] - 90) > 30: S = [go(sh, 90, 6), go(sh, -90, 4)]; Hh = [go(hip, 180, 5), go(hip, 0, 5)]
    head = go(neck, q["h"], z["nk"])
    arms = []
    for s, (a, b) in zip(S, q["arms"]): e = go(s, a, z["ua"]); arms.append((s, e, go(e, b, z["fa"])))
    legs = []
    for s, (a, b, c) in zip(Hh, q["legs"]):
        k = go(s, a, z["th"]); an = go(k, b, z["sh"]); legs.append((s, k, an, go(an, c, 11)))
    mid = go(((hip[0] + neck[0]) / 2, (hip[1] + neck[1]) / 2), q["t"] - 90, q.get("b", 0))
    ctl = (2 * mid[0] - (hip[0] + neck[0]) / 2, 2 * mid[1] - (hip[1] + neck[1]) / 2)
    return hip, neck, ctl, head, arms, legs
def path(ps, w, c, extra=""): return '<path d="M%s" fill="none" stroke="var(--%s)" stroke-width="%s"%s/>' % ("L".join(pt(p) for p in ps), c, f(w), extra)
def chair(x, seat, flip=1, back=46):
    d = 34 * flip; s = 'stroke="var(--pr)" stroke-width="5" fill="none"'
    return '<path d="M%s %sH%sM%s %sV%sM%s %sV%sM%s %sV%s" %s/>' % (f(x), f(seat), f(x + d), f(x + 2 * flip), f(seat), FLOOR, f(x + d - 2 * flip), f(seat), FLOOR, f(x + d - (0 if back else 2 * flip)), f(seat), f(seat - back), s)
def svg(name, who="adult", label="", mat=True, bare=False):
    q = P[name]; z = SIZE.get(who, SIZE["adult"]); k = .8 if who == "child" else 1
    hip, neck, ctl, head, arms, legs = frame(q, z)
    lw, aw, tw = 13 * k, 8.5 * k, (21 if not q.get("front") else 18) * k
    low = [(hip[1], tw / 2 + 1), (neck[1], tw / 2), (head[1], z["hd"])] + [(p[1], aw / 2) for a in arms for p in a[1:]] + [(p[1], lw / 2) for l in legs for p in l[1:3]] + [(l[3][1], 4) for l in legs]
    dy = FLOOR - max(a + b for a, b in low) - q.get("up", 0)
    xs = [head[0] - z["hd"], head[0] + z["hd"]] + [p[0] for l in arms + legs for p in l]
    lo, hi = min(xs), max(xs); pr = q.get("prop")
    if pr == "chairR": hi += 22
    if pr == "chairF": hi += 30
    if pr == "chairN": hi += 26
    if pr == "wall": hi += 6
    dx = W / 2 - (lo + hi) / 2
    m = lambda p: (p[0] + dx, p[1] + dy)
    hip, neck, ctl, head = map(m, (hip, neck, ctl, head)); arms = [tuple(map(m, a)) for a in arms]; legs = [tuple(map(m, l)) for l in legs]
    o = []; fr = q.get("front")
    def arm(a, far):
        dim = ' opacity=".999"' if not far else ""
        o.append(path(a, aw, "sf" if far and not fr else "sk")); s, e = a[0], a[1]; o.append(path([s, ((s[0] + e[0] * 1.2) / 2.2, (s[1] + e[1] * 1.2) / 2.2)], aw + 2.5, "tf" if far and not fr else "tp"))
    def leg(l, far):
        c = "lf" if far and not fr else "lg"; o.append(path([l[2], l[3]], 7.5 * k, "sf" if far and not fr else "sk")); o.append(path(l[:3], lw, c))
    # props behind
    if pr == "wall": x = arms[1][2][0] + 5; o.append('<path d="M%s 14V%s" stroke="var(--pr)" stroke-width="7"/>' % (f(x), FLOOR))
    if pr in ("chairF", "chairN"): hx, hy = arms[1][2]; o.append(chair(hx + 34, 138, -1, 138 - hy - 3))
    if pr == "seatB": o.append(chair(hip[0] + 24, hip[1] + 14, -1, 50))
    if pr == "seat": x = legs[1][1][0]; o.append(chair(x + 8, legs[1][1][1] + 10, 1, 40))
    if q.get("pillow"): o.append('<rect x="%s" y="%s" width="42" height="13" rx="6" fill="var(--pr)"/>' % (f(head[0] - 22), f(FLOOR - 13)))
    arm(arms[0], 1) if not fr else None
    if q.get("back"): arm(arms[0], 1)
    leg(legs[0], 1)
    if fr: leg(legs[1], 0)
    # hair, neck, torso, head
    o.append(path([neck, head], 9 * k, "sk"))
    if fr:
        t = q["t"]; n = t + 90; b = [go(neck, n, 9 * k), go(hip, n, 5 * k), go(hip, n, -5 * k), go(neck, n, -9 * k)]; b = [go(b[0], t, -4)] + b[1:3] + [go(b[3], t, -4)]
        o.append('<path d="M%sZ" fill="var(--tp)" stroke="var(--tp)" stroke-width="%s"/>' % ("L".join(map(pt, b)), f(13 * k)))
    else: o.append('<path d="M%sQ%s %s" fill="none" stroke="var(--tp)" stroke-width="%s"/>' % (pt(hip), pt(ctl), pt(neck), f(tw)))
    r = z["hd"]; a = q["h"]
    if fr:
        up = a; bun = go(head, up, r + 3); o.append('<circle cx="%s" cy="%s" r="%s" fill="var(--hr)"/>' % (f(bun[0]), f(bun[1]), f(r * .42)))
        o.append('<circle cx="%s" cy="%s" r="%s" fill="var(--hr)"/>' % (f(head[0]), f(head[1]), f(r))); c = go(head, up + 180, r * .28)
        o.append('<circle cx="%s" cy="%s" r="%s" fill="var(--sk)"/>' % (f(c[0]), f(c[1]), f(r * .76)))
    else:
        s = -90 if name not in ("shavasana", "pavanmukt", "setu", "legschair", "sidelie") else -90
        face = a + s; o.append('<circle cx="%s" cy="%s" r="%s" fill="var(--sk)"/>' % (f(head[0]), f(head[1]), f(r)))
        A = go(head, face + 62, r); B = go(head, face - 118, r)
        o.append('<path d="M%sA%s %s 0 0 0 %sZ" fill="var(--hr)"/>' % (pt(A), f(r), f(r), pt(go(head, face + 205, r))))
        nose = go(head, face - 4, r + 1.5); o.append('<circle cx="%s" cy="%s" r="2.2" fill="var(--sk)"/>' % (f(nose[0]), f(nose[1])))
        bn = go(head, face + 160, r + 2); o.append('<circle cx="%s" cy="%s" r="%s" fill="var(--hr)"/>' % (f(bn[0]), f(bn[1]), f(r * .38)))
        if q.get("lion"): g = go(head, face - 32, r + 3); o.append(path([go(head, face - 28, r - 2), g], 4, "tp"))
    if not fr: leg(legs[1], 0)
    if fr: arm(arms[0], 0)
    arm(arms[1], 0)
    if pr == "chairR": hx, hy = arms[1][2]; o.append(chair(hx + 32, 138, -1, 138 - hy - 3))
    body = "".join(o); pts = [head] + [p for l in arms + legs for p in l]
    top = max(0, min(min(p[1] for p in pts) - 9, head[1] - z["hd"] * 2 - 1, 92))
    if pr == "wall": top = 6
    if bare: return body, min([p[0] for p in pts] + [head[0] - z["hd"] - 5]) - 9, max([p[0] for p in pts] + [head[0] + z["hd"]]) + 9 + (30 if pr in ("chairR", "chairF", "chairN") else 0)
    mt = '<path class="mat" d="M14 187H226" stroke="var(--mat)" stroke-width="7"/>' if mat else ""
    return '<svg viewBox="0 %s %d %s" role="img" aria-label="%s" stroke-linecap="round" stroke-linejoin="round">%s%s</svg>' % (f(top), W, f(192 - top), label, mt, body)
def row(names, who="adult", gap=20, cls="", sun=None):
    """Several figures standing on one line, for the page tops."""
    x = 0; o = []
    for n in names: b, lo, hi = svg(n, who, bare=True); o.append('<g transform="translate(%s 0)">%s</g>' % (f(x - lo), b)); x += hi - lo + gap
    w = x - gap; c = '<circle class="sun" cx="%s" cy="182" r="%s"/>' % (f(w / 2 if sun is None else w * sun), f(min(150, max(96, w * .13))))
    return '<svg class="%s" viewBox="0 -6 %s 188" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">%s%s</svg>' % (cls, f(w), c, "".join(o))
if __name__ == "__main__":
    import sys
    v = "--sk:#B5734A;--sf:#8F5836;--tp:#F0654A;--tf:#C94B33;--lg:#2C2F78;--lf:#1E2056;--hr:#1B1836;--pr:#9C8FC4;--mat:#C9C6EC"
    who = sys.argv[1]
    print('<body style="margin:10px;background:#fff;font:13px sans-serif;%s"><div style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px">' % v + "".join("<div>%s<br>%s</div>" % (svg(n, who, n), n) for n in P) + "</div>")
