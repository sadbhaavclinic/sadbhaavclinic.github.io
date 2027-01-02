# Links to the lens chooser (iol-vision-simulator.html#choose) from the clinic's eye pages (1 Jan 2027, queue 251).
# Usage: python3 -I _dev/tools/link_lens_chooser.py <site>     Safe to repeat. Run after every other builder that writes clinic pages.
# 1. a box on the cataract and lens pages (between lc: marks)  2. the sidebar simulator card  3. one line in the Eye menu
import glob, os, re, sys
os.chdir(sys.argv[1])
U = 'iol-vision-simulator.html'
V = {'en': U, 'gu': 'which-lens-fits-me-gujarati.html', 'hi': 'which-lens-fits-me-hindi.html'}   # each language has its own chooser page
T = {
 'en': ('Which lens fits my daily life?', 'Tick what you want to do without glasses, answer five short questions, and see which lens types to discuss with your doctor.',
        'Find lens types to discuss', 'See what needs glasses with each lens', 'Compare how each lens sees the road'),
 'gu': ('મારા રોજિંદા કામ માટે કયો લેન્સ?', 'ચશ્મા વગર કયાં કામ કરવાં છે તે પસંદ કરો, પાંચ ટૂંકા પ્રશ્નોના જવાબ આપો અને ડૉક્ટર સાથે કયા પ્રકારના લેન્સ વિશે વાત કરવી તે જુઓ.',
        'શરૂ કરો', 'કયા લેન્સમાં ક્યારે ચશ્મા જોઈએ તે જુઓ', 'દરેક લેન્સથી રસ્તો કેવો દેખાય તે જુઓ (અંગ્રેજીમાં)'),
 'hi': ('मेरे रोज़ के काम के लिए कौन सा लेंस?', 'बिना चश्मे के कौन से काम करने हैं, यह चुनें, पाँच छोटे सवालों के जवाब दें और देखें कि डॉक्टर से किस तरह के लेंस के बारे में बात करें।',
        'शुरू करें', 'देखें कि किस लेंस में चश्मा कब लगता है', 'देखें कि हर लेंस से सड़क कैसी दिखती है (अंग्रेज़ी में)')}
def box(l):
    h, p, b, s, _ = T[l]
    return ('<!-- lc:box --><aside class="lc-box" lang="%s" style="margin:22px 0;padding:18px 20px;border:2px solid #C9530C;border-radius:14px;background:#FFF8F2;color:#2B211C">'
            '<p style="margin:0 0 4px;font-size:20px;font-weight:600;line-height:1.35;color:#5B2410">%s</p><p style="margin:0 0 14px;font-size:16px;line-height:1.55;color:#2B211C">%s</p>'
            '<p style="margin:0;display:flex;flex-wrap:wrap;gap:10px 20px;align-items:center"><a class="lc-go" href="%s#choose" style="display:inline-block;background:#B84A09;color:#fff;font-weight:600;font-size:16px;padding:11px 22px;border-radius:999px;text-decoration:none">%s</a>'
            '<a class="lc-see" href="%s#glasses" style="color:#A7430A;font-weight:600;text-decoration:underline">%s</a></p></aside><!-- /lc:box -->\n' % (l, h, p, V[l], b, V[l], s))
FAQ = '<h3 class="intl-h">Frequently asked questions</h3>'
# page: (language, where, text that occurs once); 'a' = after it, 'b' = before it
BOX = {
 'cataract-surgery.html': ('en', 'a', 'rather than defaulting to the most expensive lens.</p>'),
 'iol-types-guide.html': ('en', 'a', '<h3 class="mt-4">So which lens is right for you?</h3>'),
 'cataract-surgery-packages.html': ('en', 'a', '<p>Read the full <a href="iol-types-guide.html">IOL lens types guide</a>.</p>'),
 'cataract-biometry-test.html': ('en', 'b', FAQ),
 'femto-laser-cataract-surgery-worth-it.html': ('en', 'b', FAQ),
 'international-eye-treatment.html': ('en', 'b', '<h3 class="intl-h">Reports that help us plan</h3>'),
 'pre-operative-guide.html': ('en', 'b', '<h2 class="mt-5">LASIK — Pre-Operative Instructions</h2>'),
 'cataractgujarati.html': ('gu', 'b', '<h2>મોતિયો કાઢવાની પ્રક્રિયાઃ</h2>'),
 'cataractpackages.html': ('gu', 'b', '<h2>"₹10,000 થી શરૂ" અને કુલ પેકેજમાં શું ફરક?</h2>'),
 'cataract-hindi.html': ('hi', 'b', '<h3 class="intl-h">तुरंत संपर्क करें अगर</h3>'),
 'patientzone.html': ('en', 'b', '<!--pg-->'),
 'eyeinformation.html': ('en', 'w', '<!--pg-->'),
 'netragyan.html': ('gu', 'w', '<!--pg-->'),
}
rd = lambda f: open(f, encoding='utf-8').read()
def wr(f, t): open(f, 'w', encoding='utf-8').write(t)
clean = lambda t: re.sub(r'<!-- lc:box -->.*?<!-- /lc:box -->\n?', '', t, flags=re.S)
for f, (l, w, a) in BOX.items():
    t = clean(rd(f)); assert t.count(a) == 1, (f, t.count(a)); B = box(l)
    if w == 'w': B = B.replace('<!-- lc:box -->', '<!-- lc:box --><section class="ftco-section pt-0 pb-2"><div class="container">').replace('<!-- /lc:box -->', '</div></section><!-- /lc:box -->')
    wr(f, t.replace(a, a + B if w == 'a' else B + a))
# two pages where the box takes the place of the older one-line simulator pointer
PTR = ('cataract-surgery-faq.html', 'questions-before-eye-surgery.html')
for f in PTR:
    t = rd(f); B = box('en').rstrip('\n')
    t2 = re.sub(r'<!-- lc:box -->.*?<!-- /lc:box -->' if 'lc:box' in t else r'<div class="ivs-ptr".*?</div>', lambda m: B, t, flags=re.S)
    assert t2.count('<!-- lc:box -->') == 1, f; wr(f, t2)

MENU = '<a class="dropdown-item" href="iol-types-guide.html">IOL Lens Types Guide</a>'
ITEM = '<a class="dropdown-item" href="%s#choose">Which Lens Fits Me?</a>'
OLDM = re.compile(r'\n *' + (re.escape(ITEM) % r'[\w-]+\.html'))
NAME = {'gu': ('ગુજરાતીમાં માહિતી (Gujarati)', 'કયો લેન્સ મારા માટે?', 'રોજનાં કામ પસંદ કરો, કયા લેન્સ વિશે પૂછવું તે જુઓ'),
        'hi': ('हिंदी में जानकारी (Hindi)', 'कौन सा लेंस मेरे लिए?', 'रोज़ के काम चुनें, देखें कि किस लेंस के बारे में पूछें')}
n = s = x = 0
for f in sorted(glob.glob('*.html')):
    t = o = rd(f)
    if 'theme-clinic' not in t: continue
    i = t.find('</nav>')
    NEW = ITEM % V.get(re.search(r'<html lang="(\w+)', t).group(1), U)
    if i > 0 and t[:i].count(MENU) == 1: t = OLDM.sub('', t[:i]).replace(MENU, MENU + '\n' + ' ' * 16 + NEW, 1) + t[i:]
    # the row of leaflet links under Gujarati and Hindi pages
    for l, (h, a, _) in NAME.items():
        k = t.find('<nav class="fest-strip" aria-label="More leaflets"><p><strong>' + h)
        if k > 0 and V[l] not in t[k:t.index('</nav>', k)]: t = t[:k] + t[k:].replace('<div>', '<div><a href="%s">%s</a>' % (V[l], a), 1); x += 1
    if f == 'patient-leaflets.html':
        for l, (h, a, d) in NAME.items():
            if V[l] not in t.split('<h3 class="intl-h">' + h)[1]: q = '<h3 class="intl-h">%s</h3><div class="intl-cards">' % h; assert t.count(q) == 1; t = t.replace(q, q + '<a class="intl-card" href="%s"><strong>%s</strong><span>%s</span></a>' % (V[l], a, d))
    if 'ivs-side"' in t:
        m = re.search(r'(<div class="cr-side-card ivs-side".*?</svg>)(.*?)</div>', t, re.S)
        l = 'gu' if re.search('[\u0a80-\u0aff]', m.group(2)) else 'hi' if re.search('[\u0900-\u097f]', m.group(2)) else 'en'
        if f in BOX: l = BOX[f][0]
        h, p, b, _, c = T[l]
        t = t[:m.start(2)] + '<h3 style="margin-top:0;color:#5B2410 !important">%s</h3><p style="color:#3B2A20 !important">%s</p><a class="cr-btn" href="%s#choose">%s &rarr;</a><p style="margin:10px 0 0"><a href="%s" style="color:#A7430A;font-weight:600;text-decoration:underline">%s</a></p>' % (h, p, V[l], b, U, c) + t[m.end(2):]; s += 1
    n += NEW in t[:max(0, t.find('</nav>'))]
    if t != o: wr(f, t)
print('boxes', len(BOX) + len(PTR), 'sidebars', s, 'menus', n, 'new leaflet links', x)
