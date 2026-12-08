# Refractive: phakic IOL planner, phakic IOL surgery simulator, LASIK/PRK/SMILE/SILK simulator
import sys
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
import batche as B
WD = '/home/claude/work/'
CSS = open(WD + 'tk-css.html', encoding='utf-8').read()
open(WD + 'z-k1-phakic.html', 'w', encoding='utf-8').write(CSS + '\n' + open(WD + 'k1-phakic.html', encoding='utf-8').read())
CALC = [dict(file='phakic-iol-planner.html', content='z-k1-phakic.html', hub='cornea', aud='PO',
 title='Phakic IOL Planner: ICL, IPCL, Eyecryl Phakic and Iris-Claw Suitability, Corneal-Plane Power and Vault',
 short='Phakic IOL Planner',
 desc='Check an eye for a phakic IOL by lens type (EVO ICL, IPCL, Eyecryl Phakic, Artisan/Verisyse): age and stability, chamber depth, endothelial count, angle, pupil against optic, corneal-plane refraction, sizing principles and post-operative vault grading.',
 cards=[{"f": "Phakic IOL safety screen", "b": ["ACD, endothelial count for age, open angle", "Stable refraction; no cataract, uveitis or glaucoma"]},
        {"f": "EVO ICL sizes", "b": ["12.1, 12.6, 13.2, 13.7 mm"]},
        {"f": "Ideal vault", "b": ["About 250–750 µm"]},
        {"f": "Iris-claw lens", "b": ["One size (8.5 mm); ACD at least 3.2 mm (US labelling); iridotomy needed"]}],
 sources=['STAAR Surgical. EVO/EVO+ Visian ICL Directions for Use and FDA Summary of Safety and Effectiveness (P030016/S035), 2022',
          'FDA. Visian Toric ICL Directions for Use (P030016/S001): contraindications and minimum endothelial cell density by age and ACD',
          'Taneri S et al. IPCL versus ICL comparison (ESCRS EuroTimes report): IPCL 13 sizes 11.0–14.0 mm',
          'Eyecryl Phakic reports: Karger Case Rep Ophthalmol 2023; seven-year outcomes 2024',
          'FDA. ARTISAN/Verisyse Phakic IOL (P030028) Directions for Use: contraindicated if ACD under 3.2 mm',
          'Packer M. The EVO ICL: review of sizing and vault. Clin Ophthalmol 2024 (and related vault literature)'],
 related=[('phakic-iol-icl-ipcl-surgery-simulator.html', 'Phakic IOL surgery simulator'), ('refractive-surgery-calculator.html', 'Refractive surgery calculator'), ('refractive-surgery-residents.html', 'Refractive surgery for residents'), ('lasik-prk-smile-silk-surgery-simulator.html', 'LASIK, PRK, SMILE and SILK simulator')])]
B.P.clear(); B.V = '20261201'
B.add('phakic-iol-icl-ipcl-surgery-simulator.html', 'cornea', 'PO',
 'Phakic IOL Surgery Simulator: ICL, IPCL, Eyecryl Phakic and Iris-Claw Implantation Step by Step',
 'Phakic IOL Surgery Simulator',
 'Choose the lens (EVO ICL, IPCL, Eyecryl Phakic, spherical or toric, or an Artisan/Verisyse iris-claw lens) and implant it: selection, loading, slow injection, orientation marks, tucking the footplates, toric rotation, viscoelastic and iridotomy decisions, enclavation, and grading the vault on OCT; plus a complications quiz.',
 [{"f": "Upside-down lens", "b": ["Check the orientation marks before tucking", "Fast injection makes it more likely"]},
  {"f": "Never press the optic", "b": ["Work on the footplates"]},
  {"f": "Early pressure spike", "b": ["Usually retained viscoelastic"]},
  {"f": "Vault", "b": ["Low: lens opacity risk; high: angle narrowing", "Ideal about 250–750 µm"]}],
 ['STAAR Surgical. EVO/EVO+ Visian ICL Directions for Use (orientation marks on the leading right and trailing left footplates)',
  'Taneri S et al. IPCL vs ICL comparison (ESCRS EuroTimes)',
  'FDA. ARTISAN/Verisyse Phakic IOL Directions for Use',
  'Zhang J et al. Abnormal vault after ICL and its management (lens rotation or exchange). BMC Ophthalmol 2022'],
 [('phakic-iol-planner.html', 'Phakic IOL planner'), ('lasik-prk-smile-silk-surgery-simulator.html', 'LASIK, PRK, SMILE and SILK simulator'), ('refractive-surgery-residents.html', 'Refractive surgery for residents'), ('surgery-simulator.html', 'Surgery Simulator')],
 key=['Choose the lens at the top: each has its own steps and features.', 'Inject <strong>slowly</strong> and check the <strong>orientation marks</strong> before anything else.',
      'Tuck the footplates one by one; <strong>never press on the optic</strong>.', 'Remove all viscoelastic; central-port and central-hole lenses usually need no iridotomy, iris-claw lenses do.',
      'Grade the vault after surgery and know what to do if it is low or high.'],
 lead='Phakic IOLs are planned and implanted differently from cataract lenses. Choose a lens and work through the operation step by step, with your hands on the lens.',
 mod='phakic', lib='surgsim',
 how=['Choose the lens (spherical or toric) or the iris-claw lens at the top.', 'Answer the decision steps; for the hands-on steps, use the buttons, click or drag on the image as the instructions say.',
      'Toric lenses: drag around the lens to rotate it onto the blue line.', 'Finish with the vault grading, then try the complications quiz.'],
 teach='<p>Plan the lens first with the <a href="phakic-iol-planner.html">phakic IOL planner</a>: chamber depth, endothelial count, angle, pupil and size. Power and size for ordering always come from the manufacturer’s calculator.</p>',
 mistakes=['Injecting fast and not checking the orientation marks.', 'Touching the optic or the natural lens with instruments.', 'Leaving viscoelastic behind.', 'Forgetting an iridotomy with a lens that has no central port, or with an iris-claw lens.', 'Not following the endothelium for life.'])
B.add('lasik-prk-smile-silk-surgery-simulator.html', 'cornea', 'PO',
 'LASIK, PRK, SMILE and SILK Surgery Simulator: Flaps, Surface Ablation and Lenticule Extraction Step by Step',
 'LASIK, PRK, SMILE and SILK Simulator',
 'Perform LASIK (microkeratome or femtosecond flap), PRK, SMILE and SILK step by step: screening, suction, a smooth microkeratome pass, lifting and replacing the flap, ablation with the eye tracker (pause for eye movement), epithelial removal and mitomycin C, suction loss, dissection order and lenticule extraction; with a live cross-section and a complications quiz.',
 [{"f": "LASIK safety", "b": ["Residual bed at least about 300 µm", "PTA under 40%"]},
  {"f": "Microkeratome", "b": ["Confirm suction; one smooth pass"]},
  {"f": "PRK", "b": ["Mitomycin C for deeper ablations", "No anaesthetic drops to take home"]},
  {"f": "SMILE / SILK", "b": ["Know suction-loss rules", "Check the lenticule is complete"]}],
 ['Santhiago MR et al. Association between the percent tissue altered and post-LASIK ectasia in eyes with normal preoperative topography. Am J Ophthalmol 2014',
  'Randleman JB et al. Validation of the Ectasia Risk Score System for preoperative LASIK screening. Ophthalmology 2008',
  'Munnerlyn CR, Koons SJ, Marshall J. Photorefractive keratectomy: a technique for laser refractive surgery. J Cataract Refract Surg 1988',
  'Sachdev MS et al. Safety and effectiveness of smooth incision lenticular keratomileusis (SILK) with the ELITA femtosecond laser. Clin Ophthalmol 2023',
  'American Academy of Ophthalmology. Basic and Clinical Science Course, Section 13: Refractive Surgery'],
 [('refractive-surgery-calculator.html', 'Refractive surgery calculator'), ('topography-keratoconus-screening.html', 'Topography and keratoconus screening'), ('phakic-iol-icl-ipcl-surgery-simulator.html', 'Phakic IOL surgery simulator'), ('surgery-simulator.html', 'Surgery Simulator')],
 key=['Screen with tomography first; numbers come second.', 'LASIK: confirm suction, one smooth pass, keep a finger on the <strong>pause</strong> during ablation, check the flap before the patient leaves.',
      'PRK: contained alcohol, mitomycin C for deeper ablations, a bandage lens.', 'SMILE and SILK: free the anterior plane first (SMILE), know the suction-loss rules, and check the lenticule is complete.',
      'The cross-section shows the flap or cap, the tissue removed and the residual bed as you go.'],
 lead='Corneal refractive surgery is quick, but a few seconds decide the result. Practise each procedure step by step, with the flap, the laser and the lenticule under your hands.',
 mod='kerato', lib='surgsim',
 how=['Choose LASIK (microkeratome or femtosecond), PRK, SMILE or SILK at the top.', 'Follow the instructions: some steps are decisions, others need a click, a drag or quick buttons (pause the laser when the eye jumps).',
      'Watch the cross-section for the residual bed and PTA.', 'Then try the complications quiz.'],
 teach=open(WD + 'k2-teach.html', encoding='utf-8').read() + '<p>Work out your own eye’s numbers in the <a href="refractive-surgery-calculator.html">refractive surgery calculator</a>.</p>',
 mistakes=['Cutting before confirming suction.', 'Stopping mid-pass with a microkeratome.', 'Not pausing the laser when the eye moves.', 'Giving anaesthetic drops to take home after PRK.', 'Leaving a lenticule fragment behind.'])
if __name__ == '__main__':
    for p in CALC: G.build(B.SITE, p, B.TPL)
    for p in B.P: G.build(B.SITE, p, B.TPL)
    print('built', [p['file'] for p in CALC + B.P])
