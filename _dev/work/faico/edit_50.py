# 25 Dec 2026: put the 50-question sets from sel50b.json into faico-decoded-books.html (run from the site root).
import json, re
KEYS = {'comprehensive': '_Comprehensive_Ophthalmology', 'cataract': '_Cataract_and_Phaco_Surgery', 'refractive': '_Refractive_Surgery', 'cornea': '_Cornea_and_Ocular_Surface', 'glaucoma': '_Glaucoma', 'retina': '_Retina_and_Vitreous', 'uvea': '_Uvea_and_Ocular_Inflammation', 'paediatric': '_Paediatric_Ophthalmology_and_Strabismus', 'oculoplasty': '_Oculoplasty_and_Orbit', 'neuro': '_Neuro-Ophthalmology'}
S = json.load(open('_dev/work/faico/sel50b.json'))
f = 'faico-decoded-books.html'; s = open(f).read()
m = re.search(r'(<script type="application/json" id="faico-sets">)(.*?)(</script>)', s, re.S)
old = json.loads(m.group(2).replace('<\\/', '</'))
new = {k: {'id': 'faico-mock-' + k, 'title': v['title'], 'minutes': 50, 'scoring': 'plain',
           'q': [{x: q[x] for x in 'q o a e w p t'.split()} for q in S[KEYS[k]]]} for k, v in old.items()}
s = s[:m.start(2)] + json.dumps(new, ensure_ascii=False).replace('</', '<\\/') + s[m.end(2):]
open(f, 'w').write(s)
