import sys
from playwright.sync_api import sync_playwright
base=sys.argv[1]
jobs=[('optom-decoded.html',None,'land'),('tonometry-for-optometrists.html','.optom-promo','promo'),('optometry.html','.optom-promo-top','hub')]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for f,sel,name in jobs:
        pg=b.new_page(viewport={'width':1280,'height':900})
        pg.route('**/*',lambda r: r.abort() if not r.request.url.startswith('file:') else r.continue_())
        pg.goto(f'file://{base}/{f}',wait_until='load'); pg.wait_for_timeout(500)
        pg.add_style_tag(content='#ftco-loader{display:none!important}')
        if sel: pg.evaluate(f"document.querySelector('{sel}').scrollIntoView({{block:'center'}})")
        else: pg.evaluate("document.querySelector('#books').scrollIntoView()")
        pg.wait_for_timeout(300); pg.screenshot(path=f'/home/claude/work/{name}.png')
    b.close()
