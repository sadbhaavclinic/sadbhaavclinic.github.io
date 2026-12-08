# Sidebar card for the IOL Vision Simulator on all eye clinic pages (idempotent). Usage: python3 -I ivs_sidebar.py
import re, glob, os
S = '/home/claude/site/sad website copy 12'
os.chdir(S)
DENTAL = re.compile(r'^(braces|dental|dentist|dentures|gum-disease|implantsgujarati|night-guards|pediatric-dentistry|root-canal|rootcanalgujarati|scaling-polishing|teeth-whitening|tooth-extraction)')
SKIP = {'404.html', 'iol-vision-simulator.html'}
ICON = ('<svg viewBox="0 0 120 40" width="120" height="40" aria-hidden="true" style="display:block;margin:0 0 8px;border-radius:6px">'
        '<rect width="40" height="40" fill="#d9cbb6"/><rect x="40" width="40" height="40" fill="#bcd7ea"/><rect x="80" width="40" height="40" fill="#bcd7ea"/>'
        '<path d="M0 40 L18 22 L22 22 L40 40Z" fill="#9b958c" opacity=".7"/><path d="M40 40 L58 22 L62 22 L80 40Z" fill="#7d8186"/><path d="M80 40 L98 22 L102 22 L120 40Z" fill="#7d8186"/>'
        '<rect x="46" y="8" width="28" height="9" rx="2" fill="#1b7a43"/><rect x="86" y="8" width="28" height="9" rx="2" fill="#1b7a43"/>'
        '<circle cx="100" cy="27" r="5" fill="none" stroke="#fff" stroke-width="1.6" opacity=".9"/><circle cx="100" cy="27" r="1.6" fill="#fff"/>'
        '<rect x="0" width="40" height="40" fill="#f3e9d2" opacity=".45"/><line x1="40" y1="0" x2="40" y2="40" stroke="#fff" stroke-width="2"/><line x1="80" y1="0" x2="80" y2="40" stroke="#fff" stroke-width="2"/></svg>')
TXT = {
 'en': ('See what a new lens changes', 'Try our <b>IOL Vision Simulator</b>: compare a cataract and each lens type on the same road, by day and at night, and see how diabetes, AMD or glaucoma affect the choice.', 'Try the simulator'),
 'gu': ('નવો લેન્સ શું બદલે છે તે જુઓ', 'અમારા <b>IOL વિઝન સિમ્યુલેટર</b>માં મોતિયો અને દરેક પ્રકારના લેન્સને એક જ રસ્તા પર, દિવસે અને રાત્રે સરખાવો. ડાયાબિટીસ, AMD કે ઝામર હોય તો લેન્સની પસંદગી કેમ બદલાય તે પણ જુઓ. (અંગ્રેજીમાં)', 'સિમ્યુલેટર ખોલો'),
 'hi': ('देखिए नया लेंस क्या बदलता है', 'हमारे <b>IOL विज़न सिम्युलेटर</b> में मोतियाबिंद और हर तरह के लेंस को एक ही सड़क पर, दिन और रात में तुलना करें। डायबिटीज़, AMD या ग्लूकोमा होने पर लेंस का चुनाव क्यों बदलता है, यह भी देखें। (अंग्रेज़ी में)', 'सिम्युलेटर खोलें'),
}
def card(lang):
    h, p, b = TXT[lang]
    return ('<div class="cr-side-card ivs-side" style="background:linear-gradient(160deg,#FFF4EA,#FDE3CF);border:1px solid #F1C9A8;border-left:5px solid #C9530C">'
            + ICON + '<h3 style="margin-top:0;color:#5B2410 !important">' + h + '</h3><p style="color:#3B2A20 !important">' + p + '</p>'
            '<a class="cr-btn" href="iol-vision-simulator.html">' + b + ' &rarr;</a></div>\n')
n = 0; done = []
for f in sorted(glob.glob('*.html')):
    if f in SKIP or DENTAL.match(f): continue
    t = open(f, encoding='utf-8').read()
    if 'theme-clinic' not in t or 'col-lg-4 sidebar' not in t or 'ivs-side' in t: continue
    m = re.search(r'<html[^>]*lang="([a-z]+)', t); lang = m.group(1) if m else 'en'
    if 'gujarati' in f: lang = 'gu'
    if lang not in TXT: lang = 'en'
    i = t.find('<div class="col-lg-4 sidebar'); j = t.find('>', i) + 1
    k = j
    m2 = re.match(r'\s*<div class="cr-side-card">.*?</div>\s*', t[j:], re.S)  # keep the WhatsApp card first
    if m2: k = j + m2.end()
    t = t[:k] + ('\n' if t[k - 1] != '\n' else '') + card(lang) + t[k:]
    open(f, 'w', encoding='utf-8').write(t); n += 1; done.append((f, lang))
print('pages', n); print({l: sum(1 for _, x in done if x == l) for l in TXT})
print(' '.join(f for f, _ in done))
