import sys, re, json, importlib
sys.path.insert(0, '/home/claude/tools/bk'); sys.path.insert(0, '/home/claude/tools')
import build_generic as BG
import build_trials as BT
from common import BOOKS, book_ld, faq_ld
BT.HUBS['books'] = ('My Books', 'mykindlebooks.html', 'mykindlebooks.html', 'all books by Dr Dhaval Patel')
BG.AUD.update({'P': '<a href="for-pg-residents.html">PG residents</a>', 'O': '<a href="for-practising-ophthalmologists.html">Practising ophthalmologists</a>',
               'M': '<a href="medical-students-ophthalmology.html">Medical students</a>'})
SITE = '/home/claude/site/sad website copy 12'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()

def make(mod):
    M = importlib.import_module(mod); P = dict(M.PAGE)
    P['body'] = P['body']()
    BG.build(SITE, P, TPL)
    f = f"{SITE}/{P['file']}"; t = open(f, encoding='utf-8').read()
    img = P.get('img') or (BOOKS[P['key']]['cover'] if P.get('key') else 'images/rpcrounds.jpeg')
    t = t.replace('content="https://www.sadbhaavclinic.com/images/rpcrounds.jpeg"', f'content="https://www.sadbhaavclinic.com/{img}"')
    t = re.sub(r'("image": ")https://www\.sadbhaavclinic\.com/images/[^"]+(")', lambda m: m.group(1) + 'https://www.sadbhaavclinic.com/' + img + m.group(2), t, count=1)
    lds = []
    if P.get('key'): lds.append(book_ld(P['key'], P['alt'], P['desc']))
    if P.get('faq'): lds.append(faq_ld(P['faq']))
    if P.get('extra_ld'): lds += P['extra_ld']
    add = ''.join('<script type="application/ld+json">\n' + json.dumps(x, indent=1, ensure_ascii=False) + '\n</script>\n' for x in lds)
    t = t.replace('</head>', add + '</head>', 1)
    open(f, 'w', encoding='utf-8').write(t)
    return P

if __name__ == '__main__':
    for m in sys.argv[1:]:
        P = make(m); print('ok', P['file'])
