import sys,re,json,html,importlib
sys.path.insert(0,'/home/claude/tools')
import build_trials as BT
E=lambda s: html.escape(s,quote=False)
MODS=['osce_cataract','osce_glaucoma','osce_retina','osce_cornea','osce_uvea','osce_neuro','osce_paeds','osce_oculo']
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def osce_content(P,all_pages):
    st=P['stations']; nq=sum(len(q) for _,_,q in st)
    o=['<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>How to use these stations</p><ul>'
       f'<li>{len(st)} spot stations, {nq} questions, each with a model answer.</li>'
       '<li>Read what the examiner shows you, answer each question aloud, then tap it to reveal the answer.</li>'
       '<li>Allow about 5 minutes a station, as in most OSCE circuits.</li>'
       '<li>For case-based viva stations across every subspecialty, use the <a href="viva-hot-seat.html">Viva Hot Seat</a>.</li></ul></div>']
    o.append(f'<p class="lead">OSCE spot stations test whether you can recognise an instrument, an image, a printout or a theatre event, and then answer the questions an examiner follows up with. These {len(st)} original stations cover the {E(P["short"].replace(" OSCE Stations","").lower())} topics that come up most often. Pictures are described in words, as many written OSCE papers do.</p>')
    o.append('<nav class="grad-toc vh-toc" aria-label="Stations"><p class="mb-1"><strong>Stations</strong>: '+', '.join(f'<a href="#st-{slug(t)}">{i}. {E(t)}</a>' for i,(t,_,_) in enumerate(st,1))+'</p></nav>')
    for i,(t,shown,qs) in enumerate(st,1):
        sid=slug(t)
        o.append(f'<section class="vh-station" id="st-{sid}" data-st="{sid}">')
        o.append(f'<h3 class="mt-4" style="color: var(--brand-accent);">Station {i}: {E(t)}</h3>')
        o.append(f'<p class="vh-scen"><b>The examiner shows you:</b> {E(shown)}</p>')
        o.append('<ol class="vh-qs">'+''.join(f'<li><details><summary>{E(q)}</summary><div class="vh-ans">{E(a)}</div></details></li>' for q,a in qs)+'</ol></section>')
    o.append('<p>OSCE stations by subspecialty: '+' · '.join((f'<strong>{s}</strong>' if f==P['file'] else f'<a href="{f}">{s}</a>') for f,s in all_pages)+'. All stations: <a href="ophthalmology-osce-stations.html">ophthalmology OSCE stations</a>.</p>')
    return '\n'.join(o)
def build(site,P,TPL,all_pages):
    # reuse trial builder plumbing with a fake PAGE
    st=P['stations']
    fake=dict(file=P['file'],hub=P['hub'],title=P['title'],short=P['short'],desc=P['desc'],intro='',story=[],sections=[],sources=['Original stations written for RPC Rounds by Dr Dhaval Patel, checked against standard references (AAO Basic and Clinical Science Course, Kanski\'s Clinical Ophthalmology) and the trials cited in each answer.'],
        related=[('viva-hot-seat.html','Viva Hot Seat: 123 viva stations'),('ophthalmology-osce-stations.html','All OSCE stations'),('ophthalmic-instruments-atlas.html','Instruments Atlas'),('mock-tests.html','Free mock tests')])
    orig=BT.trials_content
    BT.trials_content=lambda PP:(osce_content(P,all_pages),[])
    try: BT.build(site,fake,TPL)
    finally: BT.trials_content=orig
    # cards: one per station
    t=open(f"{site}/{P['file']}",encoding='utf-8').read()
    cards=[{"f":f'Station: {x}',"b":[f'{q} {a}' for q,a in qs[:2]]} for x,_,qs in st]
    t,n=re.subn(r'(<div class="selftest" data-mode="cards">.*?<script type="application/json">).*?(</script>)',lambda m:m.group(1)+json.dumps(cards,ensure_ascii=False).replace('</','<\\/')+m.group(2),t,count=1,flags=re.S); assert n==1
    open(f"{site}/{P['file']}",'w',encoding='utf-8').write(t)
    return len(st),sum(len(q) for _,_,q in st)
def build_hub(site,TPL,pages):
    rows=''.join(f'<a class="dr-tile" href="{f}"><strong>{s}</strong><span>{n} stations · {q} questions with model answers</span></a>' for f,s,n,q in pages)
    tot=sum(p[2] for p in pages); totq=sum(p[3] for p in pages)
    body=(f'<p class="lead">Spot stations for ophthalmology OSCE and practical examinations: {tot} original stations and {totq} questions, grouped by subspecialty. Each station describes what the examiner shows you (an instrument, an image, a printout or a theatre event) and asks the follow-up questions, with model answers to reveal.</p>\n'
          f'<div class="dr-grid">{rows}</div>\n'
          '<h2 id="how" class="grad-section">How to practise</h2><ul><li>Work in pairs: one plays the examiner and reads the questions in order.</li><li>Give yourself about 5 minutes a station and answer aloud, in full sentences.</li><li>Start with what you see, then the diagnosis, then the management: the order examiners expect.</li><li>Mark stations you struggled with and repeat them after a week.</li></ul>\n'
          '<p>For case-based viva stations across every subspecialty, use the <a href="viva-hot-seat.html">Viva Hot Seat</a> (123 stations). For instruments, see the <a href="ophthalmic-instruments-atlas.html">Instruments Atlas</a>; for timed MCQs, the <a href="mock-tests.html">free mock tests</a>; for evidence, the <a href="landmark-trials.html">landmark trials</a>.</p>')
    P=dict(file='ophthalmology-osce-stations.html',hub='misc',title=f'Ophthalmology OSCE Stations: {tot} Spot Stations by Subspecialty with Model Answers',short='Ophthalmology OSCE Stations',
           desc=f'Free ophthalmology OSCE practice: {tot} original spot stations on cataract, glaucoma, retina, cornea, uveitis, neuro-ophthalmology, paediatrics and oculoplasty, each with model answers.',
           intro='',story=[],sections=[],sources=['Original stations written for RPC Rounds by Dr Dhaval Patel.'],
           related=[('viva-hot-seat.html','Viva Hot Seat'),('ophthalmic-instruments-atlas.html','Instruments Atlas'),('mock-tests.html','Free mock tests'),('landmark-trials.html','Landmark trials')])
    orig=BT.trials_content; BT.trials_content=lambda PP:(body,[])
    try: BT.build(site,P,TPL)
    finally: BT.trials_content=orig
    t=open(f"{site}/{P['file']}",encoding='utf-8').read()
    t,n=re.subn(r'\s*<div class="selftest" data-mode="cards">.*?</div>\s*<script src="js/selftest\.js[^"]*" defer></script>','\n',t,count=1,flags=re.S); assert n==1,'selftest strip'
    open(f"{site}/{P['file']}",'w',encoding='utf-8').write(t)
if __name__=='__main__':
    site=sys.argv[1]; TPL=open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html',encoding='utf-8').read()
    Ps=[importlib.import_module(m).PAGE for m in MODS]
    all_pages=[(P['file'],P['short'].replace(' OSCE Stations','')) for P in Ps]
    res=[]
    for P in Ps:
        n,q=build(site,P,TPL,all_pages); res.append((P['file'],P['short'].replace(' OSCE Stations',''),n,q)); print(P['file'],n,q)
    build_hub(site,TPL,res); print('hub', sum(r[2] for r in res), sum(r[3] for r in res))
