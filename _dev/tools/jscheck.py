import sys
from playwright.sync_api import sync_playwright
base=sys.argv[1]; pages=sys.argv[2:]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome')
    for f in pages:
        pg=b.new_page(viewport={'width':1280,'height':900}); errs=[]
        pg.on('pageerror',lambda e: errs.append(str(e)))
        pg.route('**/*',lambda r: r.abort() if not r.request.url.startswith('file:') else r.continue_())
        pg.goto(f'file://{base}/{f}',wait_until='load')
        pg.wait_for_timeout(800)
        extra=''
        if 'dashboard' in f:
            extra=pg.evaluate("document.body.innerText.includes('Tonometers Compared') + ' / ' + document.body.innerText.includes('Hertel Exophthalmometry')")
        if 'selftest' or True:
            cards=pg.evaluate("document.querySelectorAll('.selftest *').length")
        print(f,'errors:',errs[:3],'selftest nodes:',cards,extra)
    b.close()
