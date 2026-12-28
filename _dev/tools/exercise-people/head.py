"""Heads after the two example pictures: the face of the mesh is moved to the proportions of the picture, the picture's face is painted on it,
and the hair is our own mesh (a shell combed to one point, locks and a pony tail)."""
import numpy as np
from PIL import Image,ImageFilter,ImageDraw
from textures import ss,hexc,arr,img
def PC(x,y):
    """a smooth curve through points that never overshoots"""
    x=np.asarray(x,float);y=np.asarray(y,float);h=np.diff(x);d=np.diff(y)/h;m=np.zeros(len(x))
    if len(x)<3: return lambda q:np.interp(q,x,y)
    a=2*h[1:]+h[:-1];b=h[1:]+2*h[:-1];ok=d[:-1]*d[1:]>0; m[1:-1][ok]=((a+b)/(a/np.where(d[:-1]==0,1,d[:-1])+b/np.where(d[1:]==0,1,d[1:])))[ok]
    for i,(h0,h1,d0,d1) in((0,(h[0],h[1],d[0],d[1])),(-1,(h[-1],h[-2],d[-1],d[-2]))):
        e=((2*h0+h1)*d0-h0*d1)/(h0+h1); m[i]=0 if e*d0<=0 else 3*d0 if d0*d1<=0 and abs(e)>3*abs(d0) else e
    def f(q):
        q=np.clip(np.asarray(q,float),x[0],x[-1]);i=np.clip(np.searchsorted(x,q,'right')-1,0,len(x)-2);t=(q-x[i])/h[i]
        return (1+2*t)*(1-t)**2*y[i]+t*(1-t)**2*h[i]*m[i]+t*t*(3-2*t)*y[i+1]+t*t*(t-1)*h[i]*m[i+1]
    return f
SRC=dict(w='/mnt/user-data/uploads/56e2850d-image_b53695b4.jpg',m='/mnt/user-data/uploads/ed09dbd4-image_a70fb401.jpg')
# numbers read from the pictures (crop at 330,20, four times enlarged): centre of the face, eye line, metres for one of these pixels
PIC=dict(w=dict(cx=407,ey=594,s=.00043),m=dict(cx=410,ey=560,s=.00046))
E0=dict(w=dict(e=.7866,nose=-.046,mouth=-.0655,chin=-.115),m=dict(e=.9382,nose=-.060,mouth=-.0765,chin=-.136))
# half width of the face at heights below the eyes: mesh, wanted
SIL=dict(w=[(-.20,.05,.05),(-.125,.040,.030),(-.112,.041,.017),(-.100,.045,.0280),(-.088,.052,.0385),(-.076,.059,.0490),(-.064,.064,.0560),(-.040,.073,.0655),(0,.081,.0735),(.032,.078,.0735),(.068,.073,.072),(.12,.05,.05)],
 m=[(-.20,.06,.06),(-.146,.051,.040),(-.134,.051,.022),(-.124,.050,.029),(-.112,.057,.039),(-.100,.061,.0505),(-.088,.062,.0610),(-.064,.070,.0705),(-.040,.075,.0755),(0,.080,.0770),(.032,.077,.0770),(.068,.072,.074),(.12,.05,.05)])
INN=dict(w=[(-.13,1.),(-.0655,1.12),(-.045,1.0),(-.028,1.0),(-.012,1.27),(.02,1.27),(.05,1.08),(.10,1.)],m=[(-.15,1.),(-.0765,1.1),(-.055,.92),(-.03,.95),(-.012,1.17),(.02,1.17),(.05,1.05),(.10,1.)])
def warp(who,Q,hx):
    """Q in final axes (x forward, y up, z right)"""
    e=E0[who]; p=PIC[who]; y=Q[:,1]-e['e']; z=Q[:,2]; az=np.abs(z); s=p['s']; t=dict(w=(106,151,263),m=(115,170,283))[who]
    yy=PC([-.30,e['chin'],e['mouth'],e['nose'],0,.10,.30],[-.30,-t[2]*s,-t[1]*s,-t[0]*s,0,.10,.30])(np.clip(y,-.3,.3)); S=np.array(SIL[who]); a=PC(S[:,0],S[:,1])(np.clip(y,-.2,.12)); b=PC(S[:,0],S[:,2])(np.clip(y,-.2,.12)); I=np.array(INN[who]); k=PC(I[:,0],I[:,1])(np.clip(y,I[0,0],I[-1,0]))
    f=np.clip(az/a,0,1.); inner=np.minimum(az*k,b*.985*np.clip(az/a*1.25,0,1)); w=ss(.62,.98,f); z2=np.where(az<a,inner*(1-w)+az*b/a*w,b+(az-a)); low=ss(-.03,-.07,y) if 0 else 1-ss(-.075,-.035,y); m=np.maximum(ss(hx-.035,hx+.045,Q[:,0])*(1-low),ss(hx-.045,hx+.005,Q[:,0])*low)*ss(-.19,-.135 if who=='w' else -.16,y)*(np.abs(y)<.3)
    o=Q.copy(); o[:,2]=np.sign(z)*(az+(z2-az)*m); o[:,1]=e['e']+y+(yy-y)*m
    nd,ny,mo=dict(w=(.0070,-.028,.0060),m=(.0135,-.036,.0055))[who]; g=np.exp(-((y-ny)/.020)**2-(z/.017)**2)*(Q[:,0]>hx+.06); o[:,0]-=nd*g; o[:,0]-=mo*np.exp(-((y-e['mouth'])/.016)**2-(z/.03)**2)*(Q[:,0]>hx+.06); return o
def picture(who,k=6):
    im=Image.open(SRC[who]).convert('RGB').crop((330,20,540,300)); im=im.resize((210*k,280*k),Image.LANCZOS).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.UnsharpMask(k*.7,45,2)); return arr(im)
# the parts of the face that are taken from the picture; everything between them is plain skin with a soft blush
KEEP=dict(w=[[(262,560),(276,536),(300,518),(345,522),(374,540),(376,570),(372,612),(340,630),(290,628),(262,606),(252,588)],[(440,540),(470,522),(520,518),(546,528),(566,552),(560,590),(548,612),(520,630),(470,630),(438,612),(436,570)],[(382,650),(432,650),(452,690),(440,722),(407,726),(374,722),(362,690)],[(322,730),(360,722),(407,726),(455,722),(492,730),(484,762),(452,796),(407,806),(364,796),(332,762)]],
 m=[[(256,520),(290,498),(345,502),(384,520),(388,545),(386,590),(330,592),(280,590),(276,556)],[(434,520),(480,500),(520,502),(560,522),(548,556),(538,590),(484,592),(450,600),(436,600),(430,560)],[(372,610),(400,600),(440,610),(466,640),(460,682),(410,692),(360,682),(354,650)],[(332,716),(410,706),(486,716),(486,742),(450,776),(410,784),(370,776),(334,742)]])
PSK=dict(w='#FCDCC8',m='#EEB792')
def facepaint(who,o,on,x,y,z,hx,skin):
    """put the picture's face on the colours o; y is measured from the eye line"""
    k=6; A=picture(who,k); p=PIC[who]; m=Image.new('L',(210*k,280*k),0); d=ImageDraw.Draw(m); [d.polygon([(a*k/4,b*k/4) for a,b in q],fill=255) for q in KEEP[who]]; m=np.asarray(m.filter(ImageFilter.GaussianBlur(k*1.1))).astype(np.float32)/255; m=ss(.35,.95,m); L=A@np.array([.3,.59,.11],np.float32); near=arr(img(A).filter(ImageFilter.GaussianBlur(k*5))) if 0 else None; sk=hexc(PSK[who]); A=np.clip(A*(hexc(skin)/sk),0,1)
    u=(p['cx']+z/p['s'])*k/4; v=(p['ey']-y/p['s'])*k/4; f=on&(x>hx+.02)&(u>1)&(u<210*k-2)&(v>1)&(v<280*k-2); c,a=samp(A,m,u[f],v[f]); a=a*ss(hx+.02,hx+.045,x[f])
    o=o.copy(); bl=np.exp(-(((y+.030)/.017)**2+((np.abs(z)-.052)/.018)**2))*(x>hx+.03)*(.42 if who=='w' else .0); o=o*(1-bl[...,None])+hexc('#F6A99C')*bl[...,None]; o[f]=o[f]*(1-a[:,None])+c*a[:,None]; return o
def samp(A,m,u,v):
    i=np.floor(u).astype(int);j=np.floor(v).astype(int);a=(u-i)[:,None];b=(v-j)[:,None]; B=np.dstack([A,m]); r=(B[j,i]*(1-a)+B[j,i+1]*a)*(1-b)+(B[j+1,i]*(1-a)+B[j+1,i+1]*a)*b; return r[:,:3],r[:,3]
def eyetex(who,path):
    """the eye balls wear the picture straight from the front"""
    im=img(picture(who,8)); im.crop((230*2,480*2,590*2,680*2)).resize((768,384),Image.LANCZOS).save(path,quality=92)
def eyeuv(who,Q):
    p=PIC[who]; u=p['cx']+Q[:,2]/p['s']; v=p['ey']-(Q[:,1]-E0[who]['e'])/p['s']; return np.stack([(u-230)/360,1-(v-480)/200],1)
# ---- hair ----
def cast(O,D,T,first=False):
    """how far each ray goes to the outside of the head"""
    a,b,c=T[:,0],T[:,1],T[:,2]; e1=b-a;e2=c-a; r=np.zeros(len(D))
    for i,d in enumerate(D):
        h=np.cross(d,e2);q=(e1*h).sum(1); ok=np.abs(q)>1e-12; f=1/np.where(ok,q,1); s=O-a; u=f*(s*h).sum(1); w=np.cross(s,e1); v=f*(w@d); t=f*(e2*w).sum(1); k=ok&(u>-1e-4)&(v>-1e-4)&(u+v<1.0002)&(t>0); r[i]=(t[k].max()) if k.any() else np.nan
    return r
class Hair:
    def __init__(s): s.thin=[]; s.P=[];s.F=[];s.U=[];s.T=[];s.n=0
    def grid(s,P,U,tail=0.,wrap=False):
        assert np.isfinite(P).all(),P[~np.isfinite(P).all(-1)][:3]
        a,b=P.shape[:2]; i=np.arange(a*b).reshape(a,b)+s.n; q=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4); s.P.append(P.reshape(-1,3)); s.U.append(U.reshape(-1,2)); s.F.append(q); s.T.append(np.broadcast_to(np.asarray(tail,float).reshape(-1,1) if np.ndim(tail) else np.full((a,1),tail),(a,b)).reshape(-1)); s.n+=a*b
    def lock(s,pts,w,th,u0,side=None,n=14,m=8,tail=0.,uw=.05,v=(.02,.98)):
        """a tapering lock through points; w widths, th thickness, side = direction of the width"""
        p=np.array(pts,float); t=np.linspace(0,1,len(p)); T=np.linspace(0,1,n); c=np.stack([PC(t,p[:,k])(T) for k in range(3)],1); d=np.gradient(c,axis=0); d/=np.linalg.norm(d,axis=1)[:,None]; S=np.broadcast_to(np.array(side,float),d.shape) if side is not None else np.broadcast_to([0,0,1.],d.shape); S=S-(S*d).sum(1)[:,None]*d; S/=np.linalg.norm(S,axis=1)[:,None]; N=np.cross(d,S)
        W_=PC(np.linspace(0,1,len(w)),w)(T); H=PC(np.linspace(0,1,len(th)),th)(T); a=np.linspace(0,2*np.pi,m+1); P=c[:,None]+S[:,None]*(np.cos(a)[None,:,None]*W_[:,None,None])+N[:,None]*(np.sin(a)[None,:,None]*H[:,None,None]); U=np.stack([np.broadcast_to(u0+uw*np.abs(np.linspace(-1,1,m+1)),(n,m+1)),np.broadcast_to((v[0]+(v[1]-v[0])*T)[:,None],(n,m+1))],-1); U=U.copy(); U[...,1]=.12+.86*U[...,1]; s.grid(P,U,tail if np.ndim(tail)==0 else np.interp(T,np.linspace(0,1,len(tail)),tail))
    def done(s): return np.concatenate(s.P),np.concatenate(s.F),np.concatenate(s.U),np.concatenate(s.T)
LINE=dict(w=([0,14,26,38,50,60,70,80,88,100,112,124,140,180],[.0790,.0765,.0680,.053,.036,.020,.010,-.008,.018,.034,.016,-.030,-.066,-.074]),m=([0,14,26,36,41,47,55,64,72,80,88,100,112,124,140,180],[.0750,.0745,.0760,.069,.056,.040,.030,.018,-.012,-.022,.010,.032,.012,-.040,-.080,-.088]))
def shell(who,Q,F,hx):
    e=E0[who]['e']; C=np.array([hx+.010,e+.030,0.]); T=np.concatenate([Q[F][:,[0,1,2]],Q[F][:,[0,2,3]]]); T=T[(T[:,:,1]>e-.16).all(1)&(np.abs(T[:,:,2])<.13).all(1)]
    pole=np.array([-.50,.86,0]) if who=='w' else np.array([-.42,.91,.0]); pole/=np.linalg.norm(pole); f=np.array([pole[1],-pole[0],0]); r=np.array([0,0,1.]); nf,nt=96,30; ph=np.linspace(0,2*np.pi,nf+1); la,lh=LINE[who]
    th=np.linspace(.02,2.75,90); D=(np.cos(th)[None,:,None]*pole+np.sin(th)[None,:,None]*(np.cos(ph)[:,None,None]*f+np.sin(ph)[:,None,None]*r)); 
    # a smooth skull: ears are left out by limiting the half width
    R=cast(C,D.reshape(-1,3),T).reshape(len(ph),-1); X=C+D*R[...,None]; lim=np.abs(X[...,2])>.080 if who=='w' else np.abs(X[...,2])>.083; R=np.where(lim,(.080 if who=='w' else .083)/np.maximum(np.abs(D[...,2]),1e-6),R); R=np.where(np.isnan(R),.09,R)
    for _ in range(3): R[:,1:-1]=(R[:,:-2]+2*R[:,1:-1]+R[:,2:])/4; R[:-1]=(np.roll(R[:-1],1,0)+2*R[:-1]+np.roll(R[:-1],-1,0))/4; R[-1]=R[0]
    X=C+D*R[...,None]; al=np.degrees(np.arctan2(np.abs(X[...,2]),X[...,0]-C[0])); ins=X[...,1]-e-PC(la,lh)(al); k=np.argmax(ins<0,1); tb=np.zeros(len(ph))
    for i in range(len(ph)): a,b=ins[i,k[i]-1],ins[i,k[i]]; tb[i]=th[k[i]-1]+(th[k[i]]-th[k[i]-1])*a/(a-b)
    tt=np.linspace(0,1,nt)**1.0; TH=tb[:,None]*(1-tt)+.03*tt; RR=np.stack([np.interp(TH[i],th,R[i]) for i in range(len(ph))]); DD=np.cos(TH)[...,None]*pole+np.sin(TH)[...,None]*(np.cos(ph)[:,None,None]*f+np.sin(ph)[:,None,None]*r); return C,ph,tt,TH,RR,DD,e,pole
def hair(who,Q,F,hx):
    C,ph,tt,TH,RR,DD,e,pole=shell(who,Q,F,hx); H=Hair(); X=Hair(); rng=np.random.default_rng(4); fr=np.cos(ph)[:,None]; PHI=np.broadcast_to(ph[:,None],TH.shape); G0=C+DD*RR[...,None]; sp=lambda f,t,o:(lambda a,b:(lambda i,j,u,v:(G0[i,j]*(1-u)+G0[i+1,j]*u)*(1-v)+(G0[i,j+1]*(1-u)+G0[i+1,j+1]*u)*v+DD[i,j]*o)(int(a),int(b),a-int(a),b-int(b)))((f%(2*np.pi))/(2*np.pi)*(len(ph)-1)*.99999,np.clip(t,0,.999)*(len(tt)-1)); rise=np.sqrt(np.clip(tt/.13,0,1)*(2-np.clip(tt/.13,0,1)))[None]
    if who=='w':
        lump=.0016*np.cos(PHI*17)+.0011*np.cos(PHI*29+1.); th=-.0015+rise*(.0125+.006*np.sin(np.pi*tt)[None]*np.clip(fr,0,1)+lump*np.sin(np.pi*np.clip(tt*1.1,0,1))[None]); th=th*(1-.35*ss(.85,1,tt))[None]
        P=C+DD*(RR+th)[...,None]; U=np.stack([PHI/(2*np.pi),.12+.86*np.broadcast_to(tt,TH.shape)],-1); H.grid(P,U); tie=C+pole*(np.nanmean(RR[:,-1])+.012)
        # pony tail: a full loop over the tie, then down behind her right shoulder
        a=np.linspace(0,2*np.pi,13); 
        for dz,up,dw,ln,ro,wd in((0,.037,-.060,-.262,-.004,.027),(-.019,.027,-.056,-.225,.006,.022),(.019,.027,-.056,-.235,-.012,.022),(-.010,.031,-.075,-.250,.010,.022),(.012,.033,-.078,-.205,-.006,.020)):
            H.lock([tie+[0,-.004,dz*.35],tie+[-.012,up*.72,dz*1.25],tie+[-.052,up*.45,dz*1.25],tie+[dw-.022,-.070,dz*1.1+.020],tie+[dw-.012,-.150,dz*.9+.048],tie+[dw+.012+ro,ln,dz*.9+.066+ro]],[.010,.021 if dz else .024,wd*1.0,wd,wd*.8,.0012],[.010,.017,.018,.016,.012,.001],rng.random()*.8,n=22,m=10,tail=[0,.25,.8,1,1,1],uw=.10)
        m=22; b=np.linspace(0,2*np.pi,m+1); f=np.array([pole[1],-pole[0],0]); r=np.array([0,0,1.]); c=np.linspace(0,2*np.pi,9); ring=(tie+pole*.002)[None,None]+(np.cos(b)[:,None,None]*f+np.sin(b)[:,None,None]*r)*(.0165+.0062*np.cos(c))[None,:,None]+pole*(.0085*np.sin(c))[None,:,None]; H.grid(ring,np.full((m+1,9,2),.04))
        # loose strands in front of the ears
        for s,k in((-1,1.),(1,.9)):
            z=lambda v:v*s
            X.lock([[hx+.100,e+.083,z(.030)],[hx+.092,e+.055,z(.0600)],[hx+.066,e+.018,z(.0815)],[hx+.052,e-.030,z(.0850)],[hx+.050,e-.070*k,z(.0800)],[hx+.054,e-.100*k,z(.0900)]],[.0015,.0052,.0050,.0036,.0024,.0003],[.0012,.0030,.0028,.0022,.0016,.0003],.1,side=[.6,0,-.8*s],n=20,m=6,uw=.02)
            X.lock([[hx+.104,e+.084,z(.022)],[hx+.100,e+.060,z(.0520)],[hx+.080,e+.026,z(.0745)],[hx+.070,e-.004,z(.0800)],[hx+.066,e-.026,z(.0775)]],[.0010,.0040,.0032,.0018,.0003],[.001,.0022,.002,.0012,.0003],.3,side=[.6,0,-.8*s],n=16,m=6,uw=.02)
        # parted front: soft locks swept back over the hair line
        for i,(z0,w0) in enumerate(((.012,.012),(.034,.012),(.054,.010),(-.012,.012),(-.034,.012),(-.054,.010))): lockon(H,C,DD,RR,ph,tt,np.arctan2(z0,.085),w0,.0150,.004,(.0,.9),i*.13)
        return (H,X),[tie.round(4).tolist(),(tie+[-.060,-.215,.055]).round(4).tolist()]
    top=ss(.25,.75,DD[...,1]); front=np.clip(DD[...,0],0,1); th=-.0015+rise*(.0055+.020*top*(1-.75*ss(.25,.75,np.abs(DD[...,2])))+.006*top*front+.0012*np.cos(PHI*23)*np.sin(np.pi*tt)[None]); P=C+DD*(RR+th)[...,None]; H.grid(P,np.stack([PHI/(2*np.pi),.12+.86*np.broadcast_to(tt,TH.shape)],-1))
    # swept locks: from his right to his left and up, short and pointed
    g=lambda x,z:(lambda d:C+d*(np.interp(0,[0,1],[0,0])+R0(d)))(np.array([x,1,z])/np.linalg.norm([x,1,z]))
    DF=DD.reshape(-1,3); RF=(RR+th).reshape(-1)
    def R0(d): i=np.argsort(-(DF@d))[:4]; return RF[i].mean()
    for i in range(44):
        row=i%5; x=1.05-.42*row+rng.normal(0,.05); z=.95-1.55*((i//5)+rng.random()*.5)/9; dx=-.30-.10*rng.random(); L=-(.85+.2*rng.random()); w=.0085+rng.random()*.004; pts=[]
        for q in range(5): f=q/4; v=np.array([x+dx*f,1,z+L*f]);v/=np.linalg.norm(v); pts.append(C+v*(R0(v)+(-.007,-.0005,.0012,.0010,-.0020)[q]))
        H.lock(pts,[.001,w,w*.9,.0006],[.001,.0036,.0034,.0006],rng.random()*.9,side=[1,0,.2],n=12,m=8,uw=.05)
    for i,f in enumerate(np.linspace(.86,-.80,15)):
        d=-.40-.05*rng.random(); o=.016*(1-.95*ss(.35,1.05,abs(f+d))); H.lock([sp(f,.03,-.004),sp(f+d*.16,.11,.0055+o*.25),sp(f+d*.42,.22,.008+o*.55),sp(f+d*.75,.34,.009+o*.85),sp(f+d,.55,.007+o*.85)],[.0010,.0100,.0110,.0085,.0008],[.001,.0040,.0050,.0040,.0008],rng.random()*.9,side=[0,-.25,1],n=16,m=8,uw=.05)
    return (H,X),None
def lockon(H,C,DD,RR,ph,tt,a,w,th,lift,rng_,u):
    i=int(round((a%(2*np.pi))/(2*np.pi)*(len(ph)-1))); k=[int(x*(len(tt)-1)) for x in np.linspace(.02,.92,6)]; o=[-.002,.0105,.0150,.0145,.012,.004]; p=[C+DD[i,j]*(RR[i,j]+o[n]) for n,j in enumerate(k)]; H.lock(p,[.004,w,w*1.05,w*.9,w*.6,.003],[.002,.0050,.0060,.0055,.004,.002],u,side=np.cross(DD[i,k[2]],np.array(p[3])-p[2]),n=16,m=8,uw=.05)
def hairtex(who,path,H):
    n=1024;h=512; rng=np.random.default_rng(2); base,mid,hi=hexc(H[0]),hexc(H[1]),hexc(H[2]); v=1-(np.arange(h)+.5)/h; t=(v-.12)/.86
    def noise(k,seed): r=np.random.default_rng(seed).random(k); r=np.r_[r,r[0]]; return np.interp(np.arange(n)/n*k,np.arange(k+1),r)
    s=.5*noise(150,1)+.3*noise(60,2)+.2*noise(330,3); s=(s-s.min())/(s.max()-s.min()); o=mid+(base-mid)*ss(.46,.62,s)[None,:,None]*.75*np.ones((h,1,1)); a=.50+.07*(noise(24,5)-.5); w=.05+.07*noise(40,6); g=np.exp(-((t[:,None]-a[None])/w[None])**2)*ss(.42,.55,noise(120,7))[None]; o=o+(hi-o)*(np.clip(g,0,1)*(.85 if who=='w' else .45))[...,None]
    o=o+(base*.72-o)*(ss(.80,.92,noise(90,8))[None]*.8)[...,None]; o=o*(.80+.20*ss(-.02,.12,t))[:,None,None]; o[v<.085]=hexc('#2F7C87'); Image.fromarray((np.clip(o,0,1)*255+.5).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.7)).save(path,quality=88,method=6)
