# Link the six new tools into the site: calculator hub, pointer boxes, dashboard, sitemap, search index. Idempotent.
import re, sys, json, html
SITE = sys.argv[1]
P = {p['slug']: p for p in json.load(open('/tmp/gen/pages.json', encoding='utf-8'))}
def rd(f): return open(f'{SITE}/{f}', encoding='utf-8').read()
def wr(f, t): open(f'{SITE}/{f}', 'w', encoding='utf-8').write(t)
changed = set()

# 1. eye-calculators.html tiles
TILE = lambda u, a, b: f'<a class="dr-tile" href="{u}.html"><strong>{a}</strong><span>{b}</span><em class="calc-badge">Calculator</em></a>'
t = rd('eye-calculators.html')
if 'ocular-trauma-score-calculator.html' not in t:
    def add_to(t, heading, tiles):
        i = t.index('>' + heading + '</h3>'); j = t.index('<div class="dr-grid calc-grid">', i); k = t.index('</div>', j)
        return t[:k] + tiles + t[k:]
    t = add_to(t, 'Cataract and IOL', TILE('surgical-logbook-cataract-outcome-audit', 'Surgical logbook and cataract audit', 'Log cases by role; PCR rate, vision and refraction within 0.5 D and 1 D against standards'))
    t = add_to(t, 'Retina, glaucoma and clinic tools', TILE('ocular-hypertension-glaucoma-risk-calculator', 'Ocular hypertension risk (OHTS–EGPS)', '5-year risk of glaucoma from age, IOP, CCT, cup-disc ratio and PSD'))
    i = t.index('<h3 class="mt-4" style="color: var(--brand-accent);">Retina, glaucoma and clinic tools</h3>')
    sec = ('<h3 class="mt-4" style="color: var(--brand-accent);">Oculoplasty, trauma, neuro-ophthalmology and uveitis</h3>\n<div class="dr-grid calc-grid">'
           + TILE('thyroid-eye-disease-activity-severity-calculator', 'Thyroid eye disease (CAS and EUGOGO)', 'Activity score, severity grade and the usual next step')
           + TILE('ocular-trauma-score-calculator', 'Ocular Trauma Score', 'Chance of each vision at 6 months after an eye injury')
           + TILE('giant-cell-arteritis-classification-calculator', 'Giant cell arteritis score', '2022 ACR/EULAR classification criteria and urgent next steps')
           + TILE('uveitis-immunosuppression-monitoring-planner', 'Uveitis immunosuppression planner', 'Screening before treatment, usual doses and a dated blood test calendar')
           + '</div>\n')
    t = t[:i] + sec + t[i:]
    t = t.replace('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: November 2026</p>',
                  '<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>', 1)
    wr('eye-calculators.html', t); changed.add('eye-calculators.html')

# 2. pointer boxes on related pages (after the "Last updated" line)
PTR = {
 'thyroid-eye-disease.html': ['thyroid-eye-disease-activity-severity-calculator'],
 'hertel-exophthalmometry.html': ['thyroid-eye-disease-activity-severity-calculator'],
 'openglobe.html': ['ocular-trauma-score-calculator'],
 'gca.html': ['giant-cell-arteritis-classification-calculator'],
 'optic-neuritis-vs-naion-vs-aaion.html': ['giant-cell-arteritis-classification-calculator'],
 'poag-ocular-hypertension.html': ['ocular-hypertension-glaucoma-risk-calculator'],
 'cct-and-iop.html': ['ocular-hypertension-glaucoma-risk-calculator'],
 'glaucoma-target-iop-calculator.html': ['ocular-hypertension-glaucoma-risk-calculator'],
 'uveitis-made-easy.html': ['uveitis-immunosuppression-monitoring-planner'],
 'uveitis-workup.html': ['uveitis-immunosuppression-monitoring-planner'],
 'granulomatous-uveitis-tb-sarcoid-syphilis.html': ['uveitis-immunosuppression-monitoring-planner'],
 'personalised-iol-constant-optimisation-calculator.html': ['surgical-logbook-cataract-outcome-audit'],
 'posterior-capsule-rupture-management.html': ['surgical-logbook-cataract-outcome-audit'],
 'first-six-months-ophthalmology-residency.html': ['surgical-logbook-cataract-outcome-audit'],
}
SHORT = {'thyroid-eye-disease-activity-severity-calculator': ('Thyroid eye disease calculator', 'score CAS, grade EUGOGO severity and see the usual next step'),
 'ocular-trauma-score-calculator': ('Ocular Trauma Score calculator', 'turn the first examination into a 6-month visual prognosis'),
 'giant-cell-arteritis-classification-calculator': ('Giant cell arteritis calculator', 'score the 2022 ACR/EULAR criteria and see the urgent next steps'),
 'ocular-hypertension-glaucoma-risk-calculator': ('Ocular hypertension risk calculator', 'the OHTS–EGPS 5-year risk of glaucoma, worked out on this site'),
 'uveitis-immunosuppression-monitoring-planner': ('Uveitis immunosuppression planner', 'screening before treatment and a dated blood test calendar'),
 'surgical-logbook-cataract-outcome-audit': ('Surgical logbook and cataract audit', 'log your cases and check your PCR rate and refractive outcomes')}
for f, slugs in PTR.items():
    t = rd(f)
    if 'rpc-newtool' in t: continue
    box = ''.join(f'<div class="dr-note rpc-toolnote rpc-newtool" style="font-size:15px;padding:10px 14px"><span class="fa fa-calculator mr-1" aria-hidden="true"></span><b>Calculator:</b> <a href="{s}.html">{SHORT[s][0]}</a>: {SHORT[s][1]}.</div>\n' for s in slugs)
    m = re.search(r'<p class="text-muted"[^>]*>(?:(?!</p>).)*Last updated:[^<]*</p>\n?', t)
    assert m, f
    t = t[:m.end()] + '\n' + box + t[m.end():]
    if f == 'glaucoma-target-iop-calculator.html':
        t = t.replace('For ocular hypertension, use the official OHTS–EGPS calculator to estimate the 5-year risk of glaucoma.',
                      'For ocular hypertension, estimate the 5-year risk of glaucoma with the <a href="ocular-hypertension-glaucoma-risk-calculator.html">OHTS–EGPS risk calculator</a>.')
    wr(f, t); changed.add(f)

# 3. dashboard
f = 'resident-learning-dashboard.html'; t = rd(f)
m = re.search(r'DATA=(\[.*?\]);?\n', t, re.S); D = json.loads(m.group(1))
have = {x['url'] for x in D}; add = []
for s, p in P.items():
    u = s + '.html'
    if u not in have: add.append({'url': u, 't': html.unescape(p['title']), 's': p['dash'][0], 'u': p['dash'][1]})
if add:
    D2 = D + add
    new = json.dumps(D2)
    t = t[:m.start(1)] + new + t[m.end(1):]
    wr(f, t); changed.add(f)
    print('dashboard +', len(add), 'total', len(D2))

# 4. sitemap
f = 'sitemap.xml'; t = rd(f)
ins = ''.join(f'  <url>\n    <loc>https://www.sadbhaavclinic.com/{s}.html</loc>\n    <lastmod>2026-12-16</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n'
              for s in P if f'/{s}.html<' not in t)
if ins:
    t = t.replace('</urlset>', ins + '</urlset>'); wr(f, t); changed.add(f)
for x in ['eye-calculators.html'] + list(PTR):
    pass

# 5. search index
f = 'site-search/search-index.json'; raw = rd(f); S = json.loads(raw)
hv = {x['url'] for x in S}; n0 = len(S)
for s, p in P.items():
    if s + '.html' not in hv: S.append({'title': html.unescape(p['title']), 'url': s + '.html', 'desc': p['desc']})
if len(S) != n0:
    out = json.dumps(S, ensure_ascii=False, indent=1)
    wr(f, out); changed.add(f)
print('changed:', sorted(changed))
