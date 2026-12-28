"""Three outfits for each person, painted by place on the body, so bands and panels sit straight: cloth and shoe textures."""
import sys;sys.path.insert(0,'/root/w/fig')
from textures import *
N=1024
def geo(who):
    j=json.load(open(O+f'person-{who}.json')); b=open(O+f'person-{who}.bin','rb').read(); r=np.frombuffer(b,np.dtype([('p','<u2',4),('n','i1',4),('u','<u2',2),('i','u1',4),('w','u1',4)]),j['n']); ix=np.frombuffer(b,'<u2',j['idx'],j['n']*24)
    X=r['p'][:,:3]/65535*(np.array(j['hi'])-j['lo'])+j['lo']; uv=r['u']/65535*N; uv=np.stack([uv[:,0],N-uv[:,1]],1)
    M=np.full((N,N,3),9.,np.float32); K=np.zeros((N,N),int); rims=[]
    for q,p in enumerate([x for x in j['parts'] if x[0]=='cloth']):
        T=ix[p[1]:p[1]+p[2]].reshape(-1,3); key={}; w=np.array([key.setdefault(tuple(r['p'][v,:3]),v) for v in range(len(X))]) ; ed={}
        for t in T:
            for a in range(3): e=tuple(sorted((w[t[a]],w[t[(a+1)%3]]))); ed[e]=ed.get(e,0)+1
        pts=[X[e[0]]*(1-s)+X[e[1]]*s for e,c in ed.items() if c==1 for s in(0,.2,.4,.6,.8)]; rims.append(np.array(pts))
        for t in T:
            a,b_,c=uv[t]; x0,y0=np.maximum(np.floor(np.minimum(np.minimum(a,b_),c)).astype(int)-3,0);x1,y1=np.ceil(np.maximum(np.maximum(a,b_),c)).astype(int)+4
            yy,xx=np.mgrid[y0:min(y1,N),x0:min(x1,N)]; d=(b_[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b_[1]-a[1])
            if abs(d)<1e-9: continue
            u=((xx+.5-a[0])*(c[1]-a[1])-(c[0]-a[0])*(yy+.5-a[1]))/d; v=((b_[0]-a[0])*(yy+.5-a[1])-(xx+.5-a[0])*(b_[1]-a[1]))/d
            inside=(u>=-.001)&(v>=-.001)&(u+v<=1.001); pad=(u>-.25)&(v>-.25)&(u+v<1.25)&(K[yy,xx]==0); k=inside|pad
            M[yy[k],xx[k]]=X[t[0]]+u[k][:,None]*(X[t[1]]-X[t[0]])+v[k][:,None]*(X[t[2]]-X[t[0]]); K[yy[k],xx[k]]=np.where(inside[k],q+1,-(q+1))
    return M,np.abs(K),rims,j['j']
def dist(M,sel,P):
    d=np.full(M.shape[:2],9.,np.float32); Q=M[sel]; o=np.empty(len(Q),np.float32)
    for a in range(0,len(Q),4000): o[a:a+4000]=np.sqrt(((Q[a:a+4000,None]-P[None])**2).sum(2).min(1))
    d[sel]=o; return d
def ab(x,w=.0012): return ss(-w,w,x)          # soft edge
def over(o,c,m): m=np.clip(m,0,1)[...,None]; return o*(1-m)+hexc(c)*m
G={w:geo(w) for w in 'wm'}
PRE={}
for w in 'wm':
    M,K,R,J=G[w]; r=R[0]; sh=np.array(J['R']['sh']); hem=r[r[:,1]<J['wa'][1]]; neck=r[(np.abs(r[:,2])<.12)&(r[:,1]>sh[1]-.03)]; cuff=r[np.abs(r[:,2])>.17]
    cuff=cuff[cuff[:,1]>J['wa'][1]+.05]; p=R[1]; ank=p[p[:,1]<J['R']['ne'][1]]; tee=K==1; pan=K==2
    PRE[w]=dict(hem=dist(M,tee,hem),neck=dist(M,tee,neck),cuff=dist(M,tee,cuff),ank=dist(M,pan,ank))
def paint(who,tag,d):
    M,K,R,J=G[who];D=PRE[who]; x,y,z=M[...,0],M[...,1],M[...,2]; az=np.abs(z); tee=K==1;pan=K==2; sh=np.array(J['R']['sh']);el=np.array(J['R']['el']);wa=J['wa'][1]
    al=((x-sh[0])*(el[0]-sh[0])+(y-sh[1])*(el[1]-sh[1])+(az-abs(sh[2]))*(abs(el[2])-abs(sh[2])))/((el-sh)**2).sum()
    o=np.broadcast_to(hexc(d['pant']),(N,N,3)).copy(); o=np.where(tee[...,None],hexc(d['top']),o)
    k=d['kind']; cx=J['wa'][0]
    if k=='yoke':     # dark shoulders that dip to a soft V, slim side panels
        line=sh[1]-.055-.055*np.clip(1-az/.16,0,1); m=ab(y-line)*tee; sleeve=ab(al-.12,.004)*tee*(az>.13); m=np.maximum(m,sleeve); o=over(o,d['two'],m)
        o=over(o,d['trim'],(1-ab(np.abs(y-line+.006)-.0035))*tee*(al<.12)); side=ab(az-(.112+.03*np.abs(y-wa)/.2),.003)*ab(line-y)*tee*(np.abs(x-cx)<.06)*(al<.05); o=over(o,d['two'],side)
    if k=='slant':    # a slanting colour across the lower shirt with one bright stripe
        line=wa+.02+z*.75; m=(1-ab(y-line,.002))*tee*(az<.25); o=over(o,d['two'],m); o=over(o,d['trim'],(1-ab(np.abs(y-line-.014)-.006))*tee*(az<.25)); o=over(o,d['trim'],(1-ab(np.abs(y-line-.034)-.0025))*tee*(az<.25))
    if k=='border':   # plain, with a woven border and a buttoned neck, close to a short kurti
        o=over(o,d['two'],(1-ab(D['hem']-.034))*tee); o=over(o,d['two'],(1-ab(D['cuff']-.02))*tee)
        for q in('hem','cuff'): w=.034 if q=='hem' else .02; o=over(o,d['trim'],(1-ab(np.abs(D[q]-w-.004)-.0018))*tee); o=over(o,d['trim'],(1-ab(np.abs(D[q]-w*.5)-.0014))*tee)
        fr=(x>cx+.03)&tee; pl=(1-ab(az-.013))*fr*ab(y-(sh[1]-.12)); o=over(o,d['two'],pl); o=over(o,d['trim'],(1-ab(np.abs(az-.0135)-.0012))*fr*ab(y-(sh[1]-.12)))
        for b in range(4): o=over(o,d['trim'],(1-ab(np.sqrt(z**2+(y-(sh[1]-.105+b*.027))**2)-.0042))*fr)
    nb=(1-ab(D['neck']-.013))*tee; o=over(o,d['neck'],nb)
    if k!='border': o=over(o,d['cuffc'],(1-ab(D['cuff']-.012))*tee); o=over(o,d['hemc'],(1-ab(D['hem']-.008))*tee)
    st=np.ones((N,N),np.float32)
    for q,w in(('neck',.0165),('cuff',.0245 if k=='border' else .0155),('hem',.0125 if k!='border' else .043)): st-=.16*(1-ab(np.abs(D[q]-w)-.0008,.0006))*tee
    # trousers: outer stripe, ankle band, knee seam
    ny=J['R']['ne'][1]; hp=np.array(J['R']['hip']);kn=np.array(J['R']['ne']);an=np.array(J['R']['an']); t=np.clip((hp[1]-y)/(hp[1]-kn[1]),0,1);t2=np.clip((kn[1]-y)/(kn[1]-an[1]),0,1); ax=np.where(y>ny,hp[0]+(kn[0]-hp[0])*t,kn[0]+(an[0]-kn[0])*t2); zz=np.where(y>ny,abs(hp[2])+(abs(kn[2])-abs(hp[2]))*t,abs(kn[2])+(abs(an[2])-abs(kn[2]))*t2)
    out=(az>zz)&pan; ofs=x-ax
    if k=='yoke': o=over(o,d['stripe'],(1-ab(np.abs(ofs)-.007))*out)
    if k=='slant': o=over(o,d['stripe'],(1-ab(np.abs(ofs)-.012))*out); o=over(o,d['trim'],(1-ab(np.abs(ofs-.018)-.0022))*out)
    if k=='border': o=over(o,d['stripe'],(1-ab(np.abs(D['ank']-.02)-.007))*pan)
    if k!='border': o=over(o,d['stripe'],(1-ab(np.abs(D['ank']-.012)-.0025))*pan)
    o=o*st[...,None]; rng=np.random.default_rng(3); o=o*(1+(rng.random((N,N,1))-.5)*.045); img(o).filter(ImageFilter.GaussianBlur(.5)).save(O+f'person-{who}-cloth-{tag}.jpg',quality=88)
    a=arr(op('outfit_shoes05.jpg',512)); l=a@np.array([.3,.59,.11],np.float32); g=(a[...,1]>a[...,0]*1.25)&(a[...,1]>.25); l=.42+.62*l**.6; s=l[...,None]*np.array([.95,.97,1.]); s=np.where(g[...,None],hexc(d['shoe'])*(.6+.5*l[...,None]),s); img(s).save(O+f'person-{who}-shoe-{tag}.jpg',quality=85)
import os
S={
 ('w','1'):dict(kind='yoke',top='#A9DCD6',two='#17384A',trim='#FFFFFF',neck='#17384A',cuffc='#A9DCD6',hemc='#17384A',pant='#1A2F3F',stripe='#A9DCD6',shoe='#2A8C8A'),
 ('m','1'):dict(kind='yoke',top='#C4CDD6',two='#27476F',trim='#FFFFFF',neck='#27476F',cuffc='#C4CDD6',hemc='#27476F',pant='#232B38',stripe='#C9D3DE',shoe='#1F3A78'),
 ('w','2'):dict(kind='slant',top='#B9A7E0',two='#5B3F9A',trim='#FFFFFF',neck='#5B3F9A',cuffc='#5B3F9A',hemc='#5B3F9A',pant='#2B2148',stripe='#B9A7E0',shoe='#6A4CB0'),
 ('m','2'):dict(kind='slant',top='#A9D6C2',two='#1E5B4C',trim='#FFFFFF',neck='#1E5B4C',cuffc='#1E5B4C',hemc='#1E5B4C',pant='#262B2F',stripe='#A9D6C2',shoe='#1E7F63'),
 ('w','3'):dict(kind='border',top='#D9D1BF',two='#136A73',trim='#E3B34A',neck='#136A73',pant='#12535C',stripe='#E3B34A',shoe='#136A73'),
 ('m','3'):dict(kind='border',top='#D8D3C8',two='#27406F',trim='#E3B34A',neck='#27406F',pant='#22304F',stripe='#E3B34A',shoe='#27406F')}
if __name__=='__main__':
    for (w,t),d in S.items():
        if t=='2' and os.environ.get('V'): continue
        paint(w,t,d)
