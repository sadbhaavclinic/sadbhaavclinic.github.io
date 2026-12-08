"""Build cashless-insurance-forms-india.html: every insurer's and TPA's cashless
pre-authorisation and claim form, for eye doctors and hospital insurance desks in India.

Data: _dev/work/cashless/links.txt (key|name|type|preauth|claim|page). Official links first.
Where no official link was found, the row points at a hosted copy in images/cashless/
<key>-preauth.pdf or <key>-claim.pdf IF that file exists; otherwise at the IRDAI
standard form. Re-run after adding PDFs to images/cashless/. Idempotent.
Usage: python3 -I _dev/tools/build_cashless.py <site>"""
import os, re, sys, html, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cashless_extra as X
SITE = sys.argv[1] if len(sys.argv) > 1 else '.'; os.chdir(SITE)
OUT = 'cashless-help-desk-insurance-forms-india.html'
TPL = 'starting-private-eye-practice-india.html'
TITLE = 'Cashless Pre-authorisation and Claim Forms in India: Every Insurer and TPA in One Place'
SHORT = 'Cashless and Claim Forms'
DESC = ('Cashless pre-authorisation and reimbursement claim forms for every health insurer and TPA in India, '
        'linked to the official sources, with the IRDAI standard forms, the 1-hour and 3-hour rules and a checklist for eye surgery claims.')
E = lambda s: html.escape(s, quote=True)
IRDAI_PREAUTH = ('https://irdai.gov.in/documents/37343/365525/Modification+of+existing+format+for+%E2%80%9CRequest+for+Cashless+Hospitalization+f.pdf/'
                 '4006c458-334a-b89b-b793-b822c93f4458?version=1.0&t=1631531182821&download=true')
IRDAI_MC = 'https://irdai.gov.in/document-detail?documentId=391576'
IRDAI_ANNEX = ('https://irdai.gov.in/documents/37343/991022/%E0%A4%B8%E0%A5%8D%E0%A4%B5%E0%A4%BE%E0%A4%B8%E0%A5%8D%E0%A4%A5%E0%A5%8D%E0%A4%AF+%E0%A4%AC%E0%A5%80%E0%A4%AE%E0%A4%BE+'
               '%E0%A4%B5%E0%A5%8D%E0%A4%AF%E0%A4%B5%E0%A4%B8%E0%A4%BE%E0%A4%AF+%E0%A4%AA%E0%A4%B0+%E0%A4%AE%E0%A4%BE%E0%A4%B8%E0%A5%8D%E0%A4%9F%E0%A4%B0+%E0%A4%AA%E0%A4%B0%E0%A4%BF%E0%A4%AA%E0%A4%A4%E0%A5%8D%E0%A4%B0+'
               '29052024+%E0%A4%95%E0%A4%BE+%E0%A4%85%E0%A4%A8%E0%A5%81%E0%A4%AC%E0%A4%82%E0%A4%A7+_+Annexure+to+Master+circualr+on+Health+Insurance+Business+29052024.pdf/'
               'e65501d8-2731-6f5c-aaed-658f961289e1?version=2.0&t=1717051485494')

TITLE = 'Cashless Help Desk for Eye Hospitals in India: Forms, Emails and Helplines of Every Insurer and TPA'
SHORT = 'Cashless Help Desk'
DESC = ('A free cashless tool for eye hospitals in India: pre-authorisation and claim forms, cashless emails and helplines of 43 insurers and TPAs '
        'from their official websites, pre-auth, discharge and enhancement email builders, query replies, package rates, day care rules, grievance steps and a printable claim file cover sheet.')

def load(fn, n):
    d = {}
    for ln in open(fn, encoding='utf-8'):
        ln = ln.rstrip('\n')
        if ln and not ln.startswith('#'):
            p = (ln.split('|') + [''] * n)[:n]; d.setdefault(p[0], p)
    return d
L = load('_dev/work/cashless/links.txt', 6); C = load('_dev/work/cashless/contacts.txt', 4); H = load('_dev/work/cashless/hardcopy.txt', 5)
rows = []
for k, (_, name, typ, pre, clm, page) in L.items():
    c = C.get(k, ['', '', '', ''])
    rows.append(dict(k=k, name=name, typ=typ, pre=[u.strip() for u in pre.split(';') if u.strip()],
                     clm=[u.strip() for u in clm.split(';') if u.strip()], page=page.strip(),
                     email=c[1].strip(), phone=c[2].strip(), src=c[3].strip()))
rows.sort(key=lambda r: r['name'].lower().replace('the ', '', 1))
def ext(u, t, cls=''):
    return f'<a{" class=" + chr(34) + cls + chr(34) if cls else ""} href="{E(u)}" target="_blank" rel="noopener">{t}</a>'
need = []
KRB = 'https://krbusinesssolutions.in/admin/upload_doc/'
from urllib.parse import quote
KR = {}
for ln in open('_dev/work/cashless/kr.txt', encoding='utf-8'):
    kind, k, fn = ln.rstrip('\n').split('|'); KR[(k, kind)] = KRB + quote(fn)
HOSTF = '_dev/work/cashless/hosted.txt'
HOSTED = set(l.strip() for l in open(HOSTF, encoding='utf-8')) if os.path.exists(HOSTF) else set()
MANIFEST = [dict(file='irdai-standard-preauth.pdf', sources=[IRDAI_PREAUTH], what='IRDAI standard cashless request form')]
def is_local(fn): return fn in HOSTED or os.path.exists('images/cashless/' + fn)
def forms(r, kind):
    urls = r['pre'] if kind == 'preauth' else r['clm']
    lab = 'Pre-auth form' if kind == 'preauth' else 'Claim form'
    out = []
    if r['typ'] == 'psu' and kind == 'preauth' and not urls:
        fn = 'irdai-standard-preauth.pdf'
        if is_local(fn): return [f'<a class="cf-btn" href="images/cashless/{fn}" download>{lab}: IRDAI standard <small>PDF</small></a>'
                                 f'<a class="cf-latest" href="{E(IRDAI_PREAUTH)}" target="_blank" rel="noopener">latest</a>']
        return [ext(IRDAI_PREAUTH, f'{lab}: IRDAI standard <small>PDF</small>', 'cf-btn cf-btn-std')]
    parts = urls if urls else [None]
    for i, u in enumerate(parts):
        suf = '' if len(parts) == 1 else f'-{chr(97 + i)}'
        fn = f'{r["k"]}-{kind}{suf}.pdf'
        src = [x for x in [u, KR.get((r['k'], kind)) if i == 0 else None] if x]
        partlab = lab if len(parts) == 1 else f'{lab} Part {chr(65 + i)}'
        if src: MANIFEST.append(dict(file=fn, sources=src, what=f'{r["name"]}: {partlab}'))
        if is_local(fn):
            latest = u or r['page']
            out.append(f'<a class="cf-btn" href="images/cashless/{fn}" download>{partlab} <small>PDF</small></a>' +
                       (f'<a class="cf-latest" href="{E(latest)}" target="_blank" rel="noopener" aria-label="Latest {E(partlab.lower())} from {E(r["name"])}">latest</a>' if latest else ''))
        elif u:
            out.append(ext(u, f'{partlab} <small>PDF</small>', 'cf-btn'))
        elif not r['page'] and not src and kind == 'claim' and r['typ'] == 'tpa':
            out.append('<span class="cf-muted" style="align-self:center">Claim: use the insurer\'s claim form</span>')
        elif not r['page']:
            if not src: need.append((fn, r['name'], partlab))
            out.append(ext(IRDAI_PREAUTH if kind == 'preauth' else IRDAI_ANNEX, f'{lab}: IRDAI standard <small>PDF</small>', 'cf-btn cf-btn-std'))
    return out
TYP = {'ins': 'Private insurer', 'psu': 'Public sector insurer', 'tpa': 'TPA'}
EMAILS = {}
cards = []
for r in rows:
    btns = forms(r, 'preauth') + forms(r, 'claim')
    if r['page']: btns.append(ext(r['page'], 'All forms (official page)', 'cf-btn cf-btn-o'))
    em = r['email']; addr = re.match(r'[\w.+-]+@[\w.-]+', em)
    lines = []
    if addr:
        a = addr.group(0); note = em[len(a):].strip()
        EMAILS[r['k']] = a
        lines.append(f'<div class="cf-line"><span class="cf-l">Email</span> <a href="mailto:{a}">{a}</a> {E(note)} '
                     f'<button type="button" class="cf-copy" data-c="{a}" aria-label="Copy email address of {E(r["name"])}">Copy</button></div>')
    if r['phone'] and not re.search(r'\d', r['phone']):
        lines.append(f'<div class="cf-line cf-muted">{E(r["phone"])}</div>')
    elif r['phone']:
        ph = E(r['phone'])
        ph = re.sub(r'(\+?\d[\d ]{7,}\d)', lambda m: f'<a href="tel:{m.group(1).replace(" ", "")}">{m.group(1)}</a>', ph)
        lines.append(f'<div class="cf-line"><span class="cf-l">Helpline</span> {ph}</div>')
    if not lines:
        lines.append('<div class="cf-line cf-muted">No cashless email or helpline was found on the official site. Use the number on the patient\'s card, or the TPA named on it.</div>')
    if r['typ'] == 'psu':
        lines.append('<div class="cf-line cf-muted">Cashless for public sector insurers is usually handled by the TPA printed on the patient\'s card.</div>')
    h = H.get(r['k'])
    if h:
        lab = {'no': '<span class="cf-hc cf-hc-no">Soft copy accepted</span>', 'originals': '<span class="cf-hc cf-hc-yes">Originals asked</span>'}[h[1]]
        lines.append(f'<div class="cf-line"><span class="cf-l">Hard copy</span> {lab} {E(h[2])}' + (f'<br><span class="cf-muted">{E(h[3])}</span>' if h[3] else '') +
                     f' <span class="cf-src">({ext(h[4], "source")})</span></div>')
    else:
        lines.append('<div class="cf-line"><span class="cf-l">Hard copy</span> <span class="cf-hc">Not confirmed</span> <span class="cf-muted">The official site does not say; check with the company or TPA.</span></div>')
    if r['src']: lines.append(f'<div class="cf-src">Contact source: {ext(r["src"], "official page")}</div>')
    cards.append(f'<div class="cf-card" data-t="{r["typ"]}" id="cf-{r["k"]}"><p class="cf-name"><strong>{E(r["name"])}</strong> <span class="cf-type">{TYP[r["typ"]]}</span></p>'
                 f'<div class="cf-btns">{"".join(btns)}</div>{"".join(lines)}</div>')
n_ins = sum(r['typ'] != 'tpa' for r in rows); n_tpa = sum(r['typ'] == 'tpa' for r in rows)
opts = ''.join(f'<option value="{r["k"]}">{E(r["name"])}</option>' for r in rows)

DOCS_PRE = ['E-card or policy copy', 'Photo ID of the patient', 'KYC (CKYC number, PAN, or Form 60)', 'Signed pre-authorisation form (Part C)',
            'Consultation note with visual acuity and slit-lamp findings', 'Biometry printout (optical or A-scan) with IOL power',
            'Estimate with break-up (surgeon, OT, IOL, medicines)', 'OCT report (for intravitreal injections)']
DOCS_DIS = ['Final bill with break-up', 'Discharge summary', 'Operation note', 'IOL invoice and sticker', 'Investigation reports', 'Pharmacy bills']
def cb(lst, grp):
    return ''.join(f'<li><label><input type="checkbox" class="cf-doc" data-g="{grp}" value="{E(x)}"> {E(x)}</label></li>' for x in lst)

CSS = '''<style id="cf-css">
.cf-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 8px}
.cf-tools input{flex:1 1 220px;border:1px solid #9FB3C8;border-radius:8px;padding:8px 12px;font-size:15px}
.cf-f{border:1px solid #1D4E89;background:#fff;color:#1D4E89;border-radius:16px;padding:5px 12px;font-size:13.5px;cursor:pointer}
.cf-f[aria-pressed=true]{background:#1D4E89;color:#fff}
.cf-count{font-size:13px;color:#5f6b7a;margin:0 0 8px}
.cf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px;margin-bottom:10px}
.cf-card{border:1px solid #D5E3F3;border-radius:10px;padding:12px 14px;background:#fff;font-size:14px;min-width:0}
.cf-card:target{outline:3px solid #f0a020}
.cf-name{margin:0 0 6px;line-height:1.3}.cf-type{display:inline-block;font-size:11.5px;color:#1D4E89;background:#EEF4FB;border-radius:10px;padding:1px 8px;margin-left:2px}
.cf-btns{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px}
.cf-btn{display:inline-block;border:1px solid #1D4E89;border-radius:6px;padding:3px 9px;font-size:13px;text-decoration:none!important;color:#1D4E89!important;background:#F4F8FC}
.cf-latest{font-size:11.5px;margin:0 6px 0 -2px;align-self:center;color:#5f6b7a!important}
.cf-btn:hover{background:#1D4E89;color:#fff!important}.cf-btn-o{background:#fff}.cf-btn-std{border-style:dashed}
.cf-line{margin:3px 0;overflow-wrap:anywhere}.cf-l{display:inline-block;min-width:62px;font-size:12px;font-weight:700;color:#5f6b7a;text-transform:uppercase}
.cf-copy{border:1px solid #9FB3C8;background:#fff;border-radius:5px;font-size:12px;padding:1px 7px;cursor:pointer;margin-left:4px}
.cf-hc{display:inline-block;font-size:12px;font-weight:700;border-radius:10px;padding:1px 8px;background:#EEF1F4;color:#4a5a6a}.cf-hc-no{background:#E6F4EA;color:#1b6b34}.cf-hc-yes{background:#FDF0E3;color:#9a4d00}
.cf-muted{font-size:12.5px;color:#5f6b7a}.cf-src{font-size:11.5px;color:#5f6b7a;margin-top:6px}
.cf-std{background:#F4F8FC;border:1px solid #D5E3F3;border-radius:8px;padding:12px 16px;margin:10px 0 18px}.cf-std ul{margin:6px 0 4px;padding-left:20px}
.cf-mk{border:1px solid #D5E3F3;border-radius:10px;padding:14px;background:#FAFCFE}
.cf-mk .cf-row{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px 12px}
.cf-mk label{display:block;font-size:13px;font-weight:600;color:#33475b;margin:0}
.cf-mk input[type=text],.cf-mk select,.cf-mk textarea{width:100%;border:1px solid #9FB3C8;border-radius:6px;padding:6px 8px;font-size:14px;font-weight:400;margin-top:2px}
.cf-mk textarea{min-height:190px;font-family:inherit}
.cf-docs{columns:2 260px;list-style:none;padding:0;margin:6px 0}.cf-docs li{break-inside:avoid;margin:2px 0;font-size:14px}.cf-docs label{font-weight:400!important}
.cf-act{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}
.cf-act button,.cf-act a{border:1px solid #1D4E89;background:#1D4E89;color:#fff!important;border-radius:6px;padding:6px 12px;font-size:14px;cursor:pointer;text-decoration:none!important}
.cf-act .cf-sec{background:#fff;color:#1D4E89!important}
.cf-ok{font-size:13px;color:#1b7a3a;min-height:18px}
'''+X.CSS+'''@media print{.cf-tools,.cf-mk .cf-act,.cf-copy{display:none}}
</style>'''

JS = '''<script>
(function(){
var EM=''' + json.dumps(EMAILS) + ''';window.CF_EM=EM;
function $(i){return document.getElementById(i)}
function copy(t,b){var done=function(){var o=b.textContent;b.textContent='Copied';setTimeout(function(){b.textContent=o},1400)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,function(){fb(t);done()})}else{fb(t);done()}}
function fb(t){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}
document.addEventListener('click',function(e){var b=e.target.closest('.cf-copy');if(b)copy(b.getAttribute('data-c'),b)});
var q=$('cf-q'),fs=document.querySelectorAll('.cf-f'),cs=document.querySelectorAll('.cf-card'),n=$('cf-n'),t='all';
function go(){var s=(q.value||'').toLowerCase().trim(),k=0;cs.forEach(function(c){var ty=c.getAttribute('data-t');var ok=(t==='all'||ty===t||(t==='ins'&&ty==='psu'))&&(!s||c.textContent.toLowerCase().indexOf(s)>=0);c.style.display=ok?'':'none';if(ok)k++});n.textContent=k+' of '+cs.length+' shown'}
q.addEventListener('input',go);fs.forEach(function(b){b.addEventListener('click',function(){t=b.getAttribute('data-t');fs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});go()})});go();
/* cashless email builder: runs only in this browser; nothing is stored or sent */
var F=['ins','pt','agesex','pol','tpaid','diag','proc','doa','est','hosp','rohini','dr'];
function v(i){var e=$('cf-'+i);return e?(e.value||'').trim():''}
function build(){var sel=$('cf-ins'),nm=sel.options[sel.selectedIndex]?sel.options[sel.selectedIndex].text:'';
 var subj='Cashless request: '+(v('pt')||'[patient name]')+' | Policy/card '+(v('pol')||'[number]')+' | '+(v('proc')||'[procedure]')+' | '+(v('hosp')||'[hospital]');
 var docs={pre:[],dis:[]};document.querySelectorAll('.cf-doc').forEach(function(c){if(c.checked)docs[c.getAttribute('data-g')].push(c.value)});
 var L=['Dear Sir/Madam,','','Please find attached the cashless (pre-authorisation) request for the patient below.','',
 'Insurer / TPA: '+nm,'Patient: '+(v('pt')||'[name]')+(v('agesex')?' ('+v('agesex')+')':''),'Policy / card number: '+(v('pol')||'[number]')+(v('tpaid')?'   TPA ID: '+v('tpaid'):''),
 'Diagnosis: '+(v('diag')||'[diagnosis]'),'Planned procedure: '+(v('proc')||'[procedure]'),'Date of admission: '+(v('doa')||'[date]'),'Estimated cost: Rs '+(v('est')||'[amount]'),
 'Treating doctor: '+(v('dr')||'[name]'),'Hospital: '+(v('hosp')||'[name]')+(v('rohini')?' (ROHINI ID '+v('rohini')+')':''),''];
 if(docs.pre.length){L.push('Documents attached:');docs.pre.forEach(function(d,i){L.push((i+1)+'. '+d)});L.push('')}
 if(docs.dis.length){L.push('Discharge documents attached:');docs.dis.forEach(function(d,i){L.push((i+1)+'. '+d)});L.push('')}
 L.push('Kindly approve the cashless request at the earliest. Please contact us for any query.','','Regards,',(v('hosp')||'[hospital]')+' insurance desk');
 $('cf-subj').value=subj;$('cf-body').value=L.join('\\n');var to=EM[sel.value]||'';$('cf-to').value=to;
 $('cf-mail').href='mailto:'+encodeURIComponent(to).replace(/%40/g,'@')+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(L.join('\\n'));
 $('cf-tonote').textContent=to?'':'No cashless email is published for this company: use its portal or the address your hospital agreement gives.'}
F.forEach(function(i){var e=$('cf-'+i);if(e){e.addEventListener('input',build);e.addEventListener('change',build)}});
document.querySelectorAll('.cf-doc').forEach(function(c){c.addEventListener('change',build)});
['subj','body','to'].forEach(function(i){var b=$('cf-c-'+i);if(b)b.addEventListener('click',function(){copy($('cf-'+i).value,b)})});
$('cf-clear').addEventListener('click',function(){F.forEach(function(i){var e=$('cf-'+i);if(e&&e.tagName!=='SELECT')e.value=''});document.querySelectorAll('.cf-doc').forEach(function(c){c.checked=false});build()});
build();
})();
</script>'''

BODY = f'''<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>
<li>Find any of {n_ins} insurers and {n_tpa} TPAs below: its pre-authorisation and claim forms, cashless email and helpline, each taken from the company's own website.</li>
<li>Build the <a href="#builder">pre-auth email</a> and the <a href="#discharge">discharge or enhancement email</a> in one go, copy <a href="#queries">ready replies to common queries</a>, and print a <a href="#cover">cover sheet</a> for each claim file.</li>
<li>Know what to expect: <a href="#rates">package rates</a>, <a href="#daycare">day care rules and deductions</a>, and <a href="#grievance">what to do when a claim is delayed or denied</a>.</li>
<li>Under the <a href="{IRDAI_MC}" target="_blank" rel="noopener">IRDAI Master Circular on Health Insurance Business (29 May 2024)</a>, the insurer must decide a cashless request within <strong>1 hour</strong> and give final discharge authorisation within <strong>3 hours</strong>.</li>
<li>Every insurer and TPA accepts the <strong>IRDAI standard cashless request form</strong>. Insurer versions are the same form with their logo.</li>
<li>For cataract claims, most queries are about the biometry printout, the IOL invoice and sticker, the cost break-up and the policy's cataract sub-limit.</li>
</ul></div>

<p>A free help desk for eye surgeons, hospital insurance desks and front-office staff in India. Patients looking for cashless treatment at Sadbhaav should see <a href="cashless-facilities.html">cashless facilities</a>.</p>

{X.NAV}
<h2 class="grad-section" id="companies">Find an insurer or TPA</h2>
<div class="cf-tools" role="search"><input id="cf-q" type="search" placeholder="Type a name, e.g. Star, Niva, Medi Assist" aria-label="Search insurer or TPA">
<button type="button" class="cf-f" data-t="all" aria-pressed="true">All</button><button type="button" class="cf-f" data-t="ins" aria-pressed="false">Insurers</button><button type="button" class="cf-f" data-t="tpa" aria-pressed="false">TPAs</button></div>
<p class="cf-count" id="cf-n" aria-live="polite"></p>
<div class="cf-grid">
{chr(10).join(cards)}
</div>
<p style="font-size:13px;color:#5f6b7a">Forms and contacts were taken from each company's website in December 2026 and change often. A dashed button is the IRDAI standard form, used where the company does not publish its own. The "Email" shown is the address the company publishes for cashless or health claims, or its general support address where it publishes no cashless one. Many insurers now take cashless requests through their provider portal: use the portal if your hospital has a login. Renamed companies: Bajaj Allianz is now Bajaj General, Future Generali is Generali Central, Reliance General is IndusInd General, Kotak General is Zurich Kotak, Edelweiss General is Zuno, Magma HDI is Magma General, Safeway TPA is Health Assist and East West Assist is Volo Health.</p>

<p style="font-size:13px;color:#5f6b7a"><strong>Hard copy:</strong> whether the company asks for original paper documents (mainly for reimbursement claims) or accepts scanned uploads or email, as stated on its own website. For most companies the website does not say, so it is marked "Not confirmed": ask the company or TPA, or check your hospital agreement, before couriering anything. Under cashless, most insurers and TPAs now take the final bill and discharge papers through their provider portal.</p>

<h2 class="grad-section" id="builder">Cashless email builder</h2>
<p>Fill in what you have; the subject and email update as you type. Tick the documents you are attaching. Nothing you type is stored or sent anywhere: it stays in this browser tab.</p>
<div class="cf-mk">
<div class="cf-row">
<label>Insurer or TPA<select id="cf-ins">{opts}</select></label>
<label>Patient name<input type="text" id="cf-pt" autocomplete="off"></label>
<label>Age / sex<input type="text" id="cf-agesex" placeholder="68 / F" autocomplete="off"></label>
<label>Policy or card number<input type="text" id="cf-pol" autocomplete="off"></label>
<label>TPA ID (if any)<input type="text" id="cf-tpaid" autocomplete="off"></label>
<label>Diagnosis<input type="text" id="cf-diag" value="Senile cataract, right eye (H25.1)"></label>
<label>Planned procedure<input type="text" id="cf-proc" value="Phacoemulsification with foldable IOL, right eye"></label>
<label>Date of admission<input type="text" id="cf-doa" placeholder="DD/MM/YYYY" autocomplete="off"></label>
<label>Estimated cost (Rs)<input type="text" id="cf-est" inputmode="numeric" autocomplete="off"></label>
<label>Treating doctor<input type="text" id="cf-dr" autocomplete="off"></label>
<label>Hospital<input type="text" id="cf-hosp" autocomplete="off"></label>
<label>ROHINI ID<input type="text" id="cf-rohini" autocomplete="off"></label>
</div>
<p style="margin:12px 0 0;font-weight:700;font-size:14px">With the pre-authorisation</p><ul class="cf-docs">{cb(DOCS_PRE, 'pre')}</ul>
<p style="margin:8px 0 0;font-weight:700;font-size:14px">At discharge (final authorisation)</p><ul class="cf-docs">{cb(DOCS_DIS, 'dis')}</ul>
<div class="cf-row" style="margin-top:8px"><label>To<input type="text" id="cf-to" readonly></label></div>
<p class="cf-muted" id="cf-tonote"></p>
<label>Subject<input type="text" id="cf-subj" readonly></label>
<label style="margin-top:8px">Email<textarea id="cf-body" readonly></textarea></label>
<div class="cf-act"><button type="button" id="cf-c-subj">Copy subject</button><button type="button" id="cf-c-body">Copy email</button><button type="button" id="cf-c-to" class="cf-sec">Copy address</button><a id="cf-mail" class="cf-sec" href="#">Open in email app</a><button type="button" id="cf-clear" class="cf-sec">Clear</button></div>
</div>

{X.discharge(opts)}

{X.queries()}

{X.rates()}

{X.daycare()}

{X.grievance()}

<h2 class="grad-section" id="standard">The IRDAI standard forms and rules</h2>
<div class="cf-std"><ul>
<li>{ext(IRDAI_PREAUTH, "IRDAI standard cashless request (pre-authorisation) form")}: the common format for all insurers and TPAs. PDF on irdai.gov.in.</li>
<li>{ext(IRDAI_ANNEX, "Annexures to the IRDAI Master Circular, 29 May 2024")}: the standard claim form (Part A by the insured, Part B by the hospital), the list of non-payable items and the customer information sheet. PDF on irdai.gov.in.</li>
<li>{ext(IRDAI_MC, "IRDAI Master Circular on Health Insurance Business, 29 May 2024")}: cashless within 1 hour, discharge authorisation within 3 hours, and claim settlement rules.</li>
</ul></div>

<h2 class="grad-section" id="eye">Cataract and eye surgery: avoiding queries and deductions</h2>
<div class="table-responsive"><table class="table table-bordered table-sm grad-table">
<thead><tr><th scope="col">Send</th><th scope="col">Why it matters</th></tr></thead><tbody>
<tr><td>Consultation note: complaints, best-corrected visual acuity, slit-lamp findings, cataract grade, fundus view, diagnosis with ICD code, planned surgery and eye</td><td>Shows the surgery is needed. Write the visual acuity and the effect on daily life.</td></tr>
<tr><td>Biometry printout (optical or A-scan), keratometry and the IOL power chosen</td><td>Asked for in almost every cataract claim. See <a href="biometry-checklist.html">biometry check before surgery</a>.</td></tr>
<tr><td>Estimate with break-up: surgeon, OT, IOL type and brand, consumables, medicines, investigations</td><td>The insurer compares it with its package rate and any cataract sub-limit.</td></tr>
<tr><td>For anti-VEGF injections: OCT report, the drug, dose and number of injections planned</td><td>Usually covered as day care; the drug is the largest cost.</td></tr>
</tbody></table></div>
<div class="me-traps"><p><strong>Common deductions</strong></p><ul>
<li><strong>Cataract sub-limit:</strong> many policies cap cataract per eye. Tell the patient the likely amount they will pay before surgery, especially with a premium IOL.</li>
<li><strong>Non-payable items:</strong> some consumables are not payable under the IRDAI list. Bill them separately and tell the patient in advance.</li>
<li><strong>Waiting periods:</strong> cataract often has a waiting period in the first years of a policy. Check the policy start date.</li>
<li><strong>Name or age mismatch</strong> between policy, ID and hospital records: correct it before sending.</li>
<li><strong>Reimbursement:</strong> the patient sends Part A and the hospital fills in Part B, with original bills, usually within 30 days of discharge (check the policy).</li>
</ul></div>
{X.cover()}

{X.lighter()}

<p>Related: <a href="cashless-facilities.html">Cashless facilities at Sadbhaav (for patients)</a>, <a href="starting-private-eye-practice-india.html">Starting a private eye practice</a>, <a href="starting-eye-clinic-india-registrations-licences.html">Registrations and licences</a>, <a href="biometry-checklist.html">Biometry check before cataract surgery</a>.</p>
<div class="s3-add">
<h3 class="mt-4" style="color: var(--brand-accent);">Key sources</h3>
<ul style="font-size:14px;">
<li>IRDAI. Master Circular on Health Insurance Business, 29 May 2024, and its annexures</li>
<li>IRDAI. Modification of the existing format for "Request for cashless hospitalisation for health insurance policy"</li>
<li>Websites of each insurer and TPA, linked on each card (checked December 2026)</li>
</ul>
</div><!--/s3-add-->
'''
t = open(TPL, encoding='utf-8').read()
old_title = re.search(r'<title>(.*?) \| RPC Rounds</title>', t).group(1)
old_short = 'Starting a Private Eye Practice'
old_desc = re.search(r'<meta name="description" content="([^"]*)"', t).group(1)
t = t.replace(old_title, TITLE).replace(old_desc, DESC).replace(TPL, OUT)
t = t.replace(f'"name": "{old_short}"', f'"name": "{SHORT}"')
t = re.sub(r'"datePublished": "[^"]*"', '"datePublished": "2026-12-07"', t)
t = re.sub(r'"dateModified": "[^"]*"', '"dateModified": "2026-12-07"', t)
t = re.sub(r'(<span class="mr-2"><a href="misc.html">.*?</span>)<span>[^<]*</span>', lambda m: m.group(1) + f'<span>{SHORT}</span>', t, count=1, flags=re.S)
a = t.index('<span id="grad-start"></span>') + len('<span id="grad-start"></span>')
b = t.index('<div class="cite-box')
t = t[:a] + '\n' + BODY + t[b:]
t = re.sub(r'Last updated: [A-Za-z]+ \d{4}', 'Last updated: December 2026', t, count=1)
t = re.sub(r'<p class="rpc-aud" data-aud="O">.*?</p>',
           '<p class="rpc-aud" data-aud="OA">For: <a href="for-practising-ophthalmologists.html">Practising ophthalmologists</a> · '
           '<a href="allied-eye-care.html">Allied eye-care staff</a> (insurance desk and front office)</p>', t, count=1)
t = re.sub(r'(<p class="cite-text"[^>]*>)Patel D\. .*?\. RPC Rounds', lambda m: m.group(1) + f'Patel D. {TITLE}. RPC Rounds', t, count=1)
t = re.sub(r'Updated [A-Za-z]+ \d{4}\. Available at', 'Updated December 2026. Available at', t, count=1)
t = t.replace('</head>', CSS + '\n</head>', 1)
t = t.replace('</body>', JS + '\n' + X.JS + '\n</body>', 1)
old = open(OUT, encoding='utf-8').read() if os.path.exists(OUT) else ''
if t != old: open(OUT, 'w', encoding='utf-8').write(t); print('built', OUT)
else: print('unchanged', OUT)
print('rows', len(rows), 'insurers', n_ins, 'tpas', n_tpa)
json.dump(MANIFEST, open('_dev/work/cashless/manifest.json', 'w', encoding='utf-8'), indent=1)
open('_dev/work/cashless/no-source.txt', 'w', encoding='utf-8').write(''.join(f'{f}\t{n}\t{w}\n' for f, n, w in need))
print('manifest', len(MANIFEST), 'no source', len(need), 'hosted', sum(is_local(m['file']) for m in MANIFEST))
