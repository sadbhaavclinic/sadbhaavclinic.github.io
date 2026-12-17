# Build new tool pages from the hydroxychloroquine calculator page as template.
import re, sys, json, html, urllib.parse
SITE = sys.argv[1]
TPL = open(f'{SITE}/hydroxychloroquine-dose-calculator.html', encoding='utf-8').read()
OLD_T = 'Hydroxychloroquine Dose and Screening Calculator: mg/kg, Safe Tablets per Week and When to Screen'
OLD_SLUG = 'hydroxychloroquine-dose-calculator'
OLD_D = re.search(r'<meta name="description" content="([^"]*)"', TPL).group(1)
AUD = {'P': '<a href="for-pg-residents.html">PG residents</a>',
       'O': '<a href="for-practising-ophthalmologists.html">Practising ophthalmologists</a>',
       'T': '<a href="optometry.html">Optometrists</a>'}
CSS = open('/tmp/gen/common.css', encoding='utf-8').read().strip()
CALCS = [('eye-calculators.html', 'All calculators'), ('iol-power-calculator-srkt-holladay-hoffer-haigis.html', 'IOL power'),
         ('glaucoma-target-iop-calculator.html', 'Target IOP'), ('ocular-hypertension-glaucoma-risk-calculator.html', 'OHT risk'),
         ('thyroid-eye-disease-activity-severity-calculator.html', 'Thyroid eye disease'), ('ocular-trauma-score-calculator.html', 'Ocular Trauma Score'),
         ('giant-cell-arteritis-classification-calculator.html', 'GCA score'), ('uveitis-immunosuppression-monitoring-planner.html', 'Immunosuppression planner'),
         ('surgical-logbook-cataract-outcome-audit.html', 'Logbook and audit'), ('hydroxychloroquine-dose-calculator.html', 'Hydroxychloroquine'),
         ('diabetic-retinopathy-grading-follow-up-calculator.html', 'DR grading'), ('eye-emergency-drug-dose-calculator.html', 'Emergency doses')]
E = lambda s: html.escape(s, quote=False)

def strip(slug):
    a = ''.join(f'<a href="{u}" class="on" aria-current="page">{t}</a>' if u == slug + '.html' else f'<a href="{u}">{t}</a>' for u, t in CALCS)
    return ('<nav class="me-series calc-strip" aria-label="Eye calculators"><p><span class="fa fa-calculator" aria-hidden="true"></span> '
            '<strong>Eye calculators</strong> &middot; <a href="eye-calculators.html">see all</a></p><div>' + a + '</div></nav>')

def build(P):
    t = TPL
    slug, T, D = P['slug'], P['title'], P['desc']
    full = T + ' | RPC Rounds'
    # share block: rebuild
    enc = urllib.parse.quote(f'https://www.sadbhaavclinic.com/{slug}.html', safe='')
    share = (f'<div class="share-links" data-url="https://www.sadbhaavclinic.com/{slug}.html" data-title="{html.escape(full)}"><span class="share-label">Share:</span>'
             f'<a class="sh-fb" href="https://www.facebook.com/sharer/sharer.php?u={enc}" target="_blank" rel="noopener"><span class="fa-brands fa-facebook-f" aria-hidden="true"></span>Facebook</a>'
             f'<a class="sh-x" href="https://twitter.com/intent/tweet?url={enc}&amp;text={urllib.parse.quote(full, safe="")}" target="_blank" rel="noopener"><span class="fa-brands fa-x-twitter" aria-hidden="true"></span>X</a>'
             f'<a class="sh-li" href="https://www.linkedin.com/sharing/share-offsite/?url={enc}" target="_blank" rel="noopener"><span class="fa-brands fa-linkedin-in" aria-hidden="true"></span>LinkedIn</a>'
             '<button type="button" class="sh-copy"><span class="fa-solid fa-link" aria-hidden="true"></span>Copy link</button><button type="button" class="sh-native" hidden><span class="fa-solid fa-share-nodes" aria-hidden="true"></span>Share</button></div>')
    t, n = re.subn(r'<div class="share-links".*?</div>', lambda m: share, t, count=1, flags=re.S); assert n == 1
    # body
    a = t.index('<p class="text-muted" style="font-size:13px;margin-top:-10px')
    b = t.index('<div class="rpc-cta" style="background:#fdf6ee')
    rel = ', '.join(f'<a href="{u}">{E(x)}</a>' for u, x in P['related'])
    src = ''.join(f'<li>{s}</li>' for s in P['sources'])
    body = ('<p class="text-muted" style="font-size:13px;margin-top:-10px;margin-bottom:20px;"><span class="fa fa-refresh mr-1"></span>Last updated: December 2026</p>\n\n'
            f'<style>{CSS}</style>\n' + open(f'/tmp/gen/bodies/{slug}.html', encoding='utf-8').read().strip() + '\n' + strip(slug) + '\n'
            f'<p>Related: {rel}. See all <a href="eye-calculators.html">eye calculators and tools</a>.</p>\n'
            f'<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3><ul style="font-size:14px;">{src}</ul>\n\n')
    t = t[:a] + body + t[b:]
    # related posts
    lis = ''.join(f'\n          <li><a href="{u}">{E(x)}</a></li>' for u, x in P['related'])
    t, n = re.subn(r'(<div class="related-posts mt-5 mb-4">\s*<h3[^>]*>Related Posts</h3>\s*<ul class="list-unstyled">).*?(\s*</ul>)', lambda m: m.group(1) + lis + m.group(2), t, count=1, flags=re.S); assert n == 1
    # clinic CTA
    t, n = re.subn(r'<a href="retina-treatment.html">Retina treatment at Sadbhaav</a>', P['cta'], t, count=1); assert n == 1
    # hub
    hl, hu = P['hub']
    t = t.replace('<span class="rpc-titlebar-s">Retina</span>', f'<span class="rpc-titlebar-s">{hl}</span>')
    t, n = re.subn(r'<a href="retina.html">Retina <i', f'<a href="{hu}">{hl} <i', t); assert n == 1
    t, n = re.subn(r'"name": "Retina",\s*"item": "https://www.sadbhaavclinic.com/retina.html"',
                   f'"name": "{html.unescape(hl)}",\n      "item": "https://www.sadbhaavclinic.com/{hu}"', t); assert n == 1
    # audience
    t, n = re.subn(r'<p class="rpc-aud" data-aud="PO">.*?</p>', f'<p class="rpc-aud" data-aud="{P["aud"]}">For: ' + ' · '.join(AUD[c] for c in P['aud']) + '</p>', t, count=1); assert n == 1
    # texts
    t = t.replace(OLD_T, T).replace(OLD_D, D)
    t = t.replace(f'images/{OLD_SLUG}.jpg', 'images/rpcrounds.jpeg').replace(OLD_SLUG, slug)
    t = t.replace('"dateModified": "2026-11-04"', '"dateModified": "2026-12-16"').replace('"datePublished": "2026-11-04"', '"datePublished": "2026-12-16"')
    t = t.replace('Updated November 2026.', 'Updated December 2026.')
    assert 'ydroxychloroquine' not in t.replace('href="hydroxychloroquine-dose-calculator.html"', '').replace('>Hydroxychloroquine</a>', '').replace(
        'Hydroxychloroquine Dose and Screening', '') or slug == OLD_SLUG, [m.start() for m in re.finditer('ydroxychloroquine', t)][:5]
    open(f'{SITE}/{slug}.html', 'w', encoding='utf-8').write(t)
    print('built', slug)

PAGES = json.load(open('/tmp/gen/pages.json', encoding='utf-8'))
only = sys.argv[2:]
for P in PAGES:
    if not only or P['slug'] in only: build(P)
