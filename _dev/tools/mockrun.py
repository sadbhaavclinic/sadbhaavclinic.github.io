import sys
from playwright.sync_api import sync_playwright
base=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for n in (1,2,3,4):
        pg=b.new_page(viewport={'width':1280,'height':1000}); errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)))
        pg.route('**/*',lambda r: r.abort() if not r.request.url.startswith('file:') else r.continue_())
        pg.goto(f'file://{base}/optom-decoded-sample-mock-test-{n}.html',wait_until='load'); pg.wait_for_timeout(600)
        pg.add_style_tag(content='#ftco-loader{display:none!important}')
        txt=pg.inner_text('#mocktest')[:300].replace('\n',' | ')
        btns=pg.eval_on_selector_all('#mocktest button','els=>els.map(e=>e.innerText.trim()).slice(0,8)')
        print(n,'errors:',errs,'\n  ',txt,'\n   buttons:',btns)
        if n==1:
            pg.locator('#mocktest button').first.click(); pg.wait_for_timeout(300)
            pg.screenshot(path='/home/claude/work/mock1.png')
    b.close()
