# Assemble js/surgsim.js and js/clinicsim.js from work/ parts. Usage: python3 -I build_sims.py [site]
import sys,glob,os
SITE=sys.argv[1] if len(sys.argv)>1 else '/home/claude/site/sad website copy 12'
W='/home/claude/work/'
def build(core,mods,out):
    t=open(W+core,encoding='utf-8').read()
    body=''.join(open(W+m,encoding='utf-8').read()+'\n' for m in mods if os.path.exists(W+m))
    t=t.replace(' /*__MODULES__*/',body)
    for d in (SITE+'/js/','/home/claude/test-sim/'):
        os.makedirs(d,exist_ok=True); open(d+out,'w',encoding='utf-8').write(t)
    print(out,len(t))
build('surgsim-core.js',['m-rhexis.js','m-fluidics.js','m-incision.js','m-nucleus.js','m-hydro.js','m-iol.js','m-toric.js','m-pcr.js','m-sics.js','m-trab.js','m-ivi.js','m-suture.js','m-lid.js','m-retina.js','m-laser.js','m-oculo.js','m-other.js','m-phakic.js','m-kerato.js'],'surgsim.js')
if os.path.exists(W+'clinicsim-core.js'):
    build('clinicsim-core.js',['c-rapd.js','c-cover.js','c-applan.js','c-foci.js','c-gonio.js','c-fundus.js','c-motility.js','c-slitlamp.js','c-funduscopy.js','c-opdkit.js','c-lacrimal.js','c-ptosis.js','c-lidlumps.js','c-orbit.js','c-dryeye.js','c-neurobed.js','c-paeds.js'],'clinicsim.js')
