# IOL and ICL loading and delivery simulators (LDSIM, js/loadsim.js; sources _dev/work/ld-*.js).
# Each page is built from the matching surgery-simulator page (same hub and breadcrumb), the practical guide is written into
# the same page (no separate guide page, so nothing repeats iol-injectors-cartridges-guide.html).
# Also: sitemap, search index, dashboard entries, Simulators hub tiles and count, "Practise it" boxes on related blog
# articles (class ld-ptr; bv-ptr boxes are left alone), and the site-wide counts (dashboard page count, subject and use-tag
# counts, "All simulators: N hands-on tools"). Idempotent. Usage: python3 -I _dev/tools/build_loadsims.py <site>
# Afterwards: python3 -I _dev/tools/hub_index_sync.py <site>; python3 -I _dev/tools/selfhost_heads.py <site>; check.py.
import sys, os, re, json, html, glob
os.chdir(sys.argv[1]); B = 'https://www.sadbhaavclinic.com/'
VER = 'loadsim.js?v=20261209'; DATE = '2026-12-09'
CLOCK = '<span class="fa fa-clock-o mr-1" aria-hidden="true"></span>'
AUDL = {'P': ('for-pg-residents.html', 'PG residents'), 'O': ('for-practising-ophthalmologists.html', 'Practising ophthalmologists'),
        'T': ('optometry.html', 'Optometrists'), 'A': ('allied-eye-care.html', 'Allied eye-care staff')}
LS = 'style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'

W = '_dev/work/'
parts = ['ld-core.js', 'ld-iol.js', 'ld-icl.js', 'ld-tail.js']
js = '\n'.join(open(W + f, encoding='utf-8').read() for f in parts)
open('js/loadsim.js', 'w', encoding='utf-8').write(js); print('js/loadsim.js', len(js), 'bytes')

def A(title, body, tips, limit): return {'title': title, 'body': body, 'tips': tips, 'limit': limit}

P = [
 dict(f='iol-loading-delivery-simulator.html', tpl='iol-insertion-orientation-simulator.html', mod='iol', aud='POA', crumb='IOL Loading and Delivery Simulator',
  h1='IOL Loading and Delivery Simulator: Cartridge, Injector and Preloaded Systems Step by Step',
  title='IOL Loading and Delivery Simulator: Cartridge, Injector, Preloaded | RPC Rounds',
  desc='Load a foldable IOL into a cartridge and deliver it: check the box, lubricate with OVD, hold the optic edge, right way up, place the haptics, close the wings, side check, plunger check, bevel and speed. Four cases including a three-piece lens, a +30 D lens and a preloaded injector, with scoring and hidden errors.',
  key=['Lens, cartridge and injector are one system: the lens insert says which cartridge and injector suit this model and power.',
       'Lubricate first: OVD fills the tube to the tip and the floor of the loading bay. A dry or too-small cartridge is the usual cause of a cracked tip or a jammed lens.',
       'Hold the lens by the optic edge with smooth forceps, anterior side up (from above, the haptics form a Z). Place the trailing haptic exactly as the cartridge diagram shows.',
       'Close the wings slowly, look from the side for a caught haptic, and check the plunger sits behind the optic, not over it.',
       'Load at the last moment, enter bevel down, inject slowly and steadily. Preloaded injectors: OVD through the port, remove the stop, advance only to the marked point.'],
  lead='Most IOL delivery problems start on the back table: a dry cartridge, a haptic caught in the wings, a plunger riding over the optic or a lens loaded upside down. Load and deliver four lenses step by step, spot the hidden problem in each run, and see what your choices do to the lens and the eye.',
  grad='<p class="grad-note"><strong>Part of</strong> <a href="eye-simulators.html">All Eye Simulators</a> and the <a href="surgery-simulator.html">Surgery Simulator</a>. Next step after loading: the <a href="iol-insertion-orientation-simulator.html">IOL insertion simulator</a> (in the bag or sulcus, right way up).</p>',
  how=['Choose a case: single-piece acrylic, three-piece lens for the sulcus, a +30 D lens, or a preloaded injector.',
       'Work through each step: choose, click the picture, turn the lens over, or set a slider. Each step scores 2 (right), 1 (acceptable) or 0 (wrong), with the reason.',
       'Look at every picture: some runs hide a caught haptic, an overriding plunger or a faulty preloaded lens.',
       'At the end you see the score, what happened to the lens and the eye, and which steps to review. Then try the <strong>Fix the problem</strong> tab.'],
  tech_h='Practical guide: loading a manual cartridge',
  tech=['<strong>Check</strong> the lens model, power and expiry against the plan and the biometry printout; read them aloud with the nurse. Check the seal.',
        '<strong>Match</strong> the cartridge and injector to the lens and power, as the lens insert lists. High powers often need a larger cartridge.',
        '<strong>Lubricate</strong>: fill the tube to the tip and the floor of the loading bay with the OVD the insert recommends. Never load dry; do not overfill onto the wings.',
        '<strong>Lift</strong> the lens with smooth, non-toothed forceps by the optic edge. Never hold a haptic or the centre of the optic.',
        '<strong>Orient</strong> it anterior side up: looking down, the haptics form a Z (reverse S). An S means it is upside down.',
        '<strong>Place</strong> it centred in the bay, leading haptic towards the tip. Single-piece lenses: trailing haptic folded over the optic as the diagram shows. Three-piece lenses: trailing haptic usually left outside, behind the optic (or on the peg).',
        '<strong>Close</strong> the wings slowly and evenly, then look from the side: nothing should stick out of the seam.',
        '<strong>Seat</strong> the cartridge in the handpiece until it clicks. Advance the plunger until it meets the lens and check it sits behind the optic edge; stop with the lens just inside the tip.',
        '<strong>Time</strong> it: load when the eye is ready and inject promptly (one manufacturer says within 5 minutes). A lens left folded may crease or stay folded.',
        '<strong>Deliver</strong>: bag and chamber full of cohesive OVD; tip bevel down, just through the inner lip of the wound; slow, steady push, slowing as the optic leaves the tip so it unfolds gently in the bag.'],
  extra=('<h3 class="mt-4" style="color: var(--brand-accent);">Preloaded injectors</h3><ul>'
         '<li>The lens is already inside, so there is less handling and no choice of cartridge. Never take the lens out to load it another way.</li>'
         '<li>Inject the recommended OVD through the port before advancing; remove the shipping stop only at the step the instructions give.</li>'
         '<li>Advance the plunger to fold the lens and stop at the marked point. Pushed too far, the lens leaves the tip in the air and cannot be used.</li>'
         '<li>Look through the window: a tilted lens or an untucked haptic means a faulty device. Do not fix it at the table; open a new one and keep the faulty one for the company.</li></ul>'
         '<h3 class="mt-4" style="color: var(--brand-accent);">Five checks before the tip goes into the eye</h3><ol>'
         '<li>Right lens, right power, in date.</li><li>Cartridge matched to the lens and power, and lubricated.</li><li>Anterior side up (Z, not S).</li>'
         '<li>Nothing caught in the seam (side check).</li><li>Plunger behind the optic, lens just inside the tip.</li></ol>'
         '<p>Each brand’s cartridges (Alcon A to D, J&amp;J, Zeiss, Medicel, Indian lenses), what to do when the tip cracks or the lens jams, and how to choose a cartridge are in the <a href="iol-injectors-cartridges-guide.html">IOL injectors and cartridges guide</a>.</p>'),
  mistakes=['Loading a dry cartridge, or one with too little OVD at the tip.', 'Using a small-tip cartridge for a high-power lens and cracking it.',
            'Holding the lens by a haptic, or marking the centre of the optic with forceps.', 'Missing an upside-down lens (S instead of Z) before it is loaded.',
            'Leaving the trailing haptic of a single-piece lens loose, where the plunger crushes it.', 'Snapping the wings shut and trapping a haptic in the seam.',
            'Not checking the plunger position, so it rides over the optic.', 'Loading early and leaving the lens folded while other steps are finished.',
            'Entering bevel up, or pushing hard against resistance instead of stopping.'],
  cards=[{'f': 'First thing into the cartridge', 'b': ['OVD into the tube and loading bay', 'Never load dry']},
         {'f': 'Where to hold the IOL', 'b': ['Optic edge, smooth forceps', 'Never a haptic; never the optic centre']},
         {'f': 'Side check after closing the wings', 'b': ['Look for a haptic in the seam', 'Re-open and re-seat if caught']},
         {'f': 'Unusual resistance while injecting', 'b': ['Stop and withdraw', 'Check OVD, cartridge size and a caught haptic; reload']},
         {'f': 'Preloaded injector', 'b': ['OVD through the port; remove the stop', 'Advance only to the marked point; check the window']}],
  src=['Manufacturers’ directions for use for each IOL and its delivery system (the lens insert is the authority for cartridge, power range and timing)',
       'American Academy of Ophthalmology. Basic and Clinical Science Course, Section 11: Lens and Cataract',
       'Devgan U. Which way is up? Ocular Surgery News (Healio) 2020',
       'Henderson BA (ed). Essentials of Cataract Surgery. 2nd ed. Slack'],
  related=[('iol-injectors-cartridges-guide.html', 'IOL injectors and cartridges guide'), ('iol-insertion-orientation-simulator.html', 'IOL insertion simulator'),
           ('phaco-steps-beginners.html', 'Phaco steps for beginners'), ('iol-models-india-quick-reference.html', 'IOL models in India: quick reference'),
           ('icl-loading-delivery-simulator.html', 'ICL loading and delivery simulator')],
  analogy=A('Like moving a sofa through a narrow door', 'You decide which end goes first, fold the legs in, make sure nothing is snagged on the frame, and push slowly. Force it and something cracks. Loading an IOL is the same: plan the leading end, tuck the haptics, check nothing is caught, and push slowly.',
            ['Plan which end leads: leading haptic to the tip.', 'Lubricate the doorway: OVD in the tube.', 'If it sticks, stop and look; do not push harder.'],
            'a sofa can be tried again; a scratched optic or cracked tip in the eye cannot be undone, which is why every check happens before the tip enters the wound.'),
  ptr='Load and deliver an IOL step by step (cartridge, three-piece, +30 D, preloaded), with scoring and hidden errors.',
  ptr_on=['iol-injectors-cartridges-guide', 'phaco-steps-beginners', 'iol-insertion-orientation-simulator', 'iol-models-india-quick-reference', 'wet-lab-training-guide', 'wet-lab-drills-ophthalmology', 'eye-ot-assistant-guide', 'surgery-simulator'],
  tile=('cataract', 'IOL loading and delivery', 'Cartridge, injector and preloaded: load, check, inject', 'before', 'iol-insertion-orientation-simulator.html'), reg=(['L'], ['S', 'A'])),
 dict(f='icl-loading-delivery-simulator.html', tpl='phakic-iol-icl-ipcl-surgery-simulator.html', mod='icl', aud='PO', crumb='ICL Loading and Delivery Simulator',
  h1='ICL Loading and Delivery Simulator: Orientation Marks, Cartridge Loading and Injection Without a Flip',
  title='ICL Loading and Delivery Simulator: Marks, Loading, No Flip | RPC Rounds',
  desc='Load an implantable collamer lens step by step: check size and power, soak the foam tip, fill the cartridge, read the orientation marks (leading right, trailing left), seat it under the rails, pull it in, check the centre marks, remove air and inject slowly without a flip. Spherical and toric cases with scoring and hidden errors.',
  key=['Right way up (vault side up): orientation marks on the leading right and trailing left footplates. Leading left and trailing right means upside down.',
       'Soak the foam tip in BSS; fill the cartridge with BSS and a little methylcellulose-type OVD, as the instructions say.',
       'Seat the lens convex in the loading bay with both long edges under the side rails; pull it in by the leading footplate while moving the cartridge the other way.',
       'Under the microscope the centre marks must sit at 12 o’clock in a straight line: out of line means twisted, so reload. Remove air from the tip.',
       'Inject within 1–2 minutes, slowly, keeping the marks up so the lens opens in the chamber. An upside-down lens never goes behind the iris.'],
  lead='An ICL that opens upside down usually went wrong on the back table: turned over, twisted in the barrel, pushed by a dry foam tip or injected too fast. Load and deliver a spherical and a toric lens step by step, find the hidden problem in each run, and learn to read the marks that tell you which way is up.',
  grad='<p class="grad-note"><strong>Part of</strong> <a href="eye-simulators.html">All Eye Simulators</a>. Next step after delivery: tucking, vault and complications in the <a href="phakic-iol-icl-ipcl-surgery-simulator.html">phakic IOL surgery simulator</a>; plan the lens first with the <a href="phakic-iol-planner.html">phakic IOL planner</a>.</p>',
  how=['Choose a case: spherical ICL or toric ICL.', 'Work through each step: choose, turn the lens over, or set a slider. Each step scores 2 (right), 1 (acceptable) or 0 (wrong), with the reason.',
       'Look at every picture: some runs hide a twisted lens, air bubbles or a foam tip riding over the lens.', 'At the end you see whether the lens opened the right way up, and which steps to review. Then try the <strong>Fix the problem</strong> tab.'],
  tech_h='Practical guide: loading and delivering an ICL',
  tech=['<strong>Check</strong> the model, power, size and expiry against the plan from the sizing calculation (and for a toric lens, the implantation orientation diagram for this eye and this serial number).',
        '<strong>Prepare the injector</strong>: fit the foam tip and soak it in BSS with the tip submerged. A dry tip can ride over or trap the lens.',
        '<strong>Fill the cartridge</strong>: BSS first, then about 0.3 ml of methylcellulose-type OVD, leaving a trail out of the back of the loading area (as the manufacturer’s instructions describe).',
        '<strong>Remove the lens</strong> from the vial gently with smooth forceps, by a footplate, away from the optic. Keep it wet and inspect it under the microscope.',
        '<strong>Orient</strong>: marks on the leading right and trailing left footplates mean the convex (vault) side is up.',
        '<strong>Seat</strong> it in the loading bay, convex, with each long edge in the groove under a side rail: start one edge under one rail, then roll the wrist to seat the other.',
        '<strong>Pull it in</strong>: closed loading forceps in from the front of the barrel, grasp the leading footplate at its mark, and pull slowly while moving the cartridge the opposite way. Stop when the leading edge is near the end. (Some surgeons push it in with a sponge instead; learn one method well.)',
        '<strong>Inspect</strong>: the centre marks sit at 12 o’clock in a straight line down the shaft. If not, the lens is twisted: put it back and reload. Backfill BSS into the tip to remove air.',
        '<strong>Mount and advance</strong>: snap the cartridge into the injector, advance the foam tip to touch the lens, back off slightly and advance again, so it does not ride over. The lens waits about 2 mm from the end; keep the tip down in BSS.',
        '<strong>Inject</strong> within 1–2 minutes of loading: through the wound into an OVD-filled chamber, slowly, rotating the injector to keep the centre marks up so the footplates open in front of the iris. Check the marks again before tucking each footplate under the iris with a non-touch manipulator.'],
  extra=('<h3 class="mt-4" style="color: var(--brand-accent);">If it starts to flip</h3><ul>'
         '<li>Stop pushing. Look at the marks on the leading footplate as it opens.</li>'
         '<li>Leading left and trailing right means upside down. Never tuck an upside-down lens behind the iris.</li>'
         '<li>Turning it in an OVD-filled chamber is possible for a trained surgeon but risks the endothelium and the natural lens; many surgeons take it out and use a new lens.</li>'
         '<li>Prevention is on the back table: right way up, both edges under the rails, marks straight, soaked foam tip, slow injection.</li></ul>'
         '<h3 class="mt-4" style="color: var(--brand-accent);">Toric ICL</h3>'
         '<p>The toric lens is loaded straight like any ICL. The orientation diagram tells you which way and how many degrees to rotate it after it is in the eye, within the range the manufacturer allows. Match the diagram to the eye, the axis marks and the lens serial number before loading.</p>'
         '<p>For which patients and sizes, vault grading and complications, see the <a href="phakic-iol-planner.html">phakic IOL planner</a> and the <a href="phakic-iol-icl-ipcl-surgery-simulator.html">phakic IOL surgery simulator</a>. Other phakic lenses (IPCL, Eyecryl Phakic) have their own cartridges and instructions: always follow the insert for the lens in your hand.</p>'),
  mistakes=['Loading upside down: not checking the marks (leading right, trailing left).', 'Using a dry foam tip, so it rides over or traps the lens.',
            'Leaving one edge on top of a rail, so the lens twists in the barrel.', 'Pulling the lens by the optic, or quickly, instead of moving the cartridge.',
            'Going ahead with centre marks out of line.', 'Leaving air in the tip.', 'Loading early and letting the lens sit folded for minutes.',
            'Injecting fast or with the injector turned on its side.', 'Tucking a lens that has opened upside down.'],
  cards=[{'f': 'ICL right way up', 'b': ['Marks on the leading right and trailing left footplates', 'Convex (vault) side up']},
         {'f': 'Centre marks in the loaded cartridge', 'b': ['At 12 o’clock, straight down the shaft', 'Out of line = twisted: reload']},
         {'f': 'Foam tip', 'b': ['Soaked in BSS, tip submerged', 'Advance, back off slightly, advance again']},
         {'f': 'Time folded in the cartridge', 'b': ['1–2 minutes at most', 'Load at the last moment']},
         {'f': 'Lens opening with the leading mark on the left', 'b': ['Upside down: do not tuck', 'Turn it if trained, or remove and replace']}],
  src=['STAAR Surgical. MICROSTAAR Injection System: directions for use (eDFU-0028)',
       'STAAR Surgical. EVO/EVO+ Visian ICL: directions for use',
       'Pearls for implanting the EVO ICL. Review of Ophthalmology',
       'Packer M. The Implantable Collamer Lens with a central port: review of the literature. Clin Ophthalmol 2018'],
  related=[('phakic-iol-icl-ipcl-surgery-simulator.html', 'Phakic IOL surgery simulator'), ('phakic-iol-planner.html', 'Phakic IOL planner'),
           ('refractive-surgery-residents.html', 'Refractive surgery for residents'), ('iol-loading-delivery-simulator.html', 'IOL loading and delivery simulator')],
  analogy=A('Like threading a rolled poster into a tube', 'A rolled poster goes into a tube easily if it is rolled evenly and straight. Roll it skew and it jams or unrolls crooked at the other end. An ICL is the same: seated evenly under both rails and pulled in straight, it opens the right way up; twisted, it can come out sideways or flip.',
            ['Check which side faces out before rolling: the marks.', 'Keep it straight: centre marks in a line.', 'Let it out slowly at the far end.'],
            'a poster can be re-rolled at no cost; a flipped ICL in the eye risks the endothelium and the natural lens, so the checks all come before injection.'),
  ptr='Load and deliver an ICL step by step: orientation marks, cartridge loading and injection without a flip.',
  ptr_on=['phakic-iol-icl-ipcl-surgery-simulator', 'refractive-surgery-residents', 'phakic-iol-planner', 'surgery-simulator'],
  tile=('cornea', 'ICL loading and delivery', 'Orientation marks, loading, inject without a flip', 'after', 'phakic-iol-icl-ipcl-surgery-simulator.html'), reg=(['C', 'L'], ['S', 'A'])),
]
STYLE = open('_dev/work/bv-analogy-style.html', encoding='utf-8').read().strip()
def ul(items): return '<ul>' + ''.join('<li>' + i + '</li>' for i in items) + '</ul>'
def ol(items): return '<ol>' + ''.join('<li>' + i + '</li>' for i in items) + '</ol>'
def analogy(p):
    a = p['analogy']; aid = 'an-ld-' + p['mod']
    return ('<aside class="analogy-box" aria-labelledby="' + aid + '">\n<p class="analogy-tag"><span class="fa fa-lightbulb-o" aria-hidden="true"></span>Think of it this way</p>\n'
            '<h3 id="' + aid + '">' + a['title'] + '</h3>\n<p>' + a['body'] + '</p><div class="analogy-tips"><p style="margin:0 0 4px"><strong>Remember</strong></p>' + ul(a['tips']) + '</div>\n'
            '<p class="analogy-limit"><strong>Where the comparison stops:</strong> ' + a['limit'] + '</p>\n</aside>\n')
def body(p):
    return ('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>\n<span id="grad-start"></span>\n'
     '<div class="key60" role="note"><p class="key60-h">' + CLOCK + 'Key points in 60 seconds</p>' + ul(p['key']) + '</div>\n'
     '<p class="lead">' + p['lead'] + '</p>\n' + p['grad'] + '\n'
     '<h2 id="sim" class="grad-section">The simulator</h2>\n<div id="sim-ld-' + p['mod'] + '"></div>\n'
     '<script src="js/' + VER + '"></script>\n<script>LDSIM.' + p['mod'] + '(document.getElementById("sim-ld-' + p['mod'] + '"));</script>\n'
     '<noscript><p>The simulator needs JavaScript. The guide below still explains every step.</p></noscript>\n'
     '<p class="grad-note"><strong>A teaching model.</strong> This simulator reproduces the steps, checks and common errors, not the feel of real instruments, and the drawings are not to scale. Always follow the instructions for the lens and delivery system in your hand. It does not replace wet-lab practice or supervised surgery. Original drawings and code.</p>\n'
     '<h2 id="how" class="grad-section">How to use it</h2>' + ol(p['how']) + '\n'
     + analogy(p) +
     '<h2 id="guide" class="grad-section">' + p['tech_h'] + '</h2>' + ol(p['tech']) + '\n' + p['extra'] + '\n'
     '<h2 id="mistakes" class="grad-section">Common mistakes</h2>' + ul(p['mistakes']) + '\n'
     '<div class="selftest" data-mode="cards"><h3 class="mt-4" style="color: var(--brand-accent);">Revise with flip cards</h3><script type="application/json">' + json.dumps(p['cards'], ensure_ascii=False) + '</script></div>\n'
     '<script src="js/selftest.js?v=20261106" defer></script>\n'
     '<div class="s3-add">\n<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>\n<ul style="font-size:14px;">\n' + ''.join('<li>' + s + '</li>\n' for s in p['src']) + '</ul>\n</div><!--/s3-add-->\n')

for p in P:
    t = open(p['tpl'], encoding='utf-8').read(); TPL = p['tpl']
    OLD_H1 = re.search(r'<h1 class="mb-3 icon-accent-orange">(.*?)</h1>', t).group(1)
    OLD_CRUMB = re.search(r'"position": 4,\s*"name": "([^"]*)"', t).group(1)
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
    t = re.sub(r'("position": 4,\s*"name": ")[^"]*(")', lambda m: m.group(1) + p['crumb'] + m.group(2), t, count=1)
    t = t.replace(B + TPL, B + p['f'])
    t = re.sub(r'<div class="share-links".*?</div>', '<div class="sharethis-inline-share-buttons"></div>', t, count=1, flags=re.S)  # selfhost_heads.py rebuilds it for this page
    aud = '<p class="rpc-aud" data-aud="' + p['aud'] + '">For: ' + ' · '.join('<a href="' + AUDL[c][0] + '">' + AUDL[c][1] + '</a>' for c in p['aud']) + '</p>'
    t = re.sub(r'<p class="rpc-aud" data-aud="[A-Z]*">.*?</p>', aud, t, count=1)
    a = t.index('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated:')
    b = t.find('<div class="rpc-cta"', a); c = t.index('<div class="cite-box"', a)
    if b < 0 or b > c: b = c
    t = t[:a] + body(p) + t[b:]
    t = re.sub(r'(<p class="cite-text"[^>]*>Patel D\. ).*?(\. RPC Rounds)', lambda m: m.group(1) + html.escape(p['h1'], quote=False) + m.group(2), t, count=1)
    t = t.replace('Updated November 2026.', 'Updated December 2026.')
    rel = '  <ul class="list-unstyled">\n' + ''.join('          <li><a href="' + h + '">' + n + '</a></li>\n' for h, n in p['related']) + '  </ul>'
    t = re.sub(r'(<div class="related-posts mt-5 mb-4">\s*<h3 class="h5 icon-accent-orange">Related Posts</h3>\n)\s*<ul class="list-unstyled">.*?</ul>', lambda m: m.group(1) + rel, t, count=1, flags=re.S)
    if 'id="analogy-box"' not in t: t = t.replace('</head>', STYLE + '\n</head>', 1)
    if 'range-steps.js' not in t:
        i = t.rfind('</body>'); t = t[:i] + '<script src="js/range-steps.js?v=20261207" defer></script>\n' + t[i:]
    assert 'surgsim.js' not in t, p['f']
    assert OLD_H1 not in t, p['f']
    assert '"name": "' + OLD_CRUMB + '"' not in t, p['f']
    left = t.replace('href="' + TPL + '"', '')
    assert TPL not in left, (p['f'], left[left.index(TPL) - 200:left.index(TPL) + 80])
    open(p['f'], 'w', encoding='utf-8').write(t)
print('pages', len(P))

# sitemap
sm = open('sitemap.xml', encoding='utf-8').read(); o = sm
for p in P:
    if '/' + p['f'] + '</loc>' not in sm:
        sm = sm.replace('</urlset>', '  <url>\n    <loc>' + B + p['f'] + '</loc>\n    <lastmod>' + DATE + '</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>')
if sm != o: open('sitemap.xml', 'w', encoding='utf-8').write(sm); print('sitemap updated')
# search index
sp = 'site-search/search-index.json'; si = json.load(open(sp, encoding='utf-8')); have = {x['url'] for x in si}; n = 0
for p in P:
    if p['f'] not in have: si.append({'title': p['h1'], 'url': p['f'], 'desc': p['desc']}); n += 1
if n: json.dump(si, open(sp, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print('search index +', n)
# learning dashboard
dp = 'resident-learning-dashboard.html'; t = open(dp, encoding='utf-8').read(); o = t
m = re.search(r'DATA=(\[.*?\]);?\n', t, re.S); DATA = json.loads(m.group(1)); urls = {x['url'] for x in DATA}
for p in P:
    if p['f'] not in urls: DATA.append({'url': p['f'], 't': p['h1'], 's': p['reg'][0], 'u': p['reg'][1]})
DATA.sort(key=lambda x: x['url']); t = t[:m.start(1)] + json.dumps(DATA, ensure_ascii=False) + t[m.end(1):]
m2 = re.search(r'var AUD=(\{.*?\});', t, re.S); AUDD = json.loads(m2.group(1))
for p in P: AUDD[p['f']] = p['aud']
AUDD = dict(sorted(AUDD.items())); t = t[:m2.start(1)] + json.dumps(AUDD, ensure_ascii=False, separators=(',', ':')) + t[m2.end(1):]
if t != o: open(dp, 'w', encoding='utf-8').write(t); print('dashboard now', len(DATA), 'pages')

# Simulators hub tiles and count
hp = 'eye-simulators.html'; s = open(hp, encoding='utf-8').read(); o = s
for p in P:
    if 'href="' + p['f'] + '"' in s: continue
    sec, name, sub, where, ref = p['tile']
    tile = '<a class="dr-tile" href="' + p['f'] + '"><strong>' + name + '</strong><span>' + sub + '</span></a>'
    i0 = s.index('<h2 id="' + sec + '" class="grad-section">'); j0 = s.index('</div>', s.index('<div class="dr-grid">', i0))
    k = s.find('<a class="dr-tile" href="' + ref + '">', i0, j0); assert k > 0, (p['f'], ref)
    if where == 'after': k = s.index('</a>', k) + 4
    s = s[:k] + tile + s[k:]
nall = len(set(re.findall(r'<a class="dr-tile" href="([^"#]+)"', s.split('<h2 id="vision"')[1].split('<h2 id="more"')[0])))
s = re.sub(r'<li>\d+ free simulators and practice tools', '<li>' + str(nall) + ' free simulators and practice tools', s, count=1)
for pat in [r'(Eye Simulators: )\d+( Free Hands-On)', r'(All )\d+( free RPC Rounds simulators)']:
    s = re.sub(pat, lambda m: m.group(1) + str(nall) + m.group(2), s)
if s != o: open(hp, 'w', encoding='utf-8').write(s)
print('hub tools listed:', nall)

# "Practise it" pointers (class ld-ptr; one box per article, listing every matching loading simulator)
from collections import OrderedDict
on = OrderedDict()
for p in P:
    for f in p['ptr_on']: on.setdefault(f, []).append(p)
n = 0
for f, ps in on.items():
    fn = f + '.html'; s = open(fn, encoding='utf-8').read(); o = s
    assert 'theme-clinic' not in s[:s.find('</head>') + 300], fn
    s = re.sub(r'\n?<div class="ld-ptr".*?</div><!--/ld-ptr-->', '', s, flags=re.S)
    ps = [q for q in ps if q['f'] != fn]
    if not ps: continue
    items = ''.join('<li><a href="' + q['f'] + '" ' + LS + '>' + q['crumb'] + '</a>: ' + q['ptr'] + '</li>' for q in ps)
    box = ('<div class="ld-ptr" style="font-size:15px;background:#eef3f8;border-left:4px solid #1D4E89;padding:8px 12px;border-radius:4px;margin:0 0 16px;">'
           '<strong>Practise it:</strong>' + ('<ul style="margin:4px 0 0;padding-left:20px">' + items + '</ul>' if len(ps) > 1 else ' ' + items[4:-5]) + '</div><!--/ld-ptr-->')
    i = s.index('<p class="lead">'); i = s.index('</p>', i) + 4
    if s[i:i + 30].lstrip().startswith('<div class="bv-ptr"'):
        i = s.index('</div><!--/bv-ptr-->', i) + len('</div><!--/bv-ptr-->')
    s = s[:i] + '\n' + box + s[i:]
    if s != o: open(fn, 'w', encoding='utf-8').write(s); n += 1
print('pointer boxes on', n, 'pages')

# site-wide counts: dashboard pages, subject and use-tag counts (register.py count pass), "All simulators" tile
N = len(DATA); sc = {}; uc = {}
for x in DATA:
    for c in x['s']: sc[c] = sc.get(c, 0) + 1
    for c in x['u']: uc[c] = uc.get(c, 0) + 1
n = 0
for f in glob.glob('*.html'):
    t = open(f, encoding='utf-8').read(); o = t
    t = re.sub(r'Filter all \d+ pages', 'Filter all ' + str(N) + ' pages', t)
    t = re.sub(r'(href="resident-learning-dashboard\.html\?s=([A-Z])" title="See all )\d+( pages in the Learning Dashboard">)\d+',
               lambda m: m.group(1) + str(sc.get(m.group(2), 0)) + m.group(3) + str(sc.get(m.group(2), 0)), t)
    t = re.sub(r'(href="resident-learning-dashboard\.html\?u=([A-Z])"[^>]*>[^<]*<i>)\d+', lambda m: m.group(1) + str(uc.get(m.group(2), 0)), t)
    t = re.sub(r'(<small>)\d+( hands-on tools)', lambda m: m.group(1) + str(nall) + m.group(2), t)
    t = re.sub(r'(all )\d+( eye simulators)', lambda m: m.group(1) + str(nall) + m.group(2), t)
    if t != o: open(f, 'w', encoding='utf-8').write(t); n += 1
print('dashboard pages', N, 'subjects', sc, 'uses', uc, '; pages with counts updated', n)
