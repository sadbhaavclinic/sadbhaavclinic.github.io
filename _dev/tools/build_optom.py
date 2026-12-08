import sys,re,json,html
sys.path.insert(0,'/home/claude/tools')
from optom_common import *
from labels import LABELS,TOP
site,mocks_json,landing_html=sys.argv[1:4]
B='https://www.sadbhaavclinic.com/'
def rd(f): return open(f'{site}/{f}',encoding='utf-8').read()
def make(tpl_file, old_file, new_file, new_title, new_desc, content, related, book_ld=None, crumb_short=None):
    t=rd(tpl_file)
    old_title=re.search(r'<title>(.*?) \| RPC Rounds</title>',t).group(1)
    old_desc=re.search(r'<meta name="description" content="([^"]*)"',t).group(1)
    def rep(a,b,mn=1):
        nonlocal t
        n=t.count(a); assert n>=mn,(new_file,a[:60],n); t=t.replace(a,b)
    rep(old_title,html.escape(new_title,quote=False),3)
    rep(old_desc,new_desc,2)
    rep(B+old_file,B+new_file,3)
    t=re.sub(r'images/febo-decoded(-sample-mock-test)?\.jpg','images/optom-decoded.jpg',t)
    rep('<body class="theme-blog">','<body class="theme-blog theme-optom">')
    t,n=re.subn(r'"dateModified": "[^"]*"','"dateModified": "2026-11-23"',t); assert n==1
    t,n=re.subn(r'"datePublished": "2026-11-17"','"datePublished": "2026-11-23"',t); assert n==1
    t,n=re.subn(r'<p class="rpc-aud" data-aud="[A-Z]*">.*?</p>','<p class="rpc-aud" data-aud="T">For: <a href="optometry.html">Optometrists</a></p>',t,count=1); assert n==1
    if book_ld:
        t,n=re.subn(r'<script type="application/ld\+json">\s*\{\s*"@context": "https://schema.org",\s*"@type": "Book".*?</script>','<script type="application/ld+json">\n'+json.dumps(book_ld,indent=1,ensure_ascii=False)+'\n</script>',t,count=1,flags=re.S); assert n==1
    a=t.index('<p class="lead">'); b=t.index('<div class="cite-box"')
    t=t[:a]+content+'\n'+t[b:]
    t=t.replace('ophthalmologists practicing in Gujarat','ophthalmologists practising in Gujarat')
    rel='<ul class="list-unstyled">\n'+'\n'.join(f'          <li><a href="{u}">{x}</a></li>' for u,x in related)+'\n  </ul>'
    t,n=re.subn(r'(<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*)<ul class="list-unstyled">.*?</ul>',lambda m:m.group(1)+rel,t,count=1,flags=re.S); assert n==1
    t,_=market(t)
    assert 'FEBO Decoded Free Sample' not in t and 'European Board of Ophthalmology Diploma Question Bank' not in t, new_file
    open(f'{site}/{new_file}','w',encoding='utf-8').write(t); print('built',new_file)

# Landing page
book_ld={"@context":"https://schema.org","@type":"Book","name":"OptomDecoded: Comprehensive Optometry",
 "alternateName":"5,885 Original MCQs, 150 OSCE Stations and 800 Viva Questions with Explanations",
 "author":{"@type":"Person","name":"Dr Dhaval Patel","url":B+"dr-dhaval-patel.html"},
 "bookFormat":"https://schema.org/EBook","inLanguage":"en","image":B+"images/optom-decoded-cover.jpg",
 "url":AMZ_IN.split('?')[0],"identifier":{"@type":"PropertyValue","propertyID":"ASIN","value":ASIN}}
make('febo-decoded.html','febo-decoded.html','optom-decoded.html',
 'OptomDecoded: Optometry Licensing Exam Question Bank with 5,885 MCQs, 150 OSCE Stations and 800 Viva Questions',
 'OptomDecoded by Dr Dhaval Patel: 5,885 original optometry MCQs, 150 OSCE stations and 800 viva questions for NBEO, OCANZ, OEBC, UK and India. Try 4 free mocks.',
 open(landing_html,encoding='utf-8').read(),
 [('optometry.html','RPC Rounds for Optometrists'),('optometry-exams-abroad.html','Optometry exams abroad'),('optom-decoded-sample-mock-test-1.html','OptomDecoded free sample mock 1'),('mock-tests.html','All free mock tests')],
 book_ld=book_ld)

# Mock pages
M=json.load(open(mocks_json,encoding='utf-8'))
for n in (1,2,3,4):
    qs=[]
    for i in range(1,100,2):
        q=M[str(n)][str(i)]; k=LABELS[n][i]; tt,l,lt=TOP[k]
        qs.append({"q":q['q'],"o":q['o'],"a":q['a'],"e":q['e'],"p":q['p'],"t":tt,"l":l,"lt":lt,"w":q['w']})
    data=json.dumps({"id":f"optom-decoded-s{n}","title":f"OptomDecoded sample mock {n}: 50 questions","minutes":50,"scoring":"plain","q":qs},ensure_ascii=False).replace('</','<\\/')
    others=' · '.join(f'<a href="optom-decoded-sample-mock-test-{m}.html">Sample mock {m}</a>' for m in (1,2,3,4) if m!=n)
    content=(f'<p class="lead">A free 50-question optometry mock taken from <a href="optom-decoded.html">OptomDecoded: Comprehensive Optometry</a>, the licensing exam question bank by Dr Dhaval Patel. It uses the odd-numbered questions (1 to 99) of the book\'s Mock Test {n}, so it samples the whole syllabus: optics, dispensing, contact lenses, binocular vision, ocular disease, pharmacology, low vision and practice.</p>\n'
     '<ul><li><strong>Format:</strong> four options, single best answer, 50 minutes (about one minute per question, as in the book\'s full mocks).</li><li><strong>Results by topic,</strong> so you can see which chapters to revisit.</li><li><strong>After each answer:</strong> the explanation, why the other options are wrong, and a one-line pearl, exactly as in the book.</li></ul>\n'
     +PROMO+'\n<div id="mocktest"></div>\n<script type="application/json" id="mock-data">'+data+'</script>\n<script src="js/mocktest.js?v=20261106" defer></script>\n'
     f'<h3 class="mt-4" style="color: var(--brand-accent);">After the test</h3><p>The full book has 6 complete mock tests of 105 questions, 5,255 topic questions, 150 OSCE stations and 800 viva questions. See <a href="optom-decoded.html">OptomDecoded</a>.</p>\n'
     f'<p>More OptomDecoded sample mocks: {others}. Other optometry mocks: <a href="boptom-mock-test.html">B.Optom</a>, <a href="optometry-mock-test-nbeo-style.html">NBEO-style</a>, <a href="optometry-mock-test-ocanz-style.html">OCANZ-style</a> and <a href="optometry-mock-test-gulf-licensing.html">Gulf licensing</a>, or <a href="mock-tests.html">all mock tests</a>.</p>\n'
     '<p style="font-size:13.5px;color:#4A5868;">Original questions written for revision. Not affiliated with NBEO, OCANZ, OEBC, the College of Optometrists, the GOC, the NCAHP or any other examining body.</p>\n')
    make('febo-decoded-sample-mock-test.html','febo-decoded-sample-mock-test.html',f'optom-decoded-sample-mock-test-{n}.html',
     f'OptomDecoded Free Sample Mock {n}: 50 Optometry Licensing Exam MCQs from the Book',
     f'Free 50-question optometry licensing sample mock (NBEO, OCANZ, OEBC, UK, India) from OptomDecoded Mock Test {n}: timed, with explanations, why-not lines and pearls.',
     content,
     [('optom-decoded.html','OptomDecoded: the book')]+[(f'optom-decoded-sample-mock-test-{m}.html',f'OptomDecoded sample mock {m}') for m in (1,2,3,4) if m!=n]+[('optometry.html','RPC Rounds for Optometrists')])
