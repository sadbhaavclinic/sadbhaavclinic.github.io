import re,os
R={
'fundus-photography.html':{
'The "fundus" is the interior surface':'The "fundus" is the back of the inside of your eye: the retina, optic nerve and blood vessels. A fundus camera photographs it in detail, so Dr Dhaval Patel can study it closely and compare it at later visits. It is one of the best ways to catch silent eye disease early.',
"You'll sit facing the camera":'You rest your chin on a support and look at a small light. The camera takes the picture with a brief bright flash; it does not hurt. Your pupils are usually dilated first with drops (20 to 30 minutes). The photo itself takes only a few minutes.'},
'eye-pressure-test.html':{
'Your eye continuously produces and drains':'Your eye constantly makes and drains a clear fluid. If it drains too slowly, the pressure inside rises. High pressure is a key risk for glaucoma, which can quietly and permanently damage the optic nerve. Tonometry measures this pressure, often long before you notice any problem.',
'Elevated eye pressure is one of the strongest':'High eye pressure is one of the strongest risk factors for <a href="glaucoma-treatment.html">glaucoma</a>. Glaucoma usually causes no pain and no symptoms until vision is already lost, so regular pressure checks catch the risk early, while drops or other treatment can still protect your sight.',
'At Sadbhaav, we use a non-contact tonometer':'We use a non-contact tonometer: nothing touches your eye and no drops are needed. You look at a light while the machine sends a soft puff of air. The puff may startle you the first time, but it does not hurt. It takes a few seconds per eye.',
'Normal intraocular pressure typically falls':'Normal eye pressure is usually 10 to 21 mmHg, but one number is not a diagnosis. Some people have high pressure without glaucoma, and some get glaucoma with normal pressure. So Dr Dhaval Patel also checks your optic nerve and <a href="perimetry-test.html">visual field</a> before advising treatment.'},
'yag-laser-capsulotomy.html':{
'During <a href="cataract-surgery.html">cataract surgery</a>, your cloudy':'In <a href="cataract-surgery.html">cataract surgery</a>, the new lens sits inside a thin natural bag (the capsule). In some people this bag slowly turns cloudy, months or years later, and vision becomes blurred or glary again. This is called posterior capsule opacification (PCO), or "secondary cataract". The cataract has not come back, and your surgery has not failed.',
'A YAG laser is used to create a small':'The YAG laser makes a small opening in the centre of the cloudy capsule so light can pass clearly again. It is done in the clinic with numbing drops: no cut, no stitches, no operation theatre.',
"You'll sit at a laser system similar":'You sit at a machine like the usual eye-examination microscope, with your chin on a rest. The laser takes a few minutes. You may see flashes or hear soft clicks, but there is no cutting and no pain.',
'Recovery is minimal.':'Recovery is quick: most people see more clearly within a day. You may get anti-inflammatory drops for a few days, and a follow-up visit to check eye pressure. Once opened, the cloudy membrane does not come back.'},
'perimetry-test.html':{
'The amount of peripheral vision loss correlates':'The more side vision is lost, the more the optic nerve is damaged. So perimetry helps diagnose glaucoma and, just as important, shows whether treatment is working. One test is a snapshot; repeat tests show the trend.',
'One eye is tested at a time':'One eye is tested at a time. You look at a central light and press a button whenever you see a small flash anywhere around it. Your results are compared with normal eyes of your age and with your previous tests. It is painless and takes about 5 to 10 minutes per eye.'},
'corneal-topography.html':{
"The cornea's shape directly affects":'The shape of your cornea decides how well light focuses, so even small irregularities can blur vision. Topography can pick up keratoconus (thinning and bulging of the cornea) early, before it shows in a routine check. If it is getting worse, <a href="keratoconus-c3r-treatment.html">C3R (collagen cross-linking)</a> can stop it.'},
}
os.chdir('/home/claude/site/sad website copy 12')
for f,d in R.items():
    t=open(f,encoding='utf-8').read()
    for k,v in d.items():
        m=re.search(r'(?s)(<p[^>]*>)\s*'+re.escape(k)+r'.*?</p>',t)
        if not m: print('MISS',f,k[:40]); continue
        t=t[:m.start()]+m.group(1)+v+'</p>'+t[m.end():]
    open(f,'w',encoding='utf-8').write(t); print(f,'ok')
