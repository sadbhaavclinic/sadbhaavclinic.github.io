import json, re, html, sys
SITE = sys.argv[1]; OUT = sys.argv[2]
S = json.load(open('/tmp/faico/work/sel2.json'))
A = json.load(open('/tmp/faico/work/all.json'))
tpl = open(SITE + '/fico-decoded-sample-mock-test.html').read()

SLUG = 'faico-decoded-books'
URL = 'https://www.sadbhaavclinic.com/%s.html' % SLUG
TITLE = 'FAICO Decoded: 10 Subspecialty Books for FAICO Exam Preparation, with Free Hard Sample Questions'
DESC = ('FAICO Decoded by Dr Dhaval Patel, MD (AIIMS): ten subspecialty books of original MCQs, OSCE stations and viva questions '
        'for FAICO preparation. Try 20 hard sample questions from each book free.')

# key, book folder key, short name, total MCQs, topic MCQs, chapters, OSCE, viva, cover tagline
BOOKS = [
 ('comprehensive', '_Comprehensive_Ophthalmology', 'Comprehensive Ophthalmology', '2,989', '2,359', 15, 100, 614,
  'Refraction, cornea, cataract, glaucoma, retina, uvea, paediatrics, neuro-ophthalmology and orbit'),
 ('cataract', '_Cataract_and_Phaco_Surgery', 'Cataract &amp; Phaco Surgery', '2,425', '1,795', 13, 60, 414,
  'Biometry, IOLs, phaco, MSICS, difficult cases, complications and paediatric cataract'),
 ('refractive', '_Refractive_Surgery', 'Refractive Surgery', '2,359', '1,729', 12, 60, 400,
  'Optics, LASIK, PRK, SMILE, keratoconus and CXL, phakic IOLs and presbyopia'),
 ('cornea', '_Cornea_and_Ocular_Surface', 'Cornea &amp; Ocular Surface', '2,413', '1,783', 12, 60, 400,
  'Keratitis, dry eye, dystrophies, keratoplasty, ocular surface tumours and eye banking'),
 ('glaucoma', '_Glaucoma', 'Glaucoma', '2,856', '2,226', 12, 60, 400,
  'Gonioscopy, perimetry, OCT, angle closure, trabeculectomy, tubes and MIGS'),
 ('retina', '_Retina_and_Vitreous', 'Retina &amp; Vitreous', '2,853', '2,223', 12, 60, 400,
  'OCT and FFA, diabetic retinopathy, AMD, vein occlusion, RD surgery, ROP and tumours'),
 ('uvea', '_Uvea_and_Ocular_Inflammation', 'Uvea &amp; Ocular Inflammation', '2,675', '2,045', 12, 60, 400,
  'SUN grading, TB and toxoplasmosis, VKH, Behçet disease, white dot syndromes, scleritis and biologics'),
 ('paediatric', '_Paediatric_Ophthalmology_and_Strabismus', 'Paediatric Ophthalmology &amp; Strabismus', '2,534', '1,904', 12, 60, 400,
  'Amblyopia, esotropia, exotropia, paediatric cataract and glaucoma, ROP and retinoblastoma'),
 ('oculoplasty', '_Oculoplasty_and_Orbit', 'Oculoplasty &amp; Orbit', '2,541', '1,911', 12, 60, 400,
  'Ptosis, lid tumours, reconstruction, DCR, thyroid eye disease, orbital tumours and trauma'),
 ('neuro', '_Neuro-Ophthalmology', 'Neuro-Ophthalmology', '2,420', '1,790', 12, 60, 400,
  'Optic neuritis, NAION and GCA, papilloedema, chiasm, pupils, cranial nerves and nystagmus'),
]

def plain(s):
    return html.unescape(s)

# ---------- page body ----------
cards = []
for i, (k, bk, name, tot, top, nch, osce, viva, tag) in enumerate(BOOKS, 1):
    chaps = A[bk]['chaps']
    chl = ''.join('<li>%s</li>' % html.escape(chaps[str(c)]) for c in sorted(map(int, chaps)))
    cards.append(f'''<article class="fd-card" id="book-{k}">
<img class="fd-cover" src="images/faico-decoded-{k}.jpg" alt="FAICO Decoded: {name} book cover" width="400" height="640" loading="lazy">
<div class="fd-info">
<p class="fd-num">Book {i} of 10</p>
<h3>FAICO Decoded: {name}</h3>
<p class="fd-stats"><b>{tot}</b> original MCQs · <b>{osce}</b> OSCE stations · <b>{viva}</b> viva questions</p>
<p class="fd-tag">{tag}.</p>
<ul class="fd-facts"><li>{top} topic MCQs in {nch} chapters</li><li>6 full mock tests of 105 questions</li></ul>
<details class="fd-ch"><summary>See the {nch} chapters</summary><ol>{chl}</ol></details>
<div class="fd-btns"><a class="fd-btn fd-try" href="#hard-mock" data-mock="{k}">Try 20 hard questions free</a><span class="fd-status" data-asin="">Kindle edition: Amazon link will be added here on release</span></div>
</div>
</article>''')

sets = {}
for k, bk, name, *_ in BOOKS:
    qs = []
    for q in S[bk]:
        qs.append({'q': q['q'], 'o': q['o'], 'a': q['a'], 'e': q['e'], 'w': q['w'], 'p': q['p'], 't': q['t']})
    sets[k] = {'id': 'faico-hard-' + k, 'title': 'FAICO Decoded: ' + plain(name) + ', 20 hard questions',
               'minutes': 20, 'scoring': 'plain', 'q': qs}
setjson = json.dumps(sets, ensure_ascii=False).replace('</', '<\\/')

chips = ''.join(f'<button type="button" class="fd-chip" data-mock="{k}" aria-pressed="false">{name}</button>' for k, _, name, *r in BOOKS)

table_rows = ''.join(f'<tr><td><a href="#book-{k}">{name}</a></td><td>{tot}</td><td>{osce}</td><td>{viva}</td></tr>' for k, _, name, tot, top, nch, osce, viva, tag in BOOKS)

STYLE = '''<style id="faico-books">
.fd-grid{display:grid;grid-template-columns:1fr;gap:18px;margin:18px 0 26px}
.fd-card{display:flex;gap:18px;border:1px solid #E1E8EF;border-radius:10px;padding:16px;background:#fff;align-items:flex-start;scroll-margin-top:90px}
.fd-cover{width:150px;height:auto;border-radius:4px;box-shadow:0 4px 14px rgba(20,40,60,.22);flex:0 0 150px}
.fd-info{min-width:0;flex:1}
.fd-info h3{font-size:1.2rem;margin:0 0 6px;color:var(--brand-secondary)}
.fd-num{font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#5c6f82;margin:0 0 2px;font-weight:600}
.fd-stats{margin:0 0 6px;font-size:15px}.fd-stats b{color:var(--brand-accent)}
.fd-tag{margin:0 0 6px;font-size:14.5px;color:#3d4b59}
.fd-facts{margin:0 0 8px 18px;padding:0;font-size:14.5px}
.fd-ch{margin:0 0 10px;font-size:14px}.fd-ch summary{cursor:pointer;color:var(--brand-secondary);font-weight:500}
.fd-ch ol{margin:6px 0 0 20px;padding:0}
.fd-btns{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.fd-btn{display:inline-block;background:var(--brand-accent);color:#fff!important;border-radius:6px;padding:7px 14px;font-size:14.5px;text-decoration:none!important;font-weight:500}
.fd-btn:hover{filter:brightness(1.08)}
.fd-status{font-size:13px;color:#5c6f82;background:#F2F5F8;border-radius:6px;padding:6px 10px}
.fd-chips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 16px}
.fd-chip{border:1px solid var(--brand-accent);background:#fff;color:var(--brand-accent);border-radius:999px;padding:6px 13px;font-size:14px;cursor:pointer;line-height:1.3}
.fd-chip[aria-pressed="true"]{background:var(--brand-accent);color:#fff}
#hard-mock{scroll-margin-top:90px}
.fd-note{font-size:13.5px;background:#F7F9FB;border:1px solid #E1E8EF;border-radius:8px;padding:10px 14px;margin:18px 0}
@media (max-width:575.98px){.fd-card{flex-direction:column;align-items:center;text-align:left}.fd-cover{width:170px;flex-basis:auto}.fd-info{width:100%}}
html[data-theme="dark"] .fd-card{background:#16212c;border-color:#2b3a49}html[data-theme="dark"] .fd-tag,html[data-theme="dark"] .fd-num{color:#b9c6d3}html[data-theme="dark"] .fd-status,html[data-theme="dark"] .fd-note{background:#1d2a36;color:#c9d4de;border-color:#2b3a49}html[data-theme="dark"] .fd-chip{background:transparent}
</style>'''

SCRIPT = '''<script>
(function(){
  var sets=JSON.parse(document.getElementById('faico-sets').textContent);
  var wrap=document.getElementById('fd-mockwrap'), n=0, cur=null;
  function load(k){
    if(!sets[k]||k===cur)return; cur=k; n++;
    [].forEach.call(document.querySelectorAll('.fd-chip'),function(c){c.setAttribute('aria-pressed',c.getAttribute('data-mock')===k?'true':'false');});
    var old=document.getElementById('mocktest'); if(old)old.removeAttribute('id');
    var od=document.getElementById('mock-data'); if(od)od.parentNode.removeChild(od);
    wrap.innerHTML='';
    var d=document.createElement('div'); d.id='mocktest'; wrap.appendChild(d);
    var j=document.createElement('script'); j.type='application/json'; j.id='mock-data'; j.textContent=JSON.stringify(sets[k]); wrap.appendChild(j);
    var s=document.createElement('script'); s.src='js/mocktest.js?v=20261130'+(n>1?'&r='+n:''); wrap.appendChild(s);
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-mock]'); if(!t)return;
    load(t.getAttribute('data-mock'));
    if(t.classList.contains('fd-try')){try{history.replaceState(null,'','#mock-'+t.getAttribute('data-mock'));}catch(x){}}
  });
  var h=(location.hash||'').match(/^#mock-([a-z]+)$/);
  load(h&&sets[h[1]]?h[1]:'cataract');
  if(h&&sets[h[1]])setTimeout(function(){document.getElementById('hard-mock').scrollIntoView();},300);
})();
</script>'''

body = f'''<p class="lead"><strong>FAICO Decoded</strong> is a series of ten subspecialty books by Dr Dhaval Patel, MD (AIIMS), a practising cataract and refractive surgeon in Ahmedabad, written for ophthalmologists preparing for the FAICO (Fellowship of the All India Collegium of Ophthalmology) examination. Each book follows the three stages of the examination: the online MCQ paper, the OSCE and the viva voce.</p>
<ul><li><strong>Every question is original,</strong> with the correct answer, the reasoning, a "why not" line for each wrong option and a one-line pearl.</li><li><strong>Each MCQ is tagged</strong> by topic, question type (recall, concept, case, data or image) and difficulty from D1 (core knowledge) to D3 (advanced, or joining several ideas).</li><li><strong>OSCE stations</strong> are built around clinical images, printouts and surgical scenarios; <strong>viva questions</strong> come with a model answer and the follow-up an examiner is likely to ask.</li></ul>
<p>Below are all ten books, then a free sample of 20 of the hardest (D3) questions from each one.</p>

<h3 class="mt-4" style="color: var(--brand-accent);">The series at a glance</h3>
<div class="table-responsive"><table class="table table-bordered"><thead><tr><th>Book</th><th>MCQs</th><th>OSCE stations</th><th>Viva questions</th></tr></thead><tbody>{table_rows}</tbody></table></div>
<p style="font-size:14.5px">Every book has 6 full mock tests of 105 questions each, with a separate answer section, in addition to its topic MCQs.</p>

<h2 class="mt-4 h3" style="color: var(--brand-accent);">The ten books</h2>
<div class="fd-grid">
{chr(10).join(cards)}
</div>

<h2 class="mt-4 h3" id="hard-mock" style="color: var(--brand-accent);">Free hard sample mock: 20 D3 questions from each book</h2>
<p>Each sample has 20 questions tagged D3 in the book, most of them clinical cases or data questions, taken from across the book's chapters. Choose a speciality, then sit it as a timed test (20 minutes) or in practice mode with answers shown as you go. Your progress in each speciality is saved in this browser.</p>
<div class="fd-chips" role="group" aria-label="Choose a speciality">{chips}</div>
<div id="fd-mockwrap"></div>
<script type="application/json" id="faico-sets">{setjson}</script>
{SCRIPT}

<h3 class="mt-4" style="color: var(--brand-accent);">How to use the books</h3>
<p>Work chapter by chapter: read the Key Points, commit to an answer before reading the explanation, and mark every question you get wrong or guess. Read the "why not" lines even when you are right, because most examination traps sit in the wrong options. Practise the OSCE stations and viva questions aloud, ideally with a colleague, and sit the six mock tests under timed conditions once the chapters are done.</p>
<p>More free practice on this site: <a href="mock-tests.html">all free mock tests</a>, <a href="viva-hot-seat.html">viva hot seat</a> and <a href="eye-simulators.html">eye simulators</a>. For other examinations, see <a href="decoded-series-ophthalmology-exam-books.html">the Decoded series</a>.</p>

<div class="fd-note" role="note"><strong>Independent study material.</strong> FAICO Decoded is not affiliated with, endorsed by, or connected to the All India Ophthalmological Society (AIOS) or the All India Collegium of Ophthalmology. Always check the current AIOS notice for examination rules and dates. Drug availability and treatment thresholds differ between centres and change with new evidence; follow current local guidance.</div>
'''

s = tpl
# head text
old_title = 'FICO Decoded Free Sample Mock: 50 ICO Basic Science and Clinical Sciences Questions from the Book'
old_desc = 'Free 50-question ICO and FICO sample mock taken from FICO Decoded Mock Examination 1: 25 basic science and 25 clinical questions, timed, with explanations.'
s = s.replace(old_desc, DESC)
s = s.replace('https://www.sadbhaavclinic.com/fico-decoded-sample-mock-test.html', URL)
s = s.replace('fico-decoded-sample-mock-test.html', SLUG + '.html')
s = s.replace('%2Ffico-decoded-sample-mock-test.html', '%2F' + SLUG + '.html')
s = s.replace('images/fico-decoded-sample-mock-test.jpg', 'images/faico-decoded-books.jpg')
s = s.replace('"dateModified": "2026-11-17"', '"dateModified": "2026-12-21"').replace('"datePublished": "2026-11-17"', '"datePublished": "2026-12-21"')
# breadcrumbs: Mock Tests -> Decoded series
s = s.replace('''      "name": "Mock Tests",
      "item": "https://www.sadbhaavclinic.com/mock-tests.html"''', '''      "name": "Exam books (Decoded series)",
      "item": "https://www.sadbhaavclinic.com/decoded-series-ophthalmology-exam-books.html"''')
s = s.replace('<span class="mr-2"><a href="mock-tests.html">Mock Tests <i class="fa fa-chevron-right"></i></a></span>',
              '<span class="mr-2"><a href="decoded-series-ophthalmology-exam-books.html">Exam Books <i class="fa fa-chevron-right"></i></a></span>')
s = s.replace('<span class="rpc-titlebar-s">Mock Tests</span>', '<span class="rpc-titlebar-s">Exam Books</span>')
s = s.replace('Last updated: November 2026', 'Last updated: December 2026')
s = s.replace('Updated November 2026', 'Updated December 2026')
s = s.replace(old_title, TITLE)
assert old_title not in s and 'fico-decoded-sample' not in s
# main content
a = s.index('<p class="lead">'); b = s.index('<div class="rpc-cta" style="background:#fdf6ee')
s = s[:a] + body + '\n' + s[b:]
# related posts
s = re.sub(r'(<div class="related-posts mt-5 mb-4">.*?<ul class="list-unstyled">).*?(</ul>)',
           lambda m: m.group(1) + '\n          <li><a href="decoded-series-ophthalmology-exam-books.html">The Decoded series</a></li>\n          <li><a href="fico-decoded.html">FICO Decoded (ICO examinations)</a></li>\n          <li><a href="mock-tests.html">All free mock tests</a></li>\n          <li><a href="viva-hot-seat.html">Viva hot seat</a></li>\n  ' + m.group(2), s, count=1, flags=re.S)
# style before </head>
s = s.replace('</head>', STYLE + '\n</head>', 1)
open(OUT + '/' + SLUG + '.html', 'w').write(s)
print('ok', len(s))
