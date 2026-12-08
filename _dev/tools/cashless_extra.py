"""Extra sections for the Cashless Help Desk (imported by build_cashless.py)."""
import html, json
E = lambda s: html.escape(s, quote=True)
def ext(u, t): return f'<a href="{E(u)}" target="_blank" rel="noopener">{t}</a>'
MC = 'https://irdai.gov.in/document-detail?documentId=391576'
OMB = 'https://www.cioins.co.in/Procedure/'
BB = 'https://bimabharosa.irdai.gov.in/'
PH = 'https://policyholder.gov.in/complaint-channels'
CGHS_OM = 'https://www.staffnews.in/2025/10/cghs-rates-applicable-for-treatment-at-healthcare-organisation.html'
CGHS = 'https://cghs.mohfw.gov.in'
CGHS_OLD = 'https://iitj.ac.in/PageImages/Gallery/08-2025/CGHSRates2024-638919815170892729.pdf'
HBP = 'https://nha.gov.in/img/resources/HBP-2.2-manual.pdf'
DC_DEF = ('https://irdai.gov.in/documents/37343/931203/UIIHLGP22018V012122_HEALTH2067.pdf/8a01a70e-15db-e8ef-9daf-cfe50d17ccf2'
          '?version=1.1&t=1668769364795&download=true')

NAV = '''<nav class="cf-nav" aria-label="Help desk sections"><a href="#companies">Insurers and TPAs</a><a href="#builder">Pre-auth email</a><a href="#discharge">Discharge and enhancement</a><a href="#queries">Query replies</a><a href="#rates">Package rates</a><a href="#daycare">Day care and deductions</a><a href="#grievance">Delayed or denied</a><a href="#cover">Cover sheet</a><a href="#lighter">A lighter note</a></nav>'''

# ---------- 3. discharge / enhancement builder ----------
DIS_DOCS = ['Final bill with break-up', 'Discharge summary', 'Operation note', 'IOL invoice and sticker (batch and serial number)',
            'Investigation reports', 'Pharmacy and consumables bills', 'Bill signed by the patient', 'Patient KYC (if asked)']
ENH_REASONS = ['Intraoperative complication needing an additional procedure (for example anterior vitrectomy after posterior capsule rupture)',
               'Change of planned IOL for a medical reason (for example sulcus or anterior chamber IOL after capsule rupture)',
               'Additional procedure in the same admission (for example intravitreal injection or laser)',
               'Longer stay than planned for a medical reason',
               'Additional medicines or investigations needed']
def cbs(lst, cls):
    return ''.join(f'<li><label><input type="checkbox" class="{cls}" value="{E(x)}"> {E(x)}</label></li>' for x in lst)
def discharge(opts):
    return f'''<h2 class="grad-section" id="discharge">Discharge and enhancement email builder</h2>
<p>For the final bill (discharge approval) or for a request to raise an approved amount. As with the pre-auth builder, nothing you type is stored or sent.</p>
<div class="cf-mk" id="cf-d">
<div class="cf-act" role="group" aria-label="Type of request" style="margin-top:0"><button type="button" class="cf-dm" data-m="dis" aria-pressed="true">Final bill / discharge</button><button type="button" class="cf-dm cf-sec" data-m="enh" aria-pressed="false">Enhancement</button></div>
<div class="cf-row">
<label>Insurer or TPA<select id="cfd-ins">{opts}</select></label>
<label>Patient name<input type="text" id="cfd-pt" autocomplete="off"></label>
<label>Policy or card number<input type="text" id="cfd-pol" autocomplete="off"></label>
<label>Claim / pre-auth number (CCN, AL)<input type="text" id="cfd-ccn" autocomplete="off"></label>
<label>Procedure done<input type="text" id="cfd-proc" value="Phacoemulsification with foldable IOL, right eye"></label>
<label>Amount approved so far (Rs)<input type="text" id="cfd-appr" inputmode="numeric" autocomplete="off"></label>
<label><span class="cf-only-dis">Final bill amount (Rs)</span><span class="cf-only-enh" hidden>Revised estimate (Rs)</span><input type="text" id="cfd-amt" inputmode="numeric" autocomplete="off"></label>
<label><span class="cf-only-dis">Date of discharge</span><span class="cf-only-enh" hidden>Date of request</span><input type="text" id="cfd-date" placeholder="DD/MM/YYYY" autocomplete="off"></label>
<label>Hospital<input type="text" id="cfd-hosp" autocomplete="off"></label>
</div>
<div class="cf-only-enh" hidden><p style="margin:12px 0 0;font-weight:700;font-size:14px">Reason for enhancement</p><ul class="cf-docs">{cbs(ENH_REASONS, 'cfd-why')}</ul>
<label>Details (what happened and why it was needed)<input type="text" id="cfd-detail" autocomplete="off"></label></div>
<p style="margin:12px 0 0;font-weight:700;font-size:14px">Documents attached</p><ul class="cf-docs">{cbs(DIS_DOCS, 'cfd-doc')}</ul>
<div class="cf-row" style="margin-top:8px"><label>To<input type="text" id="cfd-to" readonly></label></div>
<label>Subject<input type="text" id="cfd-subj" readonly></label>
<label style="margin-top:8px">Email<textarea id="cfd-body" readonly></textarea></label>
<div class="cf-act"><button type="button" id="cfd-c-subj">Copy subject</button><button type="button" id="cfd-c-body">Copy email</button><a id="cfd-mail" class="cf-sec" href="#">Open in email app</a><button type="button" id="cfd-clear" class="cf-sec">Clear</button></div>
</div>
<p class="cf-muted">IRDAI's master circular (May 2024) gives the insurer 3 hours from the hospital's discharge request to give final authorisation; extra charges from a longer delay are the insurer's to bear (<a href="{MC}" target="_blank" rel="noopener">IRDAI</a>).</p>'''

# ---------- 2. query reply templates ----------
Q = [
 ('Why a toric, multifocal or EDOF (premium) IOL?',
  'The patient has [regular corneal astigmatism of __ D at __ degrees on keratometry/topography, attached]. A toric IOL was advised to correct this astigmatism; a monofocal IOL would leave the patient dependent on glasses for distance. '
  'The patient was counselled and signed consent that any cost above the policy limit for the IOL is payable by the patient. We request approval up to the eligible amount under the policy, with the IOL invoice and sticker attached.'),
 ('Why OCT before an anti-VEGF injection?',
  'OCT of the [right/left] eye on [date] shows [centre-involving diabetic macular oedema / choroidal neovascular membrane with subretinal fluid], central subfield thickness [__] microns (report attached). '
  'OCT confirms the diagnosis, shows that treatment is needed and is the baseline to decide further injections. The planned treatment is [drug, dose], [number] injections at [interval], as per standard guidelines.'),
 ('No 24-hour admission (day care)',
  'Cataract surgery / [procedure] is a day care procedure: it is done under local anaesthesia in less than 24 hours because of technological advances, and would otherwise have needed hospitalisation of more than 24 hours. '
  'Day care treatment is covered under the policy; the 24-hour hospitalisation condition does not apply. The procedure is listed among day care procedures in the policy wording.'),
 ('Why is surgery needed now? (visual acuity)',
  'Best-corrected visual acuity is [6/__] in the [right/left] eye due to [grade] cataract, confirmed on slit-lamp examination. The patient reports [difficulty with reading, driving, work, glare]. '
  'There is no other cause for the reduced vision on fundus examination [or B-scan if no fundal view]. Surgery is medically indicated now.'),
 ('Biometry and IOL power',
  'Biometry was done on [date] by [optical biometry / A-scan with immersion]: axial length [__] mm, K1 [__] D, K2 [__] D, ACD [__] mm. IOL power [__] D was calculated with the [formula] formula for a target of [__] D. The printout is attached.'),
 ('Pre-existing disease or duration of illness',
  'The patient was first diagnosed with [diabetes / hypertension] in [year] (as per previous records attached). The present condition, [cataract], was first diagnosed on [date] at our hospital. '
  'This certificate is based on the history and the records available to us.'),
 ('Second eye surgery',
  'The [right] eye was operated on [date] under claim [number]. The present admission is for the [left] eye, a separate procedure with its own indication (visual acuity [6/__], [grade] cataract). Documents for this eye are attached.'),
 ('Deduction or partial approval: request for reasons',
  'The approved amount of Rs [__] is less than the final bill of Rs [__]. Please give the item-wise reasons for the deduction, with the policy clause applied, so that we can respond or inform the patient. '
  'If the deduction is for proportionate room-rent, please note that the IOL (an implant), pharmacy, consumables and investigations are not subject to proportionate deduction under IRDAI rules.'),
]
def queries():
    items = ''.join(f'<details class="cf-q"><summary>{E(t)}</summary><p class="cf-qt" id="cfq-{i}">{E(b)}</p>'
                    f'<button type="button" class="cf-copy" data-from="cfq-{i}">Copy reply</button></details>' for i, (t, b) in enumerate(Q))
    return f'''<h2 class="grad-section" id="queries">Replies to common insurer queries</h2>
<p>Ready replies for the queries eye hospitals see most often. Copy one, fill in the words in [brackets] from the patient's records, and attach the documents it mentions. Write only what is true for the patient.</p>
<div class="cf-qs">{items}</div>'''

# ---------- 1. package rates ----------
RATES = [('Phacoemulsification with foldable IOL', '9,703', '11,158'), ('Small incision cataract surgery (SICS) with IOL', '4,500', '5,175'),
         ('Intravitreal injection (ranibizumab), excluding the drug', '2,700', '3,105'), ('Vitrectomy (pars plana)', '10,350', '11,903'),
         ('Retinal detachment surgery with scleral buckling', '12,420', '14,283'), ('Trabeculectomy', '6,900', '7,935'),
         ('Nd:YAG laser capsulotomy', '984', '1,132'), ('Pterygium surgery', '5,500', '6,325')]
def rates():
    tr = ''.join(f'<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>' for a, b, c in RATES)
    return f'''<h2 class="grad-section" id="rates">Package rates: what to expect</h2>
<p><strong>Indicative only.</strong> Private insurers and TPAs agree their own package rates with each hospital, and these are not published. What a patient's cashless limit will be depends on:</p>
<ul>
<li><strong>Your hospital's package agreement</strong> with that insurer or TPA (or the PPN package for public sector insurers).</li>
<li><strong>The policy's own limits:</strong> many policies cap cataract per eye as a fixed sum or a percentage of the sum insured, and some cap the IOL. Read the policy schedule or ask in the pre-auth.</li>
<li><strong>Co-payment</strong> (often for senior citizens), the remaining sum insured, and room category.</li>
</ul>
<p>Government schedules give a floor for comparison. The CGHS rates below are from the older schedule (as listed for Jaipur, February 2024). CGHS revised its rates from <strong>13 October 2025</strong>: the published rates are now for a semi-private ward in Tier I (X) cities, 10% and 20% lower in Y and Z cities, and 15% lower for non-NABH hospitals ({ext(CGHS_OM, "CGHS office memorandum, 3 October 2025")}). Check the current figures on {ext(CGHS, "cghs.mohfw.gov.in")}.</p>
<div class="table-responsive"><table class="table table-bordered table-sm grad-table">
<thead><tr><th scope="col">Procedure</th><th scope="col">CGHS, non-NABH (Rs)</th><th scope="col">CGHS, NABH (Rs)</th></tr></thead><tbody>{tr}</tbody></table></div>
<p class="cf-muted">Source: {ext(CGHS_OLD, "CGHS rate list, Jaipur (updated 1 February 2024)")}, superseded on 13 October 2025. For PM-JAY, all 41 ophthalmology packages need pre-authorisation and cataract claims need the IOL barcode at claim submission ({ext(HBP, "NHA HBP 2.2 guidelines")}); rates vary by state scheme.</p>'''

# ---------- 5. day care and deductions ----------
def daycare():
    return f'''<h2 class="grad-section" id="daycare">Day care rules, room rent and co-pay</h2>
<div class="cf-std"><p style="margin:0 0 6px"><strong>Day care treatment</strong>, in the IRDAI standard definition used in every health policy, is treatment under general or local anaesthesia in a hospital or day care centre in less than 24 hours <em>because of technological advancement</em>, which would otherwise have needed more than 24 hours in hospital. Treatment normally taken as an outpatient is not included (see the definitions in any policy wording, for example {ext(DC_DEF, "this policy filed with IRDAI")}).</p>
<p style="margin:0">So cataract surgery, vitrectomy, glaucoma and retinal detachment surgery, and most eye surgery done the same day are covered without a 24-hour stay. Check that the procedure is in the policy's day care list. Procedures usually done in the OPD (for example YAG capsulotomy or laser for a retinal tear) may be refused as outpatient care unless the policy covers them.</p></div>
<div class="me-traps"><p><strong>Room rent, co-pay and other traps</strong></p><ul>
<li><strong>Proportionate deduction:</strong> if the patient takes a room above the policy's room-rent limit, some policies cut associated charges in the same proportion. Under IRDAI rules this does not apply to pharmacy, consumables, implants (the IOL), and diagnostics, or in hospitals that do not charge differently by room category. Day care eye hospitals that bill one rate for all patients should say so in the pre-auth.</li>
<li><strong>Co-payment:</strong> many policies, especially for senior citizens, make the patient pay a fixed percentage of every claim. Tell the patient the likely amount before surgery.</li>
<li><strong>Cataract sub-limit and IOL cap:</strong> a fixed amount per eye or a percentage of the sum insured. A premium IOL often means the patient pays the difference.</li>
<li><strong>Waiting periods:</strong> cataract often has a specific waiting period in a new policy, and pre-existing diseases one of up to 3 years. Check the policy start date.</li>
<li><strong>Non-payable items:</strong> some consumables are excluded under the IRDAI list. Bill them separately and tell the patient in advance.</li>
<li><strong>Documents:</strong> under the May 2024 master circular, insurers and TPAs should collect the documents they need from the hospital, not ask the patient for them ({ext(MC, "IRDAI")}).</li>
</ul></div>'''

# ---------- 4. grievance ----------
def grievance():
    return f'''<h2 class="grad-section" id="grievance">When a claim is delayed or denied</h2>
<p>A complaint is made by the insured (the patient or policyholder); the hospital helps with the documents. Go step by step:</p>
<ol class="cf-steps">
<li><strong>Ask for the reason in writing.</strong> For a query, reply in full the same day (see <a href="#queries">query replies</a>). For a denial or deduction, ask the TPA or insurer for the item-wise reasons and the policy clause applied. Under IRDAI's 2024 master circular, a claim can be refused only after review by the insurer's claims review committee, with the reasons tied to the policy terms.</li>
<li><strong>Complain to the insurer's grievance officer.</strong> Every insurer has a grievance redressal page and officer (see the company's website). Keep the complaint number. The {ext(PH, "IRDAI policyholder site")} says to use the insurer's grievance channel first.</li>
<li><strong>IRDAI Bima Bharosa.</strong> If the insurer does not resolve it, register the complaint on {ext(BB, "Bima Bharosa")} (IRDAI's grievance portal), which tracks it with the insurer.</li>
<li><strong>Insurance Ombudsman.</strong> If the insurer rejects the complaint, or does not reply within 30 days, the insured can go to the Insurance Ombudsman: within 1 year of the rejection or partial settlement, for claims up to Rs 50 lakh, with no fee, and online ({ext(OMB, "cioins.co.in procedure")}).</li>
<li><strong>Consumer commission</strong> is the last step, if the insured chooses not to go to the Ombudsman or is not satisfied.</li>
</ol>'''

# ---------- 6. cover sheet ----------
COVER = ['Pre-auth form (signed)', 'Pre-auth approval letter', 'E-card / policy copy', 'Photo ID and KYC', 'Consultation note', 'Biometry printout',
         'OCT report (injections)', 'Estimate', 'Enhancement approval (if any)', 'Final bill with break-up', 'Discharge summary', 'Operation note',
         'IOL invoice and sticker', 'Investigation reports', 'Pharmacy bills', 'Final approval letter', 'Patient-signed bill', 'Courier docket / upload receipt']
def cover():
    f = [('Patient', 'cv-pt'), ('Age / sex', 'cv-as'), ('Insurer', 'cv-ins'), ('TPA', 'cv-tpa'), ('Policy / card no.', 'cv-pol'), ('Claim no. (CCN / AL)', 'cv-ccn'),
         ('Procedure and eye', 'cv-proc'), ('Date of admission', 'cv-doa'), ('Date of discharge', 'cv-dod'), ('Estimate (Rs)', 'cv-est'), ('Approved (Rs)', 'cv-appr'),
         ('Final bill (Rs)', 'cv-bill'), ('Settled (Rs)', 'cv-set'), ('Settlement date / UTR', 'cv-utr')]
    rows = ''.join(f'<label>{a}<input type="text" id="{b}" autocomplete="off"></label>' for a, b in f)
    chk = ''.join(f'<li><span class="cv-box" aria-hidden="true"></span>{E(x)}</li>' for x in COVER)
    return f'''<h2 class="grad-section" id="cover">Printable claim file cover sheet</h2>
<p>Fill in what you have (or print it blank), print it, and staple it on the front of each claim file. Nothing you type is stored.</p>
<div id="cf-cover"><div class="cv-head"><strong>Cashless claim file</strong><span>Hospital: <input type="text" id="cv-hosp" autocomplete="off" aria-label="Hospital"></span></div>
<div class="cf-row cv-grid">{rows}</div>
<p class="cv-sub">Documents in this file (tick when added)</p><ul class="cv-list">{chk}</ul>
<p class="cv-sub">Notes / queries and replies</p><div class="cv-notes"></div>
<p class="cv-foot">Cashless help desk: sadbhaavclinic.com/cashless-help-desk-insurance-forms-india.html</p></div>
<div class="cf-act"><button type="button" id="cf-print">Print cover sheet</button></div>'''

# ---------- 7. a lighter note ----------
LROWS = [
 ('Getting started', 'A first date: meet, pay the bill, and see how it goes.', 'An engagement: forms, KYC and a formal agreement before anything happens.'),
 ('Who pays on the day', 'The patient pays the hospital, then claims it back.', 'The insurer promises to pay the hospital directly. Everyone waits for that promise in writing.'),
 ('Communication', 'Occasional, on the patient\'s own schedule.', 'Constant: pre-auth, queries, enhancement, discharge. Some days it feels like a long-distance relationship with patchy network.'),
 ('"We need to talk"', 'Rare.', 'A query email. Usually it only means one more document, not the end of the relationship.'),
 ('Waiting by the phone', 'Not your problem: the patient waits.', 'Part of the deal. The rules now say 1 hour for pre-auth and 3 hours for discharge, which helps.'),
 ('Meeting the family', 'Not needed.', 'You meet the TPA, the medical team, the claims team and sometimes the grievance officer.'),
 ('Anniversaries', 'None.', 'Empanelment renewals and package-rate reviews, every year.'),
 ('The reward', 'Freedom for the patient, paperwork later.', 'Your patient walks in without arranging money and walks out with a smile. Worth the commitment.'),
]
TIPS = [
 'Keep a "relationship diary" for each claim: the cover sheet, with every query, reply and time.',
 'Reply to queries the same day, in full and once. One complete answer beats three partial ones.',
 'Know your rights: the 1-hour and 3-hour rules, and the grievance path, are there for both sides.',
 'Set expectations early. Tell the patient about co-pay, IOL limits and non-payable items before surgery, so nobody feels let down at discharge.',
 'Be kind to the person on the other end of the phone. Claims teams are busy too, and goodwill speeds things up more than frustration does.',
 'Take a breath. A delayed payment is a process problem, not a judgement on your work.',
]
def lighter():
    tr = ''.join(f'<tr><th scope="row">{E(a)}</th><td>{E(b)}</td><td>{E(c)}</td></tr>' for a, b, c in LROWS)
    tips = ''.join(f'<li>{E(x)}</li>' for x in TIPS)
    return f"""<h2 class="grad-section" id="lighter">A lighter note: dating or marriage?</h2>
<p>Insurance desks have stressful days: replies that take time, queries that seem endless, payments that arrive later than hoped. A gentle way to look at it: <strong>reimbursement is like dating, and cashless is like getting married</strong> to the insurer. Both can work well; marriage simply comes with more commitment and more conversations.</p>
<div class="table-responsive"><table class="table table-bordered table-sm grad-table cf-light">
<thead><tr><th scope="col"></th><th scope="col">Reimbursement (dating)</th><th scope="col">Cashless (marriage)</th></tr></thead><tbody>{tr}</tbody></table></div>
<div class="cf-std"><p style="margin:0 0 4px"><strong>Tips for a happy marriage</strong></p><ul>{tips}</ul></div>
<p class="cf-muted">Written with respect for everyone in the chain: patients, hospital staff, insurers and TPAs all want the same thing, a patient treated well and a claim settled fairly.</p>"""

CSS = '''.cf-light th[scope=row]{background:#F4F8FC;font-size:13.5px;white-space:nowrap}.cf-light td{font-size:14px}
.cf-nav{position:sticky;top:64px;z-index:5;display:flex;gap:6px;overflow-x:auto;background:#fff;padding:8px 0;margin:0 0 10px;border-bottom:1px solid #E1E8EF;scrollbar-width:thin}
.cf-nav a{flex:0 0 auto;border:1px solid #D5E3F3;border-radius:16px;padding:4px 11px;font-size:13px;color:#1D4E89!important;text-decoration:none!important;background:#F4F8FC;white-space:nowrap}
.cf-nav a:hover{background:#1D4E89;color:#fff!important}
.cf-q{border:1px solid #D5E3F3;border-radius:8px;padding:8px 12px;margin:6px 0;background:#fff}.cf-q summary{cursor:pointer;font-weight:600;color:#1D4E89}
.cf-qt{margin:8px 0 6px;font-size:14.5px;white-space:pre-wrap}
.cf-steps li{margin:6px 0}
.cf-dm[aria-pressed=true]{background:#1D4E89!important;color:#fff!important}
#cf-cover{border:1px solid #9FB3C8;border-radius:8px;padding:14px;background:#fff}
#cf-cover-print{font-family:Arial,sans-serif}
.cv-head{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center;font-size:17px;margin-bottom:8px}.cv-head input{border:0;border-bottom:1px solid #9FB3C8;font-size:14px;min-width:200px}
.cv-grid label{font-size:12.5px}.cv-grid input{border:0!important;border-bottom:1px solid #9FB3C8!important;border-radius:0!important}
.cv-sub{font-weight:700;font-size:13.5px;margin:12px 0 4px}.cv-list{columns:3 190px;list-style:none;padding:0;margin:0;font-size:13px}.cv-list li{break-inside:avoid;margin:3px 0}
.cv-box{display:inline-block;width:12px;height:12px;border:1.5px solid #33475b;margin-right:6px;vertical-align:-1px}
.cv-notes{height:90px;border:1px solid #C9D6E6;border-radius:4px}.cv-foot{font-size:11px;color:#5f6b7a;margin:8px 0 0}
#cf-print-root{display:none}
h2.grad-section[id]{scroll-margin-top:125px}
#cf-print-root label{display:block;font-size:12px}#cf-print-root input{display:block;width:100%;border:0;border-bottom:1px solid #888;font-size:13px;padding:2px 0 3px}
@media print{body.cf-printing>*:not(#cf-print-root){display:none!important}body.cf-printing #cf-print-root{display:block!important}
#cf-print-root #cf-cover-print{border:0;padding:0}#cf-print-root .cv-notes{height:140px}@page{margin:12mm}}
'''

JS = r'''<script>
(function(){
function $(i){return document.getElementById(i)}
var EM=window.CF_EM||{};
function copy(t,b){var done=function(){var o=b.textContent;b.textContent='Copied';setTimeout(function(){b.textContent=o},1400)};
 if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(t).then(done,function(){fb(t);done()})}else{fb(t);done()}}
function fb(t){var a=document.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove()}
document.addEventListener('click',function(e){var b=e.target.closest('.cf-copy[data-from]');if(b){var s=$(b.getAttribute('data-from'));if(s)copy(s.textContent,b)}});
/* discharge / enhancement builder */
var mode='dis',F=['ins','pt','pol','ccn','proc','appr','amt','date','hosp','detail'];
function v(i){var e=$('cfd-'+i);return e?(e.value||'').trim():''}
function build(){var sel=$('cfd-ins'),nm=sel.options[sel.selectedIndex]?sel.options[sel.selectedIndex].text:'';
 var dis=mode==='dis',L=[],s;
 s=(dis?'Final bill for discharge approval: ':'Enhancement request: ')+(v('pt')||'[patient name]')+' | Claim '+(v('ccn')||'[number]')+' | Policy/card '+(v('pol')||'[number]')+' | '+(v('hosp')||'[hospital]');
 L.push('Dear Sir/Madam,','');
 if(dis){L.push('Please find attached the final bill and discharge documents for the patient below, for final cashless approval.','')}
 else{L.push('We request an enhancement of the approved cashless amount for the patient below.','')}
 L.push('Insurer / TPA: '+nm,'Patient: '+(v('pt')||'[name]'),'Policy / card number: '+(v('pol')||'[number]'),'Claim / pre-auth number: '+(v('ccn')||'[number]'),'Procedure: '+(v('proc')||'[procedure]'),'Amount approved so far: Rs '+(v('appr')||'[amount]'));
 if(dis){L.push('Final bill amount: Rs '+(v('amt')||'[amount]'),'Date of discharge: '+(v('date')||'[date]'))}
 else{L.push('Revised estimate: Rs '+(v('amt')||'[amount]'),'Date: '+(v('date')||'[date]'),'');var w=[];document.querySelectorAll('.cfd-why').forEach(function(c){if(c.checked)w.push(c.value)});
  L.push('Reason for enhancement:');if(w.length)w.forEach(function(x){L.push('- '+x)});else L.push('- [reason]');if(v('detail'))L.push('Details: '+v('detail'))}
 L.push('');var d=[];document.querySelectorAll('.cfd-doc').forEach(function(c){if(c.checked)d.push(c.value)});
 if(d.length){L.push('Documents attached:');d.forEach(function(x,i){L.push((i+1)+'. '+x)});L.push('')}
 L.push(dis?'Kindly give the final approval at the earliest so that the patient can be discharged. As per IRDAI norms, final authorisation is due within 3 hours of this request.':'Kindly approve the enhanced amount at the earliest.','','Regards,',(v('hosp')||'[hospital]')+' insurance desk');
 var body=L.join('\n'),to=EM[sel.value]||'';$('cfd-subj').value=s;$('cfd-body').value=body;$('cfd-to').value=to;
 $('cfd-mail').href='mailto:'+encodeURIComponent(to).replace(/%40/g,'@')+'?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(body)}
if($('cfd-ins')){
 F.forEach(function(i){var e=$('cfd-'+i);if(e){e.addEventListener('input',build);e.addEventListener('change',build)}});
 document.querySelectorAll('.cfd-doc,.cfd-why').forEach(function(c){c.addEventListener('change',build)});
 document.querySelectorAll('.cf-dm').forEach(function(b){b.addEventListener('click',function(){mode=b.getAttribute('data-m');
  document.querySelectorAll('.cf-dm').forEach(function(x){var on=x===b;x.setAttribute('aria-pressed',on?'true':'false');x.classList.toggle('cf-sec',!on)});
  document.querySelectorAll('#cf-d .cf-only-dis').forEach(function(x){x.hidden=mode!=='dis'});document.querySelectorAll('#cf-d .cf-only-enh').forEach(function(x){x.hidden=mode!=='enh'});build()})});
 ['subj','body'].forEach(function(i){var b=$('cfd-c-'+i);b.addEventListener('click',function(){copy($('cfd-'+i).value,b)})});
 $('cfd-clear').addEventListener('click',function(){F.forEach(function(i){var e=$('cfd-'+i);if(e&&e.tagName!=='SELECT')e.value=''});document.querySelectorAll('.cfd-doc,.cfd-why').forEach(function(c){c.checked=false});build()});
 build()}
/* cover sheet print */
function unprint(){document.body.classList.remove('cf-printing');var r=$('cf-print-root');if(r)r.remove()}
var pb=$('cf-print');if(pb)pb.addEventListener('click',function(){unprint();var src=$('cf-cover'),c=src.cloneNode(true);
 src.querySelectorAll('input').forEach(function(i,k){var t=c.querySelectorAll('input')[k];t.setAttribute('value',i.value);t.removeAttribute('id')});
 var r=document.createElement('div');r.id='cf-print-root';r.appendChild(c);c.removeAttribute('id');c.id='cf-cover-print';document.body.appendChild(r);
 document.body.classList.add('cf-printing');window.print();setTimeout(unprint,800)});
window.addEventListener('afterprint',unprint);
})();
</script>'''
