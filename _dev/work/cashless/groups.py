# Which form belongs to which group on the Cashless Help Desk. Every saved PDF was opened and sorted by what is printed in it (1 Jan 2027).
# Read by _dev/tools/cashless_groups.py. A name ending in .pdf without http is images/cashless/<name>.
STD = "STD"            # IRDAI standard cashless request form, official link
AB, A, B = "Claim form, Parts A and B", "Claim form Part A (patient)", "Claim form Part B (hospital)"
SB = ("digit-claim.pdf", "IRDAI standard claim form, Parts A and B")   # Annexure III, no company name on it
ASK = "Ask the company whether it accepts the IRDAI standard form."
# Companies whose single file holds both parts: nothing to add here, the label is AB.
BOTH = "care chola digit hdfc icicil iffco indusind liberty manipal national navi newindia niva oriental raheja royal sbi shriram tata united zuno acko".split()
# key: list of (file or address, label) and a note. Replaces the reimbursement side for that company.
REIMB = {
 "bajaj": ([("https://bandhan.bank.in/sites/default/files/2026-01/Bajaj-General-Health-Insurance-Claim-Form.pdf", AB), ("bajaj-claim.pdf", "Claim intimation letter")],
   "The claim form opens from Bandhan Bank's website. The intimation letter only informs the company of an admission; it is not the claim form."),
 "star": ([("https://d28c6jni2fmamz.cloudfront.net/CLAIMFORM_89ec9742bd.pdf", AB)], "Opens the form linked on Star Health's claims page."),
 "galaxy": ([("https://www.galaxyhealth.com/assets/preloaded/GHI%2520Reimbursement%2520Claim%2520Form.pdf", AB)], ""),
 "magma": ([("https://www.paramounttpa.com/Home/ClaimForms/Magma/Health_Claim_Form.pdf", AB), ("magma-claim.pdf", B)], "The form with both parts opens from Paramount TPA's website."),
 "fhpl": ([("fhpl-claim.pdf", A), SB], "FHPL's own file has only Part A. For Part B, use the insurer's form, or ask whether the IRDAI standard form is accepted."),
 "mediassist": ([("mediassist-claim.pdf", A), SB], "Medi Assist's own file has only Part A. For Part B, use the insurer's form, or ask whether the IRDAI standard form is accepted."),
 "sompo": ([("sompo-claim.pdf", A), SB], "The company's file has only the patient's part. For Part B: " + ASK[0].lower() + ASK[1:]),
 "generali": ([("generali-claim.pdf", "Claim form (patient)")], "One form, filled by the patient. It has no separate hospital part."),
 "kshema": ([SB], "No form of its own was found. " + ASK),
 "narayana": ([SB], "No form of its own was found. " + ASK),
}
TPA_NOTE = "No claim form of this TPA is saved here. Use the claim form of the patient's insurer: find the insurer's card on this page."
CASHLESS = {
 "galaxy": ([("https://www.galaxyhealth.com/assets/preloaded/GHI%2520PRE%2520AUTH%2520CLAIM%2520FORM%2520FINAL%2520-%252018-10-2024.pdf", "Pre-auth form")], ""),
 "zk": ([("https://www.paramounttpa.com/Home/ClaimForms/Kotak/Standard-Cashless-Request-Form.pdf", "Pre-auth form")], "Opens from Paramount TPA's website."),
 "narayana": ([("https://www.narayanahealth.insurance/cashless-claim", "Cashless form: official page")], ""),
 "shriram": ([(STD, "")], "No form of its own was found. " + ASK),
 "kshema": ([(STD, "")], "No form of its own was found. " + ASK),
}
PSU_NOTE = "This company does not publish its own. The TPA on the patient's card may have one."
