import sys,html,re,json
sys.path.insert(0,'/home/claude/tools')
import build_generic as BG
from pc_cases import CASES
E=lambda s: html.escape(s,quote=False)
def content(C):
    o=['<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>'+''.join(f'<li>{E(k)}</li>' for k in C['key'])+'</ul></div>']
    o.append(f'<p class="lead">This kit shows how to work up a {E(C["short"].lower())} in the MS or DNB ophthalmology practical exam: what to ask, what to examine and in what order, how to present in two minutes, and the questions examiners usually ask next. The patient in the model presentation is fictional.</p>')
    o.append('<p class="text-muted" style="font-size:14px">Part of the <a href="ophthalmology-practical-exam-case-kit.html">MS and DNB practical exam case kit</a>.</p>')
    o.append('<h2 id="pc-history" class="grad-section">History: what to ask</h2><div class="table-responsive"><table class="table table-bordered table-sm grad-table"><tbody>'+''.join(f'<tr><th style="width:24%">{E(a)}</th><td>{E(b)}</td></tr>' for a,b in C['history'])+'</tbody></table></div>')
    o.append('<h2 id="pc-exam" class="grad-section">Examination: in this order</h2><ol>'+''.join(f'<li><strong>{E(a)}:</strong> {E(b)}</li>' for a,b in C['exam'])+'</ol>')
    o.append('<h2 id="pc-present" class="grad-section">Model presentation</h2><div class="grad-note" style="background:#f4f8fc;border-left:4px solid var(--brand-accent);padding:12px 16px;border-radius:4px"><p class="mb-2">'+E(C['present'])+'</p><p class="mb-0"><strong>Diagnosis:</strong> '+E(C['diagnosis'])+'</p></div>')
    o.append('<p style="font-size:14px">Present in this order: name, age and occupation; main complaint with duration; relevant history; positive findings, then important negatives; a one-line diagnosis; and your plan. Practise until it takes under two minutes.</p>')
    o.append('<h2 id="pc-ddx" class="grad-section">Differential diagnosis</h2><ul>'+''.join(f'<li>{E(x)}</li>' for x in C['ddx'])+'</ul>')
    o.append('<h2 id="pc-work" class="grad-section">Investigations</h2><ul>'+''.join(f'<li>{E(x)}</li>' for x in C['work'])+'</ul>')
    o.append('<h2 id="pc-plan" class="grad-section">Management plan</h2><ul>'+''.join(f'<li>{E(x)}</li>' for x in C['plan'])+'</ul>')
    o.append('<h2 id="pc-qa" class="grad-section">Questions examiners ask next</h2><p style="font-size:14px">Answer each aloud, then tap to check.</p><ol class="vh-qs">'+''.join(f'<li><details><summary>{E(q)}</summary><div class="vh-ans">{E(a)}</div></details></li>' for q,a in C['qa'])+'</ol>')
    o.append('<div class="me-traps"><p><strong>Where candidates slip</strong></p><ul>'+''.join(f'<li>{E(x)}</li>' for x in C['traps'])+'</ul></div>')
    o.append('<p>Other cases: '+' · '.join((f'<strong>{E(c["card"])}</strong>' if c is C else f'<a href="{c["file"]}">{E(c["card"])}</a>') for c in CASES)+'. Also: <a href="ophthalmic-history-case-presentation.html">history taking and case presentation</a>, <a href="viva-hot-seat.html">Viva Hot Seat</a>.</p>')
    return '\n'.join(o)
def page(C):
    return dict(file=C['file'],content=None,body=content(C),hub=C['hub'],aud='P',title=C['title'],short=C['short'],desc=C['desc'],
        cards=[{"f":q,"b":[a]} for q,a in C['qa'][:5]],
        sources=['American Academy of Ophthalmology. Basic and Clinical Science Course, 2025–2026 edition','Bowling B. Kanski\'s Clinical Ophthalmology: A Systematic Approach. 9th ed. Elsevier, 2020','National Board of Examinations in Medical Sciences: DNB Ophthalmology curriculum','Original teaching case written for RPC Rounds; the patient is fictional'],
        related=C['related']+[('ophthalmology-practical-exam-case-kit.html','Practical exam case kit')])
HUB_BODY=None
def hub():
    rows=''.join(f'<a class="dr-tile" href="{c["file"]}"><strong>{E(c["card"])}</strong><span>History, examination, model presentation, viva questions</span></a>' for c in CASES)
    b=('<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>'
       '<li>Most MS and DNB ophthalmology practicals include a long case, short cases, spotters (instruments, drugs, images) and viva tables; the exact pattern and marks vary by university and board.</li>'
       '<li>Examiners judge your method as much as your diagnosis: a clear history, an examination in a logical order and a two-minute presentation.</li>'
       '<li>Each case kit below gives the questions to ask, the examination order, a model presentation, differentials, investigations, a plan and the questions that usually follow.</li>'
       '<li>Practise presenting aloud to a friend with a timer.</li></ul></div>'
       '<p class="lead">A free kit for the MS and DNB ophthalmology practical exam: seven of the commonest cases, each worked up the way examiners expect, with a fictional model patient and the viva questions that follow.</p>'
       '<h2 id="kit-cases" class="grad-section">Case kits</h2><div class="dr-grid">'+rows+'</div>'
       '<h2 id="kit-day" class="grad-section">How the day usually runs</h2><div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>Part</th><th>What happens</th><th>How to prepare</th></tr></thead><tbody>'
       '<tr><td>Long case</td><td>About 30–45 minutes with the patient, then presentation and discussion</td><td>Use one fixed order for history and examination; carry a pen torch, near chart, ruler, occluder and 90 D lens if allowed</td></tr>'
       '<tr><td>Short cases</td><td>Two to four patients, often anterior segment, lids, squint, fundus</td><td>Describe what you see, give a diagnosis and two differentials; see the <a href="ophthalmology-osce-stations.html">OSCE stations</a></td></tr>'
       '<tr><td>Fundus and refraction</td><td>Direct or indirect ophthalmoscopy; retinoscopy and subjective refraction</td><td>Practise on clinic patients daily; see <a href="subjective-refraction-routine.html">subjective refraction routine</a></td></tr>'
       '<tr><td>Spotters and viva tables</td><td>Instruments, drugs, optics, pathology specimens, imaging and theory topics</td><td><a href="ophthalmic-instruments-atlas.html">Instruments Atlas</a>, <a href="viva-hot-seat.html">Viva Hot Seat</a>, <a href="ophthalmology-theory-short-notes.html">theory short notes</a></td></tr>'
       '</tbody></table></div>'
       '<h2 id="kit-present" class="grad-section">A presentation frame that works for every case</h2><ol>'
       '<li>Name, age, occupation.</li><li>Main complaint, eye and duration.</li><li>History of present illness in the order it happened.</li><li>Relevant past, drug and systemic history.</li>'
       '<li>Examination: positive findings first, then the important negatives.</li><li>One-line diagnosis: eye, condition, type, stage, complications.</li><li>Plan: investigations, treatment, counselling.</li></ol>'
       '<div class="me-traps"><p><strong>Common mistakes on the day</strong></p><ul><li>Reading out every normal finding instead of the relevant ones.</li><li>Giving a diagnosis without the eye, type and stage.</li><li>Not knowing the steps of the operation you propose.</li><li>Arguing with the examiner instead of explaining your reasoning.</li></ul></div>'
       '<p>Also useful: <a href="ophthalmic-history-case-presentation.html">ophthalmic history and case presentation</a>, <a href="dnb-ms-ophthalmology-mock-test.html">DNB and MS mock test</a>, <a href="mbbs-ophthalmology-case-sheets.html">MBBS case sheets</a>.</p>')
    return dict(file='ophthalmology-practical-exam-case-kit.html',body=b,hub='misc',aud='P',
        title='MS and DNB Ophthalmology Practical Exam: Free Case Kit for Long and Short Cases',short='Practical Exam Case Kit',
        desc='Free MS and DNB ophthalmology practical exam kit: how the day runs, a presentation frame, and seven case kits (cataract, glaucoma, retinal detachment, corneal ulcer, squint, ptosis, proptosis) with model presentations and viva questions.',
        cards=[{"f":"Presentation order","b":["Name, age, occupation; complaint; history; positive findings then negatives; one-line diagnosis; plan"]},{"f":"A one-line diagnosis includes","b":["Eye, condition, type, stage and complications"]}],
        sources=['National Board of Examinations in Medical Sciences: DNB Ophthalmology curriculum and examination pattern','National Medical Commission: competency-based postgraduate curriculum for MS Ophthalmology'],
        related=[('viva-hot-seat.html','Viva Hot Seat'),('ophthalmology-osce-stations.html','OSCE stations'),('ophthalmic-instruments-atlas.html','Instruments Atlas'),('ophthalmic-history-case-presentation.html','History and case presentation')])
