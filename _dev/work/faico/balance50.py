import json,re,random
S=json.load(open('_dev/work/faico/sel50.json'))
random.seed(7)
probs=0
for name,qs in S.items():
    targets=[i%4 for i in range(len(qs))]; random.shuffle(targets)
    for q,t in zip(qs,targets):
        segs=re.split(r'(?:^|\s)([A-D]) — ',' '+q['w'])
        # segs: ['', 'A', text, 'B', text, ...]
        d={segs[i]:segs[i+1].strip() for i in range(1,len(segs)-1,2)}
        wrong=[L for L in 'ABCD' if L!='ABCD'[q['a']]]
        if sorted(d)!=wrong or re.search(r'\b(option|options) [A-D]\b|\([A-D]\)',q['e']+q['w']):
            probs+=1; print('SKIP',name,q['w'][:80]); continue
        old=q['a']; order=list(range(4))
        # move correct answer to position t, keep others in original relative order
        others=[i for i in order if i!=old]; others_new=others[:]
        neworder=others_new[:t]+[old]+others_new[t:]
        q['o']=[q['o'][i] for i in neworder]
        q['a']=t
        q['w']=' '.join(f"{'ABCD'[ni]} — {d['ABCD'[oi]]}" for ni,oi in enumerate(neworder) if oi!=old)
    from collections import Counter
    print(name,Counter(q['a'] for q in qs))
json.dump(S,open('_dev/work/faico/sel50b.json','w'),ensure_ascii=False,indent=1)
print('problems',probs)
