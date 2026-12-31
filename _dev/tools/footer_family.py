"""Footer: the "Family & Learning" column becomes one link in the Patients' Zone column, on every page (owner, 31 Dec 2026).
Run:  python3 -I _dev/tools/footer_family.py <site folder>
Safe to run again. Section builders copy the footer from child-eye-test-age-guide.html, so run this last, after all builders."""
import glob, os, re, sys
R = sys.argv[1] if len(sys.argv) > 1 else "."
LINK = ("explore.html", "Family &amp; Learning")
assert os.path.exists(os.path.join(R, LINK[0]))
COL = re.compile(r'[ \t]*<div class="col-sm-12 col-md">\s*<div class="ftco-footer-widget[^"]*">\s*<h2 class="ftco-heading-2">(?:Medical Associations|Family &amp; Learning)</h2>\s*<ul class="list-unstyled">(?:(?!</ul>).)*</ul>\s*</div>\s*</div>[ \t]*\r?\n', re.S)
ZONE = re.compile(r"""(<h2 class="ftco-heading-2">(?:Patients(?:'|&#x27;|&#39;|’)? Zone|Patient Information)</h2>\s*<ul class="list-unstyled">(?:(?!</ul>).)*</li>)[^<\n]*?(\r?\n)([ \t]*)(</ul>)""", re.S)
done = same = 0
for f in sorted(glob.glob(os.path.join(R, "*.html"))):
    with open(f, encoding="utf-8", newline="") as h: s = h.read()
    i = s.find('<footer class="ftco-footer')
    if i < 0: continue
    t, n = COL.subn("", s[i:])
    li = '<li><a href="%s"><span class="fa fa-chevron-right mr-2"></span>%s</a></li>' % LINK
    if li not in t:
        t, c = ZONE.subn(lambda m: m[1] + m[2] + m[3] + "  " + li + m[2] + m[3] + m[4], t, count=1)
        if c != 1: print("no Patients' Zone list:", os.path.basename(f)); continue
    assert n <= 1 and "Learning</h2>" not in t and "Medical Associations</h2>" not in t, f
    t = s[:i] + t
    if t != s:
        with open(f, "w", encoding="utf-8", newline="") as h: h.write(t)
        done += 1
    else: same += 1
print("changed", done, "already right", same)
