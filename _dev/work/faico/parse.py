import re,json,sys,glob,os
out={}
for f in sorted(glob.glob('/tmp/faico/txt/*.txt')):
    s=open(f).read()
    name=os.path.basename(f)[13:-4]
    # chapter titles from TOC (first occurrences before first Questions)
    chaps={}
    for m in re.finditer(r'^Chapter (\d+): (.+)$',s,re.M):
        chaps.setdefault(int(m.group(1)),m.group(2).strip())
    # stop before mock tests
    mi=[m.start() for m in re.finditer(r'^Mock Test 1\b',s,re.M)]
    body=s
    pat=re.compile(r'^(\d+)\. (.+?)\n\nA\) (.+?)\n\nB\) (.+?)\n\nC\) (.+?)\n\nD\) (.+?)\n\nAnswer: ([A-D])\n\nExplanation: (.+?)\n\nWhy not: (.+?)\n\nPearl: (.+?)\n\n([A-Z]{2,3}-(\d+)\.(\d+)) · (\w+) · (D\d)\s*$',re.M|re.S)
    qs=[]
    for m in pat.finditer(body):
        stem=m.group(2)
        if '\n' in stem and len(stem)>900: continue
        qs.append(dict(n=int(m.group(1)),q=stem.replace('\n',' ').strip(),o=[m.group(i).strip() for i in range(3,7)],a='ABCD'.index(m.group(7)),
            e=m.group(8).strip(),w=m.group(9).strip(),p=m.group(10).strip(),tag=m.group(11),ch=int(m.group(12)),typ=m.group(14),d=m.group(15),pos=m.start()))
    out[name]=dict(chaps=chaps,qs=qs)
    from collections import Counter
    print(name,len(qs),Counter(q['d'] for q in qs),Counter(q['typ'] for q in qs if q['d']=='D3'),len(chaps))
json.dump(out,open('/tmp/faico/work/all.json','w'))
