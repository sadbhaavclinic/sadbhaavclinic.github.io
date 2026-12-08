import html
E=lambda s: html.escape(s,quote=False)
STORES={'us':('amazon.com','dhavalb20-20','Amazon US'),'uk':('amazon.co.uk','dhavalb2007-21','Amazon UK'),
        'ca':('amazon.ca','dhavalb200c-20','Amazon Canada'),'in':('amazon.in','dhavalb20-21','Amazon India'),
        'au':('amazon.com.au',None,'Amazon Australia')}
BOOKS={
 'okap':('OKAP & ABO Decoded','okap-abo-decoded.html','B0HRWNZWJL','3,721 original MCQs organised by the BCSC sections the OKAP and ABO written exam draw on, every option explained.'),
 'frc1':('FRCOphth Part 1 Decoded','frcophth-decoded.html','B0HQ4VCV5W','3,484 original single best answer questions on basic sciences, optics and investigations, every option explained.'),
 'frc2':('FRCOphth Part 2 Written Decoded','frcophth-decoded.html','B0HQ4V5XZK','4,725 original clinical single best answer questions with explanations.'),
 'fico':('FICO Decoded','fico-decoded.html','B0HQZ5ZC13','3,336 original MCQs across visual sciences, optics and clinical ophthalmology.'),
 'febo':('FEBO Decoded','febo-decoded.html','B0HRWWWGK3','Original MCQs for the European Board written exam.'),
 'optom':('OptomDecoded','optom-decoded.html','B0HSMNPPMD','5,885 original MCQs, 150 OSCE stations and 800 viva questions for optometry exams.'),
 'mc':('Most Commons in Ophthalmology','mykindlebooks.html#ophthalmology-books','B0HGLGNJ4N','The commonest causes, signs and treatments in ophthalmology, in quick lists.'),
 'mn':('Ophthalmonics','mykindlebooks.html#ophthalmology-books','B0HGSXCV7L','Mnemonics for ophthalmology facts that are hard to remember.'),
}
def links(asin,order):
    out=[]
    for k in order:
        dom,tag,lab=STORES[k]
        u=f'https://www.{dom}/dp/{asin}'+(f'?tag={tag}' if tag else '')
        out.append(f'<a class="bp-btn" href="{u}" target="_blank" rel="noopener sponsored" style="display:inline-block;margin:3px 4px 3px 0;background:#3FC1B0;color:#06231f;font-weight:600;border-radius:6px;padding:7px 14px;font-size:14px;text-decoration:none">{lab}</a>')
    return '<div class="amz-stores">'+''.join(out)+'</div>'
def promo(key,why,order=('us','uk','ca','au','in'),sample=None,us=False):
    name,page,asin,blurb=BOOKS[key]
    if us: blurb=blurb.replace('organised','organized')
    s=(f'<div class="intl-book" style="border:1px solid #d6e0ea;border-left:4px solid var(--brand-accent);border-radius:6px;padding:14px 18px;margin:22px 0;background:#fbfcfe">'
       f'<p class="mb-1" style="font-size:13px;color:#6b7785">{"Ready to practice" if us else "Ready to practise"} with full-length questions?</p>'
       f'<p class="mb-2" style="font-size:18px"><strong><a href="{page}">{E(name)}</a></strong></p><p class="mb-2">{E(blurb)} {E(why)}</p>'
       +links(asin,order)+
       (f'<p class="mb-0 mt-2" style="font-size:14px">Not ready to buy? Try the <a href="{sample}">free sample mock test</a> first.</p>' if sample else '')+
       '<p class="mb-0 mt-2" style="font-size:12px;color:#6b7785">Amazon links are affiliate links; Sadbhaav Eye Clinic may earn a small commission at no extra cost to you. Not affiliated with any examining body.</p></div>')
    return s
def key60(items):
    return ('<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>'
            +''.join(f'<li>{E(i)}</li>' for i in items)+'</ul></div>')
def table(head,rows,raw=False):
    f=(lambda x:x) if raw else E
    return ('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr>'+''.join(f'<th>{E(h)}</th>' for h in head)+'</tr></thead><tbody>'
            +''.join('<tr>'+''.join(f'<td>{f(c)}</td>' for c in r)+'</tr>' for r in rows)+'</tbody></table></div>')
def h2(id_,t): return f'<h2 id="{id_}" class="grad-section">{E(t)}</h2>'
def ul(items,raw=False): return '<ul>'+''.join(f'<li>{(i if raw else E(i))}</li>' for i in items)+'</ul>'
def ol(items,raw=False): return '<ol>'+''.join(f'<li>{(i if raw else E(i))}</li>' for i in items)+'</ol>'
def traps(title,items): return f'<div class="me-traps"><p><strong>{E(title)}</strong></p>'+ul(items)+'</div>'
def qa(pairs): return '<ol class="vh-qs">'+''.join(f'<li><details><summary>{E(q)}</summary><div class="vh-ans">{E(a)}</div></details></li>' for q,a in pairs)+'</ol>'
