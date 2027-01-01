# Animated operations (js/surgery-play/*.js, css/surgery-play.css): puts the player and the written steps on the operation pages,
# builds phaco-surgery-steps-simulator.html and the hub animated-eye-surgery.html, adds hub tiles, links from related pages,
# sitemap, search, dashboard and the sitewide counts. Idempotent.
# First: node _dev/work/surgery-play/export.js <site> <playwright>   (writes steps.json and images/surgery-play/*.webp)
# Usage: python3 -I _dev/tools/build_surgplay.py <site>; then hub_index_sync.py, selfhost_heads.py, check.py
import sys, os, re, json, html, glob
os.chdir(sys.argv[1]); B = 'https://www.sadbhaavclinic.com/'; DATE = '2026-12-31'; VER = '20261231'
S = json.load(open('_dev/work/surgery-play/steps.json', encoding='utf-8'))
NS = sum(len(o['steps']) for o in S.values()); NOP = sum(1 for o in S.values() if not o['idea']); NID = len(S) - NOP; e = lambda x: html.escape(x, quote=False)
LS = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'
CLOCK = '<span class="fa fa-clock-o mr-1" aria-hidden="true"></span>'
# page: (script files in load order, operations, intro[, heading to go above])
PG = {
 'lacrimal-dcr-surgery-simulator.html': ('lacrimal lacrimal2', ['dcr', 'endodcr', 'probing'], 'Three operations: external DCR through the skin, endonasal DCR through the nose, and probing for a baby with a blocked tear duct.'),
 'trabeculectomy-steps-simulator.html': ('glaucoma', ['trabeculectomy'], 'From the conjunctival flap to the filtering bleb.'),
 'ahmed-valve-glaucoma-drainage-device-simulator.html': ('glaucoma', ['ahmed'], 'From priming the valve to covering the tube.'),
 'ptosis-surgery-simulator.html': ('lids', ['levator', 'sling'], 'Two operations: levator resection when the muscle works, frontalis sling when it does not.'),
 'entropion-ectropion-surgery-simulator.html': ('lids', ['entropion', 'ectropion'], 'Two operations: one for a lower lid that turns in, one for a lid that hangs out.'),
 'strabismus-surgery-steps-simulator.html': ('squint squint2', ['recession', 'resection', 'ioweak'], 'Three operations: medial rectus recession to weaken, lateral rectus resection to strengthen, and inferior oblique recession for an eye that shoots up as it turns in.'),
 'msics-steps-simulator.html': ('cataract', ['msics'], 'From the scleral tunnel to a lens in the bag.'),
 'pterygium-surgery-simulator.html': ('cornea', ['pterygium'], 'From lifting the head to a thin graft, limbus to limbus.'),
 'keratoplasty-suturing-simulator.html': ('cornea refractive', ['pk', 'dalk'], 'Two operations: a full-thickness graft with 16 even sutures, and DALK, which keeps the patient’s own inner layer.'),
 'dmek-dsaek-simulator.html': ('cornea', ['dsaek', 'dmek'], 'Two operations side by side: DSAEK with a thin slice of cornea, DMEK with the bare membrane.'),
 'vitrectomy-steps-simulator.html': ('retina', ['vitrectomy'], 'From the ports to the gas bubble, for a retinal detachment.'),
 'retinal-detachment-surgery-choice-simulator.html': ('retina retina2', ['buckle', 'vitrectomy', 'pneumatic'], 'Three operations: scleral buckle from the outside, vitrectomy from the inside, and pneumatic retinopexy with a gas bubble alone.'),
 'chalazion-evisceration-enucleation-simulator.html': ('lids clinic removal', ['chalazion', 'evisceration', 'enucleation'], 'Three operations: chalazion drainage from inside the lid, evisceration, which keeps the shell, and enucleation, which removes the whole eye.'),
 'corneal-laceration-suturing-simulator.html': ('trauma', ['openglobe'], 'A corneal wound with iris in it, from the first look to a tight wound.'),
 'lid-laceration-repair-simulator.html': ('lacrimal trauma', ['lidtear', 'canalicular'], 'Two operations: a tear through the lid margin, and a tear through the lower canaliculus.'),
 'intravitreal-injection-simulator.html': ('lids clinic', ['intravitreal'], 'From the time-out to the check of vision afterwards.'),
 'ocular-anaesthesia-block-simulator.html': ('lids clinic', ['needleblock', 'subtenon'], 'Two techniques: the needle blocks, peribulbar and retrobulbar, and the blunt sub-Tenon’s cannula.'),
 'yag-capsulotomy-lpi-slt-laser-simulator.html': ('lids clinic', ['yagcaps', 'lpi'], 'Two laser treatments: YAG capsulotomy for a cloudy capsule, and iridotomy for a narrow angle.'),
 'amblyopia-paediatric-cataract-decision-simulator.html': ('cataract2', ['paedcat'], 'Why a child’s cataract is not a small adult cataract, step by step.'),
 'glued-iol-yamane-scleral-fixation-simulator.html': ('cataract2', ['yamane'], 'A lens held in the sclera by its own two flanges, without glue or sutures.'),
 'trabeculectomy-aftercare-migs-decision-simulator.html': ('glaucoma2', ['goniotomy', 'trabeculotomy', 'migs'], 'Three operations on the angle: goniotomy and trabeculotomy for children, and trabecular stents for adults.'),
 'corneal-cross-linking-steps-simulator.html': ('refractive', ['crosslinking'], 'The standard epithelium-off treatment, from the thickness check to the healed surface.'),
 'lasik-prk-smile-silk-surgery-simulator.html': ('refractive', ['lasik', 'smile'], 'Two operations: LASIK under a flap, with a nasal or a superior hinge, and SMILE through a small cut.'),
 'phakic-iol-icl-ipcl-surgery-simulator.html': ('refractive', ['icl'], 'A lens placed behind the iris and in front of the natural lens.'),
 'macular-hole-surgery-simulator.html': ('retina retina2', ['macularhole'], 'From the core vitrectomy to the gas that lets the hole close.'),
 'gonioscopy-3d-simulator.html': ('flow', ['aqueous'], 'Where the fluid of the eye comes from, where it goes, and what happens when the angle shuts.'),
 'rapd-swinging-flashlight-simulator.html': ('pathways', ['pupilpath'], 'Follow the light signal in and the order out, then see what each kind of damage does to the two pupils.'),
 'visual-pathway-field-defects-made-easy.html': ('pathways', ['visualpath'], 'Follow the two halves of the world to the back of the brain, then cut the pathway at each point and watch the fields.', None),
 'npa-npc-accommodation-simulator.html': ('flow', ['accom'], 'What the ciliary muscle, the zonules and the lens do when you look from far to near, and why it fails after forty.'),
 'posterior-vitreous-detachment-lattice-peripheral-retina.html': ('retina retina2', ['rdform'], 'From a healthy gel to a detached macula, with what the patient sees at each stage.', '<h2 id="pv-how" class="grad-section">'),
}
PH = 'phaco-surgery-steps-simulator.html'; HUB = 'animated-eye-surgery.html'
HOME = {o: f for f, (_, ops, *_) in PG.items() for o in ops if not (f.startswith('retinal-det') and o == 'vitrectomy')}; HOME['phaco'] = PH
def jsv(): return '?v=' + VER
def steps(o, h='h3'):
    W = lambda s: '<strong>' + e(s['t']) + '.</strong> ' + e(s['say']) + (' <em>Pearl:</em> ' + e(s['pearl']) if s['pearl'] else '') + (' <em>Avoid:</em> ' + e(s['trap']) if s['trap'] else '')
    V = S[o].get('vary') or []; A = S[o]['steps']; L = ''.join('<li>' + W(s) + '</li>' for s in A)
    alt = ''.join('<p><b>' + e(v['name']) + ': what is different</b></p><ul class="sp-list">' + ''.join('<li>' + W(b) + '</li>' for a, b in zip(A, v['steps']) if W(a) != W(b)) + '</ul>' for v in V[1:])
    return '<details class="sp-words"><summary>' + e(S[o]['name']) + ': all ' + str(len(A)) + ' steps in words</summary>' + ('<p><b>' + e(V[0]['name']) + '</b></p>' if V else '') + '<ol class="sp-list">' + L + '</ol>' + alt + '</details>\n'
def block(files, ops, intro, h2=None, tail=True):
    idea = all(S[o]['idea'] for o in ops); h2 = h2 or ('See how it works, in motion' if idea else 'Watch the operation, step by step' if len(ops) == 1 else 'Watch the operations, step by step')
    how = ' Press play, or move through the steps one at a time. Each step has a pearl, and a second picture shows the same moment from another side.' if idea else ' Press play, or move through the steps one at a time. Each step has a pearl, and many show the instruments and the mistake to avoid; a second picture shows the same moment from another side.'
    last = 'They show the idea, not every detail.' if idea else 'They show the order of steps, not every variation; follow your own unit’s protocol.'
    return ('<!--sp--><h2 id="watch" class="grad-section">' + h2 + '</h2>\n<p>' + intro + how + '</p>\n'
      '<link rel="stylesheet" href="css/surgery-play.css' + jsv() + '">\n<div id="sp-play"></div>\n<script src="js/surgery-play/core.js' + jsv() + '"></script>\n' + ''.join('<script src="js/surgery-play/' + x + '.js' + jsv() + '"></script>\n' for x in files.split()) +
      '<script>SP.mount(document.getElementById("sp-play"),' + json.dumps(ops) + ');</script>\n<noscript><p>The animation needs JavaScript. Every step is written out below.</p></noscript>\n'
      + ''.join(steps(o) for o in ops) + '<p class="grad-note">Original drawings, simplified and not to scale. ' + last + ' <a href="' + HUB + '">See all the animations</a>.' + (' Then try the simulator below.' if tail and idea else ' Then test your decisions with the cases below.' if tail else '') + '</p>\n<!--/sp-->\n')
def touch(t):
    t = re.sub(r'"dateModified": "[^"]*"', '"dateModified": "' + DATE + '"', t, count=1)
    t = re.sub(r'(Last updated: )[A-Z][a-z]+ \d{4}', r'\1December 2026', t, count=1)
    return t.replace('Updated November 2026.', 'Updated December 2026.')
for f, (js, ops, intro, *anc) in PG.items():
    t = open(f, encoding='utf-8').read(); t = re.sub(r'<!--sp-->.*?<!--/sp-->\n', '', t, flags=re.S)
    a = (anc[0] or re.search(r'<h[23][^>]*>[^<]*five rules[^<]*(?=</h)', t, re.I).group(0)) if anc else '<h2 id="sim" class="grad-section">'; assert t.count(a) == 1, f
    t = touch(t.replace(a, block(js, ops, intro, tail=not anc) + a, 1)); open(f, 'w', encoding='utf-8').write(t)
print('pages with an animation', len(PG))

def page(f, tpl, h1, title, desc, crumb, body, related, img, name):
    t = open(tpl, encoding='utf-8').read(); t = re.sub(r'<!--sp-->.*?<!--/sp-->\n', '', t, flags=re.S)
    old = re.search(r'<h1 class="mb-3 icon-accent-orange">(.*?)</h1>', t).group(1); t = t.replace(old, h1)
    t = re.sub(r'<title>.*?</title>', '<title>' + e(title) + '</title>', t, count=1, flags=re.S)
    for k in ['name="description"', 'property="og:description"', 'name="twitter:description"']: t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + html.escape(desc) + m.group(2), t, count=1)
    for k in ['property="og:title"', 'name="twitter:title"']: t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + html.escape(h1) + m.group(2), t, count=1)
    t = re.sub(r'("description": ")[^"]*(")', lambda m: m.group(1) + desc + m.group(2), t, count=1)
    t = re.sub(r'"datePublished": "[^"]*"', '"datePublished": "' + DATE + '"', t, count=1)
    t = re.sub(r'("position": 4,\s*"name": ")[^"]*(")', lambda m: m.group(1) + crumb + m.group(2), t, count=1)
    t = t.replace(B + tpl, B + f)
    t = re.sub(r'<div class="share-links".*?</div>', '<div class="sharethis-inline-share-buttons"></div>', t, count=1, flags=re.S)
    t = re.sub(r'<p class="rpc-aud" data-aud="[A-Z]*">.*?</p>', '<p class="rpc-aud" data-aud="PO">For: <a href="for-pg-residents.html">PG residents</a> · <a href="for-practising-ophthalmologists.html">Practising ophthalmologists</a></p>', t, count=1)
    a = t.index('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated:'); c = t.index('<div class="cite-box"', a); b = t.find('<div class="rpc-cta"', a); b = c if b < 0 or b > c else b
    t = t[:a] + '<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>\n<span id="grad-start"></span>\n' + body + t[b:]
    t = re.sub(r'(<p class="cite-text"[^>]*>Patel D\. ).*?(\. RPC Rounds)', lambda m: m.group(1) + e(h1) + m.group(2), t, count=1)
    t = re.sub(r'(<h3 class="h5 icon-accent-orange">Related Posts</h3>\n)\s*<ul class="list-unstyled">.*?</ul>', lambda m: m.group(1) + '  <ul class="list-unstyled">\n' + ''.join('          <li><a href="' + h + '">' + n + '</a></li>\n' for h, n in related) + '  </ul>', t, count=1, flags=re.S)
    t = touch(t).replace(' rs-active"', '"') if tpl == 'eye-simulators.html' else touch(t); open(f, 'w', encoding='utf-8').write(t)
def key(L): return '<div class="key60" role="note"><p class="key60-h">' + CLOCK + 'Key points in 60 seconds</p><ul>' + ''.join('<li>' + x + '</li>' for x in L) + '</ul></div>\n'
CARDS = [{'f': 'Capsulorhexis size', 'b': ['5 to 5.5 mm, round and centred', 'Edge covers the optic all the way round']}, {'f': 'Rhexis running outwards', 'b': ['Stop, add viscoelastic', 'Fold the flap back and pull towards the centre']}, {'f': 'Before you sculpt', 'b': ['The nucleus must turn freely']}, {'f': 'Nucleus will not crack', 'b': ['Go deeper in the groove', 'Or make the groove deeper: 80 to 90 per cent']}, {'f': 'Last quarter', 'b': ['Second instrument behind it', 'Lower vacuum to avoid surge']}, {'f': 'Folds like a star round the I/A tip', 'b': ['You have caught the capsule', 'Stop the vacuum and release']}, {'f': 'End of surgery', 'b': ['Swell the wound edges, intracameral antibiotic', 'Test for a leak; one 10-0 stitch if it leaks']}]
PB = (key(['Thirteen steps, from povidone-iodine to a dry wound.', 'Each step prepares the next: a good wound gives a stable chamber, a round rhexis gives a safe nucleus, a free nucleus gives a clean crack.', 'Turn the nucleus before you sculpt. If it does not turn, do not start.', 'Work in the centre, at the level of the iris, and guard the back capsule with your second hand.', 'Finish with a firm eye and a wound that does not leak.'])
 + '<p class="lead">See the whole operation in one go before you learn its parts. This animation runs through phacoemulsification from the first drop of povidone-iodine to the final leak test, through the microscope and in section at the same time.</p>\n'
 + block('cataract', ['phaco'], 'Divide and conquer, right through to a foldable lens in the bag.', tail=False).replace('<!--sp-->', '').replace('<!--/sp-->\n', '')
 + '<h2 id="practise" class="grad-section">Now practise each step</h2><p>Every stage has its own simulator, with cases and feedback:</p><ul>'
 + ''.join('<li><a href="' + h + '">' + n + '</a>: ' + d + '</li>' for h, n, d in [('cataract-incision-architecture-simulator.html', 'Incision', 'wound length and leak'), ('capsulorhexis-simulator.html', 'Capsulorhexis', 'tear with your own finger or mouse'), ('hydrodissection-simulator.html', 'Hydrodissection', 'fluid wave and rotation'), ('phaco-nucleus-management-simulator.html', 'Nucleus', 'four cases, from soft to rock hard'), ('phaco-fluidics-surge-simulator.html', 'Fluidics and surge', 'why the chamber collapses'), ('iol-loading-delivery-simulator.html', 'Loading the lens', 'cartridge and preloaded injectors'), ('iol-insertion-orientation-simulator.html', 'Lens insertion', 'right way up, in the bag'), ('posterior-capsule-rupture-simulator.html', 'Posterior capsule rupture', 'what to do when it goes wrong')]) + '</ul>\n'
 + '<h2 id="mistakes" class="grad-section">Common mistakes</h2><ul><li>Starting with a small pupil and no plan for it.</li><li>A wound that is too short: it leaks and the iris follows.</li><li>Chasing a rhexis that runs outwards instead of stopping to refill the chamber.</li><li>Sculpting a nucleus that has not been freed.</li><li>Cracking from the top of a shallow groove.</li><li>High vacuum on the last piece, with nothing guarding the capsule.</li><li>Leaving viscoelastic behind the lens.</li></ul>\n'
 + '<div class="selftest" data-mode="cards"><h3 class="mt-4" style="color: var(--brand-accent);">Revise with flip cards</h3><script type="application/json">' + json.dumps(CARDS, ensure_ascii=False) + '</script></div>\n<script src="js/selftest.js?v=20261223" defer></script>\n'
 + '<div class="s3-add">\n<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>\n<ul style="font-size:14px;">\n<li>Gimbel HV, Neuhann T. Development, advantages, and methods of the continuous circular capsulorhexis technique. J Cataract Refract Surg 1990;16:31–37</li>\n<li>Gimbel HV. Divide and conquer nucleofractis phacoemulsification: development and variations. J Cataract Refract Surg 1991;17:281–291</li>\n<li>Fine IH. Cortical cleaving hydrodissection. J Cataract Refract Surg 1992;18:508–512</li>\n<li>ESCRS Endophthalmitis Study Group. Prophylaxis of postoperative endophthalmitis following cataract surgery. J Cataract Refract Surg 2007;33:978–988</li>\n<li>American Academy of Ophthalmology. Basic and Clinical Science Course, Section 11: Lens and Cataract</li>\n</ul>\n</div><!--/s3-add-->\n')
page(PH, 'phaco-nucleus-management-simulator.html', 'Phaco Surgery Step by Step: Animated Operation From Start to Finish', 'Phaco Surgery Steps: Animated, Start to Finish | RPC Rounds', 'Watch a whole phacoemulsification step by step: side port, viscoelastic, wound, capsulorhexis, hydrodissection, divide and conquer, cortex, IOL and wound sealing. Moving instruments, a section view, a pearl and a mistake to avoid at each step.', 'Phaco Surgery Step by Step', PB,
 [(HUB, 'All animated operations'), ('phaco-steps-beginners.html', 'Phaco steps for beginners'), ('phaco-nucleus-management-simulator.html', 'Nucleus management simulator'), ('msics-steps-simulator.html', 'MSICS simulator'), ('surgery-simulator.html', 'Surgery Simulator')], None, None)
GR = [('Lens and cataract', ['phaco', 'msics', 'paedcat', 'yamane', 'yagcaps']), ('Cornea and surface', ['pterygium', 'pk', 'dalk', 'dsaek', 'dmek', 'crosslinking']), ('Freedom from glasses', ['lasik', 'smile', 'icl']), ('Glaucoma', ['trabeculectomy', 'ahmed', 'migs', 'lpi', 'goniotomy', 'trabeculotomy']), ('Retina', ['vitrectomy', 'buckle', 'pneumatic', 'macularhole', 'intravitreal']), ('Squint', ['recession', 'resection', 'ioweak']), ('Lids', ['levator', 'sling', 'entropion', 'ectropion', 'chalazion']), ('Tear ducts', ['dcr', 'endodcr', 'probing']), ('Injury', ['openglobe', 'lidtear', 'canalicular']), ('Anaesthesia', ['needleblock', 'subtenon']), ('Removal of the eye', ['evisceration', 'enucleation']), ('How things work', ['aqueous', 'accom', 'pupilpath', 'visualpath', 'rdform'])]
assert sorted(o for _, L in GR for o in L) == sorted(S)
def card(o): return ('<a class="dr-tile sp-card" href="' + HOME[o] + '#operation=' + o + '"><img src="images/surgery-play/' + o + '.webp" alt="' + html.escape(S[o]['name']) + ', still from the animation" width="600" height="408" loading="lazy"><strong>' + e(S[o]['name']) + '</strong><span>' + str(len(S[o]['steps'])) + ' steps</span></a>')
HB = (key([str(NOP) + ' operations and ' + str(NID) + ' “how it works” animations, ' + str(NS) + ' steps in all, free and without sign-up.', 'Instruments move as they do in theatre, seen from the surgeon’s side and in section.', 'Every step has a pearl, and half have a mistake to avoid.', 'Most end with a before and after picture.', 'They teach the order and the reasons. They do not replace supervised surgery.'])
 + '<p class="lead">Read about an operation and you remember a list. Watch it and you remember the order. Choose an operation, press play, and stop at any step for as long as you like.</p>\n<link rel="stylesheet" href="css/surgery-play.css' + jsv() + '">\n'
 + ''.join('<h2 id="' + re.sub(r'[^a-z]+', '-', h.lower()) + '" class="grad-section">' + h + '</h2><div class="dr-grid sp-cards">' + ''.join(card(o) for o in L) + '</div>\n' for h, L in GR)
 + '<h2 id="use" class="grad-section">How to use them</h2><ol><li>Watch once from start to finish without stopping.</li><li>Turn on “Stop at each step” and say the next step aloud before you press play.</li><li>Turn off the labels and name the instruments and layers yourself.</li><li>Then do the cases on the same page: they test the decisions, not the order.</li></ol>\n'
 + '<p class="grad-note">All drawings and text are original, simplified and not to scale. Techniques vary between surgeons and units. For the decision trainers see the <a href="surgery-simulator.html">Surgery Simulator</a> and <a href="eye-simulators.html">all 112 eye simulators</a>.</p>\n')
page(HUB, 'eye-simulators.html', 'Animated Eye Surgery: ' + str(NOP) + ' Operations, Step by Step', 'Animated Eye Surgery: ' + str(NOP) + ' Operations Step by Step | RPC Rounds', str(NOP) + ' eye operations as step-by-step animations, from phaco, DCR, squint and trabeculectomy to DMEK, vitrectomy, LASIK, Yamane and open globe repair, and ' + str(NID) + ' that show how the eye works. Moving instruments, pearls, before and after.', 'Animated Eye Surgery', HB,
 [('surgery-simulator.html', 'Surgery Simulator'), (PH, 'Phaco surgery step by step'), ('eye-simulators.html', 'All eye simulators'), ('wet-lab-training-guide.html', 'Wet-lab training guide')], None, None)
print('new pages', PH, HUB)

# hub tiles
# (the animations have their own section, grouped by subspecialty: never put the hub tile under "Cataract")
T1 = '<a class="dr-tile" href="' + HUB + '"><strong>All ' + str(len(S)) + ' animations</strong><span>Every operation on one page, with pictures</span></a>'
T2 = '<a class="dr-tile" href="' + PH + '"><strong>Phaco, start to finish</strong><span>The whole operation, animated in 13 steps</span></a>'
slug = lambda h: re.sub(r'[^a-z]+', '-', h.lower())
def gtile(h, L):
    n = list(dict.fromkeys(S[o]['name'].split(' (')[0].split(':')[0] for o in L))
    return '<a class="dr-tile" href="' + HUB + '#' + slug(h) + '"><strong>' + e(h) + '</strong><span>' + e(', '.join(n[:3])) + (' and ' + str(len(n) - 3) + ' more' if len(n) > 3 else '') + '</span></a>'
ANIM = '<!--sp-hub--><h2 id="animated" class="grad-section">Animated operations, by subspecialty</h2><p>Watch each operation step by step, with moving instruments and a pearl at each step. Choose your subspecialty.</p><div class="dr-grid">' + T1 + ''.join(gtile(h, L) for h, L in GR) + '</div>\n<!--/sp-hub-->'
for f in ['surgery-simulator.html', 'eye-simulators.html']:
    s = open(f, encoding='utf-8').read(); s = re.sub(r'<!--sp-hub-->.*?<!--/sp-hub-->', '', s, flags=re.S); s = re.sub(r'<a class="dr-tile" href="' + HUB + r'">.*?</a>', '', s).replace(T2, ''); i = s.index('<h2 id="cataract" class="grad-section">'); s = s[:i] + ANIM + s[i:]
    j = s.index('<div class="dr-grid">', s.index('<h2 id="cataract" class="grad-section">')) + len('<div class="dr-grid">'); s = s[:j] + T2 + s[j:]
    if f == 'surgery-simulator.html':  # covers every subspecialty, so its trail is not "Lens & Cataract"
        s = s.replace('<span class="mr-2"><a href="lens.html">Lens &amp; Cataract <i', '<span class="mr-2"><a href="misc.html">General &amp; Miscellaneous <i', 1)
        s = re.sub(r'("position": 3,\s*"name": ")Lens (?:&|&amp;) Cataract(",\s*"item": ")[^"]*lens\.html"', lambda m: m.group(1) + 'General & Miscellaneous' + m.group(2) + B + 'misc.html"', s, count=1)
    open(f, 'w', encoding='utf-8').write(touch(s))
# each subspecialty page lists its own animations
SUB = {'lens': ('Cataract and lens', 'phaco msics paedcat yamane yagcaps'), 'misc': ('Eye anaesthesia', 'needleblock subtenon'), 'cornea': ('Cornea and refractive', 'pterygium pk dalk dsaek dmek crosslinking lasik smile icl openglobe'),
 'glaucoma': ('Glaucoma', 'trabeculectomy ahmed migs lpi goniotomy trabeculotomy aqueous'), 'retina': ('Retina', 'vitrectomy buckle pneumatic macularhole intravitreal rdform'),
 'oculoplasty': ('Oculoplasty', 'levator sling entropion ectropion chalazion lidtear canalicular dcr endodcr probing evisceration enucleation'),
 'pediatricophthalmology': ('Squint and children', 'recession resection ioweak paedcat goniotomy trabeculotomy probing'), 'strabismus': ('Squint', 'recession resection ioweak'),
 'neurophthalmology': ('Neuro-ophthalmology', 'pupilpath visualpath'), 'opticslectures': ('Optics', 'accom')}
assert set(' '.join(x for _, x in SUB.values()).split()) == set(S)
for f, (nm, L) in SUB.items():
    s = open(f + '.html', encoding='utf-8').read(); s = re.sub(r'<!--sp-sub-->.*?<!--/sp-sub-->\n', '', s, flags=re.S); L = L.split(); idea = all(S[o]['idea'] for o in L)
    b = ('<!--sp-sub--><section id="animated" style="margin:0 0 24px"><h3 style="color: var(--brand-accent);">' + ('See how it works, in motion' if idea else nm + ': animated operations') + '</h3><div class="dr-grid">'
      + ''.join('<a class="dr-tile" href="' + HOME[o] + '#operation=' + o + '"><strong>' + e(S[o]['name']) + '</strong><span>' + ('How it works, ' if S[o]['idea'] and not idea else '') + str(len(S[o]['steps'])) + ' steps</span></a>' for o in L)
      + '</div><p style="margin:10px 0 0"><a href="' + HUB + '" ' + LS + '>All ' + str(len(S)) + ' animations</a></p></section><!--/sp-sub-->\n')
    k = s.find('<!--rev-plan-->'); k = k if k > 0 else s.find('<!--hub-index-->'); assert k > 0, f; s = s[:k] + b + s[k:]; open(f + '.html', 'w', encoding='utf-8').write(s)
s = open('eye-simulators.html', encoding='utf-8').read(); nall = len(set(re.findall(r'<a class="dr-tile" href="([^"#]+)"', s.split('<h2 id="vision"')[1].split('<h2 id="more"')[0])))
s = re.sub(r'<li>\d+ free simulators and practice tools', '<li>' + str(nall) + ' free simulators and practice tools', s, count=1)
for pat in [r'(Eye Simulators: )\d+( Free Hands-On)', r'(All )\d+( free RPC Rounds simulators)']: s = re.sub(pat, lambda m: m.group(1) + str(nall) + m.group(2), s)
open('eye-simulators.html', 'w', encoding='utf-8').write(s)
s = open('surgery-simulator.html', encoding='utf-8').read(); ns = len(set(re.findall(r'<a class="dr-tile" href="([^"#]+)"', s))); s = re.sub(r'<li>\d+ free browser simulators: ', '<li>' + str(ns) + ' free browser simulators: ', s, count=1); open('surgery-simulator.html', 'w', encoding='utf-8').write(s); print('surgery hub', ns, 'all', nall)

# pointers from related reading pages
PT = {'watering-eye-syringing-probing-simulator': ['probing', 'dcr'], 'congenital-nasolacrimal-duct-obstruction': ['probing'], 'dacryocystitis-canaliculitis-adults': ['dcr', 'endodcr'], 'watering-eye-adults-approach': ['dcr', 'endodcr'], 'phaco-steps-beginners': ['phaco'], 'phaco-nucleus-management-simulator': ['phaco'],
 'pterygium-surgery-residents': ['pterygium'], 'fibrin-glue-pterygium-reliseal-fibroseal-tisseel': ['pterygium'], 'keratoplasty-types': ['pk', 'dalk', 'dsaek', 'dmek'], 'ptosis-surgery-procedure-selector': ['levator', 'sling'], 'blepharoptosis': ['levator', 'sling'], 'strabismus-surgery-basics': ['recession', 'resection', 'ioweak'],
 'strabismus-surgery-dosage-calculator': ['recession', 'resection'], 'enucleation-evisceration-exenteration': ['evisceration', 'enucleation'], 'wet-lab-training-guide': None,
 'open-globe-injury-protocol': ['openglobe'], 'openglobe': ['openglobe'], 'congenital-cataract-protocol': ['paedcat'], 'congenitalglaucoma': ['goniotomy', 'trabeculotomy'], 'glaucoma-drug-delivery-migs': ['migs'], 'aes': ['ioweak'], 'macular-hole-staging': ['macularhole'], 'traumatic-macular-hole': ['macularhole'],
 'ocular-anaesthesia': ['needleblock', 'subtenon'], 'intravitreal-injection-protocol': ['intravitreal'], 'pco-yag-iol-dislocation': ['yagcaps'], 'glaucoma-laser-slt-iridotomy': ['lpi', 'aqueous'], 'acute-angle-closure-protocol': ['aqueous', 'lpi'], 'angleclosure': ['aqueous', 'lpi'], 'gonioscopy-grading': ['aqueous'],
 'pupil-made-easy': ['pupilpath'], 'near-point-accommodation-convergence-npa-npc': ['accom'], 'accommodation-testing': ['accom'], 'flashes-floaters-retinal-detachment-protocol': ['rdform', 'pneumatic'], 'chalazion-protocol': ['chalazion'], 'phakic-iol-icl': ['icl'], 'smile-silk-lenticule-extraction-tips': ['smile'],
 'lasik-prk-tips-optical-zone-mitomycin-c': ['lasik'], 'keratoconus-progression-cross-linking-checker': ['crosslinking'], 'perimetry-practice-visual-field-interpretation': ['visualpath']}
n = 0
for f, ops in PT.items():
    fn = f + '.html'
    if not os.path.exists(fn): print('no page', fn); continue
    s = open(fn, encoding='utf-8').read(); s = re.sub(r'<div class="sp-ptr[ "].*?</div><!--/sp-ptr-->\n', '', s, flags=re.S)
    if 'theme-clinic' in s[:s.find('</head>') + 300]: print('skipped', fn); continue
    L = ' · '.join('<a href="' + HOME[o] + '#operation=' + o + '" ' + LS + '>' + e(S[o]['name']) + '</a>' for o in ops) if ops else '<a href="' + HUB + '" ' + LS + '>' + str(NOP) + ' animated eye operations</a>'
    box = '<div class="sp-ptr d-print-none" style="font-size:15px;background:#eef3f8;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px;margin:0 0 16px;"><strong>Watch it, step by step:</strong> ' + L + '</div><!--/sp-ptr-->\n'
    k = s.find('<p class="lead">'); k = s.index('</p>', k) + 4 if k > 0 else s.index('</ul></div>', s.index('class="key60"')) + 11 if 'class="key60"' in s else s.index('</p>', s.index('Last updated:')) + 4
    while s[k] == '\n': k += 1
    s = s[:k] + box + s[k:]; open(fn, 'w', encoding='utf-8').write(s); n += 1
print('pointer boxes', n)

# sitemap, search, dashboard, counts
sm = open('sitemap.xml', encoding='utf-8').read()
for f in [PH, HUB]:
    if '/' + f + '</loc>' not in sm: sm = sm.replace('</urlset>', '  <url>\n    <loc>' + B + f + '</loc>\n    <lastmod>' + DATE + '</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>')
for f in list(PG) + ['surgery-simulator.html', 'eye-simulators.html']: sm = re.sub(r'(<loc>' + re.escape(B + f) + r'</loc>\s*<lastmod>)[^<]*', r'\g<1>' + DATE, sm)
open('sitemap.xml', 'w', encoding='utf-8').write(sm)
M = {f: (re.search(r'<h1 class="mb-3 icon-accent-orange">(.*?)</h1>', open(f, encoding='utf-8').read()).group(1), re.search(r'<meta name="description" content="([^"]*)"', open(f, encoding='utf-8').read()).group(1)) for f in [PH, HUB]}
sp = 'site-search/search-index.json'; raw = open(sp, encoding='utf-8').read(); si = json.loads(raw); si = [x for x in si if x['url'] not in M] + [{'title': html.unescape(a), 'url': f, 'desc': html.unescape(d)} for f, (a, d) in M.items()]
json.dump(si, open(sp, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
dp = 'resident-learning-dashboard.html'; t = open(dp, encoding='utf-8').read(); m = re.search(r'DATA=(\[.*?\]);?\n', t, re.S); D = json.loads(m.group(1)); REG = {PH: (['L'], ['S', 'A']), HUB: (['Z'], ['S', 'A'])}
D = [x for x in D if x['url'] not in M] + [{'url': f, 't': html.unescape(M[f][0]), 's': REG[f][0], 'u': REG[f][1]} for f in M]; D.sort(key=lambda x: x['url']); t = t[:m.start(1)] + json.dumps(D, ensure_ascii=False) + t[m.end(1):]
m2 = re.search(r'var AUD=(\{.*?\});', t, re.S); A = json.loads(m2.group(1)); A.update({f: 'PO' for f in M}); t = t[:m2.start(1)] + json.dumps(dict(sorted(A.items())), ensure_ascii=False, separators=(',', ':')) + t[m2.end(1):]; open(dp, 'w', encoding='utf-8').write(t)
N = len(D); sc = {}; uc = {}
for x in D:
    for c in x['s']: sc[c] = sc.get(c, 0) + 1
    for c in x['u']: uc[c] = uc.get(c, 0) + 1
n = 0
for f in glob.glob('*.html'):
    t = open(f, encoding='utf-8').read(); o = t
    t = re.sub(r'Filter all \d+ pages', 'Filter all ' + str(N) + ' pages', t)
    t = re.sub(r'(href="resident-learning-dashboard\.html\?s=([A-Z])" title="See all )\d+( pages in the Learning Dashboard">)\d+', lambda m: m.group(1) + str(sc.get(m.group(2), 0)) + m.group(3) + str(sc.get(m.group(2), 0)), t)
    t = re.sub(r'(href="resident-learning-dashboard\.html\?u=([A-Z])"[^>]*>[^<]*<i>)\d+', lambda m: m.group(1) + str(uc.get(m.group(2), 0)), t)
    t = re.sub(r'(<small>)\d+( hands-on tools)', lambda m: m.group(1) + str(nall) + m.group(2), t); t = re.sub(r'(all )\d+( eye simulators)', lambda m: m.group(1) + str(nall) + m.group(2), t)
    if t != o: open(f, 'w', encoding='utf-8').write(t); n += 1
print('dashboard', N, 'counts updated on', n, 'pages')
