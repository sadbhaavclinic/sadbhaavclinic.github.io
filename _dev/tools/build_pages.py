import sys,re,json,html
sys.path.insert(0,'/home/claude/tools')
from pages_cfg import PAGES,HUBS,AUD
site,workdir=sys.argv[1:3]
TPL=open(f'{site}/slitlamplaserlens.html',encoding='utf-8').read()
OLD_T='Slit-Lamp Laser Lenses: Magnification and Spot Size Factors'
OLD_D='Slit-lamp laser contact lenses compared: image magnification and laser spot factors for Goldmann, Mainster, Area Centralis, SuperQuad, plus Abraham and Wise lenses.'
def build(p):
    t=TPL
    def rep(a,b,count=None):
        nonlocal t
        n=t.count(a); assert n>0,(p['file'],a[:70])
        if count is not None: assert n==count,(p['file'],a[:60],n)
        t=t.replace(a,b)
    hub_name,hub_url,cta_url,cta_txt=HUBS[p['hub']]
    E=html.escape
    # Order matters: escape-sensitive spots first
    rep('"name": "Retina",\n      "item": "https://www.sadbhaavclinic.com/retina.html"',f'"name": {json.dumps(hub_name)},\n      "item": "https://www.sadbhaavclinic.com/{hub_url}"',1)
    rep('<span class="mr-2"><a href="retina.html">Retina <i class="fa fa-chevron-right"></i></a></span>',f'<span class="mr-2"><a href="{hub_url}">{E(hub_name,quote=False)} <i class="fa fa-chevron-right"></i></a></span>',1)
    rep('Read about <a href="retina-treatment.html">Retina Treatment at Sadbhaav</a>',f'Read about <a href="{cta_url}">{cta_txt}</a>',1)
    aud_html=' · '.join(AUD[c] for c in p['aud'])
    t,n=re.subn(r'<p class="rpc-aud" data-aud="PO">.*?</p>',f'<p class="rpc-aud" data-aud="{p["aud"]}">For: {aud_html}</p>',t,count=1); assert n==1
    rep('slitlamplaserlens.html',p['file'])
    rep(OLD_D,p['desc'])
    # title: JSON-LD contexts take raw text; HTML contexts escaped (& in titles none expected)
    rep(OLD_T,E(p['title'],quote=False) if '&' in p['title'] else p['title'])
    rep('"name": "Slit Lamp Laser Lens"','"name": '+json.dumps(p['short']),1)
    rep('"dateModified": "2026-10-26"','"datePublished": "2026-11-23",\n  "dateModified": "2026-11-23"',1)
    t,n=re.subn(r'\s*<p>\s*<img src="images/slitlamplaserlens\.jpeg"[^>]*>\s*</p>','',t); assert n==1
    rep('Last updated: October 2026','Last updated: November 2026',1)
    rep('Updated October 2026','Updated November 2026',1)
    body=open(f"{workdir}/{p['content']}",encoding='utf-8').read()
    a=t.index('<span id="grad-start"></span>')+len('<span id="grad-start"></span>'); b=t.index('<div class="selftest"')
    t=t[:a]+'\n'+body+'\n'+t[b:]
    t,n=re.subn(r'(<div class="selftest" data-mode="cards">.*?<script type="application/json">).*?(</script>)',lambda m:m.group(1)+json.dumps(p['cards'],ensure_ascii=False)+m.group(2),t,count=1,flags=re.S); assert n==1
    src='<ul style="font-size:14px;">\n'+'\n'.join(p['sources'])+'\n</ul>'
    t,n=re.subn(r'(<h3 class="mt-4" style="color: var\(--brand-accent\);">Key sources</h3>\s*)<ul style="font-size:14px;">.*?</ul>',lambda m:m.group(1)+src,t,count=1,flags=re.S); assert n==1
    t=t.replace('ophthalmologists practicing in Gujarat','ophthalmologists practising in Gujarat')
    rel='<ul class="list-unstyled">\n'+'\n'.join(f'          <li><a href="{u}">{x}</a></li>' for u,x in p['related'])+'\n  </ul>'
    t,n=re.subn(r'(<h3 class="h5 icon-accent-orange">Related Posts</h3>\s*)<ul class="list-unstyled">.*?</ul>',lambda m:m.group(1)+rel,t,count=1,flags=re.S); assert n==1
    assert 'slitlamplaserlens' not in t and 'Slit-Lamp Laser Lenses' not in t.replace('ophthalmic-examination-lenses','')
    open(f"{site}/{p['file']}",'w',encoding='utf-8').write(t)
    print('built',p['file'])
for p in PAGES: build(p)
