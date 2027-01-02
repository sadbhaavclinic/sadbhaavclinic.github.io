# "Where will I need glasses?" picture guide on iol-vision-simulator.html (1 Jan 2027).
# Usage: python3 -I _dev/tools/build_iol_glasses.py <site>      Safe to repeat. Run after build_ivs.py.
# Ratings and words: DATA block in js/iol-glasses.js. Look: css/iol-glasses.css.
# Writes between <!-- ig:* --> marks only. Then run build_iol_glasses_langs.py (Gujarati, Hindi) and link_lens_chooser.py (links from other pages).
import json, re, sys
S = sys.argv[1].rstrip('/') + '/'
VER = '20270101'; SIMVER = '20270101'
rd = lambda f: open(S + f, encoding='utf-8').read()
def wr(f, t): open(S + f, 'w', encoding='utf-8').write(t)
D = json.loads(re.search(r'/\*json\*/(.*?)/\*end\*/', rd('js/iol-glasses.js'), re.S).group(1))
for k, L in D['lenses'].items(): assert len(L['r']) == len(D['tasks']) and set(L['r']) <= set('NSG'), k

W = {'N': 'Usually none', 'S': 'Sometimes', 'G': 'Usually yes'}
head = ''.join('<th scope="col">%s</th>' % L['s'] for L in D['lenses'].values())
rows = ''.join('<tr><th scope="row">%s</th>%s</tr>\n' % (t[2], ''.join('<td class="%s">%s</td>' % (L['r'][i], W[L['r'][i]]) for L in D['lenses'].values())) for i, t in enumerate(D['tasks']))
SRC = [
 ('Multifocal and monofocal lenses compared, Cochrane review, 2016', '10.1002/14651858.CD003169.pub4'),
 ('Trifocal and EDOF lenses compared, Cochrane review, 2024', '10.1002/14651858.CD014891.pub2'),
 ('Lens types compared, network meta-analysis, JAMA Ophthalmology, 2022', '10.1001/jamaophthalmol.2022.3667'),
 ('Enhanced and standard monofocal lenses, review, Eye, 2025', '10.1038/s41433-025-03625-4'),
 ('Monovision and multifocal lenses, review, Advances in Therapy, 2017', '10.1007/s12325-017-0579-7'),
 ('EDOF and monofocal lenses, randomised trial, Journal of Cataract and Refractive Surgery, 2026', '10.1097/j.jcrs.0000000000001942'),
 ('Toric lenses, review, Ophthalmology, 2016', '10.1016/j.ophtha.2015.10.002'),
 ('Trifocal and monofocal lenses, trial, Ophthalmology, 2021', '10.1016/j.ophtha.2020.07.015')]
src = ''.join('<li><a href="https://doi.org/%s" target="_blank" rel="noopener">%s</a></li>' % (d, n) for n, d in SRC)
SEC = '''<!-- ig:sec -->
    <section class="ftco-section pb-0" id="glasses">
      <div class="container">
        <div class="row justify-content-center pb-3">
          <div class="col-md-10 heading-section text-center">
            <h2>Where will I need glasses?</h2>
            <p>Choose a lens. The pictures show what most people do without glasses, and what they wear glasses for. Your own result also depends on the health of your eye.</p>
          </div>
        </div>
        <div id="ig"></div>
        <div class="ig-foot">
          <p class="ig-note"><b>“Usually” is not a promise.</b> The result depends on your eye, its measurements and any small number left after surgery, so light distance glasses are sometimes needed with any lens. No lens is best for everyone, and wearing glasses for reading is a perfectly good result.</p>
          <details class="ig-all"><summary>All lenses in one table: are glasses needed?</summary><div class="ig-scroll" tabindex="0" role="region" aria-label="Glasses needed with each lens"><table class="ig-tab"><thead><tr><th scope="col">Task</th>%s</tr></thead><tbody>
%s</tbody></table></div><p class="ig-note mt-2 mb-0">For astigmatism that is small, or corrected with a toric lens.</p></details>
          <details class="ig-all"><summary>Where this comes from</summary><p class="ig-note mt-2 mb-0">The groups are our summary of published studies. They are a guide, not a measurement of your eye. Example: in one trial run by a lens maker, where people chose their own lens, about 8 in 10 with a trifocal and fewer than 1 in 10 with a standard monofocal never needed glasses. Studies also find more glare and halos with multifocal lenses. Newer “full range” spiral lenses are not shown, because there is less long-term experience with them.</p><ol>%s</ol></details>
        </div>
      </div>
    </section>
    <section class="ftco-section pb-0" id="choose">
      <div class="container">
        <div class="row justify-content-center pb-3">
          <div class="col-md-10 heading-section text-center">
            <h2>Which lens fits my daily life?</h2>
            <p>Tell us what you want to do without glasses, and see which lens types to talk about. Your doctor decides with you after checking your eye.</p>
          </div>
        </div>
        <div id="ic"><noscript><p>This guide needs JavaScript. The table above shows the same information.</p></noscript></div>
      </div>
    </section>
<!-- /ig:sec -->
''' % (head, rows, src)

def cut(t, k): return re.sub(r'<!-- ig:%s -->.*?<!-- /ig:%s -->\n?' % (k, k), '', t, flags=re.S)
def before(t, a, x):
    assert t.count(a) == 1, (a[:70], t.count(a)); return t.replace(a, x + a)

f = 'iol-vision-simulator.html'; t = rd(f)
for k in ('sec', 'jump', 'css', 'js', 'how'): t = cut(t, k)
i = t.index('id="simulator"'); j = t.index('</section>', i) + len('</section>')
t = t[:j] + '\n' + SEC + t[j:].lstrip('\n')
t = before(t, '<div id="ivs">', '<!-- ig:jump --><p class="text-center ig-jump"><a class="cr-btn cr-btn-primary" href="#glasses">Where will I need glasses? See pictures</a> <a class="cr-btn ig-ghost" href="#choose">Which lens fits my daily life?</a></p><!-- /ig:jump -->\n')
t = before(t, '</head>', '<!-- ig:css --><link rel="stylesheet" href="css/iol-glasses.css?v=%s"><!-- /ig:css -->\n' % VER)
t = re.sub(r'(js/iol-vision-sim\.js\?v=)\w+', r'\g<1>' + SIMVER, t)
a = '<script src="js/iol-vision-sim.js?v=%s" defer></script>' % SIMVER
assert t.count(a) == 1
t = t.replace(a, a + '<!-- ig:js --><script src="js/iol-glasses.js?v=%s" defer></script><!-- /ig:js -->\n' % VER)
# One EDOF choice and one Multifocal / Trifocal choice (owner, 1 Jan 2027): also in the page's own text, table and FAQ data
t = re.sub(r'<tr><th scope="row">EDOF, non-diffractive.*?</tr>\s*<tr><th scope="row">EDOF, diffractive.*?</tr>', '<tr><th scope="row">EDOF (extended depth of focus)</th><td>Sharp</td><td>Good</td><td>Light reading glasses for small print</td><td>Mild glare or faint rings possible</td></tr>', t, flags=re.S)
for a, b in [['bifocal, trifocal and diffractive EDOF)', 'multifocal, trifocal and some EDOF lenses)'], ['a monofocal, enhanced monofocal or non-diffractive EDOF lens may suit you better.', 'a monofocal or enhanced monofocal lens may suit you better. Some EDOF lenses also cause few halos.']]: t = t.replace(a, b)
t = re.sub(r'''<tr><th scope="row">Multifocal \(bifocal\).*?</tr>\s*<tr><th scope="row">Trifocal.*?</tr>''', '<tr><th scope="row">Multifocal / Trifocal</th><td>Good</td><td>Good with a trifocal, weaker with a two-distance multifocal</td><td>Good</td><td>Halos and glare common</td></tr>', t, flags=re.S)
assert 'diffractive' not in re.sub(r'<script src.*', '', t), 'an old EDOF name is left'
m = t.index('</ol>', t.index('id="how-to-use"'))
t = t[:m] + '<!-- ig:how --><li>To see everyday tasks in pictures, go to <a href="#glasses">Where will I need glasses?</a> and choose your lens. To start from your own needs, go to <a href="#choose">Which lens fits my daily life?</a></li><!-- /ig:how -->' + t[m:]
OLD = 'affect the choice.'; NEW = 'affect the choice. With pictures of what needs glasses for each lens.'
if NEW not in t: t = t.replace(OLD + '"', NEW + '"')
wr(f, t)

raw = rd('site-search/search-index.json')
o = 'add diabetic retinopathy, AMD or glaucoma."'
n = 'add diabetic retinopathy, AMD or glaucoma. Pictures of what you can do without glasses, and what needs glasses, with each lens."'
if n not in raw: assert raw.count(o) == 1; raw = raw.replace(o, n); json.loads(raw); wr('site-search/search-index.json', raw)
s = rd('sitemap.xml')
wr('sitemap.xml', re.sub(r'(iol-vision-simulator\.html</loc>\s*<lastmod>)[\d-]+', r'\g<1>2027-01-01', s))
print('ok')
