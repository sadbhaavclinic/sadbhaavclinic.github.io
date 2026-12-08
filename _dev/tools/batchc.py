import sys
sys.path.insert(0,'/home/claude/tools')
import build_generic as G
SITE='/home/claude/site/sad website copy 12'
TPL=open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html',encoding='utf-8').read()
P=[dict(file='eye-care-exams-worldwide.html',content='c1-exams-world.html',hub='misc',aud='POTA',
  title='Eye Care Exams Worldwide: Ophthalmology, Optometry and Technician Exams by Region and Role',short='Eye Care Exams Worldwide',
  desc='A map of eye-care exams by region and role: ICO, FRCOphth, OKAP and ABO, FEBO, RANZCO, Gulf licensing, NEET-PG, MS/DNB and OKAT, UKMLA and USMLE, NBEO, OCANZ and GOC, COA, COT, CRA and OCT-C, with guides, free mocks and books.',
  cards=[{"f":"International ophthalmology exam","b":["ICO examinations (FICO)"]},{"f":"UK ophthalmology training exams","b":["FRCOphth Part 1 and Part 2"]},{"f":"US ophthalmology exams","b":["OKAP (in training) and ABO Written Qualifying and Oral exams"]},{"f":"Technician certification (US-based, taken worldwide)","b":["IJCAHPO COA, COT and COMT; OPS CRA and OCT-C for imaging"]},{"f":"Optometry licensing","b":["NBEO (US), OEBC (Canada), OCANZ (Australia and NZ), GOC route (UK)"]}],
  sources=['International Council of Ophthalmology: examinations','Royal College of Ophthalmologists: FRCOphth examinations','American Board of Ophthalmology and American Academy of Ophthalmology (OKAP)','European Board of Ophthalmology: EBO Diploma','RANZCO, OCANZ, NBEO, OEBC and GOC: official exam information','IJCAHPO and the Ophthalmic Photographers\' Society: certification'],
  related=[('international-students-ophthalmology-optometry.html','Guides for international students'),('ophthalmology-exams-abroad.html','Ophthalmology exams outside India'),('which-exam-book-chooser.html','Which book for which exam?'),('mock-tests.html','All mock tests')])]
P.append(dict(file='toric-iol-rotation-calculator.html',content='c2-toric.html',hub='lens',aud='PO',
  title='Toric IOL Rotation Calculator: Re-rotation Planner with Predicted Residual Astigmatism',short='Toric IOL Rotation Calculator',
  desc='Free toric IOL re-rotation planner: enter the post-operative refraction and the IOL axis to get the best axis, the shortest rotation and its direction, the predicted refraction, a partial-rotation table and the toric power the eye needed.',
  cards=[{"f":"Toric marks","b":["Show the IOL's flat meridian; align them with the steep corneal meridian"]},{"f":"Which way to rotate?","b":["Towards the plus-cylinder axis of the residual refraction"]},{"f":"Misalignment rule","b":["About 3.3% of the toric effect lost per degree; 30 degrees loses it all"]},{"f":"When rotation will not help","b":["IOL within about 5 degrees of the best axis, or residual above 0.50 D: the toric power is wrong"]}],
  sources=['Holladay JT, Moran JR, Kezirian GM. Analysis of aggregate surgically induced refractive change, prediction error, and intraocular astigmatism. J Cataract Refract Surg 2001','Alpins N. Astigmatism analysis by the Alpins method. J Cataract Refract Surg 2001','Oshika T et al. Incidence and outcomes of repositioning surgery to correct misalignment of toric intraocular lenses. Ophthalmology 2018','Savini G et al. A new slant on toric intraocular lens power calculation. J Refract Surg 2013','Kramer BA, Berdahl JP, Hardten DR, Potvin R. Residual astigmatism after toric intraocular lens implantation: analysis of data from an online toric IOL back-calculator. J Cataract Refract Surg 2016'],
  related=[('iol-power-calculator-srkt-holladay-hoffer-haigis.html','IOL power calculator'),('sia-toric-calculator.html','SIA and toric planning calculator'),('toric-iol-pearls.html','Toric IOL pearls'),('posterior-corneal-astigmatism.html','Posterior corneal astigmatism')]))
if __name__=='__main__':
    only=sys.argv[1:]
    for p in P:
        if not only or p['file'] in only: G.build(SITE,p,TPL)
