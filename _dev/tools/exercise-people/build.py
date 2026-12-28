"""Builds the two exercise people from the CC0 MakeHuman data: a small mesh file (.bin), its description (.json) and textures."""
import sys;sys.path.insert(0,'/root/w/fig')
from human import *
from PIL import Image,ImageFilter,ImageEnhance
import os;O=os.environ.get('OUT','/root/w/fig/out/'); TX=A+'textures/'
BONES=['pel','mid','che','nk1','nk2','head','clavL','clavR','uaL','uaR','ubL','ubR','faL','faR','fbL','fbR','haL','haR','tuL','tuR','tvL','tvR','thL','thR','tiL','tiR','shL','shR','siL','siR','ftL','ftR','toL','toR','jhL','jhR','jkL','jkR','jsL','jsR','jeL','jeR']+[f'f{n}{k}{s}' for n in(2,3,4,5) for k in(1,2,3) for s in 'LR']+['tail']
IX={b:i for i,b in enumerate(BONES)}
def bone(n):
    b,s=(n[:-2],n[-1]) if n[-2:] in('.L','.R') else (n,'')
    f={'root':'pel','pelvis':'pel','spine05':'pel','spine04':'mid','spine03':'mid','spine02':'che','spine01':'che','breast':'che','neck01':'nk1','neck02':'nk1','neck03':'nk2'}
    if b in f: return IX[f[b]]
    g={'clavicle':'clav','shoulder01':'clav','upperarm01':'ua','upperarm02':'ub','lowerarm01':'fa','lowerarm02':'fb','wrist':'ha','upperleg01':'th','upperleg02':'ti','lowerleg01':'sh','lowerleg02':'si','foot':'ft'}
    if b in g: return IX[g[b]+s]
    if b.startswith('metacarpal'): return IX['ha'+s]
    if b.startswith('finger1'): return IX[('tu' if b.endswith('-1') else 'tv')+s]
    if b.startswith('finger'): return IX['f'+b[6]+b[8]+s]
    if b.startswith('toe'): return IX['to'+s]
    return IX['head']
MAP=np.array([bone(b['name']) for b in bm['bones']])
NV=19158; W=np.zeros((NV,len(BONES)),np.float32)
for v in range(NV):
    for k in range(B['wOff'][v],B['wOff'][v+1]): W[v,MAP[B['wBone'][k]]]+=B['wVal'][k]
def halves(W):
    W=W.copy()
    for s in 'LR':
        for j,a,b in(('jh',['pel'],['th'+s]),('jk',['ti'+s,'th'+s],['sh'+s,'si'+s]),('js',['clav'+s,'che'],['ua'+s]),('je',['ub'+s,'ua'+s],['fa'+s,'fb'+s])):
            ia=[IX[x] for x in a];ib=[IX[x] for x in b]; sa=W[:,ia].sum(1);sb=W[:,ib].sum(1);m=np.minimum(sa,sb)
            fa=np.where(sa>0,(sa-m)/np.maximum(sa,1e-6),0);fb=np.where(sb>0,(sb-m)/np.maximum(sb,1e-6),0)
            W[:,ia]*=fa[:,None];W[:,ib]*=fb[:,None];W[:,IX[j+s]]+=2*m
    return W
def pick4(W):
    i=np.argsort(-W,1)[:,:4]; w=np.take_along_axis(W,i,1); w/=np.maximum(w.sum(1,keepdims=True),1e-6)
    q=np.floor(w*255+.5).astype(int); q[:,0]+=255-q.sum(1); return i.astype(np.uint8),np.clip(q,0,255).astype(np.uint8)
def axes(P): return np.stack([P[:,2],P[:,1],-P[:,0]],1)/10
def normals(P,F):
    n=np.zeros_like(P); a=np.cross(P[F[:,2]]-P[F[:,0]],P[F[:,3]]-P[F[:,1]])
    for k in range(4): np.add.at(n,F[:,k],a)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
class Out:
    def __init__(s): s.v=[];s.i=[];s.n=0;s.parts=[];s.k=0
    def add(s,name,P,F,FU,UV,W4,N=None):
        """P in final axes, F quads; vertices split where texture coordinates differ"""
        if N is None: N=normals(P,F)
        key=F.reshape(-1).astype(np.int64)*1000003+FU.reshape(-1); u,inv=np.unique(key,return_inverse=True); vi=(u//1000003).astype(int);ti=(u%1000003).astype(int)
        q=inv.reshape(-1,4); tri=[]
        for a in((0,1,2),(0,2,3)):
            t=q[:,a]; f=F[:,a]; tri.append(t[(f[:,0]!=f[:,1])&(f[:,1]!=f[:,2])&(f[:,0]!=f[:,2])])
        tri=np.concatenate(tri); s.v.append((P[vi],N[vi],UV[ti],W4[0][vi],W4[1][vi])); s.i.append(tri.reshape(-1)+s.n); s.n+=len(vi); s.parts.append([name,s.k,tri.size]); s.k+=tri.size
    def save(s,who,joints,extra):
        P,N,U,I,Q=(np.concatenate([x[k] for x in s.v]) for k in range(5)); lo=P.min(0);hi=P.max(0); idx=np.concatenate(s.i); assert s.n<65536
        r=np.zeros(s.n,np.dtype([('p','<u2',4),('n','i1',4),('u','<u2',2),('i','u1',4),('w','u1',4)]))
        r['p'][:,:3]=np.round((P-lo)/(hi-lo)*65535); r['n'][:,:3]=np.round(N*127); r['u']=np.round(np.clip(U,0,1)*65535); r['i']=I;r['w']=Q
        raw=r.tobytes()+idx.astype('<u2').tobytes(); open(O+f'person-{who}.bin','wb').write(raw)
        json.dump({'n':s.n,'idx':len(idx),'lo':lo.round(5).tolist(),'hi':hi.round(5).tolist(),'parts':s.parts,'j':joints,**extra},open(O+f'person-{who}.json','w'),separators=(',',':'))
        import base64; open(O+f'person-{who}.js','w').write('/* Exercise person: mesh from MakeHuman data, CC0 (public domain). Made by build_people.py */\n(window.HXB_DATA=window.HXB_DATA||{}).'+who+'={h:'+open(O+f'person-{who}.json').read()+',b:"'+base64.b64encode(raw).decode()+'"};\n')
        print(who,s.n,'verts',len(idx)//3,'tris',s.parts)
def nearest(P,Q):
    r=np.empty(len(P),int)
    for a in range(0,len(P),400): r[a:a+400]=((P[a:a+400,None]-Q[None])**2).sum(2).argmin(1)
    return r
def drape(Q,f,body,bn,waist,low,soft,gap,cin=.016):
    """a loose shirt: smooth it over the body, let the hem hang lower, keep it off the skin"""
    Q=Q.copy(); used=np.unique(f); nb=[set() for _ in range(len(Q))]
    for a in f:
        for k in range(4): nb[a[k]].add(a[(k+1)%4]); nb[a[(k+1)%4]].add(a[k])
    ed={}
    for a in f:
        for k in range(4): e=tuple(sorted((a[k],a[(k+1)%4]))); ed[e]=ed.get(e,0)+1
    rim={v for e,c in ed.items() if c==1 for v in e}
    y=Q[:,1]; d=np.maximum(0,waist-y); Q[:,1]-=d*low
    for _ in range(soft):
        N=Q.copy()
        for v in used:
            if v not in rim: N[v]=Q[v]*.5+Q[list(nb[v])].mean(0)*.5
        Q=N
        i=nearest(Q[used],body); g=((Q[used]-body[i])*bn[i]).sum(1); push=np.maximum(0,gap+(.013 if low>.5 else .016)*np.clip((waist-Q[used][:,1])/.06,0,1)-g); Q[used]+=bn[i]*push[:,None]
    y=Q[used][:,1]; i=nearest(Q[used],body); g=((Q[used]-body[i])*bn[i]).sum(1); top=np.clip((waist+.17-y)/.07,0,1); far=np.maximum(0,g-(cin+(.006 if low>.5 else .012)*np.clip((waist-y)/.1,0,1)))*top*(np.abs(Q[used][:,2])<.19); Q[used]-=bn[i]*(far*.85)[:,None]
    return Q
def split(r,test):
    """keep only the faces whose texture place passes the test"""
    f=r['faceVerts'].reshape(-1,4).astype(int);fu=r['faceUVs'].reshape(-1,4).astype(int);c=r['uvs'].reshape(-1,2)[fu].mean(1); k=test(c[:,0],1-c[:,1]); return f[k],fu[k]
TAILS={'hair_ponytail01':([-.125,.0,0],[-.115,-.232,0],.045,-.07),'hair_elvs_french_braid_variation':([-.115,-.09,0],[-.13,-.44,0],-.05,-.14)}
TEE=lambda u,v:v<.41
def build(who,P,low,items):
    o=Out(); BP=axes(P); g=BP[:,1][:13380].min()
    J=lambda n:(joint(P,n)[[2,1,0]]*np.array([1,1,-1])/10).round(4).tolist()
    F=B['faceVerts'].reshape(-1,4).astype(int);FU=B['faceUVs'].reshape(-1,4).astype(int);UV=B['uvs'].reshape(-1,2)
    hide=np.zeros(NV,bool); H=halves(W); W4=pick4(H); body=(F<13380).all(1); FN=normals(BP[:13380],F[body]); later=[]; tail=[]
    for name,f,kind in items:
        m,r,p,ref,w=proxy(P,f); Q=axes(p); ww=(W[ref]*w[...,None]).sum(1); ww=np.maximum(ww,0); ww/=ww.sum(1,keepdims=True)
        if name in('cloth','shoe'): hide[r['deleteVerts']]=1
        q,qu=split(r,lambda u,v:u>-1)
        if name in('hair','eye','brow','lash'): ww[:]=0; ww[:,IX['head']]=1
        if name=='hair' and f in TAILS: # a pony tail or plait has its own bone, so that it hangs down
            r0,r1,y0,y1=TAILS[f]; h=np.array(J('head____head')); t=np.clip((h[1]+y0-Q[:,1])/(y0-y1),0,1)*np.clip((h[0]-.075-Q[:,0])/.02,0,1); t=t*t*(3-2*t); ww[:,IX['tail']]=t; ww[:,IX['head']]=1-t; tail[:]=[(h+r0).round(4).tolist(),(h+r1).round(4).tolist()]
        if name=='shoe':
            q=q[(Q[q][:,:,1]<g+.105).all(1)]; q,qu=split(r,lambda u,v:u>-1); k=(Q[q][:,:,1]<g+.105).all(1); q,qu=q[k],qu[k]
            for s in 'LR': ww[:,IX['ft'+s]]+=ww[:,IX['si'+s]]+ww[:,IX['sh'+s]]; ww[:,IX['si'+s]]=0; ww[:,IX['sh'+s]]=0
        if kind=='pants': q,qu=split(r,lambda u,v:(v>=.41)&(u<.76)); k=(Q[q][:,:,1]<J('spine03____head')[1]+.1).all(1); q,qu=q[k],qu[k]
        if kind=='tee':
            q,qu=split(r,TEE); wy=J('spine03____head')[1]; Q=drape(Q,q,BP[:13380],FN,wy,low,8 if who=='w' else 5,.011,.014 if who=='w' else .019)
            t=np.clip((wy-Q[:,1])/.04,0,1)[:,None]; bw=np.zeros_like(W[:13380]); i=nearest(Q,BP[:13380]); b2=W[:13380][i]
            for s in 'LR': # below the waist the shirt follows the hips more than the legs
                for n in('th','ti'): b2[:,IX['pel']]+=b2[:,IX[n+s]]*.06; b2[:,IX[n+s]]*=.94
            ww=ww*(1-t)+b2*t
        if name=='eye': e=Q[np.unique(q)]; e=e[e[:,2]>0]; ec=(e.min(0)+e.max(0))/2; EYE=(ec.round(4).tolist(),round(float((e.max(0)-e.min(0))[1]/2),4))
        later.append((name,Q,q,qu,r['uvs'].reshape(-1,2),pick4(halves(ww))))
    keep=body&~hide[F].any(1); o.add('skin',BP[:13380],F[keep],FU[keep],UV,W4,FN)
    for x in later: o.add(*x)
    jo={}
    for s in 'LR':
        jo[s]={k:J(f'{n}.{s}____head') for k,n in dict(cl='clavicle',sh='upperarm01',el='lowerarm01',wr='wrist',kn='finger3-1',t3='finger1-2',i='finger2-1',l='finger5-1',t1='finger1-1',t2='finger1-3',hip='upperleg01',ne='lowerleg01',an='foot',to='toe1-1',to5='toe5-1').items()}
        jo[s]['f']=[[J(f'finger{n}-{k}.{s}____head') for k in(1,2,3)]+[J(f'finger{n}-3.{s}____tail')] for n in(2,3,4,5)]
    jo['dw']=.014 if who=='m' else -.007; jo['lm']=dict(lip=J('oris05____tail'),nose=J('oris04.L____head'),corner=J('oris03.L____tail'),chin=J('oris02____head'),eye=J('eye.L____tail'),ec=EYE[0],er=EYE[1]); jo.update(nk=J('neck01____head'),hd=J('head____head'),wa=J('spine03____head'),floor=round(float(g),4)); 
    if tail: jo['tail']=tail
    o.save(who,jo,{})
def tint(im,rgb,gain=1.,keep=.0):
    a=np.asarray(im.convert('RGB')).astype(np.float32)/255; return a
R=dict(caucasian=.62,asian=.13,african=.25)
SM='expression/units/caucasian/'
def people(V='1',drawn=False):
    FIN={'armslegs/*-hand-fingers-distance-decr':.7}
    # three designs each; all are adults in their late twenties
    WB={'chin/chin-height-decr':.35,'head/head-scale-vert-decr':.2,'head/head-fat-incr':.12,'cheek/*-cheek-volume-incr':.1,'nose/nose-volume-decr':.25,'nose/nose-width3-decr':.3,'chin/chin-bones-decr':.3,'head/head-scale-horiz-decr':.4,'head/head-oval':.5,'cheek/*-cheek-bones-incr':.3,'chin/chin-width-decr':.4,'chin/chin-prominent-incr':.1,'eyes/*-eye-scale-incr':.7,'eyes/*-eye-corner2-up':.3,'eyes/*-eye-bag-decr':.9,'eyebrows/eyebrows-trans-up':.35,SM+'eyebrows-left-inner-up':.35,SM+'eyebrows-right-inner-up':.35,'forehead/forehead-scale-vert-decr':.6,'forehead/forehead-temple-decr':.3,'nose/nose-scale-horiz-decr':.55,'nose/nose-point-width-decr':.4,'nose/nose-flaring-decr':.3,'nose/nose-hump-decr':.45,'nose/nose-scale-vert-decr':.35,'nose/nose-scale-depth-decr':.2,'nose/nose-point-up':.2,'mouth/mouth-lowerlip-volume-incr':.5,'mouth/mouth-upperlip-volume-incr':.5,'mouth/mouth-cupidsbow-incr':.35,'mouth/mouth-laugh-lines-in':.6,'mouth/mouth-scale-horiz-incr':.3,'mouth/mouth-angles-up':.3,SM+'mouth-corner-puller':.35,'ears/*-ear-scale-decr':.4,'ears/*-ear-wing-decr':.7,'neck/neck-scale-horiz-decr':.45,'neck/neck-scale-vert-incr':.3,'stomach/stomach-tone-incr':.6,'hip/hip-scale-horiz-decr':.4,'buttocks/buttocks-volume-decr':.25,**FIN}
    WV={'1':(dict(caucasian=1.),{'head/head-invertedtriangular':.2}),
        '2':(dict(caucasian=1.),{'head/head-oval':.25,'head/head-round':.3,'cheek/*-cheek-volume-incr':.2,'nose/nose-scale-horiz-decr':.45,'mouth/mouth-lowerlip-volume-incr':.6}),
        '3':(dict(caucasian=1.),{'head/head-diamond':.3,'cheek/*-cheek-bones-incr':.5,'mouth/mouth-upperlip-volume-incr':.65,'eyes/*-eye-corner2-up':.45,'nose/nose-scale-horiz-decr':.65})}[V]
    if drawn: # softer brows, larger eyes and a clearer smile
        WB.update({'eyes/*-eye-scale-incr':1.,SM+'eyebrows-left-inner-up':.35,SM+'eyebrows-right-inner-up':.35,'eyes/*-eye-height2-incr':.45,'mouth/mouth-scale-horiz-incr':.55,'mouth/mouth-scale-depth-decr':.3,'head/head-fat-incr':0.,'chin/chin-width-decr':.6,'cheek/*-cheek-volume-incr':.05,'neck/neck-scale-horiz-decr':.15,'neck/neck-scale-vert-incr':0.,'hip/hip-scale-horiz-decr':0.,'buttocks/buttocks-volume-decr':0.,SM+'mouth-corner-puller':.32,'eyebrows/eyebrows-trans-up':.55})
    PW=morph('female',.0,WV[0],.3 if drawn else .25,0.08 if drawn else -.45,.15,1.,{**WB,**WV[1]},cup=-.45,firm=.6)
    MB={'head/head-rectangular':.2,'head/head-oval':.2,'head/head-fat-decr':.3,'head/head-scale-horiz-decr':.15,'cheek/*-cheek-bones-incr':.35,'cheek/*-cheek-inner-decr':.1,'chin/chin-bones-incr':.35,'chin/chin-prominent-incr':.2,'nose/nose-scale-horiz-decr':.5,'nose/nose-hump-decr':.35,'nose/nose-point-width-decr':.35,'nose/nose-flaring-decr':.25,'nose/nose-scale-vert-decr':.15,'eyes/*-eye-scale-incr':.5,'eyes/*-eye-bag-decr':.9,SM+'eyebrows-left-inner-up':.25,SM+'eyebrows-right-inner-up':.25,'forehead/forehead-scale-vert-decr':.35,'mouth/mouth-lowerlip-volume-incr':.2,'mouth/mouth-laugh-lines-in':.3,'mouth/mouth-angles-up':.35,SM+'mouth-corner-puller':.45,'mouth/mouth-scale-horiz-incr':.1,'ears/*-ear-wing-decr':.6,'ears/*-ear-scale-decr':.2,'stomach/stomach-pregnant-decr':.6,'torso/torso-vshape-incr':.75,'torso/torso-muscle-pectoral-incr':.3,'armslegs/*-upperarm-shoulder-muscle-incr':.4,'armslegs/*-upperarm-muscle-incr':.45,'armslegs/*-lowerarm-muscle-incr':.4,'stomach/stomach-tone-incr':.7,**FIN}
    MV={'1':(dict(caucasian=1.),{}),
        '2':(dict(caucasian=1.),{'head/head-oval':.35,'head/head-rectangular':.05,'chin/chin-prominent-incr':.1}),
        '3':(dict(caucasian=1.),{'head/head-rectangular':.35,'chin/chin-width-incr':.15,'cheek/*-cheek-bones-incr':.5,'nose/nose-scale-horiz-decr':.6})}[V]
    if drawn: MB.update({'eyes/*-eye-scale-incr':.8,SM+'eyebrows-left-inner-up':.35,SM+'eyebrows-right-inner-up':.35,SM+'mouth-corner-puller':.12,'mouth/mouth-lowerlip-volume-incr':0.,'mouth/mouth-scale-depth-decr':.5,'torso/torso-vshape-incr':.35,'torso/torso-scale-horiz-decr':.35,'armslegs/*-upperarm-shoulder-muscle-incr':.1,'armslegs/*-upperarm-muscle-incr':.3,'eyebrows/eyebrows-trans-up':.3})
    PM=morph('male',.0,MV[0],.62,-.3,.15,1.,{**MB,**MV[1]})
    return PW,PM
if __name__=='__main__':
    V=os.environ.get('V','1'); PW,PM=people(V)
    HW={'1':'hair_ponytail01','2':'hair_toigo_curled_under_bob','3':'hair_elvs_french_braid_variation'}[V]; HM={'1':'hair_short01','2':'hair_culturalibre_hair_02','3':'hair_short02'}[V]
    bw={'1':'001','2':'001','3':'001'}[V]; bm_={'1':'012','2':'004','3':'012'}[V]
    build('w',PW,.75,[('cloth','outfit_male_casualsuit04','tee'),('cloth','outfit_female_sportsuit01','pants'),('shoe','shoes_shoes05',''),('eye','eyes_high-poly',''),('brow','eyebrows_eyebrow'+bw,''),('lash','eyelashes_eyelashes02',''),('hair',HW,'')])
    build('m',PM,.2,[('cloth','outfit_male_casualsuit04','tee'),('cloth','outfit_male_casualsuit04','pants'),('shoe','shoes_shoes05',''),('eye','eyes_high-poly',''),('brow','eyebrows_eyebrow'+bm_,''),('lash','eyelashes_eyelashes02',''),('hair',HM,'')])
