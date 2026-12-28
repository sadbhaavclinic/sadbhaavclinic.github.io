import sys;sys.path.insert(0,'/root/w/fig')
from pack import *
bm,B,_=load('base.pack'); tm,T,_=load('targets.pack')
DEC=lambda v:np.cumsum(v.astype(np.int64))
def target(n):
    o,c,s=tm['targets'][n]; i=np.cumsum(T['idx'][o:o+c].astype(np.int64)); d=np.zeros((c,3),np.float32)
    for k,a in enumerate('xyz'): v=(T[a+'lo'][o:o+c].astype(np.uint16)|(T[a+'hi'][o:o+c].astype(np.uint16)<<8)).astype(np.int16); d[:,k]=DEC(v)*s
    return i,d
ALL=tm['targets']
def morph(gender,old,race,muscle,weight,height,ideal,extra,cup=0.,firm=0.):
    P=B['positions'].reshape(-1,3).copy()
    def add(n,w):
        if abs(w)<1e-4: return
        if n not in ALL: print('missing',n); return
        i,d=target(n); P[i]+=d*w
    ages=[('young',1-old),('old',old)]
    def tri(v,lab): # -1..1
        return [(f'min{lab}',max(0,-v)),(f'average{lab}',1-abs(v)),(f'max{lab}',max(0,v))]
    for a,aw in ages:
        for r,rw in race.items(): add(f'macrodetails/{r}-{gender}-{a}',aw*rw)
        for m,mw in tri(muscle,'muscle'):
            for w,ww in tri(weight,'weight'):
                k=aw*mw*ww
                add(f'macrodetails/universal-{gender}-{a}-{m}-{w}',k)
                if height: add(f'macrodetails/height/{gender}-{a}-{m}-{w}-{"max" if height>0 else "min"}height',k*abs(height))
                if ideal: add(f'macrodetails/proportions/{gender}-{a}-{m}-{w}-{"ideal" if ideal>0 else "uncommon"}proportions',k*abs(ideal))
                if gender=='female':
                    for c,cw in tri(cup,'cup'):
                        for f,fw in tri(firm,'firmness'):
                            if c=='averagecup' and f=='averagefirmness': continue
                            add(f'breast/female-{a}-{m}-{w}-{c}-{f}',k*cw*fw)
    for n,w in extra.items():
        if '*' in n:
            for s in 'lr': add(n.replace('*',s),w)
        else: add(n,w)
    return P
def joint(P,n): return P[bm['joints'][n]].mean(0)
def proxy(P,f):
    m,r,_=load('proxies/'+f+'.pack'); ref=r['refs'].reshape(-1,3); w=r['weights'].reshape(-1,3); o=r['offsets'].reshape(-1,3).copy()
    for k,(a,b,d) in enumerate(m['scale']): o[:,k]*=abs(P[a,k]-P[b,k])/d
    return m,r,(P[ref]*w[...,None]).sum(1)+o,ref,w
