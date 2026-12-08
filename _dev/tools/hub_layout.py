# Subspecialty hub layout (30 Nov 2026): jump bar, "Start here" (6 text tiles), syllabus folded,
# card grid with background images removed, complete index with a filter box. Idempotent.
import re, sys, os
SITE = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12'
os.chdir(SITE)
START = {
 'lens.html': ['phaco-steps-beginners.html', 'difficult-cataract-surgery-tips.html', 'posterior-capsule-rupture-management.html', 'biometry-rules-of-thumb.html', 'toric-iol-pearls.html', 'iol-power-calculator-srkt-holladay-hoffer-haigis.html'],
 'glaucoma.html': ['how-to-read-visual-field.html', 'gonioscopy-grading.html', 'poag-ocular-hypertension.html', 'target-iop.html', 'secondary-glaucomas.html', 'glaucoma-drugs-implants-migs.html'],
 'retina.html': ['how-to-read-oct.html', 'diabetic-retinopathy-guide.html', 'retinal-detachment.html', 'amd-anti-vegf-landscape.html', 'retinal-vein-occlusion.html', 'endophthalmitis.html'],
 'cornea.html': ['microbial-keratitis-workup.html', 'keratoconus.html', 'how-to-read-topography.html', 'keratoplasty-types.html', 'refractive-surgery.html', 'tfos-dews-iii.html'],
 'uvea.html': ['uveitis-made-easy.html', 'uveitis-workup.html', 'scleritis-vs-episcleritis.html', 'tb-sarcoid-syphilis-uveitis.html', 'vkh.html', 'white-dot-syndromes.html'],
 'neurophthalmology.html': ['pupils-made-easy.html', 'approach-to-diplopia.html', 'papilloedema-vs-pseudopapilloedema.html', 'optic-neuritis-typical-atypical.html', 'giant-cell-arteritis.html', 'visual-pathway-made-easy.html'],
 'pediatricophthalmology.html': ['rop.html', 'amblyopia.html', 'leukocoria.html', 'congenital-cataract.html', 'primary-congenital-glaucoma.html', 'myopia-control-2026.html'],
 'oculoplasty.html': ['blepharoptosis.html', 'thyroid-eye-disease.html', 'orbital-cellulitis.html', 'eyelid-tumours.html', 'eyelid-malpositions.html', 'watering-eye-adults.html'],
 'opticslectures.html': ['subjective-refraction-routine.html', 'retinoscopy-simulator-practice.html', 'keratometry-in-every-patient.html', 'refraction-calculators.html', 'contact-lens-quick-reference.html', 'digital-vision-chart-features-guide.html'],
}
TITLE_HINT = {  # resolve START entries by card title when the file name guess is wrong
 'lens.html': ['Phaco Step by Step', None, 'Posterior Capsule Rupture', 'Biometry Rules of Thumb', 'Toric IOL Pearls', None],
 'glaucoma.html': ['How to Read a Visual Field', 'Gonioscopy Grading', 'POAG and Ocular Hypertension', 'Target IOP', 'Secondary Glaucomas', 'New Drugs, Implants &amp; MIGS'],
 'retina.html': ['How to Read an OCT', 'Diabetic Retinopathy Guide', 'Retinal Detachment', 'AMD: Current Anti-VEGF Landscape', 'Retinal Vein Occlusion', 'Endophthalmitis'],
 'cornea.html': ['Microbial Keratitis: A Workup Approach', 'Keratoconus', 'How to Read Topography', 'Keratoplasty Types', 'Refractive Surgery', 'TFOS DEWS III'],
 'uvea.html': ['Uveitis Made Easy', 'Uveitis Work-up', 'Scleritis vs Episcleritis', 'TB, Sarcoid and Syphilis Uveitis', 'Vogt-Koyanagi-Harada Disease', 'White Dot Syndromes'],
 'neurophthalmology.html': ['Pupils Made Easy', 'Approach to Diplopia', 'Papilloedema vs Pseudopapilloedema', 'Optic Neuritis: Typical vs Atypical', 'Giant Cell Arteritis', 'Visual Pathway Made Easy'],
 'pediatricophthalmology.html': ['Retinopathy of Prematurity', 'Amblyopia', 'Leukocoria: A Differential', 'Congenital Cataract', 'Primary Congenital Glaucoma', 'Myopia Control 2026'],
 'oculoplasty.html': ['Blepharoptosis', 'Thyroid Eye Disease', 'Orbital Cellulitis', 'Eyelid Tumours', 'Eyelid Malpositions', 'Watering Eye in Adults'],
}
EXTRA_DESC = {
 'difficult-cataract-surgery-tips.html': ('Difficult Cataract Tips', 'Small pupil, weak zonules, white and hard cataracts'),
 'iol-power-calculator-srkt-holladay-hoffer-haigis.html': ('IOL Power Calculator', 'SRK/T, Holladay 1, Hoffer Q and Haigis, both eyes'),
 'subjective-refraction-routine.html': ('Subjective Refraction', 'Fogging, cross-cylinder, balance and near add'),
 'retinoscopy-simulator-practice.html': ('Retinoscopy Simulator', 'Sweep the streak: 36 cases and a reflex drill'),
 'keratometry-in-every-patient.html': ('Keratometry in Every Patient', 'Why K readings help every refraction'),
 'refraction-calculators.html': ('Refraction Calculators', 'Vertex, transposition, near add, prisms and more'),
 'contact-lens-quick-reference.html': ('Contact Lens Quick Reference', 'Fitting, powers and problems at a glance'),
 'digital-vision-chart-features-guide.html': ('Digital Vision Chart', 'Features most clinics never use'),
}
MISSING_GROUP = {'iridectomy.html': 'Surgical', 'ocularsiderosis.html': 'Viva &amp; exam prep', 'eog.html': 'Investigations &amp; imaging',
                 'rbgenetics.html': 'Viva &amp; exam prep', 'eyeleprosy.html': 'Viva &amp; exam prep', 'ocular-tumours.html': 'High-yield lists'}
STYLE = ('<style id="hub-layout">.hub-jump{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;margin:4px 0 14px;padding:8px 12px;border:1px solid #d5e3f3;border-radius:8px;background:#f6f9fd;font-size:14.5px}'
 '.hub-jump b{color:#4A5868;font-weight:600}.hub-jump a{color:var(--brand-secondary,#1D4E89);font-weight:600;text-decoration:underline}'
 '.hub-start h3{margin-top:4px}.rev-fold summary{cursor:pointer;font-weight:600;color:var(--brand-secondary,#1D4E89);margin:6px 0}'
 '.hub-find{width:100%;max-width:420px;padding:8px 12px;border:1px solid #c9d4df;border-radius:8px;font-size:15px;margin:4px 0 10px}'
 '.hub-find-none{display:none;color:#5f6b7a;font-size:14px}[data-theme=dark] .hub-jump{background:#1d2430;border-color:#3a4a5e}</style>')
SCRIPT = ('<script>(function(){var f=document.querySelector(".hub-find");if(!f)return;var none=document.querySelector(".hub-find-none");'
 'f.addEventListener("input",function(){var q=f.value.trim().toLowerCase(),any=false;document.querySelectorAll(".hub-index-group").forEach(function(g){var n=0;'
 'g.querySelectorAll("li").forEach(function(li){var ok=!q||li.textContent.toLowerCase().indexOf(q)>-1;li.style.display=ok?"":"none";if(ok)n++});'
 'g.style.display=n?"":"none";if(n)any=true});if(none)none.style.display=any?"none":"block"})})();</script>')

def tile(u, t, d): return f'<a class="dr-tile" href="{u}"><strong>{t}</strong><span>{d}</span></a>'

def strip_grid(t):
    """Remove the image card grid (div.container with blog-entry cards) inside the main column; return t, cards."""
    end = t.find('<!--hub-index-->')
    s = t.find('<div class="container">', t.find('<div class="col-lg-9">'))
    if s < 0 or s > end or 'blog-entry' not in t[s:end]: return t, []
    # balanced div end
    i, depth = s, 0
    for m in re.finditer(r'<div\b|</div>', t[s:]):
        depth += 1 if m.group(0) == '<div' else -1
        if depth == 0: i = s + m.end(); break
    seg = t[s:i]
    cards = []
    for blk in re.findall(r'<div class="blog-entry.*?</p>', seg, re.S):
        m = re.search(r'<h3 class="heading mb-3"><a href="([^"]+)">(.*?)</a></h3>\s*<p>(.*?)</p>', blk, re.S)
        if m: cards.append((m.group(1), m.group(2).strip(), re.sub(r'\s+', ' ', m.group(3)).strip()))
    return t[:s] + t[i:], cards

def add_missing(t, cards):
    a = t.find('<!--hub-index-->'); b = t.find('<!--/hub-index-->')
    idx = t[a:b]
    for u, ti, d in cards:
        if f'href="{u}"' in idx: continue
        g = MISSING_GROUP.get(u)
        m = re.search(r'(<div class="hub-index-group"><h4>' + re.escape(g) + r' <span>)(\d+)(</span></h4><ul>)', idx) if g else None
        if not m: m = re.search(r'(<div class="hub-index-group"><h4>[^<]+ <span>)(\d+)(</span></h4><ul>)', idx)
        idx = idx[:m.start()] + m.group(1) + str(int(m.group(2)) + 1) + m.group(3) + f'<li><a href="{u}">{ti}: {d}</a></li>' + idx[m.end():]
        # total count in heading
        idx = re.sub(r'(Complete index: all )(\d+)', lambda x: x.group(1) + str(int(x.group(2)) + 1), idx, count=1)
    return t[:a] + idx + t[b:]

def total_pages(t):
    m = re.search(r'Complete index: all (\d+)', t); return m.group(1) if m else ''

def run(f):
    t = open(f, encoding='utf-8').read()
    if '<!--hub-start-->' in t: return 'skip'
    t, cards = strip_grid(t)
    t = add_missing(t, cards)
    # tools group anchor
    t = t.replace('<div class="hub-index-group"><h4>Calculators &amp; tools', '<div class="hub-index-group" id="tools"><h4>Calculators &amp; tools', 1)
    n = total_pages(t)
    has_rev = '<!--rev-plan-->' in t
    jump = ('<nav class="hub-jump" aria-label="On this page"><b>On this page:</b> <a href="#start">Start here</a>' + (' <a href="#revise">Revise by syllabus</a>' if has_rev else '')
            + f' <a href="#all-pages">All {n} pages</a>' + (' <a href="#tools">Tools and calculators</a>' if 'id="tools"' in t else '') + '</nav>')
    if f == 'misc.html':
        g = t.find('<div class="dr-grid">');
        start = '<!--hub-start-->' + jump + '<section class="hub-start" id="start"><h3 style="color: var(--brand-accent);">Start here</h3>'
        t = t[:g] + start + t[g:]
        e = t.find('</div>', t.find('<div class="dr-grid">', g)) + 6
        # close section after the dr-grid (dr-grid contains only <a> tiles)
        t = t[:e] + '</section><!--/hub-start-->' + t[e:]
    else:
        cmap = {u: (ti, d) for u, ti, d in cards}
        tmap = {ti: u for u, ti, d in cards}
        tiles = []
        for k, u in enumerate(START[f]):
            hint = TITLE_HINT.get(f, [None] * 6)[k]
            if hint and hint in tmap: u = tmap[hint]
            if u in cmap: ti, d = cmap[u]
            elif u in EXTRA_DESC: ti, d = EXTRA_DESC[u]
            else: raise SystemExit(f'{f}: no card or description for {u}')
            if not os.path.exists(u): raise SystemExit(f'{f}: missing file {u}')
            tiles.append(tile(u, ti, d))
        start = ('<!--hub-start-->' + jump + '<section class="hub-start" id="start"><h3 style="color: var(--brand-accent);">Start here</h3><div class="dr-grid">'
                 + ''.join(tiles) + '</div></section><!--/hub-start-->\n')
        i = t.find('<!--rev-plan-->'); t = t[:i] + start + t[i:]
    # fold the syllabus list
    if has_rev and 'rev-fold' not in t:
        m = re.search(r'<ol class="rev-list">.*?</ol>', t, re.S)
        k = m.group(0).count('<li>')
        t = t[:m.start()] + f'<details class="rev-fold"><summary>Show the {k} topics and tick them off</summary>' + m.group(0) + '</details>' + t[m.end():]
    # filter box
    t = re.sub(r'(<section class="hub-index" id="all-pages">.*?</p>)', lambda m: m.group(1) + '<input type="search" class="hub-find" placeholder="Find a page in this list" aria-label="Find a page in this list"><p class="hub-find-none">No page matches. Try the site search at the top.</p>', t, count=1, flags=re.S)
    t = t.replace('<!--/hub-index-->', '<!--/hub-index-->' + SCRIPT, 1)
    t = t.replace('</head>', STYLE + '\n</head>', 1)
    open(f, 'w', encoding='utf-8').write(t)
    return f'ok, {len(cards)} cards removed'

if __name__ == '__main__':
    for f in (sys.argv[2:] or list(START) + ['misc.html']):
        print(f, run(f))
