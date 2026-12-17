import re,glob,json,sys,os
os.chdir(sys.argv[1])
ST=[('com',''),('co.uk',''),('ca',''),('com.au',''),('in','')]
def stores(a): return ["https://www.amazon.%s/dp/%s"%(h,a) for h,_ in ST]
changed=[]
def fix(o,canon):
    if isinstance(o,list): return [fix(x,canon) for x in o]
    if isinstance(o,dict) and o.get('@type')=='Book':
        a=(o.get('identifier') or {}).get('value')
        if a and re.match(r'B0[A-Z0-9]{8}$',a):
            o['url']=canon
            o['sameAs']=stores(a)
    return o
for f in sorted(glob.glob('*.html')):
    s=open(f,encoding='utf-8').read()
    cm=re.search(r'<link rel="canonical" href="([^"]+)"',s)
    if not cm: continue
    def rep(m):
        body=m.group(1)
        if '"Book"' not in body: return m.group(0)
        d=json.loads(body); d=fix(d,cm.group(1))
        return '<script type="application/ld+json">\n'+json.dumps(d,indent=1,ensure_ascii=False)+'\n</script>'
    n=re.sub(r'<script type="application/ld\+json">(.*?)</script>',rep,s,flags=re.S)
    if f=='okat-decoded.html' and '"@type": "Book"' not in n:
        vols=[('B0HNTTY422','Volume 1: Foundational Knowledge',1),('B0HNTX9BNX','Volume 2: Clinical Knowledge',2),('B0HP8T9HPX','Volume 3: Clinical Skills',3)]
        L=[{"@context":"https://schema.org","@type":"Book","name":"OKAT Decoded "+v,"isPartOf":{"@type":"BookSeries","name":"OKAT Decoded"},"position":p,
            "author":{"@type":"Person","name":"Dr Dhaval Patel","url":"https://www.sadbhaavclinic.com/dr-dhaval-patel.html"},
            "bookFormat":"https://schema.org/EBook","inLanguage":"en","image":"https://www.sadbhaavclinic.com/images/okat-decoded-vol%d.jpg"%p,
            "url":cm.group(1),"identifier":{"@type":"PropertyValue","propertyID":"ASIN","value":a},"sameAs":stores(a)} for a,v,p in vols]
        blk='<script type="application/ld+json">\n'+json.dumps(L,indent=1,ensure_ascii=False)+'\n</script>\n'
        n=n.replace('</head>',blk+'</head>',1)
    if n!=s: open(f,'w',encoding='utf-8').write(n); changed.append(f)
print(len(changed),changed)
