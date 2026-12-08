import sys,os,json,glob
from playwright.sync_api import sync_playwright
site=sys.argv[1]; files=sorted(f for f in os.listdir(site) if f.endswith('.html'))
JS="""()=>{
 const main=document.querySelector('section.ftco-section .col-lg-9')||document.querySelector('main')||document.body;
 const skip='nav,footer,.sidebar,.rpc-side,.breadcrumbs,.related-posts,.dr-tile,.bp-btn,.btn,.ov-btn,.btn-book-appt,.rs-box,.so-covers,.sidebar-okat,.cite-box,.author-box,.rpc-cta,.sharethis-inline-share-buttons,.bcw,.book-carousel,[class*="btn"],.selftest,.okat-vols,.dx,.rpc-strip,#dxlab';
 const out=[];
 for(const a of main.querySelectorAll('a[href]')){
   if(a.closest(skip))continue; const t=(a.textContent||'').trim(); if(!t||a.querySelector('img'))continue;
   const p=a.parentElement; const cs=getComputedStyle(a), ps=getComputedStyle(p);
   const und=(cs.textDecorationLine||'').includes('underline');
   const sameCol=cs.color===ps.color; const bg=cs.backgroundColor!=='rgba(0, 0, 0, 0)';
   if(!und&&sameCol&&!bg){ out.push([t.slice(0,40),p.tagName.toLowerCase()+'.'+(p.className||'').toString().slice(0,30),a.closest('[class]')?a.closest('[class]').className.toString().slice(0,30):'']); }
 }
 return out;}"""
res={}
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=b.new_page(viewport={'width':1280,'height':900})
    pg.route('**/*',lambda r: r.continue_() if r.request.url.startswith('file:') else r.abort())
    for f in files:
        try:
            pg.goto('file://'+os.path.join(site,f),wait_until='domcontentloaded',timeout=15000)
            r=pg.evaluate(JS)
            if r: res[f]=r
        except Exception as e: res[f]=[['ERR',str(e)[:60],'']]
    b.close()
json.dump(res,open('/tmp/linkaudit.json','w'),indent=0)
print(len(files),'pages;',len(res),'with plain-looking links;',sum(len(v) for v in res.values()),'links')
