# Two refractive decision trainers (2026-12-11). Modules in _dev/work/m-refr.js; js/refrsim.js = surgsim-core.js + m-refr.js (built at the top of this script),
# loaded only by these two pages, so no other page's surgsim.js cache tag changes.
# Builds each page from the retinal laser simulator page, then adds sitemap entries, surgery-simulator tiles and pointers. Idempotent.
# Usage: python3 -I _dev/tools/build_procsims.py [site]; then run bk/register.py (dashboard, search, counts) and hub_index_sync.py.
import sys, os, re, json, html
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/wsite'); B = 'https://www.sadbhaavclinic.com/'
TPL = 'retinal-laser-prp-barrage-simulator.html'; VER = 'refrsim.js?v=20261211'; DATE = '2026-12-11'
CLOCK = '<span class="fa fa-clock-o mr-1" aria-hidden="true"></span>'
AUDL = {'P': ('for-pg-residents.html', 'PG residents'), 'O': ('for-practising-ophthalmologists.html', 'Practising ophthalmologists'),
        'T': ('optometry.html', 'Optometrists'), 'A': ('allied-eye-care.html', 'Allied eye-care staff')}
HUBN = {'lens.html': 'Lens &amp; Cataract', 'retina.html': 'Retina', 'glaucoma.html': 'Glaucoma', 'cornea.html': 'Cornea &amp; Refractive',
        'pediatricophthalmology.html': 'Paediatric Ophthalmology', 'oculartrauma.html': 'Ocular Trauma'}
TREAT = {'lens.html': ('cataract-surgery.html', 'Cataract Surgery'), 'retina.html': ('retina-treatment.html', 'Retina Treatment'), 'glaucoma.html': ('glaucoma-treatment.html', 'Glaucoma Treatment'),
         'cornea.html': ('lasik-treatment.html', 'Cornea and LASIK Treatment'), 'pediatricophthalmology.html': ('squint-treatment.html', 'Children’s Eye and Squint Treatment'),
         'oculartrauma.html': ('eye-injury-emergency-treatment.html', 'Eye Injury Treatment')}


W = '_dev/work/'
core = open(W + 'surgsim-core.js', encoding='utf-8').read()
open('js/refrsim.js', 'w', encoding='utf-8').write(core.replace(' /*__MODULES__*/', open(W + 'm-refr.js', encoding='utf-8').read() + '\n'))
P = [
 dict(f='lasik-flap-complications-decision-simulator.html', mod='lasikflap', aud='PO', hub='cornea.html', crumb='LASIK Flap Decision Simulator', ptr_name='LASIK flap decision simulator',
  h1='LASIK Flap Decision Simulator: Microkeratome Ring Choice, Free Cap, Buttonhole, Suction Loss, Striae and DLK',
  title='LASIK Flap Decision Simulator: Ring Choice, Free Cap, Buttonhole, Striae, DLK | RPC Rounds',
  desc='Practise the decisions around a LASIK flap: choose the Moria ring, speed and worst-case bed for a real case, then manage a free cap, a buttonhole, suction loss mid-pass, day-1 flap striae and diffuse lamellar keratitis, with feedback on every step.',
  key=['Moria M2 charts use the steepest K; the One Use-Plus plastic-ring chart uses the average K. Lower ring = bigger flap.',
       'Flat corneas risk free caps; steep corneas risk buttonholes. Decide on PRK in clinic, not on the table.',
       'Lost suction: stop the pass. If the cut has begun, abort and do not re-cut today.',
       'Buttonhole or irregular bed: lay the flap back, no laser; surface ablation with mitomycin C later.',
       'Macrostriae: lift, refloat and stroke the same day. DLK stage 3: lift and irrigate. Late "DLK" on steroids: think of pressure-induced keratitis.'],
  lead='Most LASIK flap problems are decided in a few seconds. This trainer puts you in six situations, from choosing the ring to managing day-1 striae and DLK, and explains every choice. It accompanies the <a href="lasik-microkeratome-ring-selection-mel-90-tips.html">LASIK flap guide</a> and the step-by-step <a href="lasik-prk-smile-silk-surgery-simulator.html">LASIK, PRK, SMILE and SILK simulator</a>.',
  how=['Pick a case from the list.', 'Answer each step; a wrong choice explains why and lets you choose again.', 'Watch the drawing change as the case moves on; repeat a case until it is clean.'],
  tech_h='The rules behind the cases', tech=['Ring: steepest K (M2) or average K (One Use-Plus), rounded; check corneal diameter; flap larger than the total ablation zone.',
       'Speed 1 for pachymetry under 530 µm, steepest K over 45 D or a suspect cornea (Moria).',
       'Plan the bed with a worst-case flap; measure your own flaps.',
       'Free cap: keep it moist, epithelium up; ablate only if the bed is regular; replace by the ink marks.',
       'Macrostriae within 24 hours: lift, irrigate, refloat, stroke, bandage lens; later add epithelial removal, hydration and sutures.',
       'DLK: stages 1–2 intensive steroid; stage 3 lift and irrigate; PISK: measure IOP away from the flap and reduce steroid.'],
  mistakes=['Reading the wrong K for the chart.', 'Trusting the number on the head as the flap thickness.', 'Continuing a pass after suction loss.', 'Ablating under a buttonhole.', 'Waiting a week to fix macrostriae.', 'Escalating steroid for a late interface fluid cleft.'],
  cards=[{'f': 'Lower Moria ring number', 'b': ['Bigger flap']}, {'f': 'Free cap risk', 'b': ['Flat cornea, under about 40 D']}, {'f': 'Buttonhole risk', 'b': ['Steep cornea, suction loss, thin flap setting']},
         {'f': 'Macrostriae', 'b': ['Lift, refloat, stroke: ideally within 24 hours']}, {'f': 'DLK stage 3', 'b': ['Lift and irrigate the interface, intensive steroid']},
         {'f': 'PISK', 'b': ['Interface fluid from high IOP on steroids; central applanation falsely low']}],
  src=['Moria M2 / M2 Single Use (ref. 65024) and One Use-Plus (ref. 65041) nomograms', 'Karabela Y et al. Corneal flap thickness with the Moria M2 single-use head 90 microkeratome. Clin Ophthalmol 2017;11:487-92',
       'EyeWiki (AAO): LASIK complications; Free cap after LASIK'],
  tile=('refractive', 'LASIK flap decisions', 'Ring choice, free cap, buttonhole, striae, DLK'),
  ptr='Six flap cases with feedback.', ptr_on=['lasik-microkeratome-ring-selection-mel-90-tips', 'lasik-prk-tips-optical-zone-mitomycin-c'],
  related=[('lasik-microkeratome-ring-selection-mel-90-tips.html', 'LASIK flap guide'), ('lasik-prk-smile-silk-surgery-simulator.html', 'LASIK, PRK, SMILE and SILK simulator'),
           ('lasik-prk-tips-optical-zone-mitomycin-c.html', 'LASIK and PRK tips and tricks'), ('lenticule-extraction-smile-silk-decision-simulator.html', 'Lenticule extraction decision simulator')]),
 dict(f='lenticule-extraction-smile-silk-decision-simulator.html', mod='lenticule', aud='PO', hub='cornea.html', crumb='Lenticule Extraction Decision Simulator', ptr_name='lenticule extraction decision simulator',
  h1='Lenticule Extraction Decision Simulator: SMILE and SILK Docking, Suction Loss, Plane Dissection and Complications',
  title='SMILE and SILK Decision Simulator: Docking, Suction Loss, Dissection | RPC Rounds',
  desc='Practise the decisions in lenticule extraction (SMILE, SMILE pro, SILK, CLEAR): clean docking, black spots and fluid meniscus, the suction-loss rules at each stage, anterior-plane-first dissection with the white ring sign, opaque bubble layer, retained fragments and enhancement options.',
  key=['Dock on a clean, dry cornea; black spots or a fluid meniscus mean release and re-dock before firing.',
       'VisuMax suction loss: under about 10% of the lenticule cut, restart; over 10%, convert to femto-LASIK or surface ablation.',
       'Side cut lost: repeat it with the diameter reduced by about 0.2–0.4 mm; cap cut lost: repeat from the cap cut.',
       'Dissect the anterior plane first; the white ring sign tells you which plane you are in.',
       'Check every lenticule is complete; enhancement is surface ablation on the cap, CIRCLE or thin-flap LASIK.'],
  lead='Lenticule extraction has fewer steps than LASIK, but each one has a rule. Four cases take you through docking, suction loss at different stages, finding the planes and trouble in the pocket. It accompanies the <a href="smile-silk-lenticule-extraction-tips.html">lenticule extraction tips</a> and the step-by-step <a href="lasik-prk-smile-silk-surgery-simulator.html">LASIK, PRK, SMILE and SILK simulator</a>.',
  how=['Pick a case from the list.', 'Answer each step; a wrong choice explains why and lets you choose again.', 'Repeat the suction-loss case until the rules are automatic.'],
  tech_h='The rules behind the cases', tech=['Clean surface, right contact glass, centred eye; no black spots or meniscus before firing.',
       'Suction loss rules (published VisuMax experience): under 10% restart; over 10% convert; lenticule side cut repeat smaller; cap cut repeat; cap side cut repeat smaller.',
       'Open the incision, find the edge, anterior plane first, then posterior; short gentle sweeps for thin lenticules.',
       'Opaque bubble layer: wait or massage; never dissect blind.', 'Inspect the lenticule; remove fragments the same day.'],
  mistakes=['Firing with black spots or a fluid meniscus.', 'Restarting SMILE after a large part of the lenticule was cut.', 'Opening the posterior plane first.', 'Levering on the incision.', 'Not checking the lenticule.'],
  cards=[{'f': 'Suction lost under 10% of the lenticule cut (VisuMax)', 'b': ['Re-dock and restart']}, {'f': 'Suction lost over 10%', 'b': ['Convert: femto-LASIK or surface ablation']},
         {'f': 'Which plane first?', 'b': ['Anterior']}, {'f': 'White ring sign', 'b': ['Beneath the dissector: anterior plane; above it: posterior plane']},
         {'f': 'Whole lenticule retained', 'b': ['CIRCLE: convert the cap to a flap and remove it']}],
  src=['Titiyal JS et al. Small incision lenticule extraction (SMILE) techniques: patient selection and perspectives. Clin Ophthalmol 2018;12:1685-99',
       'Jacob S. Handling KLEx complications. EuroTimes (ESCRS), report from AAO 2025', 'ZEISS VISUMAX 800 brochure (SMILE pro, CentraLign, OcuLign, CIRCLE)',
       'Mehta JS; Pradhan KR, Arba Mosquera S. New lenticule extraction platforms. CRST, February 2021'],
  tile=('refractive', 'SMILE and SILK decisions', 'Docking, suction-loss rules, planes, fragments'),
  ptr='Four lenticule cases with feedback.', ptr_on=['smile-silk-lenticule-extraction-tips'],
  related=[('smile-silk-lenticule-extraction-tips.html', 'Lenticule extraction tips'), ('lasik-prk-smile-silk-surgery-simulator.html', 'LASIK, PRK, SMILE and SILK simulator'),
           ('lasik-flap-complications-decision-simulator.html', 'LASIK flap decision simulator'), ('refractive-laser-platforms-wavelight-visx-nidek-tips.html', 'Refractive laser platform tips')]),
]

def ul(items): return '<ul>' + ''.join('<li>' + i + '</li>' for i in items) + '</ul>'
def ol(items): return '<ol>' + ''.join('<li>' + i + '</li>' for i in items) + '</ol>'
LS = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'

def body(p):
    return ('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>\n<span id="grad-start"></span>\n'
     '<div class="key60" role="note"><p class="key60-h">' + CLOCK + 'Key points in 60 seconds</p>' + ul(p['key']) + '</div>\n'
     '<p class="lead">' + p['lead'] + '</p>\n'
     '<p class="grad-note"><strong>Part of the</strong> <a href="surgery-simulator.html">Surgery Simulator</a>: practise procedures step by step, from cataract surgery to lasers and emergencies.</p>\n'
     '<h2 id="sim" class="grad-section">The simulator</h2>\n<div id="sim-' + p['mod'] + '"></div>\n'
     '<script src="js/' + VER + '"></script>\n<script>SURGSIM.' + p['mod'] + '(document.getElementById("sim-' + p['mod'] + '"));</script>\n'
     '<noscript><p>The simulator needs JavaScript. The notes below still explain every step.</p></noscript>\n'
     '<p class="grad-note"><strong>A teaching model.</strong> This simulator reproduces the decisions and the visible signs, not the feel of real tissue or exact anatomy. It does not replace supervised practice. Doses and settings vary: follow your own unit’s protocol. Original drawings and code.</p>\n'
     '<h2 id="how" class="grad-section">How to use it</h2>' + ol(p['how']) + '\n'
     '<h2 id="technique" class="grad-section">' + p['tech_h'] + '</h2>' + ol(p['tech']) + '\n'
     '<h2 id="mistakes" class="grad-section">Common mistakes</h2>' + ul(p['mistakes']) + '\n'
     '<div class="selftest" data-mode="cards"><h3 class="mt-4" style="color: var(--brand-accent);">Revise with flip cards</h3><script type="application/json">' + json.dumps(p['cards'], ensure_ascii=False) + '</script></div>\n'
     '<script src="js/selftest.js?v=20261106" defer></script>\n'
     '<div class="s3-add">\n<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>\n<ul style="font-size:14px;">\n' + ''.join('<li>' + s + '</li>\n' for s in p['src']) + '</ul>\n</div><!--/s3-add-->\n')

TPLT = open(TPL, encoding='utf-8').read()
OLD_H1 = re.search(r'<h1 class="mb-3 icon-accent-orange">(.*?)</h1>', TPLT).group(1)
for p in P:
    t = TPLT
    t = t.replace(OLD_H1, p['h1'])
    t = re.sub(r'<title>.*?</title>', '<title>' + html.escape(p['title'], quote=False) + '</title>', t, count=1, flags=re.S)
    d = html.escape(p['desc'])
    for k in ['name="description"', 'property="og:description"', 'name="twitter:description"']:
        t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + d + m.group(2), t, count=1)
    for k in ['property="og:title"', 'name="twitter:title"']:
        t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + html.escape(p['h1']) + m.group(2), t, count=1)
    t = re.sub(r'("description": ")[^"]*(")', lambda m: m.group(1) + p['desc'].replace('"', '') + m.group(2), t, count=1)
    t = re.sub(r'"datePublished": "[^"]*"', '"datePublished": "' + DATE + '"', t, count=1)
    t = re.sub(r'"dateModified": "[^"]*"', '"dateModified": "' + DATE + '"', t, count=1)
    hubn = HUBN[p['hub']]
    t = re.sub(r'("position": 3,\s*"name": ")[^"]*(",\s*"item": ")[^"]*(")', lambda m: m.group(1) + html.unescape(hubn) + m.group(2) + B + p['hub'] + m.group(3), t, count=1)
    t = re.sub(r'("position": 4,\s*"name": ")[^"]*(")', lambda m: m.group(1) + p['crumb'] + m.group(2), t, count=1)
    t = t.replace('<span class="mr-2"><a href="retina.html">Retina <i', '<span class="mr-2"><a href="' + p['hub'] + '">' + hubn + ' <i', 1)
    t = t.replace(B + TPL, B + p['f'])
    aud = '<p class="rpc-aud" data-aud="' + p['aud'] + '">For: ' + ' · '.join('<a href="' + AUDL[c][0] + '">' + AUDL[c][1] + '</a>' for c in p['aud']) + '</p>'
    t = re.sub(r'<p class="rpc-aud" data-aud="[A-Z]*">.*?</p>', aud, t, count=1)
    a = t.index('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated:')
    b = t.index('<div class="cite-box"'); t = t[:a] + body(p) + t[b:]
    t = re.sub(r'(<p class="cite-text"[^>]*>Patel D\. ).*?(\. RPC Rounds)', lambda m: m.group(1) + html.escape(p['h1'], quote=False) + m.group(2), t, count=1)
    tr = TREAT[p['hub']]
    t = t.replace('<a href="retina-treatment.html">Retina Treatment at Sadbhaav</a>', '<a href="' + tr[0] + '">' + tr[1] + ' at Sadbhaav</a>', 1)
    rel = '  <ul class="list-unstyled">\n' + ''.join('          <li><a href="' + h + '">' + n + '</a></li>\n' for h, n in p['related']) + '  </ul>'
    t = re.sub(r'(<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\n)\s*<ul class="list-unstyled">.*?</ul>', lambda m: m.group(1) + rel, t, count=1, flags=re.S)
    import sys as _s; _s.path.insert(0, '_dev/tools'); from selfhost_heads import share_block
    t = re.sub(r'<link\s+rel="canonical"\s+href="[^"]+"', '<link rel="canonical" href="' + B + p['f'] + '"', t, count=1)
    t = re.sub(r'<div class="share-links".*?</div>', lambda m: share_block(B + p['f'], p['title'], True), t, count=1, flags=re.S)
    left = t.replace('href="' + TPL + '"', '')
    assert TPL not in left, (p['f'], left[left.index(TPL) - 200:left.index(TPL) + 80])
    open(p['f'], 'w', encoding='utf-8').write(t)
print('pages', len(P))

# sitemap (register.py adds only missing entries; add them here with today's date)
sm = open('sitemap.xml', encoding='utf-8').read()
for p in P:
    if '/' + p['f'] + '</loc>' not in sm:
        sm = sm.replace('</urlset>', '  <url>\n    <loc>' + B + p['f'] + '</loc>\n    <lastmod>' + DATE + '</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>')
open('sitemap.xml', 'w', encoding='utf-8').write(sm)

# surgery-simulator tiles
s = open('surgery-simulator.html', encoding='utf-8').read(); o = s
for p in P:
    if 'href="' + p['f'] + '"' in s: continue
    sec, name, sub = p['tile']
    i = s.index('<h2 id="' + sec + '" class="grad-section">'); j = s.index('</div>', s.index('<div class="dr-grid">', i))
    s = s[:j] + '<a class="dr-tile" href="' + p['f'] + '"><strong>' + name + '</strong><span>' + sub + '</span></a>' + s[j:]
if s != o: open('surgery-simulator.html', 'w', encoding='utf-8').write(s); print('surgery-simulator tiles')

# pointers
n = 0
for p in P:
    cls = 'pq-ptr-' + p['mod']
    PTR = ('<p class="' + cls + '" style="font-size:15px;background:#eef3f8;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px;">'
           '<strong>Practise it:</strong> the <a href="' + p['f'] + '" ' + LS + '>' + p['ptr_name'] + '</a>. ' + p['ptr'] + '</p>')
    PTR = PTR.replace('>rOP laser simulator<', '>ROP laser simulator<').replace('>rGP lens fitting simulator<', '>RGP lens fitting simulator<').replace('>ahmed valve simulator<', '>Ahmed valve simulator<')
    for f in p['ptr_on']:
        f += '.html'; s = open(f, encoding='utf-8').read(); o = s
        s = re.sub(r'\n?<p class="' + cls + '".*?</p>', '', s)
        if '<p class="lead">' in s:
            i = s.index('<p class="lead">'); i = s.index('</p>', i) + 4; s = s[:i] + '\n' + PTR + s[i:]
        else:
            i = s.find('<div class="cite-box'); assert i > 0, f; s = s[:i] + PTR + '\n' + s[i:]
        if s != o: open(f, 'w', encoding='utf-8').write(s); n += 1; print('  changed', f)
print('pointers', n)
