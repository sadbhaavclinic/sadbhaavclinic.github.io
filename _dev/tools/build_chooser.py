import html,json
E=lambda s: html.escape(s,quote=False)
AMZ=lambda a: f'https://www.amazon.in/dp/{a}?tag=dhavalb20-21'
# exam, region, book name, book page, amazon asin(s), why, free practice links
ROWS=[
('AIOS-OKAT','India','OKAT Decoded (3 volumes)','okat-decoded.html',['B0HNTTY422','B0HNTX9BNX','B0HP8T9HPX'],
 '10,200 original MCQs written to the OKAT blueprint, split into foundational knowledge, clinical knowledge and clinical skills.',
 [('aios-okat-exam-guide.html','AIOS-OKAT exam guide'),('mock-tests.html','free timed mock tests')]),
('MS and DNB theory and practicals','India','iNotes 2027 (by subspecialty) and Ophthalmology Explorer','inotes.html',['B0HJ1Q47XS'],
 'Exam-style notes by subspecialty for writing short notes, plus a high-yield clinical reference for viva tables.',
 [('ophthalmology-theory-short-notes.html','theory short notes'),('ophthalmology-practical-exam-case-kit.html','practical exam case kit'),('dnb-ms-ophthalmology-mock-test.html','DNB and MS mock test')]),
('ICO examinations (FICO)','International','FICO Decoded','fico-decoded.html',['B0HQZ5ZC13'],
 '3,336 original MCQs across basic science, optics and clinical ophthalmology, matched to the ICO syllabus.',
 [('ophthalmology-exams-abroad.html','exams abroad guide')]),
('FRCOphth Part 1','UK','FRCOphth Part 1 Decoded','frcophth-decoded.html',['B0HQ4VCV5W'],
 '3,484 original single best answer questions on basic sciences and investigations.',
 [('ophthalmology-exams-abroad.html','exams abroad guide')]),
('FRCOphth Part 2 Written','UK','FRCOphth Part 2 Written Decoded','frcophth-decoded.html',['B0HQ4V5XZK'],
 '4,725 original clinical single best answer questions with explanations.',
 [('ophthalmology-osce-stations.html','OSCE stations'),('viva-hot-seat.html','Viva Hot Seat')]),
('OKAP and ABO Written Qualifying Exam','USA','OKAP & ABO Decoded','okap-abo-decoded.html',['B0HRWNZWJL'],
 '3,721 original MCQs organised by the BCSC sections the OKAP and ABO cover.',
 [('ophthalmology-exams-abroad.html','exams abroad guide')]),
('FEBO (European Board)','Europe','FEBO Decoded','febo-decoded.html',['B0HRWWWGK3'],
 '3,721 original MCQs for the European Board of Ophthalmology Diploma written exam.',
 [('ophthalmology-exams-abroad.html','exams abroad guide')]),
('Optometry licensing (NBEO, OCANZ, OEBC, UK, Gulf) and B.Optom exams','International and India','OptomDecoded','optom-decoded.html',['B0HSMNPPMD'],
 '5,885 original MCQs, 150 OSCE stations and 800 viva questions for optometry exams.',
 [('optometry-exams-abroad.html','optometry exams abroad'),('optom-decoded-sample-mock-test-1.html','free sample mock')]),
# 28 Dec 2026: the FAICO card (data-i 11) and the Paradoxes line in the viva card were added by hand in the page (_dev/work/books-2026-12-28/add_two_books.py).
('Last-week revision and viva','Any exam','Most Commons in Ophthalmology and Ophthalmonics','mykindlebooks.html#ophthalmology-books',['B0HGLGNJ4N','B0HGSXCV7L'],
 'Quick facts and mnemonics for the final days before an exam or viva.',
 [('flashcard-review.html','flashcard review'),('clinical-pearls.html','clinical pearls')]),
]
def body():
    opts=''.join(f'<button type="button" class="bp-btn bc-pick" data-i="{i}" style="margin:3px">{E(r[0])}</button>' for i,r in enumerate(ROWS))
    cards=''
    for i,(ex,reg,book,pg,asins,why,free) in enumerate(ROWS):
        buy=' · '.join(f'<a href="{AMZ(a)}" target="_blank" rel="noopener sponsored">Amazon India{"" if len(asins)==1 else f" ({k + 1})"}</a>' for k,a in enumerate(asins))
        cards+=(f'<div class="bc-card" data-i="{i}" style="display:none;border:1px solid #d6e0ea;border-left:4px solid var(--brand-accent);border-radius:6px;padding:14px 18px;margin:12px 0">'
                f'<p class="mb-1" style="font-size:13px;color:#6b7785">{E(ex)} · {E(reg)}</p><p class="mb-2" style="font-size:18px"><strong><a href="{pg}">{E(book)}</a></strong></p>'
                f'<p class="mb-2">{E(why)}</p><p class="mb-2"><strong>Buy:</strong> {buy} · <a href="{pg}">other countries and samples</a></p>'
                f'<p class="mb-0"><strong>Free on this site first:</strong> '+', '.join(f'<a href="{u}">{E(t)}</a>' for u,t in free)+'.</p></div>')
    table=('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>Exam</th><th>Book</th><th>Free practice here</th></tr></thead><tbody>'+
           ''.join(f'<tr><td>{E(ex)}</td><td><a href="{pg}">{E(book)}</a></td><td>'+', '.join(f'<a href="{u}">{E(t)}</a>' for u,t in free)+'</td></tr>' for ex,reg,book,pg,asins,why,free in ROWS)+'</tbody></table></div>')
    js=('<script>(function(){var b=document.querySelectorAll(".bc-pick"),c=document.querySelectorAll(".bc-card");'
        'function show(i){c.forEach(function(x){x.style.display=x.getAttribute("data-i")===i?"block":"none"});b.forEach(function(x){x.style.opacity=x.getAttribute("data-i")===i?"1":"0.7"})}'
        'b.forEach(function(x){x.addEventListener("click",function(){show(x.getAttribute("data-i"))})});'
        'var h=(location.hash||"").replace("#exam-","");if(h&&document.querySelector(\'.bc-card[data-i="\'+h+\'"]\'))show(h);})();</script>')
    return ('<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>'
            '<li>Pick your exam below to see the matching book and the free practice on this site.</li>'
            '<li>Every book is original work: the question banks have original questions with explanations, not copied papers.</li>'
            '<li>Start with the free mock tests and notes; buy a book only if you want a full question bank.</li></ul></div>'
            '<p class="lead">Not sure which book fits your exam? Choose your exam and you will see the book written for it, what it contains and where to practise for free first.</p>'
            '<h2 id="bc-pick" class="grad-section">Choose your exam</h2><div>'+opts+'</div>'+cards+
            '<noscript><p>Your browser has JavaScript turned off; use the table below.</p></noscript>'
            '<h2 id="bc-table" class="grad-section">All exams at a glance</h2>'+table+
            '<p style="font-size:13px;color:#6b7785">Amazon links are affiliate links: Sadbhaav Eye Clinic earns a small commission from qualifying purchases at no extra cost to you.</p>'
            '<p>See also: <a href="decoded-series-ophthalmology-exam-books.html">the Decoded series</a>, <a href="mykindlebooks.html">all books by Dr Dhaval Patel</a>, <a href="mock-tests.html">free mock tests</a>.</p>'+js)
PAGE=dict(file='which-exam-book-chooser.html',body=body(),hub='misc',aud='POT',
  title='Which Book for Which Exam? OKAT, MS/DNB, FICO, FRCOphth, OKAP, ABO, FEBO and Optometry',short='Which Book for Which Exam?',
  desc='Choose your ophthalmology or optometry exam (AIOS-OKAT, MS/DNB, ICO, FRCOphth, OKAP, ABO, FEBO, NBEO, OCANZ, OEBC) and see the matching question bank, what it contains and the free practice available on RPC Rounds.',
  cards=[{"f":"AIOS-OKAT","b":["OKAT Decoded, 3 volumes"]},{"f":"FRCOphth Part 2 Written","b":["FRCOphth Part 2 Written Decoded"]},{"f":"Optometry licensing","b":["OptomDecoded"]}],
  sources=['Book details from the author\'s Amazon Kindle listings, November 2026'],
  related=[('decoded-series-ophthalmology-exam-books.html','Decoded series'),('mock-tests.html','Free mock tests'),('aios-okat-exam-guide.html','AIOS-OKAT exam guide'),('ophthalmology-exams-abroad.html','Exams abroad')])
