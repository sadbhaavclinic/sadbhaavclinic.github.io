import sys;sys.path.insert(0,'/root/w/fig')
from human import *
from PIL import Image,ImageDraw,ImageFilter
import colorsys
import os;V=os.environ.get('V','1');O=os.environ.get('OUT','/root/w/fig/out/');TX=A+'textures/'
def op(f,n=None):
    im=Image.open(TX+f); im=im.convert('RGBA' if f.endswith('png') else 'RGB'); 
    return im.resize((n,n),Image.LANCZOS) if n else im
def arr(im): return np.asarray(im).astype(np.float32)/255
def img(a): return Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8))
def hexc(h): return np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)/255
def usedmask(who,part,n):
    j=json.load(open(O+f'person-{who}.json')); b=open(O+f'person-{who}.bin','rb').read(); r=np.frombuffer(b,np.dtype([('p','<u2',4),('n','i1',4),('u','<u2',2),('i','u1',4),('w','u1',4)]),j['n']); ix=np.frombuffer(b,'<u2',j['idx'],j['n']*24)
    p=[x for x in j['parts'] if x[0]==part][0]; t=ix[p[1]:p[1]+p[2]].reshape(-1,3); uv=r['u']/65535*n; m=Image.new('L',(n,n));d=ImageDraw.Draw(m)
    for a in t: d.polygon([(uv[k,0],n-uv[k,1]) for k in a],fill=255)
    return m
def restmap(who,part,n):
    """rest position (x forward, y up, z right) under every pixel of a texture"""
    j=json.load(open(O+f'person-{who}.json')); b=open(O+f'person-{who}.bin','rb').read(); r=np.frombuffer(b,np.dtype([('p','<u2',4),('n','i1',4),('u','<u2',2),('i','u1',4),('w','u1',4)]),j['n']); ix=np.frombuffer(b,'<u2',j['idx'],j['n']*24)
    X=r['p'][:,:3]/65535*(np.array(j['hi'])-j['lo'])+j['lo']; uv=r['u']/65535*n; uv=np.stack([uv[:,0],n-uv[:,1]],1); M=np.full((n,n,3),9.,np.float32); p=[x for x in j['parts'] if x[0]==part][0]
    for t in ix[p[1]:p[1]+p[2]].reshape(-1,3):
        a,b,c=uv[t]; x0,y0=np.floor(np.minimum(np.minimum(a,b),c)).astype(int)-1;x1,y1=np.ceil(np.maximum(np.maximum(a,b),c)).astype(int)+1; x0=max(x0,0);y0=max(y0,0)
        yy,xx=np.mgrid[y0:min(y1,n),x0:min(x1,n)]; d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
        if abs(d)<1e-9: continue
        u=((xx+.5-a[0])*(c[1]-a[1])-(c[0]-a[0])*(yy+.5-a[1]))/d; v=((b[0]-a[0])*(yy+.5-a[1])-(xx+.5-a[0])*(b[1]-a[1]))/d; k=(u>-.05)&(v>-.05)&(u+v<1.05)
        M[yy[k],xx[k]]=(X[t[0]]+u[k][:,None]*(X[t[1]]-X[t[0]])+v[k][:,None]*(X[t[2]]-X[t[0]]))
    return M,j['j']
def ss(a,b,x): x=np.clip((x-a)/(b-a),0,1); return x*x*(3-2*x)
def skin(who,g,base,af,flush,mus_=0,beard=.15,lipc=None,lipk=.55,bindi=0,hc='#1A110E',bc='#1C1513',ln=.45):
    n=1536; c=arr(op(f'skin_middleage_caucasian_{g}.jpg',n)); y=arr(op(f'skin_young_caucasian_{g}.jpg',n)); f=arr(op(f'skin_middleage_african_{g}.jpg',n)); mx=0 if who=='w' else .1; a=mx*c+(1-mx)*y
    k=a*(1-af)+f*af; m=np.asarray(usedmask(who,'skin',n)).astype(np.float32)/255
    M=m>.5; face=np.zeros_like(m,bool); face[int(.35*n):int(.68*n),int(.8*n):int(.93*n)]=1
    mean=np.median(k[M&face],0); t=hexc(base); out=k*(t/mean); out=t+(out-t)*flush
    X,J=restmap(who,'skin',n); x,yy,z=X[...,0],X[...,1],np.abs(X[...,2]); L=J['lm']; rng=np.random.default_rng(5); ns=rng.random((n,n)); ns=arr(img(ns).filter(ImageFilter.GaussianBlur(.6))); ns=np.clip((ns-.5)*2.6+.5,0,1)
    lip,nose,cor,chin,eye=L['lip'],L['nose'],L['corner'],L['chin'],L['eye']; front=x>lip[0]-.06
    if who=='m': # trimmed moustache and light stubble
        top=nose[1]-.0005-z*.2; bot=lip[1]+.0015-np.maximum(0,z-.008)*.5
        mus=ss(bot-.001,bot+.0025,yy)*(1-ss(top-.005,top,yy))*(1-ss(.0195,.0255,z))*front
        jl=cor[1]+.012+np.maximum(0,z-.03)*.62; b=(1-ss(jl-.016,jl+.010,yy))*ss(chin[1]-.050,chin[1]-.012,yy)*ss(J['hd'][0]+.012,J['hd'][0]+.040,x); mouth=np.exp(-(((yy-(lip[1]-.008))/.013)**2+(z/.027)**2)**2); b=b*(1-mouth)
        st=np.clip(mus*mus_*(.6+.55*ns)+b*beard*(.62+.5*ns),0,.92)[...,None]; out=out*(1-st)+hexc(bc)*st
    # lips: a natural rose brown
    lm=np.exp(-(((yy-(lip[1]-.0065))/.0085)**2+(z/.0235)**2)**2)*front; lm=(lm*(lipk if who=='w' else .25))[...,None]; out=out*(1-lm)+out*hexc(lipc if who=='w' else '#D09A8C')*1.12*lm
    if who=='w':
        # hairline: a soft curve that comes down at the temples
        h=eye[1]+(.0625 if V!='2' else .078)-np.clip((z-.022)/.045,0,2)**2*.030; hl=ss(-.004,.009,yy-h+(ns-.5)*.0016)*(x>eye[0]-.085)*(z<.085); hl=(hl*.95)[...,None]; out=out*(1-hl)+hexc(hc)*hl
        ez=abs(eye[2]); ch=np.exp(-(((yy-(eye[1]-.030))/.013)**2+((z-ez*1.32)/.016)**2))*(x>eye[0]-.05); ch=(ch*.13)[...,None]; out=out*(1-ch)+out*hexc('#E88A84')*1.25*ch
        if bindi: bi=1-ss(.0020,.0029,np.sqrt((yy-(eye[1]+.0175))**2+z**2)); bi=(bi*(x>eye[0]-.03))[...,None]; out=out*(1-bi)+hexc('#8E1B2C')*bi
    ec=np.array(J['lm']['ec']); de=np.sqrt((x-ec[0])**2+(yy-ec[1])**2+(z-abs(ec[2]))**2); R_=J['lm']['er']   # lash line close to the eyeball
    k=(1-ss(R_+.0006,R_+(.0026 if who=='w' else .0014),de))*(x>ec[0]); k=k*np.where(yy>ec[1]-.002,.85,.3)*(ln if who=='w' else .4); k=k[...,None]; out=out*(1-k)+hexc('#1B100D')*k
    pad=np.asarray(usedmask(who,'skin',n).filter(ImageFilter.MaxFilter(9))).astype(np.float32)[...,None]/255
    out=out*pad+t*(1-pad); img(out).save(O+f'person-{who}-skin.jpg',quality=86)
def cloth(who,top,pant,trim,stripe):
    n=1024; t='outfit_male_casualsuit04.jpg'; f='outfit_female_sportsuit01.jpg'; a=arr(op(t,n)); yy,xx=np.mgrid[0:n,0:n]/n; P=yy>.41
    org=(a[...,0]>a[...,2]*1.35)&(a[...,0]>.5)&~P&~((xx-.565)**2+(yy-.16)**2<.075**2); o=np.where(P[...,None],hexc(pant),hexc(top)); o=np.where(org[...,None],hexc(trim),o)
    if who=='w': b=arr(op(f,n)); mn=b.min(2); st=P&(mn>.62)&((np.abs(xx-.19)<.03)|(np.abs(xx-.60)<.035)); o=np.where(st[...,None],hexc(stripe),o)
    a=arr(img(o).filter(ImageFilter.GaussianBlur(.8))); a*=1+(np.random.default_rng(3).random((n,n,1))-.5)*.05; img(a).save(O+f'person-{who}-cloth.jpg',quality=85)
    q=arr(op(t.replace('.jpg','_normal.jpg'),n)).copy(); q[P]=arr(op(f.replace('.jpg','_normal.jpg'),n))[P] if who=='w' else [.5,.5,1]; img(q).save(O+f'person-{who}-clothn.jpg',quality=85)
def shoe(who,acc):
    a=arr(op('outfit_shoes05.jpg',512)); l=a@np.array([.3,.59,.11],np.float32); g=(a[...,1]>a[...,0]*1.25)&(a[...,1]>.25); l=.42+.62*l**.6
    o=l[...,None]*np.array([.95,.97,1.]); o=np.where(g[...,None],hexc(acc)*(.6+.5*l[...,None]),o); img(o).save(O+f'person-{who}-shoe.jpg',quality=85)
def hair(who,f,dark,light,grey=0):
    im=op(f,1024); a=arr(im); l=(a[...,:3]@np.array([.3,.59,.11],np.float32)); al=a[...,3]; M=al>.5; lo,hi=np.percentile(l[M],[3,99]); t=np.clip((l-lo)/(hi-lo),0,1)[...,None]
    o=hexc(dark)*(1-t)+hexc(light)*t
    red=(a[...,0]>.4)&(a[...,1]<.12); o=np.where(red[...,None],a[...,:3]*np.array([.8,.6,.8]),o)
    o=np.where(M[...,None],o,hexc(dark)*.6+hexc(light)*.4)
    Image.fromarray((np.dstack([np.clip(o,0,1),al])*255+.5).astype(np.uint8)).save(O+f'person-{who}-hair.webp',quality=82,method=6)
def small(who,f,name,n,rgb=None,k=1.):
    im=op(f,n); 
    if rgb: a=arr(im); a[...,:3]=hexc(rgb); a[...,3]*=k; im=Image.fromarray((a*255).astype(np.uint8))
    im.save(O+f'person-{who}-{name}.webp',quality=88,exact=True)
if __name__=='__main__':
    V=os.environ.get('V','1')
    # skin, African share, flush, moustache, beard, lips, lip strength, bindi, hairline colour, beard colour, eye liner
    w={'1':('#E2B699',.0,1.,0,0,'#CF7A80',.5,0,'#94703F'),'2':('#DCAE90',.02,1.,0,0,'#C46A74',.5,0,'#2E1B12'),'3':('#E8C0A6',.0,1.,0,0,'#C96C72',.5,0,'#5A2D1A')}[V]; skin('w','female',*w)
    m={'1':('#D8A688',.0,1.,.12,.12,None,.5,0,'#000000','#5A4030'),'2':('#CE9A7A',.03,1.,.42,.42,None,.5,0,'#000000','#2E1D14'),'3':('#DEB094',.0,1.,.26,.26,None,.5,0,'#000000','#3A281E')}[V]; skin('m','male',*m)
    cloth('w','#2C9C93','#343A66','#EAF4F2','#BFE3DF'); cloth('m','#C6CED8','#2B3246','#2C4A7C','#FFFFFF')
    shoe('w','#1F9C93');shoe('m','#2C66B8')
    HW={'1':'hair_ponytail01','2':'hair_toigo_curled_under_bob','3':'hair_elvs_french_braid_variation'}[V]; HM={'1':'hair_short01','2':'hair_culturalibre_hair_02','3':'hair_short02'}[V]
    hw={'1':('#5A3D22','#E3BE84'),'2':('#1C100A','#7A4A2C'),'3':('#48210F','#8E4C2C')}[V]; hm={'1':('#3B2716','#B58A58'),'2':('#150D08','#5E3E28'),'3':('#1C120C','#6E4C34')}[V]
    hair('w',HW+'.png',*hw); hair('m',HM+'.png',*hm)
    bw={'1':'001','2':'001','3':'001'}[V]; bm_={'1':'012','2':'004','3':'012'}[V]
    for w,b,l in(('w',bw,'02'),('m',bm_,'02')): small(w,'eyes_'+{'w1':'blue','w2':'green','w3':'blue','m1':'blue','m2':'brownlight','m3':'grey'}[w+V]+'.png','eye',512); small(w,f'eyebrows_eyebrow{b}.png','brow',256,{'w1':'#6A4A30','w2':'#2C1B12','w3':'#5C3220','m1':'#5A3E28','m2':'#241610','m3':'#33221A'}[w+V],.9); small(w,f'eyelashes_eyelashes{l}.png','lash',256,'#120C0B',.75 if w=='w' else .35)
