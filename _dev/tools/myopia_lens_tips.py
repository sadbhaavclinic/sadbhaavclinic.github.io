#!/usr/bin/env python3
"""Myopia-control glasses tips (queue 258). Safe to repeat.
Run:  python3 -I _dev/tools/myopia_lens_tips.py <site>
Edits myopia.html, childrens-first-glasses.html, myopia-control-2026.html,
spectacle-lens-types-order-guide.html and the lastmod of these pages in sitemap.xml."""
import re, sys
from pathlib import Path
site = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
DATE = "2027-01-02"
PAGES = ["myopia.html", "childrens-first-glasses.html", "myopia-control-2026.html", "spectacle-lens-types-order-guide.html"]

def block(t, name, html, anchor, before):
    """Replace the marked block, or insert it before/after the one place where anchor occurs."""
    a, b = f"<!-- mlt:{name} -->", f"<!-- /mlt:{name} -->"
    new = a + html + b
    if a in t:
        return re.sub(re.escape(a) + ".*?" + re.escape(b), lambda m: new, t, flags=re.S)
    assert t.count(anchor) == 1, (name, t.count(anchor))
    return t.replace(anchor, new + anchor if before else anchor + new)

def swap(t, old, new):
    if new in t: return t
    assert t.count(old) == 1, (old, t.count(old))
    return t.replace(old, new)

SRC = '<a href="https://doi.org/10.22336/rjo.2026.70" target="_blank" rel="noopener">'

PARENT = """
<h2 id="myopia-glasses-tips" style="scroll-margin-top: 90px;">Tips if your child wears myopia-control glasses</h2>
<p>These glasses look like ordinary glasses, but the outer part of each lens has a special pattern that helps to slow the growth of the eye. How they are worn makes a real difference.</p>
<ul>
<li><b>Wear them all day.</b> Aim for 12 hours or more every day, at school, at home and during holidays. In a two-year study of one lens type (HAL), the children who wore them for at least 12 hours every day benefited most.</li>
<li><b>Allow up to two weeks to settle in.</b> Slight blur at the sides, halos, mild headache or tired eyes can happen at first and usually pass. If they last longer than two weeks, come back for a check.</li>
<li><b>Take care in the first days</b> with steps, bicycles and running games, until your child is used to the new glasses.</li>
<li><b>Look through the centre.</b> The clearest part is the middle of the lens, so teach your child to turn the head, not only the eyes, to look sideways.</li>
<li><b>Keep them in the right place.</b> Glasses that slip down the nose, are bent or are badly scratched may not work as well. Have them adjusted or repaired soon.</li>
<li><b>Keep every check-up.</b> The first is usually 2 to 4 weeks after starting, then about every 6 months, to measure the number and, where possible, the length of the eye.</li>
<li><b>If the number still goes up,</b> do not lose heart and do not stop the glasses. They slow myopia; they do not freeze it. The doctor will check the fit, the power and the hours of wear first, and may then change the lens type or add low-dose atropine drops.</li>
<li><b>Do not stop on your own.</b> Treatment usually continues while the eye is still growing. After stopping, the eyes should be checked at about 6 months and then at least once a year until the number is stable.</li>
</ul>
<p>Tell the doctor if your child has a squint, a lazy eye, a very high number, or a big difference between the two eyes. Many studies of these lenses did not include such children, so they need individual advice.</p>
<p><small>Sources: """ + SRC + """Udenia H, et al. Spectacle-based myopia control in children. Romanian Journal of Ophthalmology, 2026</a>; <a href="https://doi.org/10.1001/jamaophthalmol.2022.0401" target="_blank" rel="noopener">Bao J, et al. JAMA Ophthalmology, 2022</a>.</small></p>

"""

H3 = '<h3 class="mt-4" style="color: var(--brand-accent);"'
DOCTOR = H3[:-1] + """ scroll-margin-top: 90px;" id="lens-tips">Myopia-control spectacles: practical tips</h3>
<p>Drawn mainly from a 2026 review, """ + SRC + """Udenia et al., Romanian Journal of Ophthalmology</a>; the trial papers are listed under Key sources. For lens designs and fitting, see <a href="spectacle-lens-types-order-guide.html#myopia">myopia-control spectacle lenses</a>.</p>
<ul>
<li><b>Prescribe hours, not just lenses.</b> In the 2-year HAL trial the benefit over single-vision lenses was 0.80 D and 0.35 mm overall, and 0.99 D and 0.41 mm in children wearing them at least 12 hours every day. Ask about hours of wear at each visit. The original DIMS trial, where average wear was already high, did not show this link.</li>
<li><b>Treat risk, not only high numbers.</b> Early onset, fast progression, an eye long for age, myopic parents, little outdoor time and heavy near work all favour starting early.</li>
<li><b>See the child early.</b> Review at 2&ndash;4 weeks for adaptation, fit and wear, at 3 months if there is a problem, then every 6 months. Side blur and halos are common at first, and most children stop noticing them in the first fortnight. Until then, ask parents to watch the child on steps, on a bicycle and at play.</li>
<li><b>Do not over-read a small change.</b> If two readings a few months apart differ by only 0.1 mm or so, the difference may be measurement noise. Keep to one biometer and wait for a trend before changing treatment.</li>
<li><b>Some growth is normal.</b> Healthy eyes lengthen too: in the CLEERE cohort, by roughly 0.16 mm a year in emmetropes aged 6&ndash;9, slowing to half of that (0.08 mm) by ages 9&ndash;12. The aim is to bring growth down towards this, not to zero. Use charts that match the child's age, sex and population where available.</li>
<li><b>Know who was left out of the trials.</b> The published results come mostly from children with healthy binocular vision and low to moderate myopia. Be careful in applying them to a child with a squint, a lazy eye, poor stereopsis or an accommodation problem, or with high myopia or very unequal eyes, and review such a child sooner.</li>
</ul>
<div class="table-responsive"><table class="table table-bordered table-sm">
<thead><tr><th>Still progressing? Check in this order</th><th>What to look for</th></tr></thead>
<tbody>
<tr><td>1. Wear</td><td>How many hours on a school day, and on a Sunday? Ask the child as well as the parent</td></tr>
<tr><td>2. Fit</td><td>Look at the glasses on the face: are they sliding, bent, or off-centre for either pupil?</td></tr>
<tr><td>3. Lens</td><td>Confirm that the ordered design was supplied, and look for scratches</td></tr>
<tr><td>4. Power</td><td>Repeat the refraction with cycloplegia; the child should have the full correction</td></tr>
<tr><td>5. Eye length</td><td>Same biometer as before, and a rise seen on more than one visit</td></tr>
<tr><td>6. Habits</td><td>Daylight hours and long spells of close work</td></tr>
<tr><td>7. Only then, the treatment</td><td>Try another optical option or add low-dose atropine, once the family understands the cost, the daily effort and the side effects. What counts as a "poor responder" is not agreed, so this remains a clinical decision</td></tr>
</tbody></table></div>
<p><b>Stopping:</b> there is no set age at which to stop; the usual guide is whether the eye has finished growing. Rebound looks small after optical treatment: a 2024 systematic review found a mean of about 0.04 mm and 0.13 D, less than after atropine or red light, and the 6-year DIMS follow-up found no evidence of rebound. Book a refraction and axial length check for 6 months after the last day of treatment, continue with yearly checks until the readings hold steady, and treat again if the eye starts to lengthen faster than expected.</p>
<p><b>Limits of the evidence:</b> most of the children studied were East Asian, lens companies sponsored several of the trials, and direct comparisons between designs are few. The review also asks for cost studies in India and South Asia.</p>

"""
REFS = ("<li>" + SRC + "Udenia H, et al. Spectacle-based myopia control in children: biological basis, current technologies, and clinical perspectives. Rom J Ophthalmol 2026;70(4):498&ndash;518</a></li>\n"
 '<li><a href="https://doi.org/10.1001/jamaophthalmol.2022.0401" target="_blank" rel="noopener">Bao J, et al. Spectacle lenses with aspherical lenslets for myopia control (2-year HAL trial). JAMA Ophthalmol 2022;140:472&ndash;478</a></li>\n'
 '<li><a href="https://doi.org/10.1038/s41598-023-32700-7" target="_blank" rel="noopener">Long-term myopia control effect and safety in children wearing DIMS spectacle lenses for 6 years. Sci Rep 2023;13:5475</a></li>\n'
 '<li><a href="https://doi.org/10.1111/opo.13277" target="_blank" rel="noopener">Assessing the rebound phenomenon in different myopia control treatments: a systematic review. Ophthalmic Physiol Opt 2024;44:270&ndash;279</a></li>\n')

def edit(name, t):
    if name == "myopia.html":
        t = block(t, "parent", PARENT, "<h2>Why it matters to control myopia</h2>", True)
    elif name == "childrens-first-glasses.html":
        t = block(t, "link", '<li>Already wearing myopia-control glasses? Read the <a href="myopia.html#myopia-glasses-tips">tips for getting the most from them</a>.</li>',
                  '<a href="atropinemyopia.html">atropine for myopia</a>.</li>', False)
    elif name == "myopia-control-2026.html":
        t = block(t, "doctor", DOCTOR, H3 + ">Viva pearls</h3>", True)
        t = block(t, "refs", REFS, "<li>Holden BA et al. Global prevalence", True)
        t = swap(t, "Continue at least into the mid-teens, then taper and monitor for rebound.",
                 "Continue at least into the mid-teens, while the eye is still growing. Taper atropine rather than stopping abruptly, and monitor for rebound after any treatment.")
    else:
        t = swap(t, "Explain full-time wear: at least 10–12 hours a day, including school,", "Explain full-time wear: aim for 12 hours or more a day, including school and holidays,")
        t = block(t, "fit", "<li>Warn the family that slight side blur or halos can take up to two weeks to settle, and to watch the child on steps, on a bicycle and at play until then. Arrange a fit and wear check at 2–4 weeks.</li><li>If the myopia keeps progressing, recheck lens identity, centration, slipping, scratches and hours of wear before the lens is called a failure: see the <a href=\"myopia-control-2026.html#lens-tips\">checklist</a>.</li>",
                  "<li>Replace the lenses when the prescription changes by 0.50 D or more, or if they are badly scratched.</li>", False)
    if name in PAGES[2:]:
        t = re.sub(r"(Last updated: |Updated )(?:October|November) 2026", r"\g<1>January 2027", t)
        t = re.sub(r'("dateModified": ")[\d-]+', r'\g<1>' + DATE, t)
    return t

for p in PAGES:
    f = site / p; old = f.read_text(encoding="utf-8"); new = edit(p, old)
    f.write_text(new, encoding="utf-8"); print(p, "changed" if new != old else "no change")
sm = site / "sitemap.xml"
if sm.exists():
    t = sm.read_text(encoding="utf-8")
    for p in PAGES:
        t, n = re.subn(r"(/" + re.escape(p) + r"</loc>\s*<lastmod>)[\d-]+", r"\g<1>" + DATE, t); assert n == 1, p
    sm.write_text(t, encoding="utf-8")
