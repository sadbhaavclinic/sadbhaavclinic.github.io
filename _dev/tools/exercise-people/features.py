"""The faces of the two example pictures, traced as clean curves (so they stay sharp at any size).
Coordinates: eight times enlarged crop of the picture, measured from (440,960); c = middle of the face."""
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
SS=2; W_,H_=1680,2240
def curve(p,n=14,close=False):
    p=np.array(p,float); q=np.vstack([p[-1],p,p[:2]]) if close else np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]); o=[]
    for i in range(1,len(q)-2):
        t=np.linspace(0,1,n,endpoint=False)[:,None]; a,b,c,d=q[i-1:i+3]; o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return np.vstack(o+([] if close else [p[-1:]]))
class Pen:
    def __init__(s,c): s.c=c; s.rgb=np.zeros((H_,W_,3),np.float32); s.a=np.zeros((H_,W_),np.float32)
    def put(s,m,col,k=1.,blur=0,clip=None):
        if blur: m=m.filter(ImageFilter.GaussianBlur(blur*SS))
        a=np.asarray(m.resize((W_,H_),Image.BOX)).astype(np.float32)/255*k
        if clip is not None: a=a*clip
        h=np.array([int(col[i:i+2],16) for i in(1,3,5)],np.float32)/255; n=a+s.a*(1-a); s.rgb=np.where(n[...,None]>1e-5,(h*a[...,None]+s.rgb*(s.a*(1-a))[...,None])/np.maximum(n,1e-5)[...,None],h); s.a=n; return a
    def mk(s,fn,mir):
        m=Image.new('L',(W_*SS,H_*SS),0); d=ImageDraw.Draw(m)
        for f in((0,1) if mir else (0,)): fn(d,lambda p:[tuple(((2*s.c-x if f else x)+440)*SS if i==0 else (y+960)*SS for i in(0,1)) for x,y in p])
        return m
    def fill(s,p,col,k=1.,mir=False,blur=0,clip=None,smooth=True): q=curve(p,close=True) if smooth else p; return s.put(s.mk(lambda d,t:d.polygon(t(q),fill=255),mir),col,k,blur,clip)
    def two(s,top,bot,col,k=1.,mir=False,blur=0,clip=None): return s.fill(np.vstack([curve(top),curve(bot)]),col,k,mir,blur,clip,False)
    def line(s,p,w,col,k=1.,mir=False,blur=0,ends=(.25,.25)):
        q=curve(p,24); u=np.linspace(0,1,len(q)); r=w/2*np.minimum(1,np.minimum(ends[0]+(1-ends[0])*u/.22,ends[1]+(1-ends[1])*(1-u)/.22))
        def f(d,t):
            for (x,y),e in zip(t(q),r): d.ellipse([x-e*SS,y-e*SS,x+e*SS,y+e*SS],fill=255)
        return s.put(s.mk(f,mir),col,k,blur)
    def oval(s,x,y,a,b,col,k=1.,mir=False,blur=0,clip=None): t=np.linspace(0,2*np.pi,48); return s.fill(np.stack([x+a*np.cos(t),y+b*np.sin(t)],1),col,k,mir,blur,clip,False)
def woman():
    p=Pen(374)
    p.oval(632,345,74,46,'#F59C8E',.36,True,30); p.oval(374,418,50,30,'#F2A995',.45,False,16); p.fill([(420,285),(428,215),(452,172),(500,166),(480,205),(450,235),(436,290)],'#E9A48E',.55,True,11); p.two([(478,212),(520,172),(580,152),(650,176)],[(650,200),(590,180),(530,190),(480,240)],'#E8A08E',.55,True,9)
    white=p.two([(472,252),(497,230),(522,209),(558,197),(602,201),(634,226)],[(634,230),(622,256),(592,276),(545,282),(500,270),(472,253)],'#FFFDFB',1.,True)
    for x in(545,203): 
        p.oval(x,234,50,50,'#2E1A16',1.,clip=white); p.oval(x,237,43,43,'#63402F',1.,blur=1.5,clip=white); p.oval(x,254,30,19,'#9A6A50',.85,blur=6,clip=white); p.oval(x,232,21,22,'#1B0F0D',1.,clip=white)
    p.two([(472,250),(500,217),(550,196),(602,198),(634,222)],[(634,232),(602,214),(550,211),(500,232),(472,262)],'#5A3A33',.35,True,3,clip=white)
    for x in(531,189): p.oval(x,218,10.5,11.5,'#FFFFFF')
    for x in(560,218): p.oval(x,250,5,5,'#FFFFFF',.75)
    p.two([(464,253),(486,217),(516,194),(556,180),(604,181),(640,200),(666,208)],[(666,210),(650,222),(634,236),(604,207),(556,199),(520,211),(495,232),(470,255)],'#21130F',1.,True); p.line([(644,232),(622,258),(592,278),(546,284)],7.5,'#3A211B',.9,True,ends=(.5,.05)); p.line([(480,212),(512,180),(560,163),(612,163),(648,182)],5,'#A56B59',.8,True,ends=(.1,.1))
    p.two([(448,128),(460,109),(502,97),(560,88),(612,89),(652,106),(682,132)],[(682,133),(648,123),(610,115),(560,115),(510,124),(474,133),(456,137)],'#2B1B17',1.,True,.6)
    p.line([(446,402),(450,424),(434,444)],6,'#BC7A67',.8,True,ends=(.1,.6)); p.line([(434,444),(410,433),(392,446),(374,453),(356,446),(338,433),(314,444)],6,'#B26C5B',.85,ends=(.5,.5))
    p.two([(262,530),(300,519),(344,511),(374,521),(404,511),(448,519),(486,530)],[(486,532),(425,549),(395,544),(374,551),(353,544),(323,549),(262,532)],'#DC9080'); p.two([(266,536),(323,549),(353,544),(374,551),(395,544),(425,549),(482,536)],[(482,537),(456,574),(420,604),(374,613),(328,604),(292,574),(266,537)],'#ECA796'); p.oval(366,577,44,9,'#FBD0C5',.85,False,6); p.oval(374,632,46,7,'#D99580',.55,False,7)
    p.line([(230,513),(266,532),(326,548),(353,542),(374,551),(395,542),(422,548),(482,532),(518,513)],6,'#7E3A30',.92,ends=(.7,.7)); return p
def man():
    p=Pen(380)
    p.fill([(446,112),(426,140),(417,190),(428,250),(440,205),(452,150),(478,122)],'#CB845E',.75,True,5); p.two([(470,160),(500,128),(560,112),(616,126)],[(620,150),(560,128),(505,142),(472,176)],'#D08C68',.6,True,6); p.oval(380,350,34,30,'#F7CDAA',.35,False,14)
    white=p.two([(470,182),(492,157),(522,143),(578,142),(608,156),(620,168)],[(620,167),(606,181),(580,193),(540,197),(500,191),(470,183)],'#FFFDFA',1.,True)
    for x in(543,217):
        p.oval(x,162,35,36,'#2A1B17',1.,clip=white); p.oval(x,164,28,29,'#4F3528',1.,blur=1.5,clip=white); p.oval(x,175,20,13,'#7A5540',.7,blur=5,clip=white); p.oval(x,161,15,15,'#130C0A',1.,clip=white)
    for x in(532,206): p.oval(x,151,7.5,7.5,'#FFFFFF',.95)
    p.two([(464,183),(486,152),(518,133),(580,131),(614,149),(628,169)],[(628,171),(606,160),(576,147),(522,148),(494,162),(470,185)],'#1E120E',1.,True); p.line([(606,182),(580,195),(545,200)],4,'#8A5038',.8,True,ends=(.2,.05)); p.line([(474,140),(506,117),(560,107),(612,118)],5,'#A5684A',.75,True,ends=(.1,.1))
    p.two([(440,92),(454,69),(518,59),(576,54),(624,68),(666,103)],[(667,104),(612,89),(560,90),(500,102),(448,105)],'#231713',1.,True,.6)
    p.line([(447,334),(460,356),(450,380),(434,384),(424,372)],8,'#8E4F33',.92,True,ends=(.15,.7)); p.line([(424,372),(402,384),(380,394),(358,384),(336,372)],8,'#8E4F33',.92,ends=(.6,.6)); p.oval(380,408,34,6,'#D08B65',.6,False,6)
    p.two([(262,494),(320,484),(356,476),(380,483),(404,476),(440,484),(498,494)],[(498,497),(440,497),(404,491),(380,500),(356,491),(320,497),(262,497)],'#D48F70',.75,False,2.5); p.two([(290,500),(340,499),(380,503),(420,499),(470,500)],[(470,502),(440,528),(410,543),(380,546),(350,543),(320,528),(290,502)],'#E0A07E',.75,False,3)
    p.two([(318,545),(348,552),(380,550),(412,552),(442,545)],[(442,547),(420,568),(380,576),(340,568),(318,547)],'#C07B58',.75,False,4); p.line([(322,545),(350,551),(380,549),(410,551),(438,545)],4,'#99583B',.7,ends=(.1,.1))
    p.line([(250,499),(300,497),(346,490),(380,500),(414,490),(460,497),(510,499)],8,'#63301F',.95,ends=(.4,.4)); return p
def features(who): p=woman() if who=='w' else man(); return p.rgb,p.a
if __name__=='__main__':
    o=[]
    for who,sk in(('w',(253,222,205)),('m',(240,186,149))): c,a=features(who); o.append(Image.fromarray(((c*a[...,None]+np.array(sk)/255*(1-a[...,None]))*255).astype(np.uint8)).crop((440,960,1200,1660)))
    W=Image.new('RGB',(1520,700)); W.paste(o[0],(0,0)); W.paste(o[1],(760,0)); W.save('/tmp/crisp.jpg',quality=92)
