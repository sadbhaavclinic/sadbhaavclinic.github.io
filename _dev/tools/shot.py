import sys
from playwright.sync_api import sync_playwright
url,out,w=sys.argv[1],sys.argv[2],int(sys.argv[3])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    pg=b.new_page(viewport={'width':w,'height':900})
    pg.route('**/*',lambda r: r.abort() if not r.request.url.startswith('file:') else r.continue_())
    pg.goto(url,wait_until='load',timeout=30000)
    pg.add_style_tag(content='#ftco-loader{display:none!important}')
    pg.screenshot(path=out,full_page=False)
    pg.evaluate("document.querySelector('h2.grad-section').scrollIntoView()")
    pg.screenshot(path=out.replace('.png','-2.png'))
    b.close()
