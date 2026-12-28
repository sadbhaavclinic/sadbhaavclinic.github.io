"""Our own face surface: a clean shape made from a side line, a width line and a jaw line, laid over the front of the head.
Heights are measured from the eye line, depths from the head joint, in metres."""
from head import *
F_=dict(
 w=dict(side=[(-.1135,.1015),(-.1105,.1085),(-.104,.1130),(-.095,.1148),(-.083,.1128),(-.0655,.1170),(-.048,.1172),(-.025,.1160),(-.004,.1145),(.012,.1165),(.035,.1205),(.055,.1190),(.080,.1115),(.100,.0980),(.120,.074)],
  wide=[(-.1135,.0),(-.1125,.0085),(-.110,.0150),(-.104,.0245),(-.095,.0345),(-.083,.0445),(-.071,.0520),(-.0456,.0628),(-.02,.0700),(.01,.0735),(.04,.0735),(.07,.071),(.10,.062),(.12,.050)],
  back=[(-.1135,.0980),(-.104,.0830),(-.095,.0660),(-.083,.0480),(-.071,.0330),(-.0456,.012),(0,.006),(.12,.006)],
  nose=[(.012,.0,.008),(0,.0030,.0068),(-.012,.0068,.0072),(-.024,.0108,.0078),(-.034,.0150,.0088),(-.0390,.0160,.0098),(-.0435,.0122,.0105),(-.0480,.0040,.0105),(-.052,.0,.010)],wing=(.0095,-.0415,.0050,.0050),
  lips=[(-.0610,.0030,.0042,.0170),(-.0722,.0040,.0050,.0150)],mouth=(-.0660,.0016),eye=(.0398,.0010)),
 m=dict(side=[(-.1305,.1060),(-.1275,.1130),(-.121,.1178),(-.110,.1195),(-.097,.1160),(-.080,.1200),(-.056,.1205),(-.028,.1200),(-.006,.1180),(.010,.1225),(.024,.1260),(.045,.1245),(.065,.1210),(.085,.1140),(.105,.1000),(.125,.076)],
  wide=[(-.1305,.0),(-.1300,.0110),(-.1275,.0195),(-.121,.0290),(-.110,.0410),(-.097,.0530),(-.083,.0635),(-.065,.0705),(-.045,.0740),(-.02,.0760),(.01,.0770),(.04,.0770),(.07,.075),(.10,.066),(.125,.052)],
  back=[(-.1305,.1010),(-.121,.0850),(-.110,.0680),(-.097,.0460),(-.083,.0290),(-.065,.014),(-.045,.009),(0,.006),(.125,.006)],
  nose=[(.016,.0,.009),(.002,.0045,.0080),(-.012,.0090,.0084),(-.028,.0140,.0092),(-.040,.0180,.0105),(-.0455,.0185,.0118),(-.0505,.0140,.0125),(-.0555,.0045,.0120),(-.060,.0,.011)],wing=(.0120,-.0485,.0058,.0058),
  lips=[(-.0755,.0022,.0042,.0170),(-.0860,.0030,.0048,.0140)],mouth=(-.0805,.0014),eye=(.0386,.0022)))
def surface(who):
    """triangles of the plain face (no nose, no lips), closed below the jaw"""
    f=F_[who]; X=lambda k:PC(*np.array(f[k]).T[:2]); lo=f['side'][0][0]; hi=f['side'][-1][0]; y=np.concatenate([lo+(np.linspace(0,1,26)**2)*.05,np.linspace(lo+.05,hi,40)[1:]]); a=np.linspace(-np.pi/2,np.pi/2,61)
    s,w,b=X('side')(y),X('wide')(y),X('back')(y); P=np.stack([b[:,None]+(s-b)[:,None]*np.cos(a)[None]**.62,np.broadcast_to(y[:,None],(len(y),61)),w[:,None]*np.sin(a)[None]],-1)
    side=np.stack([np.full((len(y),2),-.05),np.stack([y,y],1),np.stack([-w,w],1)],-1); G=np.concatenate([side[:,:1],P,side[:,1:]],1)
    # the floor of the mouth: from the jaw line back to the throat
    k=y<-.03; jl=P[k][:,-1][:,None]; q=np.linspace(0,1,8)[None,:,None]; T=np.array([.018,lo+.012,0]); under=np.concatenate([jl*(1-q)+T*q,((jl*[1,1,-1])*(1-q)+T*q)],0); tr=[]
    n0=k.sum()
    for g in(G,under[:n0],under[n0:]):
        A,B,C,D=g[:-1,:-1],g[1:,:-1],g[1:,1:],g[:-1,1:]; tr+= [np.stack([A,B,C],-2).reshape(-1,3,3),np.stack([A,C,D],-2).reshape(-1,3,3)]
    return np.concatenate(tr)
def bumps(who,P):
    """nose, lips and eye hollows added to the plain face"""
    f=F_[who]; y,z=P[:,1],P[:,2]; n=np.array(f['nose'])[::-1]; h=PC(n[:,0],n[:,1])(y); s=PC(n[:,0],n[:,2])(y); h=np.where((y<n[0,0])|(y>n[-1,0]),0,h); d=h*np.exp(-np.abs(z/s)**2.2)
    a,b,c,k=f['wing']; d=np.maximum(d,k*np.exp(-((np.abs(z)-a)/.0050)**2-((y-b)/c)**2)*1.25)
    for yy,hh,sy,sz in f['lips']: d=d+hh*np.exp(-((y-yy)/sy)**2)*np.exp(-np.abs(z/sz)**3)
    my,mh=f['mouth']; d=d-mh*np.exp(-((y-my)/.0016)**2)*np.exp(-np.abs(z/.024)**4)
    ez,eh=f['eye']; d=d-eh*np.exp(-((np.abs(z)-ez*.72)/.014)**2-((y-.004)/.011)**2)
    o=P.copy(); o[:,0]+=d; return o
def patch(who,Q,Fb,hx):
    """returns the face grid (points, quads, uv, normals) and the old head tucked in behind it"""
    e=E0[who]['e']; O=np.array([hx+.040,e-.022,0.]); T=np.concatenate([Q[Fb][:,[0,1,2]],Q[Fb][:,[0,2,3]]]); T=T[(T[:,:,1]>e-.105).all(1)&(np.abs(T[:,:,2])<.13).all(1)]; S=surface(who)+np.array([hx,e,0])
    nt,nf=54,96; ph=np.linspace(0,2*np.pi,nf+1); up=np.sin(ph) # ph 0 = her right side, 90 = up
    lim=np.interp(up,[-1,-.75,-.35,.1,.6,1],[1.98,1.90,1.75,1.62,1.42,1.36]) if who=='w' else np.interp(up,[-1,-.75,-.35,.1,.6,1],[1.98,1.90,1.74,1.62,1.42,1.36])
    t=np.linspace(0,1,nt); th=lim[:,None]*t[None]; D=np.stack([np.cos(th),np.sin(th)*np.sin(ph)[:,None],np.sin(th)*np.cos(ph)[:,None]],-1)
    Rn=cast(O,D.reshape(-1,3),S).reshape(th.shape); Ro=cast(O,D.reshape(-1,3),T,first=True).reshape(th.shape); Ro=np.where(Ro>.135,np.nan,Ro); Ro=np.where(np.isnan(Ro),Rn,Ro); Rn=np.where(np.isnan(Rn),Ro,Rn)
    for R in(Rn,Ro):
        for v in R: g=np.isfinite(v); v[~g]=np.interp(t[~g],t[g],v[g])
    for _ in range(5):
        for R in(Rn,): R[:,1:-1]=(R[:,:-2]+2*R[:,1:-1]+R[:,2:])/4; R[:-1]=(np.roll(R[:-1],1,0)+2*R[:-1]+np.roll(R[:-1],-1,0))/4; R[-1]=R[0]; R[:,0]=R[:,0].mean()
    k=ss(.86,1.,t)[None]*ss(-.95,-.82,up)[:,None]; kd=ss(.88,1.,t)[None]*(1-ss(-.95,-.82,up))[:,None]; edge=.0007-.0030*ss(.95,1.,t)[None]; R=(Rn*(1-k)+(Ro+edge)*k)*(1-.22*kd); P=O+D*R[...,None]; L=(P.reshape(-1,3)-[hx,e,0]); front=ss(.075,.095,L[:,0]); L2=bumps(who,L); L=L*(1-front[:,None])+L2*front[:,None]; P=(L+[hx,e,0]).reshape(P.shape)
    U=np.stack([.5+.49*t[None]*np.cos(ph)[:,None],.5+.49*t[None]*np.sin(ph)[:,None]],-1); i=np.arange((nf+1)*nt).reshape(nf+1,nt); q=np.stack([i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1]],-1).reshape(-1,4)
    P=P.reshape(-1,3); N=np.zeros_like(P); a=np.cross(P[q[:,2]]-P[q[:,0]],P[q[:,3]]-P[q[:,1]])
    for c in range(4): np.add.at(N,q[:,c],a)
    N=N.reshape(nf+1,nt,3); N[0]=N[-1]=N[0]+N[-1]; N[:,0]=N[:,0].sum(0); N/=np.linalg.norm(N,axis=2)[...,None]; sg=np.sign((N[:,3]*D[:,3]).sum()); N=N*sg; q=q if sg>0 else q[:,::-1]
    # old head behind it
    V=Q-O; r=np.linalg.norm(V,axis=1); d=V/r[:,None]; tq=np.arccos(np.clip(d[:,0],-1,1)); pq=np.arctan2(d[:,1],d[:,2])%(2*np.pi); lq=np.interp(pq,ph,lim); f=tq/lq; m=(f<1)&(r<.2)&(np.abs(Q[:,2])<.12)&(Q[:,1]>e-.17); Rq=R[np.round(pq/(2*np.pi)*nf).astype(int),np.clip(f*(nt-1),0,nt-1).astype(int)]; m&=(Q[:,0]>hx+.044)|(Q[:,1]>e-.055)|((r-Rq<.016)&(np.abs(Q[:,2])>.030)); fi=np.clip(f*(nt-1),0,nt-1.001); j=fi.astype(int); pi=np.round(pq/(2*np.pi)*nf).astype(int); Rp=R[pi,j]*(1-(fi-j))+R[pi,j+1]*(fi-j)
    Q3=Q.copy(); Q3[m]=(O+d*Rp[:,None])[m]; ear=(np.abs(Q[:,2])>.066)&(Q[:,0]<hx+.030)&(Q[:,1]>e-.055)&(Q[:,1]<e+.045); r2=np.minimum(r,Rp-.014*(1-ss(.80,1.,f))-.0045*(1-ss(.94,1.,f))-.0008); Q2=Q.copy(); m&=~ear; Q2[m]=(O+d*r2[:,None])[m]; return P,q,U.reshape(-1,2),N.reshape(-1,3),Q2,Q3,m&(f<.93)
def crisp(who,k=3):
    """enlarge the drawing and keep its lines sharp"""
    im=Image.open(SRC[who]).convert('RGB').crop((330,20,540,300))
    for i in range(k):
        im=im.resize((im.width*2,im.height*2),Image.LANCZOS)
        for _ in range(3 if i else 2):
            a=arr(im); g=arr(im.convert('L').filter(ImageFilter.GaussianBlur(1.3))); l=np.roll(g,1,0)+np.roll(g,-1,0)+np.roll(g,1,1)+np.roll(g,-1,1)-4*g; lo=arr(im.filter(ImageFilter.MinFilter(3))); hi=arr(im.filter(ImageFilter.MaxFilter(3))); s=np.clip(np.abs(l)*60,0,1)[...,None]*.45; im=img(np.where(l[...,None]>0,a+(lo-a)*s,a+(hi-a)*s))
        im=im.filter(ImageFilter.GaussianBlur(.6))
    return arr(im)
