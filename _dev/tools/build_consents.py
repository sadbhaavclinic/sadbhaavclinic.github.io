# Printable consent forms (EN/GU/HI), one A4 page per consent. Text in _dev/work/consent/{en,gu,hi}.py. Idempotent.
import sys, os, re, json, html
site = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12'
os.chdir(site); B = 'https://www.sadbhaavclinic.com/'
FILES = {'en': 'consent-forms.html', 'gu': 'consent-forms-gujarati.html', 'hi': 'consent-forms-hindi.html'}
TPL = {'en': 'chemical-eye-injury-first-aid.html', 'gu': 'screens-gaming-eyes-gujarati.html', 'hi': 'myopia-children-hindi.html'}
META = {
 'en': dict(title='Eye Surgery Consent Forms to Print (English, Gujarati, Hindi) | Sadbhaav', h1='Consent Forms', h2='Printable eye procedure consents, one A4 page each', short='Consent forms',
            desc='Printable informed consent forms for 21 eye procedures at Sadbhaav Eye Clinic, Ahmedabad: choose the procedure, add the patient and doctor names, and print on one A4 page. In English, Gujarati and Hindi.'),
 'gu': dict(title='આંખના ઓપરેશનના સંમતિપત્રો છાપવા માટે | Sadbhaav', h1='સંમતિપત્રો', h2='આંખની પ્રક્રિયાઓના સંમતિપત્ર, દરેક એક A4 પાનું', short='સંમતિપત્રો',
            desc='સદ્ભાવ આઈ ક્લિનિક, અમદાવાદમાં 21 આંખની પ્રક્રિયાઓ માટે છાપી શકાય તેવા સંમતિપત્રો: પ્રક્રિયા પસંદ કરો, દર્દી અને ડૉક્ટરનું નામ લખો અને એક A4 પાના પર છાપો.'),
 'hi': dict(title='आँखों के ऑपरेशन के सहमति पत्र प्रिंट करने के लिए | Sadbhaav', h1='सहमति पत्र', h2='आँखों की प्रक्रियाओं के सहमति पत्र, हर एक A4 पन्ना', short='सहमति पत्र',
            desc='सद्भाव आई क्लिनिक, अहमदाबाद में 21 आँखों की प्रक्रियाओं के लिए प्रिंट करने लायक सहमति पत्र: प्रक्रिया चुनें, मरीज़ और डॉक्टर का नाम लिखें और एक A4 पन्ने पर प्रिंट करें।'),
}
LANGNAME = {'en': 'English', 'gu': 'ગુજરાતી', 'hi': 'हिंदी'}
def load(l):
    ns = {}; exec(open(f'_dev/work/consent/{l}.py', encoding='utf-8').read(), ns); return ns['UI'], ns['P']
CSS = '''<style id="cf-css">
.cf-ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px 14px;background:#fbf7f2;border:1px solid #ead9c6;border-radius:8px;padding:14px 16px;margin:10px 0 14px}
.cf-ctl label{display:block;font-size:13.5px;font-weight:600;margin:0}.cf-ctl input,.cf-ctl select,.cf-ctl textarea{width:100%;font-size:15px;padding:6px 8px;border:1px solid #c9b8a6;border-radius:5px;background:#fff;font-weight:400}
.cf-ctl .cf-wide{grid-column:1/-1}.cf-btns{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 14px}
.cf-lang{font-size:14.5px;margin:0 0 6px}.cf-lang a{margin-right:10px}
.cf-wrap{overflow-x:auto;background:#eee;padding:12px;border-radius:8px}
.cf-sheet{background:#fff;color:#111;width:190mm;min-height:277mm;margin:0 auto;padding:0;box-shadow:0 1px 6px rgba(0,0,0,.15);font-size:9.3pt;line-height:1.3;font-family:Arial,"Noto Sans","Noto Sans Gujarati","Noto Sans Devanagari",sans-serif}
.cf-in{padding:7mm 8mm}
.cf-sheet *{color:#111}.cf-sheet h4{font-size:10pt;font-weight:700;margin:5px 0 2px;padding:0;border-bottom:1px solid #999;font-family:inherit;line-height:1.25}
.cf-sheet p{margin:0 0 2px;font-size:9.3pt}.cf-sheet ul,.cf-sheet ol{margin:0 0 2px;padding-left:15px}.cf-sheet li{margin:0;font-size:9.1pt}
.cf-hd{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #333;padding-bottom:3px;margin-bottom:4px}
.cf-hd b{font-size:11.5pt}.cf-hd small{font-size:7.8pt;display:block}.cf-ttl{font-size:11.5pt;font-weight:700;text-align:right;max-width:55%}
.cf-pt{width:100%;border-collapse:collapse;margin:2px 0 3px}.cf-pt td{border:1px solid #888;padding:2px 4px;font-size:9pt;vertical-align:top}.cf-pt td b{font-weight:700}
.cf-cols{columns:2;column-gap:14px}.cf-cols li{break-inside:avoid}
.cf-note{font-size:8.4pt!important;font-style:italic}
.cf-fill{display:inline-block;min-width:60mm;border-bottom:1px dotted #555}
.cf-blank{border-bottom:1px dotted #555;height:12px;margin:2px 0}
.cf-sig{display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:8px;margin-top:4px}.cf-sig>div{border:1px solid #888;padding:3px 5px;font-size:8.6pt}.cf-sig .ln{border-bottom:1px solid #555;height:24px;margin:2px 0 3px}
.cf-src{font-size:13px;color:#5f6b7a}
#cf-print{display:none}
@media print{@page{size:A4;margin:10mm}html,body{background:#fff!important}body>*:not(#cf-print){display:none!important}#cf-print{display:block!important}#cf-print .cf-sheet{box-shadow:none;width:auto;min-height:0;margin:0}#cf-print .cf-in{padding:0}}
</style>'''
JS = r'''<script>(function(){var D=JSON.parse(document.getElementById('cf-data').textContent),U=D.ui,P=D.p;
function $(i){return document.getElementById(i)}function e(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var sel=$('cf-proc');P.forEach(function(p,i){var g=sel.querySelector('optgroup[label="'+p.g+'"]');if(!g){g=document.createElement('optgroup');g.label=p.g;sel.appendChild(g)}var o=document.createElement('option');o.value=i;o.textContent=p.name;g.appendChild(o)});
var es=$('cf-eye');U.eyes.forEach(function(x){var o=document.createElement('option');o.textContent=x;es.appendChild(o)});var ss=$('cf-sex');U.sexes.forEach(function(x){var o=document.createElement('option');o.textContent=x;ss.appendChild(o)});
var d=new Date();$('cf-date').value=('0'+d.getDate()).slice(-2)+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+d.getFullYear();
var h=location.hash.replace('#','');P.forEach(function(p,i){if(p.id===h)sel.value=i});
function f(v,w){return v?'<b>'+e(v)+'</b>':'<span class="cf-fill" style="min-width:'+(w||30)+'mm">&nbsp;</span>'}
function render(){var p=P[+sel.value||0],v=function(i){return $(i).value.trim()};var ind=v('cf-ind');
var s='<div class="cf-in"><div class="cf-hd"><div><b>'+U.clinic+'</b><small>'+U.addr+'</small></div><div class="cf-ttl">'+e(U.title)+': '+e(p.name)+'</div></div>'+
'<table class="cf-pt"><tr><td>'+e(U.patient)+': '+f(v('cf-name'),55)+'</td><td>'+e(U.age)+' / '+e(U.sex)+': '+f([v('cf-age'),v('cf-sex')].filter(Boolean).join(' / '),18)+'</td><td>'+e(U.pid)+': '+f(v('cf-id'),20)+'</td></tr>'+
'<tr><td>'+e(U.eye)+': '+f(v('cf-eye')==U.eyes[3]?'':v('cf-eye'),25)+'</td><td>'+e(U.date)+': '+f(v('cf-date'),20)+'</td><td>'+e(U.doctor)+': '+f(v('cf-doc'),30)+'</td></tr>'+
'<tr><td colspan="3">'+e(U.diag_l)+': '+f(v('cf-diag'),120)+'</td></tr></table>'+
'<h4>'+e(U.h_about)+'</h4><p>'+e(p.what)+'</p><p><b>'+e(U.h_an)+':</b> '+e(U.an[p.an])+'</p>'+
'<h4>'+e(U.h_aim)+'</h4><p>'+e(p.aim)+'</p>'+
'<h4>'+e(U.h_risks)+'</h4><p class="cf-note">'+e(U.risks_note)+'</p><ul class="cf-cols">'+p.risks.map(function(r){return'<li>'+e(r)+'</li>'}).join('')+'</ul>'+
'<h4>'+e(U.h_alt)+'</h4><p>'+e(p.alt)+'</p>'+
'<h4>'+e(U.h_indiv)+'</h4>'+(ind?'<p>'+e(ind)+'</p>':'<div class="cf-blank"></div><div class="cf-blank"></div>')+
'<h4>'+e(U.h_decl)+'</h4><ol>'+U.decl.map(function(r){return'<li>'+e(r)+'</li>'}).join('')+'</ol>'+
'<div class="cf-sig"><div>'+e(U.sig_pat)+'<div class="ln"></div>'+e(U.sig_name)+'<div class="ln"></div>'+e(U.date)+' / '+e(U.time)+':</div>'+
'<div>'+e(U.sig_wit)+'<div class="ln"></div><div class="ln"></div>'+e(U.date)+' / '+e(U.time)+':</div>'+
'<div><b>'+e(U.sig_doc_h)+'</b>: '+e(U.sig_doc)+'<br>'+e(U.doctor)+': '+(v('cf-doc')?'<b>'+e(v('cf-doc'))+'</b>':'')+'<div class="ln"></div>'+e(U.sig_doc_sign)+', '+e(U.date)+' / '+e(U.time)+'</div></div></div>';
$('cf-sheet').innerHTML=s;if(p.id&&history.replaceState)history.replaceState(null,'','#'+p.id)}
['cf-proc','cf-name','cf-age','cf-sex','cf-id','cf-eye','cf-date','cf-doc','cf-diag','cf-ind'].forEach(function(i){$(i).addEventListener('input',render);$(i).addEventListener('change',render)});
$('cf-print-btn').addEventListener('click',function(){render();var c=$('cf-print');c.innerHTML='<div class="cf-sheet">'+$('cf-sheet').innerHTML+'</div>';window.print()});
$('cf-clear').addEventListener('click',function(){['cf-name','cf-age','cf-id','cf-diag','cf-ind'].forEach(function(i){$(i).value=''});$('cf-sex').value='';render()});
render()})();</script>'''
def body(l, UI, P):
    links = ' '.join((f'<b>{LANGNAME[k]}</b>' if k == l else f'<a href="{FILES[k]}" hreflang="{k}" lang="{k}">{LANGNAME[k]}</a>') for k in FILES)
    L = {'en': ('Language', 'Use this page to print a consent for the patient to read and sign. The doctor explains it and adds anything specific to the patient.'),
         'gu': ('ભાષા', 'દર્દી વાંચીને સહી કરે તે માટે આ પાનાથી સંમતિપત્ર છાપો. ડૉક્ટર તે સમજાવે છે અને દર્દીને લાગુ પડતી ખાસ વાત ઉમેરે છે.'),
         'hi': ('भाषा', 'मरीज़ पढ़कर हस्ताक्षर करे, इसके लिए इस पेज से सहमति पत्र प्रिंट करें। डॉक्टर इसे समझाते हैं और मरीज़ पर लागू ख़ास बात जोड़ते हैं।')}[l]
    e = lambda s: html.escape(s)
    ctl = (f'<div class="cf-ctl no-print">'
      f'<div class="cf-wide"><label for="cf-proc">{e(UI["choose"])}</label><select id="cf-proc"></select></div>'
      f'<div><label for="cf-name">{e(UI["patient"])}</label><input id="cf-name" autocomplete="off"></div>'
      f'<div><label for="cf-age">{e(UI["age"])}</label><input id="cf-age" inputmode="numeric" autocomplete="off"></div>'
      f'<div><label for="cf-sex">{e(UI["sex"])}</label><select id="cf-sex"></select></div>'
      f'<div><label for="cf-id">{e(UI["pid"])}</label><input id="cf-id" autocomplete="off"></div>'
      f'<div><label for="cf-eye">{e(UI["eye"])}</label><select id="cf-eye"></select></div>'
      f'<div><label for="cf-date">{e(UI["date"])}</label><input id="cf-date" autocomplete="off"></div>'
      f'<div><label for="cf-doc">{e(UI["doctor"])}</label><input id="cf-doc" list="cf-docs" autocomplete="off"><datalist id="cf-docs"><option value="Dr. Dhaval Patel"></option></datalist></div>'
      f'<div><label for="cf-diag">{e(UI["diag"])}</label><input id="cf-diag" autocomplete="off"></div>'
      f'<div class="cf-wide"><label for="cf-ind">{e(UI["indiv"])}</label><textarea id="cf-ind" rows="2"></textarea></div>'
      f'</div>')
    data = json.dumps({'ui': UI, 'p': P}, ensure_ascii=False).replace('</', '<\\/')
    return (CSS + f'\n<p class="cf-lang no-print">{L[0]}: {links}</p>\n<p class="lead no-print">{e(L[1])}</p>\n' + ctl +
            f'<div class="cf-btns no-print"><button type="button" id="cf-print-btn" class="dr-print"><span class="fa fa-print"></span> {e(UI["print"])}</button> <button type="button" id="cf-clear" class="btn btn-light">{e(UI["clear"])}</button></div>\n'
            f'<p class="cf-src no-print">{e(UI["note_screen"])}</p>\n<div class="cf-wrap"><div class="cf-sheet" id="cf-sheet" aria-live="polite"></div></div>\n'
            f'<p class="cf-src no-print mt-3">{e(UI["source"])}</p>\n'
            f'<script type="application/json" id="cf-data">{data}</script>\n' + JS + '\n')
def build(l):
    UI, P = load(l); M = META[l]; old = TPL[l]; f = FILES[l]
    t = open(old, encoding='utf-8').read()
    t = re.sub(r'<title>.*?</title>', f'<title>{html.escape(M["title"], quote=False)}</title>', t, count=1, flags=re.S)
    d = html.escape(M['desc'])
    for k in ['name="description"', 'property="og:description"', 'name="twitter:description"']:
        t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + d + m.group(2), t, count=1)
    tt = html.escape(M['title'].replace(' | Sadbhaav', ''))
    for k in ['property="og:title"', 'name="twitter:title"']:
        t = re.sub(r'(<meta ' + k + r' content=")[^"]*(")', lambda m: m.group(1) + tt + m.group(2), t, count=1)
    t = re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*(")', lambda m: m.group(1) + B + 'images/patient-leaflets.jpg' + m.group(2), t)
    t = t.replace(B + old, B + f)
    t = re.sub(r'<script type="application/ld\+json">\s*\{\s*"@context": "https://schema.org",\s*"@type": "FAQPage".*?</script>\s*', '', t, count=1, flags=re.S)
    t = re.sub(r'("position": 4,\s*"name": ")[^"]*(")', lambda m: m.group(1) + M['short'] + m.group(2), t, count=1)
    t = re.sub(r'(<link rel="alternate" hreflang="[a-z]+" href="[^"]*">\s*)+', '', t, count=1)
    alt = ''.join(f'<link rel="alternate" hreflang="{k}" href="{B}{v}">\n' for k, v in FILES.items())
    t = t.replace('</head>', alt + '</head>', 1)
    t = re.sub(r'<h1 class="mb-0 bread">.*?</h1>', f'<h1 class="mb-0 bread">{M["h1"]}</h1>', t, count=1, flags=re.S)
    t = re.sub(r'<h2 class="mb-0 bread h3">.*?</h2>', f'<h2 class="mb-0 bread h3">{M["h2"]}</h2>', t, count=1, flags=re.S)
    a = t.index('<div class="col-lg-10 ftco-animate">'); a = t.index('\n', a) + 1
    b = t.index('<div class="intl-contact', a)
    t = t[:a] + body(l, UI, P) + t[b:]
    t = t.replace('</body>', '<div id="cf-print"></div>\n</body>', 1) if 'id="cf-print"' not in t else t
    left = t.replace('href="' + old + '"', '')
    assert old not in left, (f, 'old filename left', left[left.index(old)-200:left.index(old)+50])
    open(f, 'w', encoding='utf-8').write(t); print('built', f, len(P))
for l in FILES: build(l)
