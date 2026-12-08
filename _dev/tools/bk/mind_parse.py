import re,json,sys
T=open(sys.argv[1],encoding='utf-8').read()
T=re.sub(r'\n\s*\d+\s*\n',"\n",T)
lines=T.split('\n')
# puzzles
P={};cur=None;buf=[]
ans={}; inkey=False; key=None
for ln in lines:
    s=ln.strip()
    m=re.match(r'Puzzle (\d+\.\d+)\s*(★+)\s*\((.*?)\)',s)
    if s=='Answer Key': 
        if cur: P[cur]['text']='\n'.join(buf); cur=None
        inkey=True; key=None; continue
    if m:
        if cur: P[cur]['text']='\n'.join(buf)
        inkey=False; cur=m.group(1); P[cur]={'stars':m.group(2),'type':m.group(3)}; buf=[]; continue
    if re.match(r'Chapter \d+:',s) or re.match(r'Part [IVX]+ —',s):
        if cur: P[cur]['text']='\n'.join(buf); cur=None
        inkey=False; continue
    if inkey:
        m2=re.match(r'(\d+\.\d+):\s*(.*)',s)
        if m2: key=m2.group(1); ans[key]=m2.group(2)
        elif key and s: ans[key]+=' '+s
        continue
    if cur: buf.append(ln)
if cur: P[cur]['text']='\n'.join(buf)
for k in P: P[k]['answer']=ans.get(k,'')
json.dump(P,open(sys.argv[2],'w'),ensure_ascii=False,indent=1)
print(len(P),'puzzles',len(ans),'answers', sum(1 for k in P if not P[k]['answer']),'missing')
