# Post-operative refractive surprise analyser (IOL and LASIK/PRK/SMILE). Usage: python3 -I batchl.py
import sys
sys.path.insert(0, '/home/claude/tools')
import build_generic as G
import batchd as D
P = dict(file='refractive-surprise-analyser-cataract-lasik-prk.html', content='e1-postop.html', hub='lens', aud='PO',
 title='Refractive Surprise Analyser: Why Did Cataract, LASIK, PRK or SMILE Miss the Target?',
 short='Refractive Surprise Analyser',
 desc='Enter the pre-operative data and the post-operative refraction to find the cause of a refractive surprise: IOL power, formula or biometry error, missed or rotated toric lens, and after LASIK, PRK or SMILE under- or overcorrection, regression, axis error, ectasia and whether an enhancement is safe.',
 cards=[{"f": "Prediction error", "b": ["Actual SE minus the SE predicted for the lens actually implanted", "Within 0.50 D is the usual benchmark"]},
        {"f": "Big surprise (1.5 D or more)", "b": ["Check the lens sticker first: wrong power, model, eye or patient"]},
        {"f": "Hyperopic after myopic LASIK", "b": ["Keratometry overestimates corneal power; use post-refractive formulas"]},
        {"f": "Toric lens residual at a new axis", "b": ["Fits rotation: about 3.3% of the effect lost per degree", "Rotate early, before the capsule fibroses"]},
        {"f": "Angle of error 90 degrees after laser", "b": ["Think of a plus/minus cylinder transposition"]},
        {"f": "Myopic drift with rising cylinder after LASIK", "b": ["Rule out ectasia; no enhancement"]},
        {"f": "Enhancement limits", "b": ["Residual bed at least about 300 micrometres", "PTA under 40%", "Stable refraction"]}],
 sources=['Hoffer KJ, Savini G. Update on intraocular lens power calculation study protocols: the better way to design and report clinical trials. Ophthalmology 2021',
          'Koch DD et al. Contribution of posterior corneal astigmatism to total corneal astigmatism. J Cataract Refract Surg 2012;38:2080-7',
          'Alpins N. Astigmatism analysis by the Alpins method. J Cataract Refract Surg 2001;27:31-49',
          'Wang L, Koch DD et al. Optimizing intraocular lens power calculations in eyes with axial lengths above 25.0 mm. J Cataract Refract Surg 2011',
          'Hill WE et al. Secondary piggyback IOLs for refractive surprise (1.5x hyperopic, 1.3x myopic rule)',
          'Gayton JL, Sanders VN. Implanting two posterior chamber intraocular lenses in a case of microphthalmos (piggyback IOLs). J Cataract Refract Surg 1993',
          'Santhiago MR et al. Association between the percent tissue altered and post-LASIK ectasia. Am J Ophthalmol 2014',
          'Reinstein DZ et al. Epithelial thickness profile changes and regression after myopic LASIK. J Refract Surg 2012',
          'American Academy of Ophthalmology. Basic and Clinical Science Course, Section 11 (Lens and Cataract) and Section 13 (Refractive Surgery)'],
 related=[('refractive-surprise-iol-exchange-piggyback-calculator.html', 'IOL exchange and piggyback calculator'), ('toric-iol-rotation-calculator.html', 'Toric IOL rotation calculator'),
          ('second-eye-iol-power-adjustment-calculator.html', 'Second-eye IOL adjustment'), ('refractive-surgery-calculator.html', 'Refractive surgery calculator'),
          ('post-refractive-iol-calculation.html', 'IOL power after refractive surgery'), ('iol-vision-simulator.html', 'IOL vision simulator (patient page)')])
if __name__ == '__main__':
    p = dict(P); p['content'] = D.C(p['content']); G.build(D.SITE, p, D.TPL); print('built', P['file'])
