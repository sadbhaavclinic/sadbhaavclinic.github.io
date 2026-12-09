import sys,os,re,json,glob,collections
root=sys.argv[1]; os.chdir(root)
pages=sorted(glob.glob('*.html'))
iss=collections.defaultdict(list)
def dupkeys(pairs):
    seen=set();d=[]
    for k,v in pairs:
        if k in seen:d.append(k)
        seen.add(k)
    obj=dict(pairs)
    if d: obj['__dups__']=d
    return obj
def walk(o,acc):
    if isinstance(o,dict):
        if '__dups__' in o: acc+=o['__dups__']
        for v in o.values(): walk(v,acc)
    elif isinstance(o,list):
        for v in o: walk(v,acc)
for p in pages:
    t=open(p,encoding='utf-8',errors='replace').read()
    low=t.lower()
    for m in re.finditer(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>',t,re.S|re.I):
        try:
            o=json.loads(m.group(1),object_pairs_hook=dupkeys);acc=[];walk(o,acc)
            if acc: iss['jsonld-duplicate-property'].append(f"{p}: {sorted(set(acc))}")
        except Exception as e: iss['jsonld-invalid'].append(f"{p}: {e}")
    if re.search(r'centre for sight|center for sight|\bCFS\b',t,re.I if False else 0) or 'centre for sight' in low or 'center for sight' in low: iss['cfs-mention'].append(p)
    for ph in ['coming soon','coming next','updated yearly','newsletter']:
        if ph in re.sub(r'<script.*?</script>|<style.*?</style>','',low,flags=re.S): iss['banned-phrase:'+ph].append(p)
    for m in re.finditer(r'([\d,]+)\+?\s*cataract surger',low):
        if m.group(1).replace(',','')!='25000': iss['cataract-count'].append(f"{p}: {m.group(0)}")
    blog='theme-blog' in t
    if blog and ('wa.me' in low or 'whatsapp' in low): iss['blog-has-whatsapp'].append(p)
    if 'fonts.googleapis.com' in low or 'fonts.gstatic.com' in low or 'sharethis' in low: iss['google-fonts-or-sharethis (run selfhost_heads.py)'].append(p)
    if blog and 'sadbhaavclinic@gmail.com' in low: iss['blog-clinic-email'].append(p)
    if 'theme-clinic' in t and 'drdpatel87@gmail.com' in low: iss['clinic-blog-email'].append(p)
    for m in re.finditer(r'wa\.me/(\d+)',low):
        if m.group(1)!='917016912180': iss['other-whatsapp-number'].append(f"{p}: {m.group(1)}")
    US_PAGES={'usmle-ophthalmology-high-yield.html','us-ophthalmology-residency-for-international-graduates.html','abo-written-qualifying-exam-study-plan.html','nbeo-study-plan-on-a-budget.html','ophthalmology-rotation-guide-medical-students.html'}
    if p!='okap-abo-decoded.html' and 'okap' not in p and p not in US_PAGES:
        vis=re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S|re.I))
        for w in ['color','center','behavior','favorite','organize','realize','recognize','optimize','analyze','pediatric','anesthesia','hemorrhage','edema','labor','tumor','esophag','fetus','program ']:
            if re.search(r'\b'+w+r's?\b',vis):
                iss['us-spelling'].append(f"{p}: {w}")
missing=[]
for p in pages:
    t=open(p,encoding='utf-8',errors='replace').read()
    for ref in re.findall(r'(?:href|src)="([^"#?:]+\.(?:css|js|html))',t):
        if not ref.startswith(('http','//','mailto')) and not os.path.exists(ref.lstrip('/')): missing.append(f"{p} -> {ref}")
iss['broken-local-links']=missing
# sitemap
sm=open('sitemap.xml').read(); locs=re.findall(r'<loc>https?://[^/]+/?([^<]*)</loc>',sm)
smset={l or 'index.html' for l in locs}
iss['sitemap-missing-file']=[l for l in smset if not os.path.exists(l) and not os.path.exists(l+'.html')]
for k,v in iss.items():
    print(f"== {k}: {len(v)}")
    for x in v[:12]: print('   ',x)
print('pages',len(pages),'sitemap urls',len(locs))
