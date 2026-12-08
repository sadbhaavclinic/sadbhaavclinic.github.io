# usage: apply.py file.html map.py  -- map.py defines R=[(old,new),...] matched on raw HTML (exact)
import sys,runpy,os
os.chdir('/home/claude/site/sad website copy 12')
f=sys.argv[1]; R=runpy.run_path(sys.argv[2])['R']
t=open(f,encoding='utf-8').read(); bad=0
for a,b in R:
    n=t.count(a)
    if n==0: print('NOT FOUND:',a[:90]); bad+=1; continue
    t=t.replace(a,b)
open(f,'w',encoding='utf-8').write(t); print(f,'applied',len(R)-bad,'of',len(R))
