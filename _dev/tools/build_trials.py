import sys,re,json,html,importlib.util
sys.path.insert(0,'/home/claude/tools')
from pages_cfg import HUBS,AUD
HUBS=dict(HUBS)
HUBS.update({'cornea':('Cornea & Refractive','cornea.html','eyedepartment.html','the Eye Department at Sadbhaav'),
             'uvea':('Uvea','uvea.html','eyedepartment.html','the Eye Department at Sadbhaav'),
             'paeds':('Paediatric Ophthalmology','pediatricophthalmology.html','eyedepartment.html','the Eye Department at Sadbhaav'),
             'neuro':('Neuro-ophthalmology','neurophthalmology.html','eyedepartment.html','the Eye Department at Sadbhaav'),
             'lens':('Lens & Cataract','lens.html','cataract-surgery.html','Cataract Surgery at Sadbhaav')})
E=lambda s: html.escape(s,quote=False)
def slug(s): return re.sub(r'[^a-z0-9]+','-',s.lower()).strip('-')
def trials_content(P):
    out=[]
    allt=[t for _,ts in P['sections'] for t in ts]
    out.append('<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>'+''.join(f'<li><strong>{E(t["n"])}:</strong> {E(t["a"].split(". ")[0].rstrip("."))}.</li>' for t in allt[:6])+'</ul></div>')
    out.append(f'<p class="lead">{E(P["intro"])}</p>')
    out.append('<p class="grad-note"><strong>How each trial is set out:</strong> design and size, the question it asked, what it found, why it matters, the trap examiners like to set, and where it stands today. Numbers are rounded; check the original paper before quoting a figure in a thesis.</p>')
    out.append('<h2 id="story" class="grad-section">The story line</h2><div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr><th>Theme</th><th>Trials in order</th></tr></thead><tbody>')
    for theme,names in P['story']:
        out.append(f'<tr><td>{E(theme)}</td><td>'+' &rarr; '.join(f'<a href="#t-{slug(n)}">{E(n)}</a>' for n in names)+'</td></tr>')
    out.append('</tbody></table></div>')
    for sec,ts in P['sections']:
        out.append(f'<h2 id="s-{slug(sec)}" class="grad-section">{E(sec)}</h2>')
        for t in ts:
            rows=[('Design',t['d']),('Question',t['q']),('Finding',t['a']),('Why it matters',t['c']),('Viva trap',t['t'])]
            if t.get('now'): rows.append(('Today',t['now']))
            out.append(f'<h3 id="t-{slug(t["n"])}" class="mt-4" style="color: var(--brand-accent);">{E(t["n"])} <span style="font-weight:400;font-size:0.8em;color:#5f6b7a;">({E(t["yr"])})</span></h3>')
            out.append(f'<p style="margin:-4px 0 8px;font-size:14px;color:#4A5868;">{E(t["full"])}</p>')
            out.append('<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><tbody>'+''.join(f'<tr><th scope="row" style="width:22%">{k}</th><td>{E(v)}</td></tr>' for k,v in rows)+'</tbody></table></div>')
    others=[('landmark-trials-amd.html','AMD'),('landmark-trials-retinal-vein-occlusion.html','Retinal vein occlusion'),('landmark-trials-diabetic-retinopathy.html','Diabetic retinopathy and DME'),('landmark-trials-vitreoretinal-macula.html','Vitreoretinal and macular'),('landmark-trials-glaucoma.html','Glaucoma'),('landmark-trials-cornea-cataract.html','Cornea and cataract'),('landmark-trials-uveitis-oncology.html','Uveitis and oncology'),('landmark-trials-paediatric-strabismus.html','Paediatrics and strabismus'),('landmark-trials-neuro-ophthalmology.html','Neuro-ophthalmology')]
    out.append('<p>Landmark trials by subspecialty: '+' · '.join((f'<strong>{x}</strong>' if u==P['file'] else f'<a href="{u}">{x}</a>') for u,x in others)+'. One-line revision table: <a href="landmark-trials.html">all landmark trials</a>.</p>')
    return '\n'.join(out), allt
def build(site,P,TPL):
    t=TPL
    def rep(a,b,count=None):
        nonlocal t
        n=t.count(a); assert n>0,(P['file'],a[:70])
        if count is not None: assert n==count,(P['file'],a[:60],n)
        t=t.replace(a,b)
    hub_name,hub_url,cta_url,cta_txt=HUBS[P['hub']]
    rep('"name": "Retina",\n      "item": "https://www.sadbhaavclinic.com/retina.html"',f'"name": {json.dumps(hub_name)},\n      "item": "https://www.sadbhaavclinic.com/{hub_url}"',1)
    rep('<span class="mr-2"><a href="retina.html">Retina <i class="fa fa-chevron-right"></i></a></span>',f'<span class="mr-2"><a href="{hub_url}">{E(hub_name)} <i class="fa fa-chevron-right"></i></a></span>',1)
    rep('Read about <a href="retina-treatment.html">Retina Treatment at Sadbhaav</a>',f'Read about <a href="{cta_url}">{cta_txt}</a>',1)
    t,n=re.subn(r'<p class="rpc-aud" data-aud="PO">.*?</p>',f'<p class="rpc-aud" data-aud="P">For: {AUD["P"]}</p>',t,count=1); assert n==1
    rep('slitlamplaserlens.html',P['file'])
    rep('Slit-lamp laser contact lenses compared: image magnification and laser spot factors for Goldmann, Mainster, Area Centralis, SuperQuad, plus Abraham and Wise lenses.',P['desc'])
    rep('Slit-Lamp Laser Lenses: Magnification and Spot Size Factors',E(P['title']))
    rep('"name": "Slit Lamp Laser Lens"','"name": '+json.dumps(P['short']),1)
    rep('"dateModified": "2026-10-26"','"datePublished": "2026-11-23",\n  "dateModified": "2026-11-23"',1)
    t,n=re.subn(r'\s*<p>\s*<img src="images/slitlamplaserlens\.jpeg"[^>]*>\s*</p>','',t); assert n==1
    rep('Last updated: October 2026','Last updated: November 2026',1); rep('Updated October 2026','Updated November 2026',1)
    body,allt=trials_content(P)
    a=t.index('<span id="grad-start"></span>')+len('<span id="grad-start"></span>'); b=t.index('<div class="selftest"')
    t=t[:a]+'\n'+body+'\n'+t[b:]
    cards=[{"f":f'{x["n"]} ({x["yr"]}): {x["q"]}',"b":[x['a'],'Trap: '+x['t']]} for x in allt]
    t,n=re.subn(r'(<div class="selftest" data-mode="cards">.*?<script type="application/json">).*?(</script>)',lambda m:m.group(1)+json.dumps(cards,ensure_ascii=False).replace('</','<\\/')+m.group(2),t,count=1,flags=re.S); assert n==1
    src='<ul style="font-size:14px;">\n'+'\n'.join(f'<li>{E(s)}</li>' for s in P['sources'])+'\n</ul>'
    t,n=re.subn(r'(<h3 class="mt-4" style="color: var\(--brand-accent\);">Key sources</h3>\s*)<ul style="font-size:14px;">.*?</ul>',lambda m:m.group(1)+src,t,count=1,flags=re.S); assert n==1
    t=t.replace('ophthalmologists practicing in Gujarat','ophthalmologists practising in Gujarat')
    rel='<ul class="list-unstyled">\n'+'\n'.join(f'          <li><a href="{u}">{x}</a></li>' for u,x in P['related'])+'\n  </ul>'
    t,n=re.subn(r'(<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*)<ul class="list-unstyled">.*?</ul>',lambda m:m.group(1)+rel,t,count=1,flags=re.S); assert n==1
    open(f"{site}/{P['file']}",'w',encoding='utf-8').write(t)
    return len(allt)
if __name__=='__main__':
    site=sys.argv[1]
    TPL=open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html',encoding='utf-8').read()
    tot=0
    for m in ['lt_amd','lt_rvo','lt_dr','lt_vr','lt_glau','lt_cornea','lt_uvea','lt_paeds','lt_neuro']:
        P=importlib.import_module(m).PAGE; n=build(site,P,TPL); tot+=n; print(P['file'],n)
    print('trials',tot)
