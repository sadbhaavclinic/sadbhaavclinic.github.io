import sys,html,re
sys.path.insert(0,'/home/claude/tools')
from theory_notes import T
E=lambda s: html.escape(s,quote=False)
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
n=sum(len(x) for _,x in T)
o=['<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>'
   f'<li>{n} topics that come up again and again in MS and DNB ophthalmology theory papers, grouped by subspecialty.</li>'
   '<li>Each outline gives the points an examiner looks for: definition, classification, features, investigations, treatment and recent evidence.</li>'
   '<li>Turn each outline into a full answer with a diagram and a table where you can; practise against the clock.</li>'
   '<li>Topics were chosen from recurring themes in theory papers; the outlines are original and not copied from any question paper.</li></ul></div>',
   f'<p class="lead">Short notes carry most of the marks in MS and DNB ophthalmology theory papers. Here are {n} of the most-asked topics with model answer outlines you can expand into full answers. Tap a topic to open its outline.</p>',
   '<h2 id="sn-how" class="grad-section">How to write a short note that scores</h2><ol>'
   '<li><strong>Start with a definition</strong> in one or two lines.</li><li><strong>Use headings</strong>: classification, aetiology, features, investigations, management, complications.</li>'
   '<li><strong>Draw a labelled diagram</strong> wherever possible (angle structures, retinal layers, surgical steps).</li><li><strong>Add a table</strong> for comparisons (for example DSAEK versus DMEK).</li>'
   '<li><strong>End with recent advances or a landmark trial</strong>; it shows depth.</li><li><strong>Keep time</strong>: about 6–8 minutes for a 5-mark note, 12–15 for a 10-mark question.</li></ol>',
   '<nav class="grad-toc" aria-label="Subspecialties"><p class="mb-1"><strong>Jump to</strong>: '+', '.join(f'<a href="#sn-{slug(g)}">{E(g)}</a>' for g,_ in T)+'</p></nav>']
for g,topics in T:
    o.append(f'<h2 id="sn-{slug(g)}" class="grad-section">{E(g)}</h2><ol class="vh-qs">')
    for t,pts in topics:
        o.append(f'<li><details><summary>{E(t)}</summary><div class="vh-ans"><ul>'+''.join(f'<li>{E(p)}</li>' for p in pts)+'</ul></div></details></li>')
    o.append('</ol>')
o.append('<div class="me-traps"><p><strong>Where candidates lose marks</strong></p><ul><li>Writing everything known about a topic instead of answering the question asked.</li><li>No diagram or table in a 10-mark question.</li><li>Old classifications only (for example ROP without ICROP3, DR without OCT-based DME).</li><li>Running out of time on the first question.</li></ul></div>')
o.append('<p>Also: <a href="dnb-ms-ophthalmology-mock-test.html">DNB and MS mock test</a>, <a href="ophthalmology-practical-exam-case-kit.html">practical exam case kit</a>, <a href="landmark-trials.html">landmark trials</a>, <a href="classifications.html">classifications and gradings</a>.</p>')
BODY='\n'.join(o)
PAGE=dict(file='ophthalmology-theory-short-notes.html',body=BODY,hub='misc',aud='P',
  title=f'MS and DNB Ophthalmology Theory: {n} Most-Asked Short Notes with Model Answer Outlines',short='Theory Short Notes',
  desc=f'{n} most-asked MS and DNB ophthalmology theory topics with model answer outlines: keratoconus, cross-linking, DMEK, PCR, endophthalmitis, angle closure, trabeculectomy, anti-VEGF, ROP, VKH, optic neuritis, amblyopia, thyroid eye disease and more.',
  cards=[{"f":"Short note structure","b":["Definition, classification, features, investigations, management, complications, recent advance"]},{"f":"Time for a 5-mark note","b":["About 6–8 minutes"]},{"f":"EVS: when to vitrectomise","b":["Presenting vision of light perception only"]}],
  sources=['American Academy of Ophthalmology. Basic and Clinical Science Course, 2025–2026 edition','Bowling B. Kanski\'s Clinical Ophthalmology. 9th ed. 2020','Primary trial reports cited in the outlines (EVS, ESCRS, MUTT, DRCR Retina Network, ETROP, ONTT, IIHTT, PEDIG, EAGLE, ZAP)'],
  related=[('dnb-ms-ophthalmology-mock-test.html','DNB and MS mock test'),('classifications.html','Classifications and gradings'),('landmark-trials.html','Landmark trials'),('ophthalmology-practical-exam-case-kit.html','Practical exam case kit')])
