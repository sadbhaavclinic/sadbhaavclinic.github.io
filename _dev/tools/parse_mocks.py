import re,json,sys
L=open(sys.argv[1],encoding='utf-8').read().split('\n')
starts=[i for i,l in enumerate(L) if re.fullmatch(r'Mock Test [1-6]',l.strip()) and i>1000]
starts.append(len(L))
mocks={}
for k in range(6):
    blk=L[starts[k]:starts[k+1]]; n=k+1
    ai=next(i for i,l in enumerate(blk) if l.strip()=='Answers & Explanations')
    qp,an=blk[:ai],blk[ai:]
    qs={}; cur=None
    for l in qp:
        l=l.strip()
        if not l: continue
        m=re.match(rf'M{n}\.(\d+) (.*)',l)
        if m: cur=int(m.group(1)); qs[cur]={'q':m.group(2),'o':[]}; continue
        m=re.match(r'([A-D])\) (.*)',l)
        if m and cur: qs[cur]['o'].append(m.group(2)); continue
        if cur: qs[cur].setdefault('extra',[]).append(l)
    cur=None
    for l in an:
        l=l.strip()
        if not l: continue
        m=re.match(rf'M{n}\.(\d+) Answer: ([A-D])$',l)
        if m: cur=int(m.group(1)); qs[cur]['a']='ABCD'.index(m.group(2)); continue
        for key,pre in (('e','Explanation: '),('w','Why not: '),('p','Pearl: ')):
            if l.startswith(pre): qs[cur][key]=l[len(pre):]; break
        else:
            if l.startswith(f'Mock {n} · '): qs[cur]['tag']=l
            elif cur: qs[cur].setdefault('aextra',[]).append(l)
    mocks[n]=qs
json.dump(mocks,open(sys.argv[2],'w'),ensure_ascii=False)
for n,qs in mocks.items():
    bad=[i for i,q in qs.items() if len(q['o'])!=4 or 'a' not in q or not all(k in q for k in 'ewp') or 'extra' in q or 'aextra' in q]
    print(n,len(qs),'bad:',bad[:10])
