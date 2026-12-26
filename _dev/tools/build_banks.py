# Rebuild js/flashcards.json, js/qbank/*.json and the two Anki decks from the pages themselves.
# Run from anywhere:  python3 _dev/tools/build_banks.py "<site folder>" [--anki]
# Card ids are "<page>#<number>": existing ids never change, so readers keep their saved progress.
# Question ids are a hash of stem + correct answer and must match qid() in js/mocktest.js and js/selftest.js.
import re, json, glob, html, os, sys
from collections import Counter, defaultdict
SITE = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else '.') + '/'
RETIRED = {'uveitis.html': 'uveitis-made-easy.html', 'nasolacrimal.html': 'congenital-nasolacrimal-duct-obstruction.html', 'papilloedema.html': 'papilledema.html'}
SUBS = 'CLGRUNPOTXBZ'
read = lambda f: open(SITE + f, encoding='utf-8').read()

def blocks(s):
    for m in re.finditer(r'<div\b[^>]*class="[^"]*\bselftest\b[^"]*"[^>]*>', s):
        k = re.compile(r'(?s)<script[^>]*application/json[^>]*>(.*?)</script>').search(s, m.end())
        if k and k.start() - m.end() < 400:
            yield ('cards' if 'data-mode="cards"' in m.group(0) else 'quiz'), json.loads(k.group(1))

dash = read('resident-learning-dashboard.html')
DATA = {x['url']: x for x in json.loads(re.search(r'DATA=(\[.*?\]);?\n', dash, re.S).group(1))}
AUD = json.loads(re.search(r'var AUD=(\{.*?\});', dash, re.S).group(1))
KW = [  # first match wins; used for questions whose page or topic does not name one subspecialty
 ('T', r'trauma|injur|hyphaema|foreign bod|chemical burn|blow-?out|penetrat|globe rupture|ruptured globe|splash'),
 ('G', r'glaucoma|intraocular pressure|\biop\b|tonomet|gonioscop|angle.closure|trabecul|cup.?(to|:)|optic disc cupping|iridotomy'),
 ('U', r'uveit|iritis|iridocycl|behcet|sarcoid|hypopyon|keratic precip'),
 ('N', r'neuro|optic neur|pupil|papill|nystagm|visual field defect|hemianop|nerve pals|visual pathway|ptosis.*pupil|migraine|optic nerve'),
 ('P', r'paediatr|pediatr|child|infant|strabism|squint|amblyop|esotrop|exotrop|orthopt|binocular|stereo|cover test|synoptoph|prism bar|convergen|worth|premature|\brop\b|fusion|diplopia|extraocular|suppression|hess'),
 ('R', r'retin|macul|vitre|fundus|\boct\b|angiogra|fluoresc|icg\b|choroid|autofluor|\bamd\b|diabetic|drusen|ultraman|posterior segment|optos'),
 ('L', r'cataract|\blens\b.*(opaci|capsul|crystalline)|\biol\b|intraocular lens|phaco|biometr|viscoelast|capsul|a-scan'),
 ('C', r'cornea|kerat|conjunctiv|dry eye|tear film|limbal|schirmer|eye bank|donor|endotheli|pterygi|topograph|sclera'),
 ('O', r'orbit|eyelid|lid\b|lacrim|ptosis|entropion|ectropion|blephar|chalazion|stye|ocularist|prosthe|socket|enucleat|eviscerat|dacryo|conformer'),
 ('X', r'optic|refract|spectacle|frame|contact lens|prism|dioptr|\d ?d\b|lensmeter|lensomet|retinoscop|vertex|pupillary distance|\bpd\b|myopi|hyperop|presbyop|astigmat|magnif|telescop|low vision|visual acuity|snellen|logmar|dispens|progressive|bifocal|transpos|focal|lens'),
 ('B', r'anatom|physiolog|pharmac|patholog|microbiol|steril|autoclav|embryo|genetic|biochem|immun|drug|drop|antibiotic|bacteri|virus|muscle|artery|rod|cone|photorecept|anaesth|dose|mydri|cyclopleg'),
]
TOPIC = [('Z', r'statist|ethic|communit|public health|practice|professional|general medic|systemic|comprehensive|community|patient service|case sheets|spotter|skills|geriatric|research|data interp|emergency & |red eye|sudden|emergency'),
 ('T', r'trauma'), ('G', r'glaucoma|tonomet'), ('U', r'uve'), ('N', r'neuro|pupil|field'), ('P', r'paed|pedi|strabis|squint|binocular|motility'),
 ('L', r'lens & cat|cataract|iol|biometry|^lens$|surgical assist'), ('R', r'retina|vitre|oct |angiograph|fundus|imaging|photograph|monochrom'),
 ('O', r'orbit|oculopl|lid|lacrim|oculofacial'), ('B', r'anatom|physiol|pharmac|pathol|microb|immun|genet|embry|biochem|fundamental|steril|oncolog'),
 ('C', r'cornea|conjunct|surface|sclera|keratoplasty|refractive surg|anterior segment|external'),
 ('X', r'optic|refract|lens|dispens|visual|keratom|low vision|instrument|equipment|examination|ultrasound|investig')]
ROLE = {'optician': 'X', 'orthoptics': 'P', 'low-vision': 'X', 'ocularist': 'O', 'eye-bank': 'C', 'ophthalmic-imaging': 'R'}

def kw(rules, text):
    for c, r in rules:
        if re.search(r, text, re.I): return c
def by_text(q):  # score the stem first, then the answer, then the options
    return kw(KW, q['q']) or kw(KW, q['o'][q['a']]) or kw(KW, ' '.join(q['o'])) or kw(KW, q.get('e', ''))

def qid(q):
    s = q['q'] + '|' + q['o'][q['a']]
    u = s.encode('utf-16-le'); a, b = 5381, 52711
    for i in range(0, len(u), 2):
        c = u[i] | u[i + 1] << 8
        a = ((a * 33) ^ c) & 0xffffffff
        b = (b * 31 + c) & 0xffffffff
    def b36(n):
        d = ''
        while True:
            n, r = divmod(n, 36); d = '0123456789abcdefghijklmnopqrstuvwxyz'[r] + d
            if not n: return d
    return b36(a) + b36(b)[-3:]

title = lambda s: html.unescape(re.search(r'(?s)<title>(.*?)</title>', s).group(1)).split(' | ')[0].strip()
old = json.load(open(SITE + 'js/flashcards.json', encoding='utf-8'))
cards, seen, T = [], set(), {}
bank, idx, mocks, dup = defaultdict(list), {}, {}, 0
oldc = defaultdict(list)
for c in old['c']: oldc[c['id'].split('#')[0]].append(c)

def add_q(q, sub, lv, page, ptitle):
    global dup
    i = qid(q)
    if i in idx:
        dup += 1; e = idx[i]
        for x in lv:
            if x not in e['v']: e['v'] += x
        return
    e = {'i': i, 'v': lv, 'q': q['q'], 'o': q['o'], 'a': q['a'], 'e': q.get('e', '')}
    for k in 'wp':
        if q.get(k): e[k] = q[k]
    if q.get('l'): e['l'] = q['l']; e['lt'] = q.get('lt') or DATA.get(q['l'], {}).get('t', 'related page')
    elif ptitle: e['l'] = page; e['lt'] = ptitle
    idx[i] = e; bank[sub].append(e)

for f in sorted(os.path.basename(x) for x in glob.glob(SITE + '*.html')):
    s = read(f); lang = (re.search(r'<html lang="(\w+)', s) or [0, 'en'])[1]
    au = AUD.get(f) or (re.search(r'data-aud="([^"]*)"', s) or [0, ''])[1]
    subs = DATA.get(f, {}).get('s') or ['Z']
    sub = next((x for x in subs if x not in 'Z'), subs[0])
    slug = f[:-5]; n = 0; allc = []
    for mode, d in blocks(s):
        if mode == 'cards': allc += d
        elif lang == 'en' and au != 'H':
            lv = ''.join(x for x in 'PTMA' if x in au) or 'P'
            for q in d:
                add_q(q, by_text(q) or sub if sub in 'ZB' else sub, lv, f, title(s))
    if allc and lang == 'en' and au != 'H':
        # nurses', technicians' and opticians' pages go in their own group so the residents' deck is not diluted
        grp = 'A' if au == 'A' else sub
        T[f] = title(s)
        for n, c in enumerate(allc):
            cards.append({'id': f'{slug}#{n}', 'f': c['f'], 'b': c['b'], 'p': f, 's': grp}); seen.add(f'{slug}#{n}')
    m = re.search(r'(?s)<script[^>]*id="(?:mock-data|faico-sets)"[^>]*>(.*?)</script>', s)
    if m:
        d = json.loads(m.group(1))
        for D in ([d] if 'q' in d else d.values()):
            mocks[D['id']] = [D['title'], f]
            if lang != 'en' or re.search(r'-(hindi|gujarati)\.html$', f): continue
            lv = ''.join(x for x in 'PTMA' if x in au) or 'P'
            role = next((v for k, v in ROLE.items() if f.startswith(k)), None)
            fk = {'comprehensive': None, 'cataract': 'L', 'refractive': 'C', 'cornea': 'C', 'glaucoma': 'G', 'retina': 'R', 'uvea': 'U', 'paediatric': 'P', 'oculoplasty': 'O', 'neuro': 'N'}.get(D['id'].replace('faico-hard-', '').replace('faico-mock-', ''))
            for q in D['q']:
                t = kw(TOPIC, re.sub(r'^[\d–.\s]+', '', q['t'])) if q.get('t') else None
                add_q(q, fk or (t if t and t != 'Z' else None) or by_text(q) or role or 'Z', lv, f, None)
# cards whose own page has been retired: keep, but link to the page that replaced it
for slug, L in oldc.items():
    for c in L:
        if c['id'] not in seen:
            p = RETIRED.get(c['p'])
            if p: c = dict(c, p=p); T.setdefault(p, title(read(p))); cards.append(c)
            else: print('dropped old card', c['id'], c['f'])
cards.sort(key=lambda c: (c['p'], int(c['id'].split('#')[1])))
dump = lambda o, p: open(SITE + p, 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False, separators=(',', ':')))
dump({'t': dict(sorted(T.items())), 'c': cards}, 'js/flashcards.json')
os.makedirs(SITE + 'js/qbank', exist_ok=True)
cnt = {}
for c in SUBS:
    L = bank.get(c, []); dump(L, f'js/qbank/{c}.json')
    cnt[c] = {v: sum(v in q['v'] for q in L) for v in 'PTMA'}; cnt[c]['n'] = len(L)
dump({'n': len(idx), 'c': cnt, 'ids': {c: [[q['i'], q['v']] for q in bank.get(c, [])] for c in SUBS}, 'mocks': mocks}, 'js/qbank/index.json')
dump({f: next((x for x in d['s'] if x != 'Z'), d['s'][0]) for f, d in DATA.items() if AUD.get(f) != 'H'}, 'js/qbank/pages.json')
print('cards', len(cards), 'pages', len(T), dict(Counter(c['s'] for c in cards)))
print('questions', len(idx), 'repeats merged', dup, json.dumps(cnt), 'mocks', len(mocks))

if '--anki' in sys.argv:
    import genanki
    NAMES = dict(zip(SUBS + 'A', ['Cornea', 'Lens and cataract', 'Glaucoma', 'Retina', 'Uvea', 'Neuro-ophthalmology', 'Paediatrics and strabismus', 'Oculoplasty', 'Trauma', 'Optics', 'Basic sciences', 'General', 'Nursing, technician and allied staff']))
    MODEL = genanki.Model(1712230101, 'RPC Rounds flip card', fields=[{'name': 'Front'}, {'name': 'Back'}, {'name': 'Source'}, {'name': 'CardID'}],
        templates=[{'name': 'Card 1', 'qfmt': '<div class="f">{{Front}}</div>', 'afmt': '{{FrontSide}}<hr id="answer"><div class="b">{{Back}}</div><div class="s">{{Source}}</div>'}],
        css='.card{font-family:Arial,sans-serif;font-size:19px;text-align:center;color:#17324D;background:#fff}.f{font-weight:bold}.b{text-align:left;display:inline-block;margin:0 auto}.b ul{padding-left:20px}.s{font-size:13px;margin-top:18px}')
    def make(sel, root, base, path):
        decks = {}
        for c in sel:
            k = c['s']; decks.setdefault(k, genanki.Deck(base + ord(k), f'{root}::{NAMES[k]}'))
            es = lambda x: html.escape(x, quote=False)
            decks[k].add_note(genanki.Note(model=MODEL, guid=genanki.guid_for('rpc-rounds', c['id']), tags=['rpc-rounds', c['p'][:-5]],
                fields=[es(c['f']), '<ul>' + ''.join(f'<li>{es(b)}</li>' for b in c['b']) + '</ul>',
                        f'<a href="https://www.sadbhaavclinic.com/{c["p"]}">{es(T[c["p"]])}</a>', c['id']]))
        genanki.Package(list(decks.values())).write_to_file(SITE + path); print(path, len(sel), os.path.getsize(SITE + path))
    make(cards, 'RPC Rounds Ophthalmology', 1712230200, 'images/rpc-rounds-ophthalmology-flashcards.apkg')
    make([c for c in cards if 'M' in AUD.get(c['p'], '') or 'mbbs' in c['p']], 'RPC Rounds MBBS Ophthalmology', 1712230400, 'images/rpc-rounds-mbbs-ophthalmology-flashcards.apkg')
