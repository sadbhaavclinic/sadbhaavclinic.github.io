# 23 Dec 2026: Gujarati and Hindi leaflets (leaf_gu.py, leaf_hi.py) and My Surgery Plan in 3 languages (plan_txt.py + js/surgery-plan.js).
import sys, re, json, html, os
sys.path.insert(0, '/home/claude/work/nine')
import leaf_gu, leaf_hi, plan_txt
SITE = '/home/claude/site/sad website copy 12'; V = '20261223'
TPL = {'gu': 'caring-for-parent-after-eye-surgery-gujarati.html', 'hi': 'caring-for-parent-after-eye-surgery-hindi.html', 'en': 'after-cataract-surgery-care.html'}
W = {'gu': dict(pr='આ માહિતી પ્રિન્ટ કરો', eng='આ માહિતી અંગ્રેજીમાં: ', d='ડિસેમ્બર 2026', disc='આ માહિતી સામાન્ય જાણકારી માટે છે અને તમારા આંખના ડૉક્ટરની સલાહનું સ્થાન લેતી નથી. ડૉ. ધવલ પટેલ, MD (AIIMS, નવી દિલ્હી) દ્વારા સમીક્ષિત, ડિસેમ્બર 2026.'),
     'hi': dict(pr='यह पर्चा प्रिंट करें', eng='यह जानकारी अंग्रेज़ी में: ', disc='यह जानकारी सामान्य जानकारी के लिए है और आपके आँखों के डॉक्टर की सलाह की जगह नहीं लेती। डॉ. धवल पटेल, MD (AIIMS, नई दिल्ली) द्वारा समीक्षित, दिसंबर 2026।'),
     'en': dict(pr='Print this page', eng='', disc='This page gives general information and does not replace the advice of your own eye doctor. Reviewed by Dr Dhaval Patel, MD (Ophthalmology, AIIMS New Delhi), December 2026.')}
def render(b):
    o = []
    for x in b:
        k = x[0]
        if k == 'P*': o.append(f'<p class="lead">{x[1]}</p>')
        elif k == 'P': o.append(f'<p>{x[1]}</p>')
        elif k == 'H': o.append(f'<h3 class="intl-h">{x[1]}</h3>')
        elif k in 'UO': t = 'ul' if k == 'U' else 'ol'; o.append(f'<{t}>' + ''.join(f'<li>{i}</li>' for i in x[1]) + f'</{t}>')
        elif k == 'F': o.append(f'<div class="dr-flag"><p><strong>{x[1]}</strong></p><ul>' + ''.join(f'<li>{i}</li>' for i in x[2]) + '</ul>' + (f'<p style="margin:0">{x[3]}</p>' if len(x) > 3 and x[3] else '') + '</div>')
        elif k == 'T': o.append('<div class="table-responsive"><table class="table table-bordered intl-table"><thead><tr>' + ''.join(f'<th>{i}</th>' for i in x[1]) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{i}</td>' for i in r) + '</tr>' for r in x[2]) + '</tbody></table></div>')
        elif k == 'Q': o += [f'<p><b>{q}</b><br>{a}</p>' for q, a in x[1]]
    return '\n'.join(o)
def strip(lang):  # link strip from the template, without the current-page mark
    if lang == 'en': return ''
    t = open(f'{SITE}/{TPL[lang]}', encoding='utf-8').read(); i = t.index('<nav class="fest-strip"'); return t[i:t.index('</nav>', i) + 6].replace(' class="on" aria-current="page"', '')
def page(lang, file, h1, h2, title, desc, nav, body, alts, faq=None, wa=None):
    src = TPL[lang]; t = open(f'{SITE}/{src}', encoding='utf-8').read(); e = html.escape
    old_t = re.search(r'<title>(.*?)</title>', t, re.S).group(1); old_d = re.search(r'<meta name="description" content="([^"]*)"', t).group(1)
    t = t.replace(f'<title>{old_t}</title>', f'<title>{e(title, False)} | Sadbhaav</title>')
    for p in ('name="description"', 'property="og:description"', 'name="twitter:description"'): t = re.sub(f'(<meta {p} content=")[^"]*', lambda m: m.group(1) + e(desc), t, count=1)
    for p in ('property="og:title"', 'name="twitter:title"'): t = re.sub(f'(<meta {p} content=")[^"]*', lambda m: m.group(1) + e(title), t, count=1)
    t = t.replace('images/after-cataract-surgery-care.jpg', 'images/rpcrounds.jpeg')
    # structured data: keep the clinic block, new breadcrumb (and FAQ when there is one)
    B = 'https://www.sadbhaavclinic.com/'
    bc = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': n, 'item': B + u} for i, (n, u) in enumerate([('Home', 'index.html'), ("Patients' Zone", 'patientzone.html'), ('Patient Leaflets', 'patient-leaflets.html'), (nav, file)])]}
    ld = [bc] + ([{'@context': 'https://schema.org', '@type': 'FAQPage', 'inLanguage': lang, 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]}] if faq else [])
    first = True
    def sub(m):
        nonlocal first
        if '"MedicalClinic"' in m.group(0)[:300]: return m.group(0)
        if first: first = False; return '\n'.join('<script type="application/ld+json">\n' + json.dumps(x, ensure_ascii=False, indent=1) + '\n</script>' for x in ld)
        return ''
    t = re.sub(r'(?s)<script type="application/ld\+json">.*?</script>', sub, t); assert not first
    t = re.sub(r'\s*<link rel="alternate" hreflang="[^"]*"[^>]*>', '', t)
    t = t.replace('</head>', '\n'.join(f'<link rel="alternate" hreflang="{l}" href="{B}{u}">' for l, u in alts) + '\n</head>', 1)
    t = t.replace(src, file)
    # hero
    t, n = re.subn(r'<p class="breadcrumbs mb-0">.*?</p>', '<p class="breadcrumbs mb-0"><span class="mr-2"><a href="index.html">Home <i class="fa fa-chevron-right"></i></a></span> <span class="mr-2"><a href="patientzone.html">Patients&#x27; Zone <i class="fa fa-chevron-right"></i></a></span> <span class="mr-2"><a href="patient-leaflets.html">Patient Leaflets <i class="fa fa-chevron-right"></i></a></span> <span>' + nav + ' <i class="fa fa-chevron-right"></i></span></p>', t, count=1, flags=re.S); assert n == 1
    t, n = re.subn(r'<h1 class="mb-0 bread">.*?</h1>', f'<h1 class="mb-0 bread">{h1}</h1>', t, count=1); assert n == 1
    t, n = re.subn(r'<h2 class="mb-0 bread h3">.*?</h2>', f'<h2 class="mb-0 bread h3">{h2}</h2>', t, count=1); assert n == 1
    a = t.index('<div class="col-lg-10 ftco-animate">') + len('<div class="col-lg-10 ftco-animate">'); b = t.index('<div class="intl-contact')
    t = t[:a] + '\n' + body + '\n' + t[b:]
    if wa: t = t.replace('Hello%2C%20I%20had%20cataract%20surgery%20and%20have%20a%20question.', wa)
    t = t.replace('Last reviewed: November 2026', 'Last reviewed: December 2026')
    if 'dr-dhaval-patel' in t: t = re.sub(r'"(dateModified|datePublished)": "[0-9-]+"', r'"\1": "2026-12-23"', t)
    open(f'{SITE}/{file}', 'w', encoding='utf-8').write(t); print('built', file)
def leaflets():
    for lang, L in (('gu', leaf_gu.L), ('hi', leaf_hi.L)):
        new = ''.join(f'<a href="{k}.html">{v["nav"]}</a>' for k, v in L.items()) + f'<a href="{plan_txt.P[lang]["file"]}">{plan_txt.P[lang]["nav"]}</a>'
        w = W[lang]
        for k, v in L.items():
            pair = {'gu': k.replace('gujarati', 'gujarati'), 'hi': k.replace('gujarati', 'hindi')}
            stem = re.sub(r'-(gujarati|hindi)$', '', k)
            st = re.sub(r'(</div></nav>)', lambda m: new.replace(f'href="{k}.html"', f'href="{k}.html" class="on" aria-current="page"') + m.group(1), re.sub('|'.join(re.escape(f'<a href="{x}.html">') + '.*?</a>' for x in L), '', strip(lang)))
            body = (f'<p class="no-print"><button class="dr-print" onclick="window.print()"><span class="fa fa-print"></span> {w["pr"]}</button></p>\n'
                    f'<p class="grad-note">{w["eng"]}<a href="{v["en"]}.html" hreflang="en">{v["en_t"]}</a></p>\n' + render(v['body']) + f'\n<p class="text-muted" style="font-size:13px;">{w["disc"]}</p>\n' + st)
            faq = [q for x in v['body'] if x[0] == 'Q' for q in x[1]]
            page(lang, k + '.html', v['h1'], v['h2'], v['title'], v['desc'], v['nav'], body, [('en', v['en'] + '.html'), ('gu', stem + '-gujarati.html'), ('hi', stem + '-hindi.html')], faq)
    # English originals point to the two translations
    for k, v in leaf_gu.L.items():
        p = f"{SITE}/{v['en']}.html"; t = open(p, encoding='utf-8').read(); stem = k[:-9]
        if stem + '-gujarati.html' in t: continue
        hv = leaf_hi.L[stem + '-hindi']
        line = f'<p class="grad-note no-print"><a href="{k}.html" hreflang="gu" lang="gu">ગુજરાતી: {v["h1"]}</a> · <a href="{stem}-hindi.html" hreflang="hi" lang="hi">हिंदी: {hv["h1"]}</a></p>\n'
        i = t.index('<p class="lead">'); t = t[:i] + line + t[i:]
        B = 'https://www.sadbhaavclinic.com/'
        t = re.sub(r'\s*<link rel="alternate" hreflang="[^"]*"[^>]*>', '', t)
        t = t.replace('</head>', ''.join(f'<link rel="alternate" hreflang="{l}" href="{B}{u}">\n' for l, u in (('en', v['en'] + '.html'), ('gu', stem + '-gujarati.html'), ('hi', stem + '-hindi.html'))) + '</head>', 1)
        open(p, 'w', encoding='utf-8').write(t); print('linked', v['en'])
CSS = '''<style>.sp-form{border:1px solid #f0c9a4;background:#fffaf5;border-radius:10px;padding:14px 16px;margin:14px 0}.sp-row{display:flex;flex-wrap:wrap;gap:12px}.sp-row>div{flex:1 1 200px}.sp-form label{font-weight:600;font-size:16px;display:block;margin:0 0 4px}.sp-form input[type=date],.sp-form select{width:100%;height:46px;font-size:17px;border:1px solid #c9a27e;border-radius:6px;padding:6px 10px;background:#fff}.sp-chk{margin:10px 0}.sp-chk label{font-weight:400;display:inline}.sp-chk input{width:20px;height:20px;vertical-align:-4px;margin-right:6px}
.sp-btn{border:1px solid #b34700;background:#fff;color:#8f3900;border-radius:6px;padding:10px 14px;font-size:16px;margin:0 6px 8px 0;cursor:pointer}.sp-btn.pri{background:#b34700;color:#fff}.sp-btn.sp-small{padding:4px 10px;font-size:14px}.sp-ok{color:#1e6b34;font-weight:600;overflow-wrap:anywhere}.sp-bad{color:#b3261e;font-weight:600}
.sp-day{border:2px solid #b34700;border-radius:10px;padding:12px 14px;margin:10px 0}.sp-dayhead{display:flex;align-items:center;justify-content:space-between;gap:8px}.sp-dayhead h3{margin:0;font-size:20px;text-align:center}.sp-nav{border:1px solid #b34700;background:#fff;color:#8f3900;border-radius:50%;width:44px;height:44px;font-size:24px;line-height:1;cursor:pointer;flex:none}.sp-eye{margin-top:10px}.sp-eye h4{font-size:18px;margin:0 0 6px}.sp-visit{background:#e7f4ea;border-left:4px solid #2e7d4a;padding:8px 10px;font-weight:600}.sp-rem{background:#fff3e0;border-left:4px solid #b34700;padding:8px 10px}.sp-note{font-size:14.5px;color:#54493f}
.sp-drop{border:1px solid #e3d3c3;border-radius:8px;padding:8px 10px;margin:0 0 8px;background:#fff}.sp-name span{display:block;font-size:15px}.sp-ticks{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.sp-ticks label{display:flex;align-items:center;gap:6px;border:1px solid #cbb7a3;border-radius:6px;padding:7px 10px;margin:0;font-size:15.5px;cursor:pointer}.sp-ticks input{width:20px;height:20px}.sp-ticks input:checked+span{text-decoration:line-through;color:#1e6b34}
.sp-table small{display:block;font-weight:400;font-size:12.5px}.sp-table .sp-now td{background:#fff3e0;font-weight:600}.sp-cals{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}.sp-cal{width:100%;table-layout:fixed;border-collapse:collapse}.sp-cal caption{caption-side:top;text-align:center;font-weight:700;color:#3b2a1a;font-size:17px;padding:4px}.sp-cal th{font-size:12px;text-align:center;padding:3px 0;font-weight:600}.sp-cal td{border:1px solid #eadfd3;padding:0;height:62px;vertical-align:top}.sp-cal button{width:100%;height:100%;min-height:62px;border:0;background:#fff;padding:3px 1px;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12.5px;color:#222;cursor:pointer}.sp-cal button:disabled{color:#767676;cursor:default}.sp-cal button[aria-current]{outline:3px solid #b34700;outline-offset:-3px}.sp-cal .sp-today b{background:#b34700;color:#fff;border-radius:10px;padding:0 7px}.sp-n{border-radius:4px;padding:0 5px;font-size:12px;color:#222}.sp-s0{background:#ffcc99}.sp-s1{background:#ffe0b3}.sp-s2{background:#fff0b8}.sp-s3{background:#e2f0c4}.sp-s4{background:#d3ecd9}.sp-tag{font-size:10px;line-height:1.25;border-radius:3px;padding:0 3px;max-width:100%;overflow:hidden}.sp-op{background:#7a1f1f;color:#fff}.sp-tag.sp-chk{background:#1e6b34;color:#fff;margin:0}
@media(max-width:600px){.sp-table thead{display:none}.sp-table,.sp-table tbody,.sp-table tr,.sp-table td{display:block;width:100%}.sp-table tr{border:1px solid #e3d3c3;border-radius:8px;margin:0 0 10px;padding:4px 0}.sp-table td{border:0!important;padding:4px 10px!important}.sp-table td:first-child{font-weight:700}.sp-table td[data-h]:before{content:attr(data-h) ": ";font-weight:600}.sp-table .sp-empty{display:none}}
@media print{.sp-table td,.sp-table th{font-size:13px!important}#spMsg,.gic-strip,.gic-band{display:none!important}.sp-form,.sp-day,.sp-tools,.sp-noprint{display:none!important}.sp-cals{grid-template-columns:1fr 1fr}.sp-cal td{height:44px}.sp-cal button{min-height:44px}.sp-cal,.sp-table tr{break-inside:avoid}.sp-cal *,.sp-table *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style>'''
def plans():
    for lang, p in plan_txt.P.items():
        f, b = p['f'], p['b']; w = W[lang]
        body = f'''{CSS}
<p class="grad-note no-print">{p['langs']}</p>
<p class="lead">{p['lead']}</p>
<div class="dr-note"><p style="margin:0">{p['paper']}</p></div>
<div id="surgeryPlan" data-lang="{lang}"><noscript><p>This page needs JavaScript.</p></noscript>
<div class="sp-form no-print"><div class="sp-row"><div><label for="spDate">{f['d']}</label><input type="date" id="spDate"></div><div><label for="spEye">{f['e']}</label><select id="spEye"><option value="R">{f['R']}</option><option value="L">{f['L']}</option></select></div></div>
<p class="sp-chk"><input type="checkbox" id="spTwo"><label for="spTwo">{f['two']}</label></p><div class="sp-row" id="spSecond" hidden><div><label for="spDate2">{f['d2']}</label><input type="date" id="spDate2"></div><div></div></div>
<p style="margin:10px 0 0"><button type="button" class="sp-btn pri" id="spGo">{f['go']}</button></p></div>
<p id="spMsg" role="status" class="sp-ok no-print"></p>
<div id="spOut" hidden><h2 class="intl-h no-print">{p['hday']}</h2><p class="no-print">{p['pday']}</p><div class="sp-day no-print" id="spDay"></div>
<div class="sp-tools no-print"><button type="button" class="sp-btn pri" id="spShare"><span class="fa fa-whatsapp" aria-hidden="true"></span> {b['share']}</button><button type="button" class="sp-btn" id="spPrint"><span class="fa fa-print" aria-hidden="true"></span> {b['print']}</button><button type="button" class="sp-btn" id="spIcs"><span class="fa fa-calendar" aria-hidden="true"></span> {b['ics']}</button><button type="button" class="sp-btn" id="spCopy">{b['copy']}</button><button type="button" class="sp-btn" id="spClear" data-sure="{b['sure']}">{b['clear']}</button><p class="sp-chk"><input type="checkbox" id="spAlarm"><label for="spAlarm">{b['alarm']}</label></p></div>
<h2 class="intl-h">{p['htab']}</h2><div id="spTables"></div>
<h2 class="intl-h">{p['hcal']}</h2><p class="no-print">{p['pcal']}</p><div class="sp-cals" id="spCal"></div></div>
<p class="sp-note no-print">{p['priv']}</p></div>
<script src="js/surgery-plan.js?v={V}" defer></script>
{render([('F', p['flag'][0], p['flag'][1])])}
<div class="no-print">{render(p['more'])}</div>
<p class="text-muted" style="font-size:13px;">{w['disc']}</p>'''
        if lang != 'en':
            L = leaf_gu.L if lang == 'gu' else leaf_hi.L
            s = re.sub('|'.join(re.escape(f'<a href="{x}.html">') + '.*?</a>' for x in L), '', strip(lang))
            body += '\n' + s.replace('</div></nav>', ''.join(f'<a href="{k}.html">{v["nav"]}</a>' for k, v in L.items()) + f'<a href="{p["file"]}" class="on" aria-current="page">{p["nav"]}</a></div></nav>')
        page(lang, p['file'], p['h1'], p['h2'], p['title'], p['desc'], p['nav'], body, [(l, q['file']) for l, q in plan_txt.P.items()], wa=p.get('wa'))
if __name__ == '__main__':
    leaflets(); plans()
