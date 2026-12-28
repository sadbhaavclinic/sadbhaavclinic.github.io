#!/usr/bin/env python3
"""Draws images/sanatan-banner.svg: gold line work on deep maroon (a lotus mandala rising behind a temple, one lamp).
Run from the site folder:  python3 _dev/tools/make_sanatan_banner.py"""
import math
G = "#D9B56C"; cx, cy = 1190, 262; o = []
def petal(r1, r2, w, a):
    A = math.radians(a); ux, uy = math.sin(A), -math.cos(A); vx, vy = -uy, ux
    p = lambda r, s: "%.1f %.1f" % (cx + ux * r + vx * s, cy + uy * r + vy * s); m = r1 + (r2 - r1) * .5
    return "M%s C%s %s %s C%s %s %sZ" % (p(r1, 0), p(m - 6, w), p(m + 14, w), p(r2, 0), p(m + 14, -w), p(m - 6, -w), p(r1, 0))
for n, r1, r2, w, off, op in ((12, 96, 150, 21, 0, .85), (24, 154, 204, 15, 7.5, .55), (36, 210, 246, 11, 0, .32)):
    o.append('<path d="%s" fill="none" stroke="%s" stroke-width="1.6" opacity="%s"/>' % ("".join(petal(r1, r2, w, off + i * 360 / n) for i in range(n)), G, op))
for r, op in ((90, .9), (152, .5), (207, .4), (250, .3), (258, .18)): o.append('<circle cx="%d" cy="%d" r="%d" fill="none" stroke="%s" stroke-width="1.4" opacity="%s"/>' % (cx, cy, r, G, op))
def shikhara(x, base, h, w, sw):
    t = base - h; n = w * .16
    s = '<path d="M{a} {b} V{c} C{a} {d} {e} {f} {g} {t} H{g2} C{e2} {f} {a2} {d} {a2} {c} V{b}Z" fill="#43131A" stroke="{G}" stroke-width="{sw}"/>'.format(a=x - w / 2, a2=x + w / 2, b=base, c=base - h * .28, d=base - h * .62, e=x - n * 2.0, e2=x + n * 2.0, f=t + h * .18, g=x - n, g2=x + n, t=t, G=G, sw=sw)
    for k in (.33, .66):  # ribs that follow the curve
        for q in (-1, 1): s += '<path d="M{0} {1} V{2} C{0} {3} {4} {5} {6} {7}" fill="none" stroke="{8}" stroke-width="1" opacity=".55"/>'.format(x + q * w / 2 * k, base, base - h * .28, base - h * .62, x + q * n * 2 * k, t + h * .18, x + q * n * k, t, G)
    s += '<ellipse cx="%s" cy="%s" rx="%s" ry="%s" fill="#43131A" stroke="%s" stroke-width="%s"/>' % (x, t - 5, n * 1.5, n * .42, G, sw)
    s += '<path d="M{0} {1} c-{2} -{2} -{2} -{3} 0 -{4} c{2} {5} {2} {6} 0 {4}Z" fill="{7}"/>'.format(x, t - 9, n * .7, n * 1.2, n * 1.7, n * .5, n, G)
    return s
o += [shikhara(1068, 430, 170, 104, 1.6), shikhara(1312, 430, 170, 104, 1.6), shikhara(1190, 430, 268, 168, 2)]
o.append('<path d="M1164 430 V376 q0 -30 26 -44 q26 14 26 44 V430Z" fill="#E9C878"/><path d="M1190 424 c-13 -10 -9 -24 0 -38 c9 14 13 28 0 38Z" fill="#7A1F22"/>')
o.append('<g fill="none" stroke="%s" stroke-width="1.6"><path d="M960 430 H1420 V442 H960Z M930 442 H1450 V456 H930Z"/></g>' % G)
o.append('<path d="M0 456 H1600" stroke="%s" stroke-width="1.6" opacity=".8"/><path d="M0 462 H1600" stroke="%s" stroke-width=".8" opacity=".5"/>' % (G, G))
o.append('<g fill="%s" opacity=".75">%s</g>' % (G, "".join('<path d="M%d 481 l9 -9 l9 9 l-9 9Z"/><circle cx="%d" cy="481" r="1.8"/>' % (x, x + 34) for x in range(-9, 1600, 50))))
open("images/sanatan-banner.svg", "w").write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 500" preserveAspectRatio="xMaxYMid slice"><defs><radialGradient id="k" cx=".74" cy=".5" r=".8"><stop offset="0" stop-color="#7A2A2A"/><stop offset=".45" stop-color="#541A20"/><stop offset="1" stop-color="#351017"/></radialGradient></defs><rect width="1600" height="500" fill="url(#k)"/>' + "".join(o) + "</svg>\n")
