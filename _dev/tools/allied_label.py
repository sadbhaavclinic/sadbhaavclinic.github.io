# Relabel allied eye-care pages: audience line and breadcrumb point to the Allied Eye Care section (idempotent).
# Run after any rebuild of field courses, technician pages or career pages.
import glob, os, re, sys
SITE = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12'
os.chdir(SITE)
pats = ['ophthalmic-nursing-m*.html', 'orthoptics-*.html', 'dispensing-optician-m*.html', 'optician-*.html', 'ocularist-*.html', 'eye-bank-*.html',
        'ophthalmic-imaging-m*.html', 'ophthalmic-imaging-mock-test*.html', 'ophthalmic-imaging-study-course.html', 'ophthalmic-imaging-viva-osce.html', 'low-vision-m*.html', 'low-vision-mock-test*.html', 'low-vision-study-course.html', 'low-vision-viva-osce.html', 'low-vision-rehabilitation-career-guide.html',
        'eye-care-support-*.html', 'ophthalmic-nurse-*.html', 'ophthalmic-technician-*.html', 'eye-ot-assistant-guide.html', 'eye-care-careers.html', 'orthoptist-career-guide.html',
        'ophthalmic-photographer-imaging-career-guide.html', 'allied-eye-care.html', 'ophthtech-decoded*.html']
files = sorted({f for p in pats for f in glob.glob(p)})
AUDLINE = 'For: <a href="allied-eye-care.html">Allied eye-care staff</a>'
n = 0
for f in files:
    t = open(f, encoding='utf-8').read(); o = t
    t = re.sub(r'<p class="rpc-aud" data-aud="T">For: <a href="optometry.html">Optometrists</a>', '<p class="rpc-aud" data-aud="A">' + AUDLINE, t)
    t = t.replace('<p class="rpc-aud" data-aud="T">' + AUDLINE, '<p class="rpc-aud" data-aud="A">' + AUDLINE)
    t = t.replace('<span class="mr-2"><a href="optometry.html">RPC Rounds for Optometrists <i class="fa fa-chevron-right"></i></a></span>',
                  '<span class="mr-2"><a href="allied-eye-care.html">Allied Eye Care <i class="fa fa-chevron-right"></i></a></span>')
    t = t.replace('"name": "RPC Rounds for Optometrists",\n      "item": "https://www.sadbhaavclinic.com/optometry.html"',
                  '"name": "Allied Eye Care",\n      "item": "https://www.sadbhaavclinic.com/allied-eye-care.html"')
    if f == 'allied-eye-care.html':  # hub's own breadcrumb: parent is the blog
        t = t.replace('<span class="mr-2"><a href="allied-eye-care.html">Allied Eye Care <i class="fa fa-chevron-right"></i></a></span>', '')
        t = re.sub(r',\s*\{\s*"@type": "ListItem",\s*"position": 3,\s*"name": "Allied Eye Care",\s*"item": "https://www.sadbhaavclinic.com/allied-eye-care.html"\s*\}', '', t)
        t = t.replace('"position": 4,', '"position": 3,')
    if t != o:
        open(f, 'w', encoding='utf-8').write(t); n += 1
print('files', len(files), 'changed', n)

# dashboard: audience code A for allied pages
import json
d = 'resident-learning-dashboard.html'; t = open(d, encoding='utf-8').read()
m = re.search(r'var AUD=(\{.*?\});', t, re.S); AUD = json.loads(m.group(1))
k = 0
for f in files:
    if f in AUD and AUD[f] == 'T': AUD[f] = 'A'; k += 1
t = t[:m.start(1)] + json.dumps(dict(sorted(AUD.items())), ensure_ascii=False, separators=(',', ':')) + t[m.end(1):]
if '"A":"Allied eye-care staff"' not in t:
    t = t.replace('"T":"Optometrists",', '"T":"Optometrists","A":"Allied eye-care staff",', 1)
open(d, 'w', encoding='utf-8').write(t); print('dashboard aud A', k)
