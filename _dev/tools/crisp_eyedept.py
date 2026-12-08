import re,sys
f=sys.argv[1]; t=open(f,encoding='utf-8').read()
A=lambda h,txt:f'<a href="{h}">{txt}</a>'
NEW={
'Digital Slit Lamp Camera System':'Your eye examination microscope with a built-in camera. We can photograph or video the front of your eye, show you on screen exactly what we see, and compare pictures at your next visit.',
'OCTavius OCT':'A painless scan, like a light-based ultrasound, that shows the layers of your retina and optic nerve in fine detail. It helps find and follow macular disease, diabetic swelling and glaucoma. '+A('oct-scan-test.html','What to expect in an OCT scan')+'.',
'Optical Biometer':'Measures your eye with light, without touching it, to calculate the power of the lens implant before cataract surgery. Accurate numbers mean less chance of needing glasses afterwards. '+A('cataract-biometry-test.html','How your lens power is calculated')+'.',
'OCT Angiography':'Shows the tiny blood vessels at the back of your eye without any dye injection. Useful in diabetes, macular degeneration and vein blockages, and safe to repeat as often as needed. '+A('octangioenglish.html','More on OCT angiography')+'.',
'Placido Topography':'Maps the shape of the front surface of your eye (cornea) as a colour picture. Used to detect keratoconus, check suitability for LASIK, fit special contact lenses and plan cataract surgery. '+A('corneal-topography.html','More on corneal topography')+'.',
'Non Contact Tonometer with Pachy':'Checks eye pressure with a gentle puff of air: no drops and nothing touches your eye. It also measures corneal thickness, which helps us read the pressure correctly. Key for glaucoma screening. '+A('eye-pressure-test.html','More on the eye pressure test')+'.',
'Perimetry Machine':'Tests your side vision while you press a button each time you see a small light. Glaucoma steals side vision without you noticing, so this test finds damage early and shows whether treatment is working. '+A('perimetry-test.html','More on the visual field test')+'.',
'Fundus Photo':'Takes colour photographs of the back of your eye: retina, optic nerve and blood vessels. We use them to check for diabetic and blood-pressure changes, and to compare your eye from visit to visit. '+A('fundus-photography.html','More on fundus photography')+'.',
'YAG Laser Machine':'An outpatient laser with no cut and no operation theatre. It clears the cloudy membrane that can form months or years after cataract surgery, and makes a tiny drainage opening in the iris for some types of glaucoma. '+A('yag-laser-capsulotomy.html','More on YAG laser')+'.',
'5 Step Slit Lamp':'The standard eye examination microscope, with five magnification steps for a close, detailed look at every part of your eye.',
'Auto Ref-Keratometer HRK-8000A':'Gives a quick, computerised first estimate of your glasses number and measures the curve of your cornea. The doctor or optometrist then fine-tunes the final prescription.',
'Compact Touch A scan':'An ultrasound measurement of the length of your eye, used for lens power before cataract surgery when a dense cataract blocks the light-based biometer.',
'Lumera 300 Microscope':'The Zeiss operating microscope in our eye theatre. Its bright, clear view lets the surgeon work precisely through very small openings during cataract and other eye surgery.',
'Catarhex Phaco System':'The Swiss machine we use for stitch-free phaco cataract surgery. It works through small openings of about 2 mm, which helps faster healing.',
'Algerbrush Diamond Burr':'A tiny, gentle rotating tool used in the clinic to remove rust rings left by metal particles in the eye, and to smooth the corneal surface in recurrent erosion. Quick, with numbing drops.',
'CCQ-800 Auto Lensmeter':'Reads the exact power of your existing glasses in seconds, and checks that new glasses match your prescription before you take them home.',
'Cyberchart Digital Vision Chart':'A digital screen instead of a printed wall chart. It shows letters, pictures for children, colour-vision and contrast tests, so testing is quicker and more consistent.',
'Indirect Ophthalmoscope':'A head-mounted light used with a hand-held lens to examine the whole retina, right to its edges, after the pupils are dilated. Essential for retinal tears and diabetic eye checks.',
'Axis Pachymetry':'Measures the thickness of your cornea with a small ultrasound probe after numbing drops. Needed before LASIK and for correct interpretation of eye pressure in glaucoma.',
"Goldmann 3-Mirror Lens":'A special examination lens placed gently on the numbed eye. Its mirrors let the doctor see the far edges of the retina and the eye’s drainage angle, and it is also used during some laser treatments.',
'Posner Indentation Gonioscope':'A small lens used with numbing drops to look at the eye’s drainage angle. It tells us whether the angle is open or narrow, which decides the type of glaucoma treatment, including laser.',
'Electronic Medical Record System':'Our own computerised records system. You receive a printed report of your examination, treatment and instructions, and your earlier findings are always available at follow-up.',
}
RENAME={'Placcido Topography':'Placido Topography','FUNDUS Photo':'Fundus Photo','YAG LASER Machine':'YAG Laser Machine',"Goldman's 3 Mirror Lens":"Goldmann 3-Mirror Lens"}
for a,b in RENAME.items():
    t=t.replace(f'<h3>{a}</h3>',f'<h3>{b}</h3>')
t=t.replace('alt="Placcido Topography','alt="Placido Topography').replace('alt="FUNDUS Photo','alt="Fundus Photo').replace('alt="YAG LASER Machine','alt="YAG Laser Machine').replace('alt="Goldman\'s 3 Mirror Lens','alt="Goldmann 3-Mirror Lens')
n=0
def rep(m):
    global n
    h=m.group(1)
    if h not in NEW: print('MISSING',h); return m.group(0)
    n+=1; return m.group(0)[:m.start(3)-m.start(0)]+NEW[h]+m.group(0)[m.end(3)-m.start(0):]
t=re.sub(r'(?s)<h3>([^<]*)</h3>(\s*<span class="position[^>]*>[^<]*</span>\s*<div class="faded">\s*<p>)(.*?)</p>',rep,t)
t=t.replace('<h2 class="mb-0 bread h3">Our Clinic is equipped with all the latest instruments in the field</h2>','<h2 class="mb-0 bread h3">Modern equipment for every eye test and surgery, under one roof</h2>')
open(f,'w',encoding='utf-8').write(t); print('cards',n)
