"""The exercise man and woman in a drawn style (Dec 2026): one body mesh, sportswear painted by place on the body,
so it fits like a second skin and never cuts through. Colours are flat; js/home-exercise-body.js adds the two-tone shade and the outline.
Run: OUT=<folder>/ python3 toon.py"""
import sys;sys.path.insert(0,'/root/w/fig')
from build import *
import textures as T_
from textures import restmap,hexc,img,arr,op,ss
from PIL import ImageDraw
import head as HD, face as FC, features as FT
N=2048
C=dict(w=dict(skin='#FBD9C6',hair=('#30241E','#49382F','#6E564A'),lip='#DB8078',line='#A8685A'),m=dict(skin='#F0BA95',hair=('#241E1B','#38302B','#4C423B'),lip='#DE9F7E',line='#9A5A41'))
TOP,SHORT,TEAL,DARK='#4B555F','#384149','#33858F','#1C262D'
def region(who,x,y,z,j):
    """signed places, positive inside: shirt or sports top, shorts"""
    az=np.abs(z); sh=np.array(j['R']['sh']);el=np.array(j['R']['el']);nk=j['nk'];hy=j['R']['hip'][1]
    al=((x-sh[0])*(el[0]-sh[0])+(y-sh[1])*(el[1]-sh[1])+(az-sh[2])*(el[2]-sh[2]))/((el-sh)**2).sum()
    if who=='m':
        band=hy+.085; arm=(az>sh[2]-.03)&(al>.0)
        top=np.minimum(y-band, nk[1]-.030-.42*(x-nk[0])+(az/.07)**3*.045-y); top=np.where(arm,np.minimum(top,(.66-al)*.25),top)
        # below the arm pit the arms hang beside the body
        hem=hy-.31
    else:
        band=hy+.128; bot=band+.112; a=az/.070; s0=np.where(x>nk[0]+.02,nk[1]-.118,nk[1]-.090); scoop=np.where(az<.070,s0+(nk[1]+.03-s0)*np.clip(a,0,1)**4,9)
        zo=np.interp(y,[bot+.095,bot+.105,bot+.16,nk[1]-.05,nk[1]+.02],[.21,.140,.124,.116,.110]); top=np.minimum(np.minimum(y-bot,scoop-y),zo-az); top=np.where(y>nk[1]+.045,-1,top); hem=hy-.185
    short=np.minimum(np.minimum(band-y,y-hem),np.where(az>.235,-1,1)); return top,short,dict(band=band,hem=hem,al=al)
def smooth(P,F,m,n):
    A=np.concatenate([np.stack([F[:,k],F[:,(k+1)%4]],1) for k in range(4)]); A=np.concatenate([A,A[:,::-1]]); Q=P.copy()
    cnt=np.bincount(A[:,0],minlength=len(P)).astype(float)
    for _ in range(n):
        s=np.zeros_like(Q); np.add.at(s,A[:,0],Q[A[:,1]]); Q=np.where(m[:,None],Q*.4+.6*s/np.maximum(cnt,1)[:,None],Q)
    return Q
def joints(P,who,g,eye):
    J=lambda n:(joint(P,n)[[2,1,0]]*np.array([1,1,-1])/10).round(4).tolist(); jo={}
    for s in 'LR':
        jo[s]={k:J(f'{n}.{s}____head') for k,n in dict(cl='clavicle',sh='upperarm01',el='lowerarm01',wr='wrist',kn='finger3-1',t3='finger1-2',i='finger2-1',l='finger5-1',t1='finger1-1',t2='finger1-3',hip='upperleg01',ne='lowerleg01',an='foot',to='toe1-1',to5='toe5-1').items()}
        jo[s]['f']=[[J(f'finger{n}-{k}.{s}____head') for k in(1,2,3)]+[J(f'finger{n}-3.{s}____tail')] for n in(2,3,4,5)]
    jo['dw']=.014 if who=='m' else -.007; jo['lm']=dict(lip=J('oris05____tail'),nose=J('oris04.L____head'),corner=J('oris03.L____tail'),chin=J('oris02____head'),eye=J('eye.L____tail'),ec=eye[0],er=eye[1]); jo.update(nk=J('neck01____head'),hd=J('head____head'),wa=J('spine03____head'),floor=round(float(g),4)); return jo
def bighead(P,k,drop=0.,wide=0.):
    """drawn people have a slightly larger head"""
    c=joint(P,'neck02____head'); h=joint(P,'head____head'); t=ss(c[1],h[1]+.2,P[:,1])*(np.abs(P[:,0])<1.6); P=P+(P-c)*(k*t)[:,None]; a=np.abs(P[:,0])<1.6; n=joint(P,'neck01____head'); f=ss(n[1]-.1,h[1]-.25,P[:,1])*a; w=f*(1-ss(h[1]-.45,h[1]-.1,P[:,1])); P=P.copy(); P[:,[0,2]]+=(P[:,[0,2]]-np.array([0,n[2]+.15]))*(wide*w)[:,None]; P[:,1]-=drop*f; return P
def make(who,P,items):
    P=bighead(P,.14,.2,.13) if who=='w' else bighead(P,.11,0.,.08)
    hx=joint(P,'head____head')[2]/10; o=Out(); BP=HD.warp(who,axes(P),hx); g=BP[:,1][:13380].min(); F=B['faceVerts'].reshape(-1,4).astype(int);FU=B['faceUVs'].reshape(-1,4).astype(int);UV=B['uvs'].reshape(-1,2); hide=np.zeros(NV,bool); body=(F<13380).all(1); later=[];tail=[];eye=None
    for name,f in items:
        if name=='hair': continue
        m,r,p,ref,w=proxy(P,f); Q=HD.warp(who,axes(p),hx); uvs=r['uvs'].reshape(-1,2)
        if name=='eye': uvs=HD.eyeuv(who,Q)
        ww=np.maximum((W[ref]*w[...,None]).sum(1),0); ww/=ww.sum(1,keepdims=True); q,qu=split(r,lambda u,v:u>-1)
        if name=='shoe':
            dv=np.array(r['deleteVerts']).astype(int); hide[dv[(dv<13380)]]=1; hide[:13380]&=BP[:13380,1]<g+.088; k=(Q[q][:,:,1]<g+.105).all(1); q,qu=q[k],qu[k]
            for s in 'LR': ww[:,IX['ft'+s]]+=ww[:,IX['si'+s]]+ww[:,IX['sh'+s]]; ww[:,IX['si'+s]]=0; ww[:,IX['sh'+s]]=0
        else:
            ww[:]=0; ww[:,IX['head']]=1
            if name=='hair' and f in TAILS:
                r0,r1,y0,y1=TAILS[f]; hx=(joint(P,'head____head')[2])/10; up=.075; Q[:,1]+=up*ss(hx-.025,hx-.10,Q[:,0]); r0=[r0[0]-.004,r0[1]+up,0]; r1=[r1[0],r1[1]+up,0]; y0+=up; y1+=up; h=(joint(P,'head____head')[[2,1,0]]*np.array([1,1,-1])/10); t=np.clip((h[1]+y0-Q[:,1])/(y0-y1),0,1)*np.clip((h[0]-.075-Q[:,0])/.02,0,1); t=t*t*(3-2*t); ww[:,IX['tail']]=t; ww[:,IX['head']]=1-t; tail=[(h+r0).round(4).tolist(),(h+r1).round(4).tolist()]
        if name=='eye': e=Q[np.unique(q)]; e=e[e[:,2]>0]; eye=(((e.min(0)+e.max(0))/2).round(4).tolist(),round(float((e.max(0)-e.min(0))[1]/2),4))
        if name=='eye': continue
        later.append((name,Q,q,qu,uvs,pick4(halves(ww))))
    j=joints(P,who,g,eye); Q=BP[:13380]; top,short,_=region(who,Q[:,0],Q[:,1],Q[:,2],j); cl=np.maximum(top,short)>0
    Q=smooth(Q,F[body],(top>-.004)&(np.abs(Q[:,2])<.2),10 if who=='w' else 5); Q=smooth(Q,F[body],(short>0)&(Q[:,1]>j['R']['hip'][1]-.12),4)
    n=normals(Q,F[body]); Q=Q+n*(ss(-.004,.010,np.maximum(top,short))*.0035)[:,None]; n=normals(Q,F[body])
    # clean, simple shading on the face: light falls on a smoothed copy of the head
    hd=(Q[:,1]>HD.E0[who]['e']-.15)&(np.abs(Q[:,2])<.12); N2=normals(smooth(Q,F[body],hd,60),F[body]); el=(Q-np.array([hx+.045,HD.E0[who]['e']-.015,0]))/np.array([.115,.165,.085])**2; el/=np.linalg.norm(el,axis=1)[:,None]; N2=N2*.3+el*.7; fw=ss(hx+.03,hx+.07,Q[:,0])*ss(HD.E0[who]['e']+(-.105 if who=='w' else -.125),HD.E0[who]['e']+(-.070 if who=='w' else -.085),Q[:,1])*hd; n=n*(1-fw[:,None])+N2*fw[:,None]; n/=np.linalg.norm(n,axis=1)[:,None]
    fp,fq,fu,fn,Q2,Q3,gone=FC.patch(who,Q,F[body],hx); i=nearest(fp,Q); t=np.hypot(fu[:,0]-.5,fu[:,1]-.5)/.49; el=(fp-np.array([hx+.030,HD.E0[who]['e']-.015,0]))/np.array([.125,.170,.090])**2; el/=np.linalg.norm(el,axis=1)[:,None]; fr=(1-ss(.35,.88,t))[:,None]*.62
    kb=ss(.92,1.,t)[:,None]; fn=(fn*.45+el*.55)*(1-fr)+np.array([.86,.42,-.10])*fr; fn=fn*(1-kb)+n[i]*kb; fn/=np.linalg.norm(fn,axis=1)[:,None]; later.append(('eye',fp,fq,fq,fu,pick4(halves(W)[:13380][i]),fn))
    hs,tl=HD.hair(who,Q3,F[body],hx); tail=tl or []
    for nm,h in zip(('hair','brow'),hs): # 'brow' holds the fine strands, which get no outline
        if h.n: hp,hf,hu,ht=h.done(); hw=np.zeros((len(hp),len(BONES)),np.float32); hw[:,IX['tail']]=ht; hw[:,IX['head']]=1-ht; later.append((nm,hp,hf,hf,hu,pick4(hw)))
    Q=Q2
    keep=body&~hide[F].any(1); o.add('skin',Q,F[keep],FU[keep],UV,pick4(halves(W)),n)
    for x in later: o.add(*x)
    j['jaw']=[round(float(hx),4),round(HD.E0[who]['e'],4),-HD.E0[who]['chin']+.004]
    if tail: j['tail']=tail
    o.save(who,j,{})
def edge(M,on,mask,cap=3500):
    """places in the body where a painted area ends"""
    e=np.zeros_like(mask)
    for a,s in((0,1),(1,1)):
        q=np.roll(mask,s,a)!=mask; q&=np.roll(on,s,a)&on; q&=np.sqrt(((np.roll(M,s,a)-M)**2).sum(2))<.006; e|=q
    p=M[e]; rng=np.random.default_rng(1); return p[rng.permutation(len(p))[:cap]] if len(p)>cap else p
def dist(M,sel,P):
    d=np.full(M.shape[:2],9.,np.float32); Q=M[sel].astype(np.float32);P=P.astype(np.float32); o=np.empty(len(Q),np.float32); pp=(P**2).sum(1)
    for a in range(0,len(Q),6000): q=Q[a:a+6000]; o[a:a+6000]=np.sqrt(np.maximum(((q**2).sum(1)[:,None]+pp-2*q@P.T).min(1),0))
    d[sel]=o; return d
def near(M,on,pts,lo,hi): return on&(M>=np.array(lo)).all(2)&(M<=np.array(hi)).all(2)
def paint(who):
    M,j=restmap(who,'skin',N); c=C[who]; on=M[...,0]<8; x,y,z=M[...,0],M[...,1],M[...,2]; az=np.abs(z); o=np.broadcast_to(hexc(c['skin']),(N,N,3)).copy()
    def over(col,m,k=1.):
        nonlocal o; m=np.clip(m,0,1)[...,None]*k; o=o*(1-m)+hexc(col)*m
    def stroke(col,line,w,k=1.,mir=True,front=True,soft=.0007,sel=None):
        """a pen line through places (side, height), drawn on the front (or back) of the body"""
        p=np.array(line,float); u=az if mir else z; d=np.full((N,N),9.,np.float32); s=on&(u>p[:,0].min()-.012)&(u<p[:,0].max()+.012)&(y>p[:,1].min()-.012)&(y<p[:,1].max()+.012)
        s&=(x>j['nk'][0]+.02) if front else (x<j['nk'][0]); s=s if sel is None else s&sel; q=np.stack([u[s],y[s]],1); b=np.full(len(q),9.); t_=np.zeros(len(q)); L=len(p)-1
        for i in range(L):
            a,e=p[i],p[i+1]; v=e-a; t=np.clip(((q-a)@v)/max(v@v,1e-12),0,1); dd=np.sqrt(((q-a-t[:,None]*v)**2).sum(1)); k_=dd<b; b[k_]=dd[k_]; t_[k_]=(i+t[k_])/L
        d[s]=b-w*(.45+.55*np.sin(np.pi*np.clip(t_,.04,.96))); over(col,1-ss(-soft,soft,d),k)
    # clothes
    top,short,R=region(who,x,y,z,j); al=R['al']; e=.0012; mt=ss(-e,e,top)*on; ms=ss(-e,e,short)*on; over(TOP,mt); over(SHORT,ms); hy=j['R']['hip'][1]
    dt=dist(M,on&(np.abs(top)<.05),edge(M,on,top>0)); ds=dist(M,on&(np.abs(short)<.03),edge(M,on,short>0)); T=(top>0)&on; S=(short>0)&on
    def line(m,d,w,col): over(col,(1-ss(w-.0011,w+.0011,np.abs(d)))*m)
    band=R['band']; hem=R['hem']; hl=.028 if who=='m' else .032
    if who=='m':
        f=j['nk'][1]-.030-.42*(x-j['nk'][0])+(az/.07)**3*.045-y; col=(f<.022)&(az<.12)
        zl=np.interp(y,[band,band+.10,band+.20,band+.27,band+.33,band+.40,band+.44],[.072,.074,.082,.108,.121,.098,.070]); tor=al<.02
        low=band+.115+(np.clip(.150-az,0,.1))*1.2; arm=j['R']['sh'][1]-.062
        side=ss(-e,e,y-low)*ss(-e,e,arm+.020-y)*ss(-e,e,az-zl)*T*(al<.13); over(TEAL,side)
        under=T*(az>.16)*ss(-e,e,.12-np.abs(al-.42)*0-.12+ (j['R']['sh'][1]-(al*(j['R']['sh'][1]-j['R']['el'][1])) - y - .056)); over(TEAL,under*(al>.12)*(al<.0))
        cap=T*ss(-e,e,y-(j['R']['sh'][1]+.044+(az-.07)*.10))*ss(-e,e,az-.050)*ss(-e,e,.19-az); over(TEAL,cap)
        line(T*(az<.17)*(y<j['nk'][1]-.02),az-zl,.0032,TEAL); line(T*(az<.17),np.abs(az-zl)-.0045,.0009,DARK)
        over('#5A646E',T*col*1.); line(T*(az<.13),f-.022,.0012,DARK)
        cu=(al>.3)*T*(az>j['R']['sh'][2]-.03)*(y>j['R']['hip'][1]+.2); line(cu,(.66-al)*.25-.016,.0010,DARK)
    else:
        bot=band+.112; over(TEAL,T*(1-ss(.0085,.0105,dt))*(y>bot+.03)); line(T*(y>bot+.03),dt-.0105,.0010,DARK)
        over(TEAL,T*ss(-e,e,bot+.026-y)); line(T,y-bot-.026,.0011,DARK)
        zs=np.interp(y,[bot+.02,bot+.075,bot+.12,bot+.16],[.098,.112,.112,.095]); side=ss(-e,e,az-zs)*T*(y<bot+.135)*(y>bot+.026); over(TEAL,side); line(T*(y<bot+.14)*(y>bot+.026),az-zs,.0011,DARK)
        # slanting teal bar on the strap
        q=y-(bot+.150)+(az-.085)*.55; over(TEAL,T*(1-ss(.0065,.0085,np.abs(q)))*(az>.055))
    over(TEAL,S*ss(-e,e,y-(band-hl))); line(S,y-(band-hl),.0011,DARK); line(S,y-hem-.014,.0016,TEAL)
    fr=x-(j['R']['hip'][0]*.6+j['R']['ne'][0]*.4); lg=(hy-.02-y)/(hy-.02-hem); tw=np.interp(lg,[-.1,.25,.6,1.],[-.09,-.035,.012,.040]); out=az>np.interp(y,[hem,hy],[.115,.09]); line(S*out*(lg>-.05)*(y>hem+.014),fr-tw,.0022,TEAL)
    over(DARK,(1-ss(.0008,.0026,np.abs(np.where(dt<8,dt,9))))*on*(top>-.004)); over(DARK,(1-ss(.0008,.0026,np.where(ds<8,ds,9)))*on*(short>-.004))
    # drawn lines on the skin
    nk=j['nk'];kn=j['R']['ne'];ln=c['line']
    if who=='w':
        stroke(ln,[(.012,nk[1]-.066),(.035,nk[1]-.058),(.075,nk[1]-.048),(.110,nk[1]-.040)],.0016,.75,sel=top<0)
        stroke(ln,[(0,band+.036),(0,band+.022)],.0026,.8,mir=False); stroke(ln,[(0,band+.095),(0,band+.050)],.0012,.35,mir=False); stroke(ln,[(.050,band+.088),(.058,band+.050),(.052,band+.020)],.0012,.35)
    stroke(ln,[(.024,nk[1]+.030),(.017,nk[1]+.002),(.010,nk[1]-.015 if who=='m' else nk[1]-.045)],.0013,.28,sel=top<0)
    kz=kn[2]; stroke(ln,[(kz-.030,kn[1]+.030),(kz-.036,kn[1]+.002),(kz-.024,kn[1]-.030)],.0017,.7); stroke(ln,[(kz+.028,kn[1]+.026),(kz+.036,kn[1]+.000),(kz+.026,kn[1]-.026)],.0017,.7)
    if 0: face(who,o_:=dict(over=over,stroke=stroke,x=x,y=y,z=z,az=az,on=on,j=j,c=c))
    e0=HD.E0[who]['e']; o=o
    al=np.degrees(np.arctan2(az,x-j['hd'][0]-.010)); hl=y-e0-HD.PC(*HD.LINE[who])(np.clip(al,0,180)); over(c['hair'][1],ss(.000,.004,hl)*(y>e0-.10)*(az<.081)*on)
    pad=np.asarray(Image.fromarray((on*255).astype(np.uint8))).astype(np.float32)/255; im=img(o); a=arr(im)
    for _ in range(3): # let colours run past the edge of each piece
        b=arr(img(a*pad[...,None]).filter(ImageFilter.BoxBlur(2)));k=arr(Image.fromarray((pad*255).astype(np.uint8)).filter(ImageFilter.BoxBlur(2))); f=(pad<.5)&(k>.02); a[f]=(b/np.maximum(k,1e-3)[...,None])[f]; pad=np.maximum(pad,f)
    img(a).save(O+f'person-{who}-skin.webp',quality=90,method=6)
def facetex(who):
    n=1024; M,j=restmap(who,'eye',n); on=M[...,0]<8; p=HD.PIC[who]; x,y,z=M[...,0]-j['hd'][0],M[...,1]-HD.E0[who]['e'],M[...,2]; o=np.broadcast_to(hexc(C[who]['skin']),(n,n,3)).copy(); c,a=FT.features(who); u=(p['cx']-z/p['s'])*2;v=(p['ey']-y/p['s'])*2; f=on&(x>.02)&(u>1)&(u<1677)&(v>1)&(v<2237)
    pm=c*a[...,None]; cc,aa=HD.samp(pm,a,u[f],v[f]); o[f]=o[f]*(1-aa[:,None])+cc
    al=np.degrees(np.arctan2(np.abs(z),x-.010)); hl=y-HD.PC(*HD.LINE[who])(np.clip(al,0,180)); m=(ss(.000,.003,hl)*on)[...,None]; o=o*(1-m)+hexc(C[who]['hair'][1])*m; img(o).save(O+f'person-{who}-eye.webp',quality=92,method=6)
def face(who,d):
    over,stroke,x,y,z,az,j,c=(d[k] for k in('over','stroke','x','y','z','az','j','c')); L=j['lm']; lip,cor,chin,ec,er=L['lip'],L['corner'],L['chin'],L['ec'],L['er']; fr=x>lip[0]-.075; ln=c['line']; my=lip[1]-.0065; u=(ec[1]-lip[1])/.055
    if who=='w':
        mw=.0250; cy=lambda t:my+.0062*t**2-.0010*np.cos(t*np.pi*2)*(np.abs(t)<.5)
        t=np.clip(az/mw,0,1); up=cy(t)+(.0070*(1-t**1.6))*(1-.28*np.exp(-(az/.0028)**2)); lo=cy(t)-.0088*(1-t**2.2); over(c['lip'],ss(-.0006,.0006,up-y)*ss(-.0006,.0006,y-lo)*(az<mw)*fr)
        stroke('#7E3F36',[(a*mw*1.08,cy(a)) for a in np.linspace(0,1.06,9)],.0012)
        ch=np.exp(-(((y-(ec[1]-.030*u))/.012)**2+((z.__abs__()-ec[2]*1.35)/.016)**2))*fr; over('#F3A596',ch,.45)
        stroke(ln,[(.0045,my+.026*u),(.0085,my+.0248*u),(.0118,my+.0275*u)],.0009,.9)
    else:
        mw=.0225; stroke('#7A4030',[(a*mw,my-.0008*a**2) for a in np.linspace(0,1,7)],.0011); stroke(ln,[(0,my-.0125),(.009,my-.0118)],.0011,.8)
        stroke(ln,[(.0030,my+.0232*u),(.0085,my+.0225*u),(.0140,my+.0255*u),(.0145,my+.0305*u)],.0010,.95)
        stroke(ln,[(.0115,ec[1]+.010),(.0088,ec[1]-.006),(.0100,ec[1]-.016)],.0008,.35)
    # eyebrows, drawn
    b=ec[1]; z0=ec[2]; bc='#3A2820' if who=='w' else '#271C17'
    if who=='w': stroke(bc,[(z0-.0165,b+.0195),(z0-.004,b+.0225),(z0+.009,b+.0235),(z0+.0215,b+.0175)],.0024)
    else: stroke(bc,[(z0-.0175,b+.0165),(z0-.005,b+.0190),(z0+.010,b+.0195),(z0+.0220,b+.0145)],.0033)
    # eye outline: close to the eyeball
    de=np.sqrt((x-ec[0])**2+(y-ec[1])**2+(az-ec[2])**2); upg=y>ec[1]-.0015
    over('#2A1A15',(1-ss(er+(.0007 if who=='w' else .0003),er+(.0017 if who=='w' else .0010),de))*upg*(x>ec[0])); over(ln,(1-ss(er+.0001,er+.0008,de))*(~upg)*(x>ec[0]),.35)
    # colour of the scalp under the hair
    if who=='w': h=ec[1]+.0600-np.clip((az-.022)/.045,0,2)**2*.030; over(c['hair'][1],ss(-.0009,.0009,y-h)*(x>ec[0]-.09)*(az<.085)); over(c['hair'][1],ss(-.002,.002,y-ec[1]+.01)*(x<j['hd'][0]-.03))
    else: over(c['hair'][1],ss(-.0009,.0009,y-(ec[1]+.062))); over(c['hair'][1],ss(-.002,.002,y-ec[1]+.02)*(x<j['hd'][0]-.03))
def shoe(who):
    M,j=restmap(who,'shoe',1024); on=M[...,0]<8; x,y=M[...,0],M[...,1]; g=j['floor']; a=arr(op('outfit_shoes05.jpg',1024)); l=a@np.array([.3,.59,.11],np.float32); o=np.where((l>.38)[...,None],hexc('#56606B'),hexc('#454E58'))
    an=j['R']['an']; to=j['R']['to']; k=(x-an[0])/(to[0]-an[0]); ov=lambda c_,m:o*(1-np.clip(m,0,1)[...,None])+hexc(c_)*np.clip(m,0,1)[...,None]
    t=k+(y-g)*2.2; o=ov(TEAL,ss(-.01,.01,t-.52)*ss(-.01,.01,.80-t)*(y<g+.075)*(np.abs(np.abs(M[...,2])-(an[2]+(to[2]+j['R']['to5'][2])/2)/2)>.022)); o=ov(TEAL,ss(-.001,.001,g+.026-y)); o=ov('#17343C',ss(-.001,.001,g+.009-y)); o=ov('#1C262D',1-ss(.0008,.0022,np.abs(y-g-.026)))
    o=np.where(on[...,None],o,hexc('#454E58')); img(o).filter(ImageFilter.GaussianBlur(.6)).save(O+f'person-{who}-shoe.webp',quality=88,method=6)
def hair(who,f):
    im=op(f,1024); a=arr(im); l=arr(im.convert('RGB').filter(ImageFilter.GaussianBlur(1.6)))@np.array([.3,.59,.11],np.float32); al=a[...,3]; m=al>.5; q=np.percentile(l[m],[12,88]); h=C[who]['hair']; w=.11*(q[1]-q[0]+.05)
    o=hexc(h[0])+(hexc(h[1])-hexc(h[0]))*ss(q[0]-w,q[0]+w,l)[...,None]; o=o+(hexc(h[2])-o)*ss(q[1]-w,q[1]+w,l)[...,None]; o=np.where(m[...,None],o,hexc(h[1])); al=ss(.35,.65,al)
    if who=='w': X,j=restmap(who,'hair',1024); d=np.sqrt(((X-np.array(j['tail'][0])-[.030,.022,0])**2).sum(2)); #print('tie',d.min())
    Image.fromarray((np.dstack([o,al])*255+.5).astype(np.uint8)).save(O+f'person-{who}-hair.webp',quality=86,method=6)
def eyes(who):
    n=1024; im=Image.new('RGB',(n,n),'#FFFBF7'); d=ImageDraw.Draw(im); k=n/500
    for cx,cy in((353,149),(145,355)):
        for r,col in((66,'#2B1912'),(59,'#6B4431' if who=='w' else '#5A3B2B'),(29,'#150D0A')): d.ellipse([(cx-r)*k,(cy-r)*k,(cx+r)*k,(cy+r)*k],fill=col)
    im=im.convert('RGBA'); a=Image.new('L',(n,n),255); ImageDraw.Draw(a).rectangle([430*k,430*k,n,n],fill=0); im.putalpha(a)
    im.resize((512,512),Image.LANCZOS).save(O+f'person-{who}-eye.webp',quality=90,exact=True)
def card(who,f,name,rgb,k):
    a=arr(op(f,256)).copy(); a[...,:3]=hexc(rgb); a[...,3]=ss(.12,.45,a[...,3])*k; Image.fromarray((a*255).astype(np.uint8)).save(O+f'person-{who}-{name}.webp',quality=88,exact=True)
if __name__=='__main__':
    who=sys.argv[1]; PW,PM=people('1',True); H=dict(w='hair_ponytail01',m='hair_short01')[who]; br=dict(w='001',m='012')[who]
    if 'tex' not in sys.argv: make(who,PW if who=='w' else PM,[('shoe','shoes_shoes05'),('eye','eyes_high-poly'),('hair',H)])
    paint(who); shoe(who); HD.hairtex(who,O+f'person-{who}-hair.webp',c0:=C[who]['hair']); facetex(who); 
