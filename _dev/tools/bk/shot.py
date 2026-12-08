import sys
from playwright.sync_api import sync_playwright
S="file:///home/claude/site/sad%20website%20copy%2012/"
page,sel,out=sys.argv[1],sys.argv[2],sys.argv[3]; w=int(sys.argv[4]) if len(sys.argv)>4 else 1280; h=int(sys.argv[5]) if len(sys.argv)>5 else 1000
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg=b.new_page(viewport={'width':w,'height':900})
    pg.route('**/*',lambda r: r.continue_() if r.request.url.startswith('file:') else r.abort())
    pg.goto(S+page); pg.add_style_tag(content='#ftco-loader{display:none!important} .ftco-animate{opacity:1!important;visibility:visible!important} nav,.navbar{position:static!important}')
    if len(sys.argv)>6:
        for s in sys.argv[6].split(','): pg.evaluate(f"document.querySelectorAll('{s}').forEach(d=>d.open=true)")
    y=pg.evaluate(f"document.querySelector('{sel}').getBoundingClientRect().top+scrollY")
    pg.screenshot(path=out,full_page=True,clip={'x':0,'y':max(0,y-20),'width':w,'height':h}); b.close()
