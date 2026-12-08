# Expanded retinal laser simulator (7 cases): retitle the page, rewrite its notes, bump surgsim.js, add pointers.
# Idempotent. Usage: cd site && python3 -I _dev/tools/build_retlaser.py
import re, glob, json
PAGE = 'retinal-laser-prp-barrage-simulator.html'
OLD_T = 'Retinal Laser Simulator: Panretinal Photocoagulation and Barrage Laser Practice'
NEW_T = 'Retinal Laser Simulator: PRP, Barrage, Demarcation and Focal Macular Laser Practice'
OLD_D = ('Place laser burns yourself: titrate power, choose spot size, spacing and patterns, and practise panretinal photocoagulation '
         '(avoiding macula, disc and vessels) and barrage laser around a horseshoe tear.')
NEW_D = ('Place laser burns yourself in 7 cases: PRP for PDR (light and dark fundus), sectoral PRP for branch vein occlusion, PRP fill-in, '
         'barrage of a horseshoe tear, demarcation laser for a localised detachment and focal laser for diabetic macular oedema.')
VER_OLD, VER = 'surgsim.js?v=20261201', 'surgsim.js?v=20261207'

def sub1(t, a, b, f):
    if b in t: return t
    assert t.count(a) == 1, (f, a[:60], t.count(a)); return t.replace(a, b)

# ---------- the page ----------
t = open(PAGE, encoding='utf-8').read()
t = t.replace(OLD_T, NEW_T).replace(OLD_D, NEW_D)
t = t.replace('"dateModified": "2026-11-23"', '"dateModified": "2026-12-07"')
t = t.replace('Last updated: November 2026', 'Last updated: December 2026').replace('Updated November 2026. Available at', 'Updated December 2026. Available at')
KEY = ('<ul><li>Titrate to a light grey-white burn; very white burns are too hot.</li><li>Leave about one burn width between burns.</li>'
       '<li>Stay about 3 mm from the fovea and 0.5 mm from the disc; avoid major vessels.</li><li>A full PRP is roughly 1,200–1,600 burns of 500 µm, often in several sessions.</li>'
       '<li>Barrage: 2–3 rows all round a tear on attached retina.</li></ul>')
KEY2 = ('<ul><li>Titrate to a light grey-white burn; very white burns are too hot.</li><li>Leave about one burn width between burns.</li>'
        '<li>Stay about 3 mm from the fovea and 0.5 mm from the disc; avoid major vessels.</li><li>A full PRP is roughly 1,200–1,600 burns of 500 µm, often in several sessions.</li>'
        '<li>Branch vein occlusion: sectoral PRP to the blocked vein’s territory only, once new vessels appear.</li><li>Fill-in: treat the gaps and untreated areas, never old scars.</li>'
        '<li>Barrage and demarcation: 2–3 rows on attached retina; laser does not seal detached retina.</li>'
        '<li>Focal macular laser: 50–100 µm, barely visible burns, never within 500 µm of the foveal centre.</li></ul>')
t = sub1(t, KEY, KEY2, PAGE)
t = sub1(t, '<ol><li>Choose PRP or barrage.</li>', '<ol><li>Choose one of the seven cases (PRP, sectoral PRP, fill-in, barrage, demarcation or focal macular laser).</li>', PAGE)
TEACH = '<h2 id="teach" class="grad-section">What it teaches</h2><p>Short-pulse pattern lasers use smaller, lighter burns and more of them; the zones to avoid are the same.</p>'
TEACH2 = ('<h2 id="teach" class="grad-section">What it teaches</h2>'
          '<ul><li><strong>PRP (cases 1 and 2):</strong> titrating power to the fundus (a dark fundus needs less), spacing, and the zones to avoid.</li>'
          '<li><strong>Sectoral PRP (case 3):</strong> in an ischaemic branch vein occlusion with new vessels, laser covers only the territory of the blocked vein, outside the arcade and above or below the horizontal raphe.</li>'
          '<li><strong>Fill-in (case 4):</strong> a second session treats untreated retina and the gaps between old scars; re-treating pigmented scars adds atrophy and pain without benefit.</li>'
          '<li><strong>Barrage (case 5):</strong> 2–3 rows all round a flat tear, including the anterior side.</li>'
          '<li><strong>Demarcation (case 6):</strong> a continuous line on attached retina round the back and sides of a small, shallow detachment, up to the ora on each side. Burns on detached retina do not take.</li>'
          '<li><strong>Focal macular laser (case 7):</strong> 50–100 µm, barely visible burns on leaking microaneurysms 500–3,000 µm from the centre. Anti-VEGF injections now come first for oedema that involves the centre.</li></ul>'
          '<p>Short-pulse pattern lasers use smaller, lighter burns and more of them; the zones to avoid are the same.</p>')
t = sub1(t, TEACH, TEACH2, PAGE)
MIS = '<ul><li>Treating inside the arcades temporally.</li><li>Hot, overlapping burns.</li><li>Leaving gaps in a barrage.</li></ul>'
MIS2 = ('<ul><li>Treating inside the arcades temporally.</li><li>Hot, overlapping burns.</li><li>Leaving gaps in a barrage or a demarcation line.</li>'
        '<li>Crossing the horizontal raphe in sectoral PRP.</li><li>Re-treating old scars at a fill-in session.</li><li>Lasering detached retina.</li>'
        '<li>White focal burns, or any burn within 500 µm of the foveal centre.</li></ul>')
t = sub1(t, MIS, MIS2, PAGE)
CARDS = '{"f": "Barrage", "b": ["2–3 rows all round the tear, on attached retina"]}]'
CARDS2 = ('{"f": "Barrage", "b": ["2–3 rows all round the tear, on attached retina"]}, '
          '{"f": "Sectoral PRP (BRVO)", "b": ["Only the blocked vein’s territory, once new vessels appear", "Stay above (or below) the horizontal raphe"]}, '
          '{"f": "PRP fill-in", "b": ["Treat gaps and untreated retina", "Do not re-treat old scars"]}, '
          '{"f": "Demarcation laser", "b": ["Continuous line on attached retina round the back and sides", "Up to the ora on each side"]}, '
          '{"f": "Focal macular laser", "b": ["50–100 µm, barely visible burns", "Not within 500 µm of the foveal centre"]}]')
t = sub1(t, CARDS, CARDS2, PAGE)
SRC = '<li>American Academy of Ophthalmology. Diabetic Retinopathy Preferred Practice Pattern</li>\n</ul>'
SRC2 = ('<li>American Academy of Ophthalmology. Diabetic Retinopathy Preferred Practice Pattern</li>\n'
        '<li>Branch Vein Occlusion Study Group. Argon laser scatter photocoagulation for prevention of neovascularization and vitreous hemorrhage in branch vein occlusion. Arch Ophthalmol 1986</li>\n'
        '<li>Early Treatment Diabetic Retinopathy Study Research Group. Photocoagulation for diabetic macular edema (ETDRS report 1). Arch Ophthalmol 1985</li>\n'
        '<li>Writing Committee for the Diabetic Retinopathy Clinical Research Network. Comparison of the modified Early Treatment Diabetic Retinopathy Study and mild macular grid laser photocoagulation strategies for diabetic macular edema. Arch Ophthalmol 2007</li>\n</ul>')
t = sub1(t, SRC, SRC2, PAGE)
open(PAGE, 'w', encoding='utf-8').write(t)

# ---------- every page that loads surgsim.js ----------
nv = 0
for f in glob.glob('*.html'):
    s = open(f, encoding='utf-8').read()
    if VER_OLD in s: open(f, 'w', encoding='utf-8').write(s.replace(VER_OLD, VER)); nv += 1
print('surgsim version bumped on', nv, 'pages')

# ---------- title in listings ----------
for f in ['retina.html', 'site-search/search-index.json', '_dev/tools/batchf.py']:
    s = open(f, encoding='utf-8').read(); o = s
    s = s.replace(OLD_T, NEW_T).replace(OLD_D, NEW_D)
    if s != o: open(f, 'w', encoding='utf-8').write(s); print('retitled in', f)
json.load(open('site-search/search-index.json', encoding='utf-8'))
s = open('surgery-simulator.html', encoding='utf-8').read(); o = s
s = s.replace('<strong>Retinal laser</strong><span>PRP and barrage, burn by burn</span>', '<strong>Retinal laser</strong><span>PRP, sectoral PRP, barrage, demarcation and focal macular laser</span>')
if s != o: open('surgery-simulator.html', 'w', encoding='utf-8').write(s); print('surgery-simulator tile')

# ---------- pointers ----------
LS = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'
PTR = ('<p class="rl-ptr" style="font-size:15px;background:#eef3f8;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px;">'
       '<strong>Practise it:</strong> the <a href="' + PAGE + '" ' + LS + '>retinal laser simulator</a>. Place burns yourself in 7 cases: PRP, sectoral PRP for vein occlusion, '
       'fill-in, barrage, demarcation laser and focal macular laser.</p>')
TARGETS = ['lasers', 'lasers-in-ophthalmology-made-easy', 'lasercomplications', 'retinal-vein-occlusion', 'landmark-trials-retinal-vein-occlusion',
           'dme-oct-biomarkers', 'retinal-detachment-surgery-guide', 'practical-exam-case-retinal-detachment', 'slitlamplaserlens',
           'three-mirror-goldmann-lens-simulator', 'yag-capsulotomy-lpi-slt-laser-simulator']
n = 0
for f in TARGETS:
    f += '.html'; s = open(f, encoding='utf-8').read(); o = s
    s = re.sub(r'\n?<p class="rl-ptr".*?</p>', '', s)
    if '<p class="lead">' in s:
        i = s.index('<p class="lead">'); i = s.index('</p>', i) + 4; s = s[:i] + '\n' + PTR + s[i:]
    else:
        i = s.find('<div class="cite-box'); assert i > 0, f; s = s[:i] + PTR + '\n' + s[i:]
    if s != o: open(f, 'w', encoding='utf-8').write(s); n += 1
print('pointers', n)
