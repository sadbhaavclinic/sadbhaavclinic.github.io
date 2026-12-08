# The Eye Doctor's Quick Guides (patient books by Dr Dhaval Patel): images, patient-page promos, My Books, author page, carousel.
# Owner, 7 Dec 2026: no page of their own and no footer link; boxes point to Amazon and My Books. Idempotent: run again after any change.
#   Book 1 Kids, Screens & Short-Sightedness  ASIN B0HV3KY8SS
#   Book 2 Cataract Surgery                   ASIN B0HV3GP315
import sys, os, re, json, html
from PIL import Image
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/wsite'); B = 'https://www.sadbhaavclinic.com/'
OLDPAGE = 'eye-doctors-quick-guides.html'; MYB = 'mykindlebooks.html#quick-guides'; SERIES = 'The Eye Doctor&#x27;s Quick Guides'; SERIES_TXT = "The Eye Doctor's Quick Guides"
TAGS = [('www.amazon.in', 'dhavalb20-21', 'Amazon India'), ('www.amazon.com', 'dhavalb20-20', 'Amazon US'), ('www.amazon.co.uk', 'dhavalb2007-21', 'Amazon UK'),
        ('www.amazon.com.au', '', 'Amazon Australia'), ('www.amazon.ca', 'dhavalb200c-20', 'Amazon Canada')]
def url(host, asin, tag): return f'https://{host}/dp/{asin}' + (f'?tag={tag}' if tag else '')
def A(u, txt, cls): return f'<a class="{cls}" href="{u}" target="_blank" rel="noopener sponsored">{txt}</a>'
def btns(asin, about=None, about_txt='About the book'):
    s = ''.join(A(url(h, asin, t), n, 'bp-btn' if i == 0 else 'bp-btn bp-ghost') for i, (h, t, n) in enumerate(TAGS))
    return s + (f'<a class="bp-btn bp-ghost" href="{about}">{about_txt}</a>' if about else '')

BOOKS = {
 'kids': dict(asin='B0HV3KY8SS', n=1, slug='kids-screens-short-sightedness', src='_dev/work/quickguides/kids-cover-source.jpg',
   title='Kids, Screens &amp; Short-Sightedness', title_txt='Kids, Screens & Short-Sightedness',
   sub="How to Protect Your Child's Eyes in the Digital Age, and Slow Myopia Before It Grows",
   card='A plain-language guide for parents on myopia in children: two hours of daylight, screen habits by age and the treatments that slow it'),
 'cat': dict(asin='B0HV3GP315', n=2, slug='cataract-surgery-quick-guide', src='_dev/work/quickguides/cataract-cover-source.jpg',
   title='Cataract Surgery', title_txt='Cataract Surgery',
   sub="What to Expect Before, During and After: An Eye Surgeon's Clear, Practical Guide for Patients and Families",
   card='A plain-language guide for patients and families: choosing the lens, getting ready, the day of surgery, eye drops and recovery'),
}
for k, b in BOOKS.items():
    b['thumb'] = f'images/{b["slug"]}-thumb.jpg'; b['cover'] = f'images/{b["slug"]}-cover.jpg'; b['share'] = f'images/{b["slug"]}.jpg'
    b['anchor'] = url('www.amazon.in', b['asin'], 'dhavalb20-21')
    src = Image.open(b['src']).convert('RGB')
    src.resize((600, 960), Image.LANCZOS).save(b['cover'], quality=86, optimize=True, progressive=True)
    src.resize((200, 320), Image.LANCZOS).save(b['thumb'], quality=86, optimize=True)
    if os.path.exists(b['share']): os.remove(b['share'])
for f in ['images/eye-doctors-quick-guides.jpg', OLDPAGE]:
    if os.path.exists(f): os.remove(f)

KIN = open('mykindlebooks.html', encoding='utf-8').read()
KIN = re.search(r'<div class="kin-note".*?</div>', KIN, re.S).group(0)

PC = 'style="color:#C9D6E3;"'
# ---------- promo boxes (dark book-promo, matching the navy covers) ----------
TXT = {
 'en': {
  'kids': ('For parents: Kids, Screens &amp; Short-Sightedness',
           'A short, plain-language book by Dr Dhaval Patel on short-sightedness (myopia) in children: the warning signs to watch for, two hours of daylight and screen habits by age, and the treatments that slow myopia, such as myopia-control glasses, low-dose atropine drops and ortho-K lenses. With a 30-day family eye plan.'),
  'cat': ('For patients and families: Cataract Surgery',
          'A short, plain-language book by Dr Dhaval Patel on what to expect before, during and after cataract surgery: choosing your lens, tests and medicines, the day of the operation, putting in eye drops, recovery, and which symptoms mean you should call your eye doctor. With an eye drop chart and recovery plan.'),
  'series': "Book {n} of {s}. Kindle edition.", 'about': 'More books by Dr Patel'},
 'gu': {
  'kids': ('માતા-પિતા માટે પુસ્તક: Kids, Screens &amp; Short-Sightedness (અંગ્રેજીમાં)',
           'ડૉ. ધવલ પટેલનું સરળ ભાષામાં લખેલું નાનું પુસ્તક: બાળકોમાં દૂરનું ઝાંખું દેખાવું (માયોપિયા), કયા ચિહ્નો પર ધ્યાન રાખવું, રોજ બે કલાક બહાર દિવસના પ્રકાશમાં રમવું, ઉંમર પ્રમાણે સ્ક્રીનની ટેવો, અને માયોપિયા ધીમો પાડતી સારવાર. સાથે પરિવાર માટે 30 દિવસનો પ્લાન. પુસ્તક અંગ્રેજીમાં છે.'),
  'cat': ('દર્દીઓ અને પરિવાર માટે પુસ્તક: Cataract Surgery (અંગ્રેજીમાં)',
          'ડૉ. ધવલ પટેલનું સરળ ભાષામાં લખેલું નાનું પુસ્તક: મોતિયાના ઓપરેશન પહેલાં, ઓપરેશન વખતે અને પછી શું થાય છે, લેન્સની પસંદગી, ટીપાં કેવી રીતે નાખવાં, રિકવરી, અને કયાં લક્ષણોમાં તરત ડૉક્ટરને બતાવવું. સાથે આંખનાં ટીપાંનો ચાર્ટ. પુસ્તક અંગ્રેજીમાં છે.'),
  'series': "{s}, પુસ્તક {n}. Kindle આવૃત્તિ.", 'about': 'ડૉ. પટેલનાં વધુ પુસ્તકો'},
 'hi': {
  'kids': ('माता-पिता के लिए किताब: Kids, Screens &amp; Short-Sightedness (अंग्रेज़ी में)',
           'डॉ. धवल पटेल की आसान भाषा में लिखी छोटी किताब: बच्चों में दूर का धुंधला दिखना (मायोपिया), किन लक्षणों पर ध्यान दें, रोज़ दो घंटे दिन की रोशनी में बाहर खेलना, उम्र के हिसाब से स्क्रीन की आदतें, और मायोपिया को धीमा करने वाले इलाज। साथ में परिवार के लिए 30 दिन का प्लान। किताब अंग्रेज़ी में है।'),
  'cat': ('मरीज़ों और परिवार के लिए किताब: Cataract Surgery (अंग्रेज़ी में)',
          'डॉ. धवल पटेल की आसान भाषा में लिखी छोटी किताब: मोतियाबिंद के ऑपरेशन से पहले, ऑपरेशन के समय और बाद में क्या होता है, लेंस का चुनाव, आई ड्रॉप कैसे डालें, रिकवरी, और किन लक्षणों में तुरंत डॉक्टर को दिखाएँ। साथ में आई ड्रॉप चार्ट। किताब अंग्रेज़ी में है।'),
  'series': "{s}, किताब {n}। Kindle संस्करण।", 'about': 'डॉ. पटेल की और किताबें'},
}
def promo(k, lang='en'):
    b = BOOKS[k]; h, p = TXT[lang][k]; s = TXT[lang]['series'].format(n=b['n'], s=f'<a href="{MYB}">{SERIES}</a>')
    la = '' if lang == 'en' else f' lang="{lang}"'
    return (f'<div class="book-promo qg-promo qg-{k}"{la} style="margin-top:8px;"><div class="bp-covers"><a href="{b["anchor"]}" target="_blank" rel="noopener sponsored"><img src="{b["thumb"]}" alt="{b["title"]} book cover" width="74" height="118" loading="lazy"></a></div>'
            f'<div><h3>{h}</h3><p {PC}>{p}</p><p style="font-size:13.5px;color:#C9D6E3;">{s}</p><div class="bp-btns">{btns(b["asin"], MYB, TXT[lang]["about"])}</div></div></div><!--/qg-->')
def promo_both(lang='en'):
    k, c = BOOKS['kids'], BOOKS['cat']
    head = {'en': f'Books for patients and parents: {SERIES}', 'gu': f'દર્દીઓ અને માતા-પિતા માટે પુસ્તકો: {SERIES} (અંગ્રેજીમાં)', 'hi': f'मरीज़ों और माता-पिता के लिए किताबें: {SERIES} (अंग्रेज़ी में)'}[lang]
    body = {'en': 'Short, plain-language Kindle books by Dr Dhaval Patel. Each takes one eye problem and explains what it is, what to do and what to ask your eye doctor, with checklists you can print.',
            'gu': 'ડૉ. ધવલ પટેલનાં સરળ ભાષામાં લખેલાં નાનાં Kindle પુસ્તકો. દરેક પુસ્તક આંખની એક સમસ્યા સમજાવે છે: શું છે, શું કરવું અને ડૉક્ટરને શું પૂછવું.',
            'hi': 'डॉ. धवल पटेल की आसान भाषा में लिखी छोटी Kindle किताबें। हर किताब आँख की एक समस्या समझाती है: क्या है, क्या करें और डॉक्टर से क्या पूछें।'}[lang]
    la = '' if lang == 'en' else f' lang="{lang}"'
    return (f'<div class="book-promo qg-promo qg-both"{la} style="margin-top:8px;"><div class="bp-covers">'
            f'<a href="{k["anchor"]}" target="_blank" rel="noopener sponsored"><img src="{k["thumb"]}" alt="{k["title"]} book cover" width="74" height="118" loading="lazy"></a>'
            f'<a href="{c["anchor"]}" target="_blank" rel="noopener sponsored"><img src="{c["thumb"]}" alt="{c["title"]} book cover" width="74" height="118" loading="lazy"></a></div>'
            f'<div><h3>{head}</h3><p {PC}>{body}</p><div class="bp-btns"><a class="bp-btn" href="{k["anchor"]}" target="_blank" rel="noopener sponsored">{k["title"]} (Amazon)</a><a class="bp-btn" href="{c["anchor"]}" target="_blank" rel="noopener sponsored">{c["title"]} (Amazon)</a></div></div></div><!--/qg-->')
def card(k):
    b = BOOKS[k]; lead = {'kids': 'For parents', 'cat': 'For patients'}[k]
    return (f'<a class="sidebar-okat sidebar-dec sidebar-qg sidebar-qg-{k}" href="{b["anchor"]}" target="_blank" rel="noopener sponsored" aria-label="{b["title"]}, a book for {lead.split()[1]} by Dr Dhaval Patel">\n'
            f'  <div class="so-covers"><img src="{b["thumb"]}" alt="" width="200" height="320" loading="lazy"></div>\n'
            f'  <strong>{lead}: {b["title"]}</strong>\n  <span>{b["card"]}.</span><br>\n  <em>See it on Amazon &rarr;</em>\n</a>\n')

# ---------- patient pages ----------
T = {
 'cat': {'en': 'cataract-surgery cataract-surgery-faq cataract-surgery-packages cataractpackages after-cataract-surgery-care iol-types-guide blurred-vision-after-cataract-surgery iol-vision-simulator femto-laser-cataract-surgery-worth-it caring-for-parent-after-eye-surgery eye-drop-timetable',
         'gu': 'cataractgujarati caring-for-parent-after-eye-surgery-gujarati', 'hi': 'cataract-hindi after-cataract-hindi caring-for-parent-after-eye-surgery-hindi'},
 'kids': {'en': 'myopia atropinemyopia red-light-therapy-myopia-children childrens-first-glasses child-eye-test-age-guide pediatric-eye-checkup screens-children-family-plan myopia-control-2026 eye-care-for-gamers-esports-digital-eye-strain',
          'gu': 'atropinemyopiagujarati red-light-therapy-myopia-gujarati screens-gaming-eyes-gujarati tvwatchgujarati', 'hi': 'myopia-children-hindi red-light-therapy-myopia-hindi screens-gaming-eyes-hindi'},
 'both': {'en': 'patient-leaflets eye-health-guides-for-patients patientzone'},
}
STRIP_P = re.compile(r'<div class="book-promo qg-promo.*?<!--/qg-->\n?(?: {8}(?=<h2 class="intl-h" style="margin-top:0">Patient leaflets))?', re.S)
STRIP_C = re.compile(r'<a class="sidebar-okat sidebar-dec sidebar-qg[^"]*" href="[^"]*"[^>]*>\n(?:(?!</a>).)*</a>\n', re.S)
CARD_RX = re.compile(r'<a class="sidebar-okat[^"]*" href="([^"]+)"[^>]*>.*?</a>\s*', re.S)
def insert_body(t, box):
    for mk in ['<div class="intl-contact', '<div class="cite-box', '<div class="author-box']:
        i = t.find(mk)
        if i >= 0: return t[:i] + box + '\n' + t[i:]
    j = t.find('<div class="col-lg-4 sidebar')
    assert j > 0
    i = t.rfind('</div>', 0, j)
    return t[:i] + box + '\n' + t[i:]
done = []
for k, by in T.items():
    for lang, fs in by.items():
        for f in fs.split():
            f += '.html'; t = open(f, encoding='utf-8').read(); o = t
            t = STRIP_P.sub('', t); t = STRIP_C.sub('', t)
            if 'qg-promo' not in t:
                box = promo_both(lang) if k == 'both' else promo(k, lang)
                if f == 'patient-leaflets.html':
                    i = t.index('<p class="cf-ptr"'); i = t.index('</p>', i) + 4; t = t[:i] + '\n' + box + t[i:]
                elif f == 'patientzone.html':
                    i = t.index('<h2 class="intl-h" style="margin-top:0">Patient leaflets</h2>'); t = t[:i] + box.replace('style="margin-top:8px;"', 'style="margin:0 0 26px;"') + '\n        ' + t[i:]
                else: t = insert_body(t, box)
            if k != 'both' and 'theme-blog' in t and 'sidebar-qg' not in t:
                m = CARD_RX.search(t)
                if m: t = t[:m.start()] + card(k) + t[m.start():]
            if k == 'both' and 'theme-blog' in t and 'sidebar-qg' not in t:
                m = CARD_RX.search(t)
                if m: t = t[:m.start()] + card('kids') + card('cat') + t[m.start():]
            if 'amazon-store.js' not in t: t = t.replace('</body>', '<script src="js/amazon-store.js?v=20261201" defer></script>\n</body>', 1)
            if t != o: open(f, 'w', encoding='utf-8').write(t); done.append(f)
print('promos:', len(done))

# ---------- My Books, author page, books.json ----------
t = open('mykindlebooks.html', encoding='utf-8').read(); o = t; t = STRIP_P.sub('', t)
if 'id="quick-guides"' not in t:
    i = t.index('<div class="book-promo arp-promo" id="from-autorefraction-to-prescription"'); i = t.index('</div></div></div>', i) + len('</div></div></div>')
    t = t[:i] + promo_both().replace('class="book-promo qg-promo qg-both"', 'class="book-promo qg-promo qg-both" id="quick-guides"') + '\n' + t[i:]
if t != o: open('mykindlebooks.html', 'w', encoding='utf-8').write(t); print('My Books: series box')
t = open('dr-dhaval-patel.html', encoding='utf-8').read()
t = re.sub(r'<a href="eye-doctors-quick-guides\.html#[a-z-]+"><strong>(.*?)</strong></a>', r'<strong>\1</strong>', t)
if BOOKS['kids']['asin'] not in t:
    old = '<h4 class="mt-3" style="font-size:18px;">For patients and general readers</h4>\n<ul>\n'
    assert old in t
    li = ''.join(f'<li><strong>{BOOKS[k]["title"]}</strong>: {BOOKS[k]["sub"]} ({SERIES}, book {BOOKS[k]["n"]}; <a href="{url("www.amazon.in", BOOKS[k]["asin"], "dhavalb20-21")}" target="_blank" rel="noopener sponsored">Amazon</a>)</li>' for k in ['kids', 'cat'])
    t = t.replace(old, old + li)
if t != open('dr-dhaval-patel.html', encoding='utf-8').read(): open('dr-dhaval-patel.html', 'w', encoding='utf-8').write(t); print('author page')
p = 'book-carousel/books.json'; bj = json.load(open(p, encoding='utf-8'))
if not any(BOOKS['kids']['asin'] in x['amazonUrl'] for x in bj):
    i = next(n for n, x in enumerate(bj) if x['category'] == 'Patients')
    new = [{'title': BOOKS[k]['title_txt'], 'subtitle': f"{SERIES_TXT}, Book {BOOKS[k]['n']}. " + BOOKS[k]['card'], 'cover': BOOKS[k]['cover'],
            'amazonUrl': url('www.amazon.in', BOOKS[k]['asin'], 'dhavalb20-21'), 'category': 'Patients', 'featured': True} for k in ['kids', 'cat']]
    bj[i:i] = new; json.dump(bj, open(p, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print('books.json')

# ---------- undo the earlier series page (owner, 7 Dec 2026): footer link, author-line link, sitemap, search ----------
FOOT_ADD = '\n                <li><a href="' + OLDPAGE + '"><span class="fa fa-chevron-right mr-2"></span>Books for Patients</a></li>'
AUTH_ADD = '<a href="' + OLDPAGE + '">' + SERIES + '</a> (for patients and parents), '
n1 = 0
for f in sorted(os.listdir('.')):
    if not f.endswith('.html'): continue
    t = open(f, encoding='utf-8').read(); o = t
    t = t.replace(FOOT_ADD, '').replace(AUTH_ADD, '')
    if t != o: open(f, 'w', encoding='utf-8').write(t); n1 += 1
print('unlinked old page on', n1, 'pages')
sm = open('sitemap.xml', encoding='utf-8').read(); o = sm
sm = re.sub(r'  <url>\n    <loc>' + re.escape(B + OLDPAGE) + r'</loc>.*?</url>\n', '', sm, flags=re.S)
if sm != o: open('sitemap.xml', 'w', encoding='utf-8').write(sm); print('sitemap entry removed')
p = 'site-search/search-index.json'; si = json.load(open(p, encoding='utf-8'))
if any(x['url'] == OLDPAGE for x in si):
    si = [x for x in si if x['url'] != OLDPAGE]; json.dump(si, open(p, 'w', encoding='utf-8'), indent=1, ensure_ascii=False); print('search entry removed')
