"""Footer: "Medical Associations" column replaced by "Family & Learning" on every page (owner, 28 Dec 2026).
Run:  python3 -I _dev/tools/footer_family.py <site folder>
Safe to run again: it also refreshes the column if LINKS below is changed. Section builders copy the footer
from child-eye-test-age-guide.html, so run this last, after all builders."""
import glob, os, re, sys
R = sys.argv[1] if len(sys.argv) > 1 else "."
TITLE = "Family &amp; Learning"
LINKS = [("bright-kids-corner.html", "Bright Kids Corner"), ("elders-corner.html", "Elders' Corner"),
         ("sanatan-dharma-knowledge.html", "Sanatan Gyan Corner"), ("learn-sanskrit.html", "Learn Sanskrit"),
         ("yoga-pranayam.html", "Yoga and Pranayam"), ("home-exercise.html", "Home Exercise"),
         ("healthy-indian-kitchen.html", "Healthy Indian Kitchen"), ("home-first-aid.html", "Home First Aid"),
         ("family-eye-health.html", "Family Eye Health"), ("family-health-planner.html", "Family Health Planner"),
         ("understand-your-reports.html", "Understand Your Reports"),
         ("caring-for-someone-at-home.html", "Caring for Someone at Home"),
         ("season-by-season-health.html", "Season by Season"),
         ("calm-mind.html", "Calm Mind"),
         ("family-habits.html", "21-Day Family Habits"),
         ("healthy-yatra-travel.html", "Healthy Yatra and Travel"),
         ("explore.html", "Explore Everything")]
for h, _ in LINKS:
    assert os.path.exists(os.path.join(R, h)), "missing page: " + h
PAT = re.compile(r'(<h2 class="ftco-heading-2">)(?:Medical Associations|' + re.escape(TITLE) + r')(</h2>\s*?(\r?\n?)([ \t]*)<ul class="list-unstyled">).*?([ \t]*</ul>)', re.S)
def sub(m):
    nl, ind = m[3], m[4]
    li = nl.join(f'{ind}  <li><a href="{h}"><span class="fa fa-chevron-right mr-2"></span>{t}</a></li>' for h, t in LINKS)
    return m[1] + TITLE + m[2] + nl + li + nl + m[5]
done = same = 0
for f in sorted(glob.glob(os.path.join(R, "*.html"))):
    with open(f, encoding="utf-8", newline="") as h: s = h.read()
    t, n = PAT.subn(sub, s)
    assert n <= 1 and "Medical Associations</h2>" not in t, f
    if "<footer" in s and not n: print("footer without this column:", os.path.basename(f))
    if t != s:
        with open(f, "w", encoding="utf-8", newline="") as h: h.write(t)
        done += 1
    elif n: same += 1
print("changed", done, "already right", same)
