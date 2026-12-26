import json,re
A=json.load(open('_dev/work/faico/all.json'))
bad=re.compile(r'\b(image|figure|photograph|shown|picture|printout shown|below|above)\b',re.I)
sel={}
for name,d in A.items():
    chaps=d['chaps']; pool={}
    for q in d['qs']:
        if q['d']!='D3' or q['typ']=='Image': continue
        if bad.search(q['q']) or any(bad.search(o) for o in q['o']): continue
        if re.search(r'all of the above|none of the above|both [AB]',' '.join(q['o']),re.I): continue
        pool.setdefault(q['ch'],[]).append(q)
    pr={'Case':0,'Data':1,'Concept':2,'Recall':3}
    for c in pool:
        L=pool[c]; L.sort(key=lambda q:(pr[q['typ']],q['pos']))
        # spread: take best type, but from across chapter
        cases=[q for q in L if q['typ'] in('Case','Data')]; other=[q for q in L if q['typ'] not in('Case','Data')]
        def spread(x,k): 
            if len(x)<=k: return x
            return [x[int(i*len(x)/k + len(x)/(2*k))] for i in range(k)]
        pool[c]=spread(sorted(cases,key=lambda q:q["pos"]),4)+spread(sorted(other,key=lambda q:q["pos"]),3)
    picks=[]; r=0
    chs=sorted(pool)
    while len(picks)<50 and any(pool[c] for c in chs):
        for c in chs:
            if pool[c] and len(picks)<50: picks.append(pool[c].pop(0))
    picks.sort(key=lambda q:q['pos'])
    sel[name]=[dict(q=q['q'],o=q['o'],a=q['a'],e=q['e'],w=q['w'],p=q['p'],t=f"{q['ch']}. {chaps[str(q["ch"])]}",tag=q['tag'],typ=q['typ']) for q in picks]
    from collections import Counter
    print(name,len(picks),Counter(q['a'] for q in picks),Counter(q['typ'] for q in picks))
json.dump(sel,open('_dev/work/faico/sel50.json','w'),ensure_ascii=False,indent=1)
