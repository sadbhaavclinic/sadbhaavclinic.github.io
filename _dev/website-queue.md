# Website work queue (thread started 23 Nov 2026)

Original baseline: owner's upload "sad-website-copy-12" of 23 Nov 2026 (695 pages, no images). Deliver changed files only, as zips, when asked. Earlier changelog (entries 1–64) is not in this project.

**Status (24 Nov 2026, 21:30): owner confirmed the 24 Nov FINAL bundle is live and working (after re-uploading css/clinic-refresh.css, which had gone missing in the upload). `base/` refreshed to the working copy; next delivery = changes after this point.** Older status: entries 65–87 DELIVERED and uploaded to GitHub by the owner on 23 Nov 2026. Entries 88–102 DELIVERED as zips on 23 Nov 2026 (files "…-2026-11-23b.zip"; the pages zip was re-sent twice, the last one is final); waiting for the owner to confirm the GitHub upload, after which `base/` should be refreshed to the current working copy. Entries 103–109 DELIVERED as sadbhaav-ALL-2026-11-24.zip on 24 Nov 2026; waiting for the owner to confirm the upload, after which `base/` should be refreshed.**

## Correction to the handover (owner, 23 Nov 2026)
- The handover line "Never change the content of ivdosage.html" is NOT the owner's rule. The owner said he never had such a rule: ivdosage.html is now treated like every other blog page (sitewide edits apply; content can be corrected).

## Working method from 23 Nov 2026 (owner's instruction)
- The owner will not send a fresh copy of the site each time. Work continues on the same working copy, and the owner uploads after a reasonable batch of changes.
- Baseline for "changed files only" = `base/` snapshot of the last uploaded site (md5 list `baseline-2026-11-23-uploaded.md5`, 915 files, until the 23 Nov "b" delivery is confirmed). The next delivery contains only files that differ from that snapshot; after each upload, the snapshot moves forward again.
- Sitewide edits (sidebar counts, footer, script tags, menu) are batched into one pass just before a delivery, and the owner is told when a change touches hundreds of pages.
- If a future session cannot see the working copy (new session or lost workspace), it must ask the owner for the current site once (GitHub repo link or zip), because the zips alone are not a full site.
- New pages built with tools/build_generic.py automatically get the current blog menu, the link-visibility style and the store script (function `sitefix`).

## Standing rule added 23 Nov 2026: Amazon affiliate tags by country
- India (amazon.in): `?tag=dhavalb20-21`
- US (amazon.com): `?tag=dhavalb20-20`
- UK (amazon.co.uk): `?tag=dhavalb2007-21`
- Canada (amazon.ca): `?tag=dhavalb200c-20`
- Australia (amazon.com.au) and other stores: no tag (owner cannot open an Australian Associates account with an Indian bank account); plain /dp/ link.
- Tags go on clickable links (href) only; JSON-LD Book "url" values stay plain.
- Product (non-book) affiliate links use tagged Amazon India search URLs (`amazon.in/s?k=...&tag=dhavalb20-21`), never guessed ASINs, with rel="sponsored" and a disclosure line.
- Store by country (from entry 89): `js/amazon-store.js` puts the reader's store first in multi-store button groups, points lone Amazon India links to the reader's store (US, UK, Canada, Australia), and re-adds the correct tag to any amazon.com/.co.uk/.ca link without one. It works alongside the older code in `js/site-extras.js` (which sends unlabelled amazon.in links to the local store, including Germany, France etc., but drops tags). Any page with Amazon links must load `js/amazon-store.js?v=...`.

## Standing rule added 23 Nov 2026: links must stand out
- Every link in body text must be visibly different (brand colour and underline). The site CSS (section-themes.css) styles links only inside p, li and td within `.text`. Blog pages carry `<style id="rpc-linkfix">` covering note boxes (.dr-note, .dr-flag), answer boxes (.vh-ans), figcaptions, dd, th and bare div links. New boxes placed outside `.text` need inline link styles (links inside `rpc-dxlink` and `rpc-bookcase` boxes always carry inline styles). A browser audit script (tools/linkaudit.py, pass an absolute site path) checks all pages; header strip links (phone, email, text size) are design, not body text.

## Standing rule added 23 Nov 2026: navigation and search
- Every new hub or major section must be reachable from the blog menu or a hub within two clicks of the blog home. Check with a click-depth test before each delivery.
- Site search is only the navbar search (`site-search/search-widget.js` + `search-index.json`). The Google Programmable Search box in the blog sidebar was removed on 23 Nov 2026 at the owner's request; do not add it back. Every new page must be added to search-index.json.

## Standing rule added 23 Nov 2026: spelling for US-aimed pages
- Pages written for US readers use US spelling: okap-abo-decoded.html and its sample mock, okap-study-plan.html, abo-written-qualifying-exam-study-plan.html, nbeo-study-plan-on-a-budget.html, ophthalmology-rotation-guide-medical-students.html, usmle-ophthalmology-high-yield.html, us-ophthalmology-residency-for-international-graduates.html. Everything else stays British (UKMLA page British). check.py has these as exceptions.
- Excerpts from the owner's US-spelled books are shown in British spelling on the site.

## Standing rule: third-party material
- Books, slide decks, PDFs and blogs by other authors (for example LENS by Dr Pranessh Ravi and Dr Prasanna Venkatesh Ramesh / TNOA; the cataract OSCE deck by Dr Akshay Kumar; the Eyedolatry blog) are used only as topic checklists. All site text is written fresh from primary sources; no images are taken from them.

## Standing rule added 23 Nov 2026: GIC empanelment wording
- Clinic is empanelled with the General Insurance Council (Common Empanelment), GIC Empanelment No. 1016644, from 12 November 2026.
- Only the placard image (no date) is used on the site; the certificate image is not used (it prints a date and number). Number and date go in text on cashless-facilities.html only.
- Always add "subject to policy terms and pre-authorisation". Eye care only: dental pages do not carry the GIC banner (dental generally not covered).
- Not published: "one of the few clinics in Ahmedabad with GIC empanelment" (cannot be verified; comparative claims are risky under the NMC advertising guidelines).

## Standing rule added 23 Nov 2026: clinic page writing style
- Patient pages: plain sentences, "what it does for you" first, every medical term explained in everyday words.
- Owner's instruction (23 Nov, later): length is not the main concern; never drop important details to make text shorter.
- No brochure phrases ("indispensable", "paramount", "latest", "committed to delivering") and no text aimed at other doctors.

## Delivered and uploaded 23 Nov 2026

- 65 `ophthalmic-examination-lenses.html` (owner's draft, fact-checked).
- 66–72 `indirect-ophthalmoscopy-scleral-depression`, `slit-lamp-examination-technique`, `eye-clinic-equipment-buying-guide`, `ophthalmic-imaging-devices-compared`, `tonometers-compared`, `hertel-exophthalmometry`, `contrast-sensitivity-testing`.
- 73 OptomDecoded (ASIN B0HSMNPPMD): `optom-decoded.html`, four sample mocks, marketing on 52 optometry pages, books.json, 3 images.
- 74 US/UK/Canada affiliate tags on 213 Amazon links in 67 pages.
- 75 Nine `landmark-trials-*` pages (119 trials) + tile grid on landmark-trials.html.
- 76 OSCE hub `ophthalmology-osce-stations.html` + eight `osce-*` pages (87 stations, 348 questions).
- 77 IOL calculator redesigned as a two-eye biometry report.
- 78 `starting-private-eye-practice-india.html`.
- 79 `near-point-accommodation-convergence-npa-npc.html`.
- 80 `artificial-tears-guide`, `lumps-and-bumps-on-the-eye`, `eye-myths-and-facts`; external tools section on eye-calculators.html.
- 81 Owner's Instruments Atlas update (page + js/dx-inst.js + js/dx-inst-cases.js, ?v=20261123); British spelling fixes.
- 82 Original inline-SVG drawings on 30 OSCE stations.
- 83 MS/DNB practical exam case kit: hub + seven `practical-exam-case-*` pages.
- 84 `ophthalmology-theory-short-notes.html` (41 topics) and `wet-lab-drills-ophthalmology.html` (8 drills).
- 85 `which-exam-book-chooser.html` + chooser boxes on seven exam pages.
- 86 Affiliate buying boxes (Amazon India search links) on seven pages; Amazon Associate disclosure in editorial-policy.html.
- 87 OptomDecoded in footer (462 pages); sidebar counts updated on 534 pages.

## Delivered as zips 23 Nov 2026 (b), upload not yet confirmed

### 88. Nine pages for international exam candidates
- US spelling: `okap-study-plan.html`, `abo-written-qualifying-exam-study-plan.html`, `nbeo-study-plan-on-a-budget.html` (optometry teal), `ophthalmology-rotation-guide-medical-students.html`.
- British: `frcophth-part-1-high-yield.html`, `refraction-certificate-guide.html`, `uk-optometry-osce-guide.html` (optometry teal), `ranzco-exams-guide.html`, landing page `international-students-ophthalmology-optometry.html`.

### 89. Store-by-country script
- New `js/amazon-store.js`; script tag on every page with Amazon links (now including ivdosage.html).

### 90. Sidebar counts
- Now "Filter all 558 pages" on all blog pages. tools/bk/register.py recomputes all subspecialty and type counts from the dashboard DATA.

### 91. Five pages for international medical students
- `ukmla-ophthalmology.html` (British), `ophthalmology-for-medical-students-core-curriculum.html`, `direct-ophthalmoscopy-practice.html`, `eye-osce-stations-medical-students.html`, `usmle-ophthalmology-high-yield.html` (US spelling).

### 92. Five pages for international postgraduates
- `working-as-ophthalmologist-in-uk.html`, `us-ophthalmology-residency-for-international-graduates.html` (US spelling), `nice-vs-aao-eye-guidelines-compared.html`, `frcophth-part-2-oral-guide.html`, `ophthalmology-fellowship-application-kit.html`.

### 93. Link visibility fix
- `<style id="rpc-linkfix">` on all blog pages; re-audit clean.

### 94. Diagnostics Lab cross-links
- Topic-matched "Practise reading the tests" box on 206 blog pages; Lab box with all 11 modules on 7 hub pages. Name "Diagnostics Lab" kept.

### 95. Navigation
- Blog menu additions (OSCE Spot Stations, MS/DNB Practical Case Kit, Theory Short Notes, Which Book for Which Exam?, International Students); every content page within two clicks of the blog home except cataractenglish.html (three).

### 96. GIC empanelment marketing
- Placard images; GIC section (#gic) on cashless-facilities.html; GIC band on 164 eye clinic and patient pages; GIC sidebar card on 71 eye pages; trust strip on 110 pages; footer "GIC cashless insurance" on all pages.

### 97. Plain-language text on equipment and test pages
- `eyedepartment.html`, `dentaldepartment.html`, and fundus-photography, eye-pressure-test, yag-laser-capsulotomy, perimetry-test, corneal-topography.

### 98. Patient-friendly rewrite of eight long clinic pages
- `octangioenglish.html` rewritten to patient level; jargon explained on cataract-surgery-packages, cataract-surgery, lasik-treatment, contact-lens-clinic, keratoconus-c3r-treatment, pterygium-treatment, iol-types-guide. Old insurer list replaced with GIC wording on 8 pages.

### 99. Philosophy page additions
- `thoughts.html`: "The Great Equaliser", humility lines, On Patients lines and "On Seeing", all approved by the owner.

### 100. Marketing for four books
- Books: Sherlock's Eye Clinic (B0GX2SPV68), OphthalMIND (B0HJ8GB9WY), The Eye Court – Ophthal Adalat (B0HKHK1PW2), Ophthal GITA (B0HKJZTYJF).
- New pages: `sherlocks-eye-clinic.html`, `ophthalmind.html`, `eye-court-ophthal-adalat.html`, `ophthal-gita.html`, hub `learn-ophthalmology-differently-books.html`; 8 cover/thumb images; sidebar card, menu item, footer titles, topic boxes on 50+ pages; mykindlebooks, chooser, decoded-series, author pages; books.json.
- Content flags for the owner: OphthalMIND 4.25 (Purkyně was Czech) and 15.1/15.10 (Assad out of power since Dec 2024); not used on the site.
- Tools: tools/bk/ (build_books.py, promote.py [idempotent], register.py).

### 101. Sidebar Google search removed
- Google Programmable Search script and box removed from all blog pages (including ivdosage.html) and stray boxes on exclusive.html and firstgenetics.html. Navbar search tested.

### 102. ivdosage.html brought up to date and checked (owner's go-ahead)
- All sitewide changes applied (menu, link style, store script, sidebar card and counts, GIC footer line, footer book list incl. OptomDecoded and the four new books).
- Content review: all listed doses checked and found consistent with standard references. Added "Other intravitreal agents": clindamycin 1 mg/0.1 mL (toxoplasmosis, with dexamethasone 400 µg) and methotrexate 400 µg/0.1 mL (vitreoretinal lymphoma; off-label uveitis/PVR), with two sources (Soheilian 2011; Frenkel 2008). "practicing" → "practising"; last updated November 2026.

### Delivery (23 Nov 2026 b)
- `sadbhaav-pages-2026-11-23b.zip` (final re-send): 748 pages (24 new) + sitemap.xml + _NEW-PAGES.txt.
- `sadbhaav-images-2026-11-23b.zip`: 10 loose images (2 GIC + 8 book).
- `sadbhaav-css-js-data-2026-11-23b.zip`: js/amazon-store.js (new), site-search/search-index.json, book-carousel/books.json + COPY-THESE-FILES.txt.

## Done after the 23 Nov (b) delivery; delivered 24 Nov 2026

### 103. ivdosage.html: more drug tables (owner's request)
- Intrastromal (intracorneal) section rewritten: voriconazole, amphotericin B, natamycin 10 µg, fluconazole 0.2%, cefuroxime 1 mg; moxifloxacin listed with no agreed dose; MALIN.
- New tables: intraocular gases and tamponades; intracameral anaesthetic, mydriatics, dyes and tPA; periocular, sub-Tenon and intralesional (including OSSN); local anaesthetic blocks.
- Added rows: subconjunctival cefazolin and gentamicin; tPA, pegcetacoplan, avacincaptad pegol, fluocinolone implants, triamcinolone for vitrectomy. Sources added (PIVOT, Hillier 2019; Hillenkamp 2010; Labetoulle 2016 and others).

### 104. Top-bar fix
- Misplaced blog-entry cards removed from the top bar of `revise-ophthalmology.html` (Flashcard Review) and `opticslectures.html`; the links were re-added in the page body. Header div balance checked on all pages.

### 105. MD/MS/DNB theory question bank answered (owner's request, 23–24 Nov 2026)
- Source: the owner's "RPC MD Exam Question Bank" PDF (667 questions, 15 subspecialties).
- 15 new pages `md-ophthalmology-theory-questions-<section>.html`: basic-sciences (56), optics-refraction (37), instruments-investigations (42), cornea (90), lens-cataract (54), glaucoma (56), uvea (34), retina (71), ocular-trauma (18), neuro-ophthalmology (48), strabismus-paediatrics (45), oculoplasty-orbit (48), ocular-oncology (18), systemic-disease (25), community-ophthalmology (25).
- All 667 questions open on tap (details/summary) with a model answer outline written fresh. Each has HIGH-YIELD and DNB/UNIV tags and "Revise from:" links to existing blog pages (auto-matched, then hand-checked with overrides). Each page has FAQPage JSON-LD (checked: no duplicate keys) and links to all 15 sections.
- `rpcqbank.html`: box listing all 15 sections with question counts.
- Registered: sitemap, search index, dashboard (573 pages), sidebar counts on all blog pages, book promotion (sidebar and menu).
- Tools: tools/qb/ (parse.py, dsl.py, build_qb.py, overrides.py, ans/*.txt, ans_gl.py). After rebuilding any section page, run tools/bk/promote.py again.
- For the owner to skim: answers that quote current figures (NBVIS 2015–19, NPCBVI targets, disability matrix, recent drug approvals) were checked against the site's own pages where possible. The answers are outlines, not word-for-word answers.

### 106. 60 new questions added to the question bank (owner approved the list, 24 Nov 2026)
- 60 likely future questions on topics missing from the 667 (checked against the full list): BS 57–59, OP 38–39, IN 43–45, CO 91–93, LC 55–58, GL 57–61, UV 35–38, RE 72–78, TR 19–22, NO 49–53, SQ 46–48, OL 49–51, ON 19–22, SY 26–31, CM 26–29. Numbers continue after the old ones so existing codes do not change; each sits under its topic heading and carries a green NEW tag (site and PDF).
- Answer outlines written for all 60 (tools/qb/ans/*.txt), with revision links; all 15 pages rebuilt (727 questions, all with outlines); search index and dashboard titles refreshed; rpcqbank.html box and download link updated.
- `images/rpc-md-exam-question-bank.pdf` rebuilt in the original design (tools/qb/make_pdf.py, ReportLab, Carlito/Caladea; two passes for contents page numbers): 53 pages, 727 questions, 302 high-yield, 60 new; link on rpcqbank.html now `?v=20261124`. The PDF was sent to the owner on 24 Nov 2026 as a loose file for the images folder.
- The PDF's last page and legend say NEW questions are editorial additions, not from past papers.

### 107. Natural remedies page (owner's request, 24 Nov 2026)
- New blog page `natural-remedies-for-eyes-evidence.html` (for residents, practitioners and patients): pineapple and floaters (Horng 2019, single-arm, no control; later enzyme-capsule studies from the same group): verdict unproven; evidence table grading 16 remedies (outdoor time, AREDS2, lid hygiene proven; omega-3 DREAM, bilberry, ginkgo, eye exercises, cannabis unproven or not advised; manuka honey drops, tea tree oil, saffron, nicotinamide some evidence); harmful home remedies (traditional eye medicines, kitchen honey, rose water, kajal); practitioner section on interactions and appraising studies; FAQ; 14 sources.
- Content file /home/claude/work/g7-natural.html; built with tools/build_generic.py; registered (dashboard 574), promoted; links added from eye-health-guides-for-patients.html (tile), eye-myths-and-facts.html (new myth row) and floaters.html (clinic page: one paragraph).
- Note for the owner: floaters.html (clinic page) has old, awkward text ("excessive eye use", "Malignany floaters"); offered a patient-friendly rewrite.

### 108. Old patient articles rewritten (owner: "look for other such pages and rewrite them", 24 Nov 2026)
- Found by the old disclaimer line ("These all details in just for basic information"): 8 English clinic articles rewritten in plain, accurate, patient-friendly language (no important details dropped), with a new disclaimer line: floaters, eyedonation, myopia, atropinemyopia, contactlenscare, ifeye, eyefacts, tvwatch. Images kept.
- Corrections made: floaters (no "excess eye use" cause; PVD, red flags, treatment); eye donation (who can and cannot donate, 4–6 hours, family steps, NOTTO helpline 1800-11-4770 and notto.abdm.gov.in; Gujarat eye bank table de-duplicated, malformed numbers and old e-mails removed, note to confirm numbers); myopia (under-correction myth, current myopia control options); atropine (ATOM2 and LAMP; strength 0.01–0.05% chosen by doctor; at least 2 years with 6-monthly review, not "till 20–21 years"); contact lenses (water and sleeping rules, case care, red-eye warning); intermittent fasting (evidence mostly animal/small studies; cautions for diabetes and glaucoma drops); eye facts (removed wrong facts: women's peripheral vision, eyes "fully formed by 7", 1–1.5 hour dark adaptation, dog field of view, crying statistics; largest eye now colossal squid); TV (modern distance guide 1.5–2.5× diagonal, WHO screen time for under-5s, removed "optic nerve over-exertion", radiation and haemorrhoid claims).
- Titles/H1/meta updated on atropinemyopia, ifeye, tvwatch. tools/rewrite_old.py holds the content (one-shot script; the old disclaimer marker is gone, so it cannot be re-run as is).
- Not changed: the Gujarati versions of these articles (atropinemyopiagujarati, tvwatchgujarati and others) still carry some of the old statements; they need a Gujarati rewrite and a native-speaker check.

### 109. Twelve new patient pages (owner: "all twelve", 24 Nov 2026)
- 11 new blog patient pages (hub misc, audience H), built by tools/patient12.py: eye-symptom-checker (interactive tick-box triage: emergency / today / within a week / routine; inline JS, no alerts, tested), how-often-eye-check-adults (AAO intervals, diabetes, glaucoma family history, high myopia, steroids, hydroxychloroquine), medicines-that-affect-eyes (13 drug groups incl. tamsulosin, topiramate, blood thinners, semaglutide), eyes-and-ageing-whats-normal (incl. Charles Bonnet, falls and home lighting), caring-for-parent-after-eye-surgery (giving drops, sample timetable, warning signs, phone script), living-with-one-eye (depth, driving, protecting the good eye), diabetes-eye-action-plan (fill-in "my numbers" table), pregnancy-and-your-eyes (pre-eclampsia signs; myopia not an indication for caesarean), screens-children-family-plan (WHO under-5, 2 hours outdoors, printable agreement), questions-before-eye-surgery (cataract and LASIK/SMILE/PRK/ICL checklist, neutral), eye-care-while-travelling (drops in hand luggage, time zones, lenses, climate, help abroad).
- Topic 11 (prescriptions): no duplicate page; the existing clinic page how-to-read-glasses-prescription.html gained "Prescriptions from other countries" (OD/OS, plus/minus cylinder transposition, 20/20 = 6/6 = 1.0, near/intermediate, monocular PD, BC/DIA) and "Using a prescription abroad or online"; meta description updated.
- Tiles added on eye-health-guides-for-patients.html (new "Plan and protect" group plus tiles in existing groups). Registered (dashboard 585), promoted. Checks: broken links 0, JSON-LD 2,338 blocks with no duplicate properties.

### Delivery 24 Nov 2026 (entries 103–109)
- sadbhaav-ALL-2026-11-24.zip sent: 1-pages (776 root files: 51 new pages, 724 updated, sitemap.xml), 2-images (11 loose files incl. rpc-md-exam-question-bank.pdf), 3-css-js-data (js/amazon-store.js, book-carousel/books.json, site-search/search-index.json, with COPY-THESE-FILES.txt), README-FIRST.txt.

### 110. Home page banner fix (24 Nov 2026, after the main delivery)
- The banner photo images/banner-4.jpeg has words printed in it ("Sadbhaav Eye & Dental Clinic", "Dedicated to Your Smile, Devoted to Your Sight"), which clashed with the page heading. On index.html and index-gujarati.html the photo now sits in its own blurred layer (div.hero-photo, blur 16px) under a darker brown overlay; inline style id="hero-home-fix" (no shared CSS changed). Sent as sadbhaav-pages-2026-11-24b-hero.zip.
- Better long-term fix: owner to send the same photo without words, then the blur can be reduced.

### 111. Same banner fix on inner clinic pages (24 Nov 2026)
- banner-2.jpg (19 dental pages incl. dentaldepartment), banner-3.jpg (126 eye pages incl. eyedepartment) and banner-4.jpeg (aboutus.html) also carry printed words. CSS-only fix appended to css/clinic-refresh.css: heroes whose inline style names banner-2/3/4 get a blurred ::before copy of the photo (inherit, blur 16px) under a darker overlay. clinic-refresh.css tag bumped to ?v=20261124 on all 190 pages that load it. Sent as sadbhaav-banner-fix-2026-11-24c.zip (190 pages + css).
- Other hero photos (banner-1, rpcrounds, netragyan, patientzone, dentalgyan, contactuscover, clinicupdates, Edits.001) not changed; add them to the selector if they also have printed words. Clean photos without words from the owner would allow removing the blur.

### 112. Home page: couple photo and video removed (24 Nov 2026)
- Removed the left half of the "Why Patients Trust Us" section on index.html (photo images/IMG_0036.jpg with the YouTube play button youtu.be/TbzLnAqnXaA). The section is now one full-width rounded panel with the four reasons side by side (two per row on tablets, stacked on phones). Magnific-popup files kept (js/main.js still calls them). The Gujarati home page did not have this block. Sent as sadbhaav-home-2026-11-24d.zip (index.html; replaces the one in the 24b zip). IMG_0036.jpg can stay on the server or be deleted by the owner.

### 113. Clinic pages polish (owner approved #1–6, #9–11, 24 Nov 2026)
- Counters (index, aboutus, gallery): real numbers in the HTML, class `cnum` (no count-up from 0; years uses `exp-years` so it updates each year). Counter labels now cream on orange; "+" white.
- eyedepartment/dentaldepartment: H1 now "Eye Department: cataract, LASIK, glaucoma, retina and children's eye care" / "Dental Department: root canals, implants, braces and children's dentistry"; doctor named in the subtitle ("Led by…"). "All Types of Dental Treatment available with latest technology" removed. Page titles unchanged (SEO).
- Duplicate GIC sidebar card removed on 71 pages that also have the GIC band (GIC still in hero strip, band and footer).
- "Your first visit" panels (time, dilating drops, what to bring, good to know; dental: what to bring, tell the dentist, costs) on eyedepartment, dentaldepartment and the two your-visit pages, with gallery photos Edits.006/017/019 (eye) and 006/041/037 (dental).
- "How to reach us" panel (address, finding the building, free basement parking, wheelchair help by phone, timings, Google Maps directions button, photos Edits.001/006/007) on contactus.html (#how-to-reach) and both your-visit pages. Lift not mentioned (not confirmed).
- your-visit-eye/dental: wrong subtitle (IOL comparison) replaced; dental page had the eye services link list, now the dental list.
- "Medically reviewed by Dr Dhaval Patel… / Dr Dhara Patel… Last reviewed: November 2026" line on 105 English clinic patient pages (not on hubs, locality, pricing, contact or Gujarati/Hindi pages).
- Mobile: header brand given side margin; eyeinformation.html brand text fixed; 21 Gujarati pages' header brand shortened to "Sadbhaav Eye & Dental Clinic" (the long "નેત્ર-જ્ઞાન - …" pushed MENU to a second line). No sideways scrolling on any of the 191 clinic pages at 375 px.
- clinic-refresh.css ?v=20261124b on 190 pages. Sent as sadbhaav-clinic-polish-2026-11-24e.zip. Script: tools/clinic_polish.py.
- For the owner: check that the gallery photos used look right in the small panels.
- Owner confirmed: Palladium has 2 basement parking levels and 3 lifts. "Take any of the building's three lifts to the second floor" added on contactus and both your-visit pages (sadbhaav-lifts-2026-11-24f.zip).

### Combined delivery 24 Nov 2026, 16:10
- Owner had not uploaded anything since the morning, so one bundle `sadbhaav-ALL-2026-11-24-FINAL.zip` (all files changed since `base/`: 777 root files incl. 51 new pages and sitemap.xml, 11 images, 4 css/js/data files incl. css/clinic-refresh.css) replaces every zip sent on 24 Nov. Checked that every file from the earlier zips is in it with current content. Refresh `base/` after the owner confirms the upload.

### 114. Evening work, 24 Nov 2026 (owner approved #1–#7 and the technician series)
- **Owner's images folder received** (images.zip, 1,249 files) and merged into both the working copy and `base/`.
- **Banners cleaned:** printed words painted out of banner-2.jpg, banner-3.jpg and banner-4.jpeg (flat background, no AI); blur removed from clinic-refresh.css and from the home page inline style; banner URLs now `?v=20261124`.
- **Title cards replaced by CSS (owner's "heading images" question):** on 353 blog pages the 1200×630 title-card picture at the top (navy, teal or purple, repeating the H1) is replaced by a CSS title bar (`.rpc-titlebar` in section-themes.css: "RPC Rounds" + section). Pictures stay on the server for WhatsApp/Facebook previews (og:image). About 28 MB of image loading removed from page views. Done in HTML/CSS, not JavaScript (better for Google and speed).
- **Lighter photos:** 45 large images recompressed (max width 1600 px, JPEG quality 82; logo.png quantised), 19.5 MB to 6.6 MB; drawing charts (Corneal_Drawing_Chart, fundusdrawing) kept original for printing.
- **Image filename case fixes** (GitHub Pages is case-sensitive): eyepersonsgujarati (Ophthalmologist/Optician/Optometrist .jpeg), atropinemyopiagujarati (Atropinemyopia1.jpeg), glaucomagujarati (.PNG). The mbbs-ophthalmology-spotters and -instruments pages reference spot-*/inst-* photos that do not exist yet; they hide themselves (onerror) until the owner adds photos.
- **#1 Seven treatment pages rewritten** for patients (tools/treat7.py): glaucoma, retina, diabetic retinopathy, squint, oculoplasty, neuro-ophthalmology, dry eye. Main text replaced (types, tests explained, each treatment explained, what to expect, same-day warning box, living with it, GIC line); FAQ accordions and JSON-LD kept. Fixed: glaucoma self-link, "NEI" attribution corrected to the LiGHT trial, dry-eye English page linked to the Gujarati guide.
- **#2 Gujarati rewrites** (tools/guj3.py): floatersgujarati, atropinemyopiagujarati (title/H1/meta now "low-dose", 0.01–0.05%, at least 2 years, not to age 21), tvwatchgujarati (meta). Need a native-speaker read.
- **#3 Six new Gujarati/Hindi pages** (clinic leaflet template, tools/gh6.py): eye-symptom-checker-gujarati/-hindi (interactive, translated), caring-for-parent-after-eye-surgery-gujarati/-hindi, diabetes-eye-action-plan-gujarati/-hindi. Added to leaflet strips, patient-leaflets.html, sitemap, search index; English pages link to them (hreflang).
- **#4 Six printable A4 leaflet PDFs** (tools/leaflets.py, Chrome print, Noto fonts, QR code): leaflet-after-eye-surgery-care(-gujarati/-hindi).pdf and leaflet-your-first-visit(-gujarati/-hindi).pdf in images/. Linked from patient-leaflets.html (new section), caring-for-parent pages, after-cataract-surgery-care, your-visit pages, contactus.
- **WHO screen-time wording corrected** on screens-children-family-plan and tvwatch: under 1 no screens; 1 year no sitting screen time; 2–4 years up to 1 hour.
- **#7 Accuracy pass (current to 24 Nov 2026):** myopia-control-2026 (SYD-101: FDA CRL Oct 2025, advisory committee 30 Oct 2026, approved in EU/UK as Ryjunea); amd.html and RE theory answer (Duravyu missed primary end point in LUGANO and LUCIA, 2026); weight-loss page (oral semaglutide Dec 2025, orforglipron/Foundayo Apr 2026 approved); ophthalmology-exams-abroad (FRCSEd Oct 2026 orals were the last of the old pathway). Other "investigational/expected" statements checked and still true.
- **New technician series** (tools/techpages.py; optometry teal; audience T): ophthalmic-technician-career-guide, ophthalmic-technician-exam-guide (AIIMS CRE etc., syllabus, 12-week plan), ophthalmic-technician-mock-test (40 original MCQs, scoring script), eye-ot-assistant-guide (asepsis, instrument care/TASS, phaco and microscope set-up, safety checklist, emergencies, BMW colours), ophthalmic-technician-viva-practical. Tiles on optometry.html (#tech) and mock-tests.html; registered (dashboard 590).
- **Dashboard codes fixed:** patient pages had use-code H (which means "High-yield lists"); now F. register.py now also updates existing entries.
- **Warning for future sessions:** tools/qb/build_qb.py uses an old template (old CSS tag, old page count, no title bar). After rebuilding a theory page, re-apply current CSS tags and counts, or edit the HTML directly as done on 24 Nov.
- CSS tags now: section-themes.css?v=20261124c (787 pages), clinic-refresh.css?v=20261124c (196 pages).
- **Delivered:** sadbhaav-ALL-2026-11-24-evening.zip (788 root files incl. 11 new pages and sitemap; 54 images; css x2 + search index).

### 115. Technician curriculum, exams page and mock tests 2–5 (24 Nov 2026, night)
- New: ophthalmic-technician-curriculum.html (12 modules M1–M12 over two years: topics, logbook skills, links to existing site pages, mock per module, internship section); ophthalmic-technician-exams-india-world.html (India: AIIMS CRE, state boards with the GSSSB Ophthalmic Assistant example (261 posts, advt 344/202526, result Oct 2026), MoHFW RRs 2024, ESIC/railways/defence, private hospitals, NCAHP Act; USA/Canada: IJCAHPO COA/COT/COMT/OSA/ROUB/CDOS/CRT, CSOMP, CCOA; UK: AHCS register for Ophthalmic Science Practitioners, degrees and apprenticeships; Gulf: authority Prometric exams, SCFHS Optometry Technician blueprint 150 MCQs/3 h; Australia/NZ; others).
- Mock tests 2–5 (40 original MCQs each; data in tools/techmocks.py): 2 basic sciences and drugs, 3 optics/refraction/dispensing/CL/low vision, 4 instruments and investigations, 5 diseases/emergencies/children/OT/community. Option order shuffled with a fixed seed (answers no longer cluster on B). Mock 1 renamed "Mock Test 1 (Mixed)". Total 200 MCQs.
- All 11 technician pages rebuilt with the new series bar; tiles on optometry.html and mock-tests.html updated; registered (dashboard 596).
- Delivered as sadbhaav-ALL-2026-11-24-night.zip (replaces the evening zip, which the owner had not uploaded): 794 root files incl. 17 new pages; 54 images; 3 css/data files.

### 116. Careers in eye care: hub plus 8 role guides and an artificial-eye patient page (24 Nov 2026, late night)
- tools/careers.py: eye-care-careers.html (hub: 12 roles compared on training, time, work and credentials abroad), ophthalmic-nurse-career-guide (GNM/B.Sc + experience or INC post basic specialty diploma; NCLEX + CRNO after 2 years/4,000 h; NMC; AHPRA), orthoptist-career-guide (HCPC; C.O. after 2-year fellowship and AOC exams; Australian Orthoptic Board; India via optometry), optician-dispensing-career-guide (GOC/FBDO, ABO-NCLE, Certificate IV), ocularist-artificial-eye-career-guide (apprenticeship ~10,000 h; NEBO BCO), eye-bank-technician-career-guide (counselling, retrieval within 4–6 h, MK medium, specular; EBAA CEBT; Indian certificate courses), ophthalmic-photographer-imaging-career-guide (OPS CRA and OCT-C; UK ophthalmic imaging apprenticeship), low-vision-rehabilitation-career-guide (ACVREP CLVT/CVRT/COMS; Indian guidelines 2024; RCI special education), eye-care-support-roles-careers (vision centres and camps, scribes, counsellors, equipment engineers, COE), artificial-eye-care-patients (patient page).
- Each role page: key points, role, training table by country, skills checklist, practice Q&A, disclaimer. Career bar links all roles.
- Links: optometry.html (#careers tile group), eye-health-guides-for-patients (artificial eye tile), living-with-one-eye, ophthalmic-technician-career-guide (hand edit; re-add if techpages.py is rebuilt). Registered (dashboard 606).
- Delivered as sadbhaav-ALL-2026-11-24-final-night.zip (replaces the evening and night zips); superseded by the study-courses zip (entry 117), which was itself superseded by the nursing-course zip (entry 118).

### 117. Study courses and mock tests for the 8 eye-care fields (24 Nov 2026)
- 16 new pages, built with tools/study.py from the data in tools/study_data.py. Each field has a `<slug>-study-course.html` page (10 modules with topics, recommended references, a practical logbook, a 12-week plan) and a `<slug>-mock-test.html` page (30 original MCQs with shuffled options and explanations). The slugs are ophthalmic-nurse, orthoptics, optician, ocularist, eye-bank, ophthalmic-imaging, low-vision and eye-care-support. They are linked from each role page (careers.py adds a "Study course and mock test" block), the eye-care-careers hub and mock-tests.html. They are registered as aud T and the dashboard now has 622 pages. After a rebuild, run promote.py and fix the "Filter all N pages" text, because the template carries 487. Delivered in sadbhaav-ALL-2026-11-24-study-courses.zip, which replaces final-night: 820 root files (43 new pages), 54 images and 3 css/data files.

### 118. Full study course, field 1 of 8: ophthalmic nursing (24–25 Nov 2026)
- The owner asked for "almost full syllabus coverage" for all 8 fields, in the order #1 to #8 (nurse, orthoptist, optician, ocularist, eye bank, imaging, low vision, support roles), because he plans DECODED-style books for these fields later. Entry 117 was only an outline; each field now gets a full course, one field per working session.
- Ophthalmic nursing: 10 module notes pages, `ophthalmic-nursing-m1-…` to `-m10-…`. They are mapped to the CRNO content outline from the NCBORN candidate handbook (I Ocular conditions 15%, II Pharmacology 20%, III Nursing assessment 20%, IV Clinical and perioperative 35%, V Professional 10%), with Indian practice added: BMW Rules 2016, the national ROP criteria (≤34 weeks or ≤2,000 g, first examination within 30 days), the 2017 blindness definition, NPCBVI and the RPwD Act.
- Each module page has: key points, notes with tables, the exam area it covers, 5 practice questions, an 8-question self-test and prev/next links.
- Also built: mock tests 2–4 (40 MCQs each, on conditions and pharmacology; assessment, triage and trauma; perioperative and professional), `ophthalmic-nurse-viva-osce.html` (9 OSCE checklists, 25 viva questions), and a new `ophthalmic-nurse-study-course.html` hub with module tiles, all mocks, a syllabus coverage map, references, logbook and a 12-week plan. The old mock is now titled "Mock Test 1 (Mixed)". In total: 230 MCQs.
- Method for fields 2–8: write tools/fields/<field>.py (CFG plus module files and a mocks file), run `python3 -I tools/build_field.py <field>`, add the field key to `FULL` in tools/study.py (so study.py does not overwrite the hub), then register the files from /tmp/field_files.txt, run promote.py, fix the CSS tags, run check.py, and do a spelling scan. tools/fieldbuild.py is generic.
- Dashboard: 636 pages. Delivered as sadbhaav-ALL-2026-11-25-nursing-course.zip (834 root files incl. 57 new pages; 54 images; 3 css/data files), which replaces all earlier 24 Nov zips.
- Fields 2–8 followed in entry 119.

### 119. Full study courses for fields 2–8 (25 Nov 2026; owner: "continue..finish whole course")
- Built in the owner's order with tools/fieldbuild.py. Each field has: 10 module notes pages (`<prefix>-m1-…` to `-m10-…`, each with key points, notes and tables, 5 practice questions and an 8-question self-test), 2 new 40-question mocks (`<mock>-2`, `-3`; the old 30-question mock is now "Mock 1 (Mixed)"), a viva and OSCE page with skill checklists and viva Q&A, and a rebuilt course hub with module tiles, syllabus coverage map, references, logbook and 12-week plan.
  - Orthoptics (prefix `orthoptics`): mapped to the BIOS 2023 framework domains.
  - Dispensing optician (`dispensing-optician`, hub optician-study-course.html): FBDO/ABO subject areas.
  - Ocularist (`ocularist`): ASO/NEBO areas.
  - Eye bank (`eye-bank`): THOA 2011 / Rules 2014, EBAI and EBAA standards.
  - Ophthalmic imaging (`ophthalmic-imaging`): OPS CRA/OCT-C areas.
  - Low vision (`low-vision`): ACVREP CLVT areas and the Indian 2024 guidelines.
  - Support roles (`eye-care-support`): NPCBVI, BMW Rules, NABH, biomedical engineering.
- Corrections made while writing: slab-off adds base-up prism to the more minus lens (not "removes"); acrylic shrinkage is about 21% for pure monomer and 6–7% for dough; Australian orthoptists register with the Australian Orthoptic Board (not AHPRA); ISO 21987 numbers softened to "roughly".
- Totals for all 8 fields: 113 course pages, of which 98 are new since entry 117. The nursing course has 230 MCQs; each of the other 7 has 190 (30 + 80 mock questions plus 80 self-test questions).
- Career pages: careers.py tiles now describe the full courses. In mock-tests.html the 8 field tiles now point to the course hubs.
- Dashboard: 727 pages. CSS tag 20261124c is on all 924 blog pages.
- Rebuild note: careers.py and study.py rebuild with the old template, so afterwards sed "Filter all 487 pages" to the current count. Do the same after any field rebuild. tools/finish_field.sh <field> builds one field and runs all the steps.
- Delivered as sadbhaav-ALL-2026-11-25-all-courses.zip: 925 root files (148 new pages), 54 images and 3 css/data files. It replaces all earlier 24–25 Nov zips.
- For the owner: have field experts skim the courses before any DECODED books are built on them. Priorities: nursing M5/M8, the optician calculations, the eye bank storage times and contraindications, and the low vision law/benefits sections.

### 120. "Allied Eye Care" section under For You (25 Nov 2026, owner's request)
- New hub `allied-eye-care.html` (tools/allied_hub.py). It shows 9 field tiles (technician plus the 8 fields), an "at a glance" table (course, mocks, viva and career guide per field), careers and exams tiles, and shared resources.
- Menu: "Allied Eye Care (technicians, nurses &amp; more)" added under For You, after Optometrists, on all 729 blog pages. It is also added to NAVFIX in tools/build_generic.py, so future builds include it.
- tools/allied_label.py (idempotent) relabels 142 allied pages. The audience line now reads "For: Allied eye-care staff" and the breadcrumb (HTML and JSON-LD) goes Blog › Allied Eye Care instead of Optometrists. The teal theme stays. Run it after any rebuild of field courses, techpages.py or careers.py.
- Pointers to the new hub added on optometry.html (above #tech) and eye-care-careers.html (hand edit; re-add if careers.py is rebuilt).
- Dashboard: 728 pages. Delivered as sadbhaav-ALL-2026-11-25-allied-section.zip, which replaces all earlier zips.

### 121. IOL calculator arrow steps (25 Nov 2026)
- On iol-power-calculator-srkt-holladay-hoffer-haigis.html the biometry inputs used step="any", so the spinner moved by 1. row() now takes a step argument. AL, ACD, LT, WTW, K1 and K2 move by 0.01 (owner’s choice, updated the same day); CCT by 1 µm; Target by 0.25 D. Typed values with more decimals (e.g. 23.47) still work. Tested in the browser: arrows step correctly, no JS errors, results compute. Sent as sadbhaav-iol-calculator-steps-2026-11-25.zip, to upload after the allied-section bundle.

### 122. Home page: "15+ years" counter removed (25 Nov 2026, owner's request)
- Removed the single-counter band on index.html ("15+ Years in Ophthalmology since AIIMS, 2011 (Dr. Dhaval Patel)"). The owner felt it highlighted only one doctor. The "Meet Your Doctors" cards still show both doctors equally (Dhaval: 15+ years via `exp-years`; Dhara: 3000+ root canals via `rct-count`). JS is safe and there are no errors. Sent as sadbhaav-home-2026-11-25.zip, to upload after the allied-section bundle.
- Owner approved: the heading "Qualified Doctors from AIIMS" is now "Qualified Eye and Dental Specialists" on index.html and aboutus.html. Re-sent sadbhaav-home-2026-11-25.zip (index + aboutus).

### 123. Blog home (ophthalmology.html) brush-up (25 Nov 2026, owner's request)
- Hero subheading is now "Ophthalmology Blog for Residents, Fellows and Eye-Care Teams".
- Welcome paragraph: "more than 480 pages" is now "more than 700 pages", and it mentions the Allied Eye Care section and the patient guides.
- "Choose your path": new tile "Allied eye-care staff" (6 tiles in all).
- "Latest Updates for Residents & Fellows" renamed to "Latest Updates". Fixed invalid markup (the Diagnostics Lab div sat inside a <p>). Three new notes: the Allied Eye Care section (links to all 9 courses and careers), the MD/MS/DNB theory question bank (rpcqbank.html) and the new patient guides.
- Content grid: new "Allied Eye Care" tile after Revise Ophthalmology, with an original teal title card images/allied-eye-care.jpg (1200×630, no dates or counts). It is also the og/twitter/JSON-LD image of allied-eye-care.html; this was a hand edit, so re-apply it if allied_hub.py is rebuilt.
- Checks clean; no JS errors on desktop or mobile. Sent as sadbhaav-blog-home-2026-11-25.zip, to upload after the allied-section bundle.

### 124. Site-wide audit after the allied work (25 Nov 2026; owner asked "anything else missed?")
- Stale counts fixed. start-here.html: 480 → "over 700 pages". dr-dhaval-patel.html: 480 → 700. about-rpc-rounds.html: 390 → 700 pages, "16 free timed tests" → "more than 50", flashcards 1,100 → 1,200 (the deck has 1,234 cards from 238 pages). The meta and JSON-LD description and the search-index entry changed from "390+ guides" to "700+ guides … and courses for allied eye-care staff".
- start-here.html: the patient note now points to the patient guides; the optometry note dropped its outdated "24 pages"; new lines for allied staff and MBBS students.
- about-rpc-rounds.html "What is inside": new rows for Allied Eye Care, the MD/MS/DNB question bank, the Diagnostics Lab, and Patient guides and leaflets. "Mapped to exams" now includes allied staff. The author line lists the whole Decoded series and OptomDecoded.
- Flip cards: 122 new pages (course modules, mocks, viva, hubs, allied hub) had placeholder cards ("Covers", "Format" …). These are now real revision cards: module practice Q&A, sample mock questions with answers, viva Q&A, and credential facts on the hub. Fixed in fieldbuild.py, study.py and allied_hub.py, then all pages rebuilt. A detector now finds 0 placeholder pages.
- New audience code "A" = Allied eye-care staff. Dashboard filter: A 142, T (optometrists) 66. AUDL updated. register.py NEW entries now use 'A'. build_generic AUD['A'] links to allied-eye-care.html. fieldbuild, study, allied_hub, techpages(_add) and careers now build with aud 'A'. eye-care-careers.html is 'AT'.
- allied_label.py globs tightened: ophthalmic-imaging-devices-compared.html (a resident page) was matched but left unchanged; it is now excluded. The script also sets data-aud="A" and updates the dashboard.
- Checks: broken links 0, JSON-LD parse errors 0, CSS tag current everywhere, dashboard tested in the browser.
- Delivered as sadbhaav-ALL-2026-11-25-FINAL.zip: 926 root files (149 new), 55 images, 3 css/data files. It replaces every zip from 24–25 Nov, including the small ones for the IOL calculator, home and blog home.

### 125. iNotes 2027 series, all 9 volumes (25 Nov 2026, owner sent covers and ASINs)
- ASINs: Basic Science & Optics B0HJT7PGT4, Cornea & Refractive B0HJSZGK5Y, Lens B0HJTS5WP2, Glaucoma B0HJT7FTPW (these four were already listed); new: Retina B072Q8TKCR, Uvea B08D6V8QRR, Strabismus B071FY3RM4, Neuro-Ophthalmology B072M7HX9N, Instruments & Investigations B071WH2PRJ (second edition; the others are third editions).
- Covers: the owner's 2027 covers, resized to 1000 px. The four existing files were replaced (inotesbasicscience/cornea/lens/glaucoma.jpg); five are new (inotesretina/uvea/strabismus/neuro/instruments.jpg). The printed edition and year are on the owner's own covers.
- book-carousel/books.json: all 9 iNotes 2027 entries, with subtitle "Ophthalmology Postgraduate Exam Notes (third/second edition, fully revised for 2027)".
- inotes.html is now the series page. Title "iNotes 2027 Series (9 Volumes) and Free iNotes Downloads", H1 "iNotes: 2027 Series and Free Editions" (the dashboard and search index were updated too). New #inotes-2027 cover grid (9 covers, affiliate disclosure) and heading #free-2013. In the "Current Edition" columns of the free-download tables, Retina, Uvea, Strabismus and Instruments now link to their own volumes instead of Ophthalmology Explorer. Typos fixed (less then, organized).
- Topic pages (tools/inotes2027.py, idempotent): the "exam-ready deep dive" box switched from Ophthalmology Explorer to the matching new volume on 61 pages (retina 21, strabismus 9, neuro 11, instruments 11, uvea 7), with a link to the series. leukocoria.html and rbgenetics.html were reverted to Explorer (paediatric oncology). "Most Commons" boxes and the existing Lens/Glaucoma/Cornea/Basic Science boxes are untouched. "Cornea and Refractive" is renamed "Cornea & Refractive" sitewide.
- dr-dhaval-patel.html: the four iNotes lines are replaced by one "iNotes 2027" line naming all nine volumes.
- Delivered as sadbhaav-ALL-2026-11-25-FINAL-2.zip, which replaces FINAL and every earlier zip.

### 126. Owner's 12-item list, 30 Nov 2026: items 1, 2, 4, 12
- **iNotes image:** new combined cover image images/inotes-2027-series.jpg (9 covers, no added text) replaces images/inotes.png on downloads.html, ophthalmology.html, inotes.html (hero, og and twitter image) and image-check.html.
- **rpcround.wordpress.com** removed everywhere (about-rpc-rounds.html, ophthalmology.html). No "wordpress" text remains in html, json, xml or js.
- **RPC question bank linking:** rpcqbank.html now has a tile at the start of the #exams grid on for-pg-residents.html, a menu item "MD/MS/DNB Theory Question Bank" under Exam Prep on all pages (also in NAVFIX in build_generic.py), and notes on ophthalmology-theory-short-notes.html and ophthalmology-exam-resources.html.
- **IOL calculator (iol-power-calculator-srkt-holladay-hoffer-haigis.html):**
  - Prints on one page (tested on A4 and Letter, including the child box and the post-refractive option). A beforeprint script hides everything outside #iolcalc, and print CSS scales the report (zoom 0.7) with 8 mm margins.
  - Paediatric box: the age field now takes half years. Under 10 years it shows the Wilson "rule of 7" target (under 1 year: +6 to +10 D or aphakia per IATS; 7 years and over: plano to +0.5 D) with a button that copies the target to both eyes, and the Dahan implant power per eye (80% of the SRK/T emmetropic power under 2 years, 90% from 2 to 8 years). It prints with the report. Values match paediatric-cataract-iol-power-calculation.html.

### 127. Six new or rebuilt pages (items 3, 6, 7, 8, 10; 30 Nov 2026). Built with tools/batchb.py, content in /home/claude/work/b1–b6.
- femtosecond-laser-cataract-surgery-pros-cons.html: for surgeons, with FEMCAT, FACT, EUREQUO and Cochrane evidence. Includes an "Our view (Dr Dhaval Patel)" box saying the laser is not worth the cost for routine cases, and links to the existing patient leaflet femto-laser-cataract-surgery-worth-it.html.
- dysphotopsia-after-cataract-surgery.html: rebuilt at the same address. Covers why a miotic helps positive and dilation helps negative dysphotopsia (Holladay–Simpson), how to use brimonidine or low-dose pilocarpine, dilation as a test, surgery and the fellow eye. FAQPage schema re-added.
- keratometry-in-every-patient.html: for residents, ophthalmologists, optometrists, opticians and allied staff (audience POTA).
- digital-vision-chart-features-guide.html: features described generically, naming Cyberchart (AKAS) and Aurochart (Aurolab) only as examples.
- cataract-surgery-corneal-opacities.html, plus the tips hub difficult-cataract-surgery-tips.html, which links to existing pages for each situation.
- Linked from lens.html, opticslectures.html, optometry.html, for-pg-residents.html, for-practising-ophthalmologists.html, allied-eye-care.html and optician-study-course.html.
- Rebuild note: after re-running batchb.py, set section-themes.css to ?v=20261124c and "Filter all N pages" to the current count; re-add the FAQPage JSON-LD on the dysphotopsia page (it was a hand edit).

### 128. Retinoscopy simulator (item 5, 30 Nov 2026)
- retinoscopy-simulator-practice.html with js/retinoscopy-sim.js?v=20261130 (standalone; does not use the DXLAB engine).
- "Neutralise a case" mode: 36 cases. The pointer or finger sweeps the streak; the user sets working distance (50, 66.7, 75 or 100 cm), cycloplegia (none, cyclopentolate or atropine), streak axis and trial lens, records the gross reading per meridian and checks sphere, cylinder and axis. Plus-cylinder answers are accepted.
- "Judge the reflex" mode: unlimited random drill (movement, next lens, net calculation, scissors or dull reflex).
- Simulation details:
  - Accommodation without cycloplegia, with a fluctuating reflex in children.
  - Undilated pupils are small.
  - Break and skew in oblique astigmatism; scissors and dull reflexes.
  - A teaching model, not a ray trace.
- All 36 cases verified solvable.
- Linked from diagnostics-lab.html (new tile), retinoscopy-tips.html, for-pg-residents.html, optometry.html, opticslectures.html and allied-eye-care.html.
- Dashboard: 734 pages.

### Delivery 30 Nov 2026: sadbhaav-ALL-2026-11-30-FINAL-3.zip
- Changed files compared with the 24 Nov afternoon upload. It replaces FINAL-2 and contains:
  - 933 root files: 155 new pages, 777 updated pages and the sitemap;
  - 62 images;
  - 5 css/js/data files, including js/retinoscopy-sim.js.
- Owner has not yet confirmed whether FINAL-2 was uploaded. Once FINAL-3 is uploaded, refresh the baseline before the next "changed files only" delivery.
- Items 9 (internationalisation) and 11 (Muthusamy Virtual University videos) were answered with proposals and are waiting for the owner's decision.

### 129. OphthTech Decoded (owner published it, ASIN B0HQYBNSG9, 30 Nov 2026)
- New pages:
  - `ophthtech-decoded.html`: book page with Book JSON-LD, which exams it covers, chapters, FAQ and free study material.
  - Four free sample mocks `ophthtech-decoded-sample-mock-test-1..4.html` (50 questions each), taken from the book's own mocks:
    - 1: COA format, every 4th question, 45 minutes;
    - 2: COT format, every 4th question from Q3, 45 minutes;
    - 3: India and Gulf format, odd questions, 60 minutes;
    - 4: imaging CRA/OCT-C style, odd questions, 60 minutes.
  - Mock text is converted to British spelling (US→UK list and -ize→-ise, keeping "Organization"). Each topic links to a revision page.
- Images: images/ophthtech-decoded-cover.jpg (600×960), -thumb.jpg (200×320) and ophthtech-decoded.jpg (1200×630 share image). All come from the owner's cover.
- books.json: new entry, category "Allied eye care".
- Tools:
  - tools/ophthtech_parse.py parses the PDF text (pdftotext). All 600 mock questions parsed with keys matching.
  - tools/build_ophthtech.py uses the optom-decoded pages as templates.
  - tools/ophthtech_common.py holds the promo box, sidebar card and marketing functions.
- Linked from:
  - decoded-series (table row and promo), mykindlebooks (promo #ophthtech-decoded), mock-tests (new section #technician-certification);
  - which-exam-book-chooser (button and card 9, table row), dr-dhaval-patel (with OptomDecoded, which was missing), about-rpc-rounds;
  - the author line and footer book list on all pages.

### 130. Book cards by audience (owner agreed, 30 Nov 2026)
- tools/audience_books.py (idempotent; run after any rebuild of optometry or allied pages):
  - A pages (146): the sidebar shows only the OphthTech card; the body promo and top strip are OphthTech.
  - AT (eye-care-careers): OphthTech and OptomDecoded.
  - T pages and teal PT pages (45): only the OptomDecoded sidebar card; the Learn-differently, Decoded-series and OKAT cards are removed.
- Mixed-audience pages (POT, POTA and others) and doctors' pages are unchanged.
- promo.py only re-adds the Learn-differently card where the Decoded-series card exists, so it does not undo this.
- When the nursing and other allied books arrive: give each allied field its own book (field-based mapping in audience_books.py), with OphthTech for technicians and imaging.

### 131. Internationalisation (owner approved item 9, 30 Nov 2026)
- New hub `eye-care-exams-worldwide.html` (tools/batchc.py, audience POTA). It is a table of regions (International, UK and Ireland, USA and Canada, Europe, Australia and NZ, Gulf, India) by roles (ophthalmologists, medical students, optometrists, technicians and allied), linking to existing guides, mocks and books. It also explains the "India-specific" label.
- Menu: "Exams Worldwide (by region and role)" is the first item under Exam Prep on all pages (741).
- build_generic NAVFIX:
  - New entry added.
  - sitefix now checks all new lines and repeats three times, so dependent entries apply.
  - This fixed the missing "MD/MS/DNB Theory Question Bank" menu item on the 8 pages built with build_generic this week, which went out without it in FINAL-3.
- "India-specific" note (p.rpc-region) under the audience line on 51 pages, in two wordings:
  - exams: OKAT, NEET-PG, MS/DNB, theory question bank, practical case kit, technician recruitment;
  - law and administration: NMC, NCAHP, RPwD and disability, telemedicine, certificates, clinic set-up, mediclaim, IOL models in India, ROP calculator, driving standards and others.
- Blog home:
  - The welcome line now says "in India and worldwide".
  - New "Where are you training?" strip (#where-training) with region links.
  - "Working abroad?" became "Studying outside India?", linking to the hub.
- Pointers to the hub on international-students, international-ophthalmology-exams, ophthalmology-exams-abroad, for-pg-residents, optometry, allied-eye-care and start-here. ophthalmology-exams-abroad.html has new anchors #europe and #gulf.
- editorial-policy.html: new bullet "Written for readers everywhere".
- mock-tests.html is retitled "Free Ophthalmology Mock Tests: FRCOphth, ICO, OKAP, ABO, FEBO, OKAT, NEET-PG, DNB and More", with the search index and dashboard updated.
- Dashboard: 740 pages. Checks clean; JSON-LD has no duplicate properties.

### Delivery 30 Nov 2026 (evening): sadbhaav-ALL-2026-11-30-FINAL-4.zip
- Replaces FINAL-3. Contents: 939 root files (161 new pages, 777 updated, sitemap), 65 images, and 5 css/js/data files (books.json, search index, retinoscopy-sim.js, 2 css).
- Baseline is still the 24 Nov upload until the owner confirms an upload.
- Item 11 (MVU): the owner will send the topic list.

### 132. Toric IOL rotation planner (owner sent a draft tool modelled on astigmatismfix.com, 30 Nov 2026; delivered in FINAL-5)
- Review of the owner's draft: its vector maths treated the toric marks as the IOL's steep (power) meridian. Marks show the IOL's flat meridian, which is aligned with the steep corneal meridian. Result: wrong best axis and direction. Example: marks 30° short of the ideal axis gave "rotate 15° the wrong way, residual 1.50 D" instead of "+30°, residual 0".
- New page `toric-iol-rotation-calculator.html` (tools/batchc.py, content /home/claude/work/c2-toric.html, inline JS):
  - Inputs: refraction in either cylinder form (cylinder entered with its sign), vertex conversion of each meridian to the corneal plane, eye.
  - Uses the IOL-plane cylinder and ratio.
  - Outputs:
    - best axis and shortest rotation, with the equivalent turn the other way (e.g. 21° CCW = 159° CW);
    - predicted refraction back at the spectacle plane;
    - a partial-rotation table;
    - the toric power that would have fully corrected the eye (flags a power error if ≥0.75 D different);
    - a TABO diagram, copy summary, and a one-page printout.
  - Verified against a forward model in 5 cases (including the 0/180 wrap and plus-cylinder entry).
- Linked: a "More IOL tools" strip above the IOL calculator (outside #iolcalc, so it does not print), plus notes on sia-toric-calculator, toric-iol-pearls, eye-calculators and iolcalculators. Registered (dashboard).
- Owner liked the explanation, so it was added to the page:
  - a new section "Understand the fundamentals" (#tr-fund) covering six ideas: what the marks show, double-angle vectors, misalignment with a % table, the plus-cylinder rule, axis vs power error, and 180° symmetry; plus a worked example and common mistakes;
  - a "Show the working" panel in the results (details #tWorkBox) that explains each step with the user's own numbers. The power verdict has three grades: within 0.25 D, up to 0.5 D, above 0.5 D.
- Delivered in sadbhaav-ALL-2026-11-30-FINAL-5.zip (replaces FINAL-4): 940 root files (162 new, 777 updated, sitemap), 65 images, 5 css/js/data files.

### 133. Nine more clinical tools (owner: "go for all", 30 Nov 2026)
- Built with tools/batchd.py. Content is in /home/claude/work/d1–d9; the shared CSS and helper are in work/tk-css.html (TK object: print-to-one-page, formatting, copy).
- New js/iol-formulas.js holds the IOLF module copied from the IOL calculator (not linked from it; the calculator keeps its inline copy).
- New pages:
  - `refractive-surprise-iol-exchange-piggyback-calculator.html`:
    - piggyback lens power: 1.5 × the spherical equivalent for hyperopic misses, 1.3 × for myopic misses, up to ±7 D (Hill);
    - exchange power from biometry: back-solves this eye's SRK/T A-constant from the actual outcome and recalculates;
    - otherwise a rule of thumb of 1.5 D IOL per 1 D of refraction;
    - a laser option and a table of causes to check first.
  - `second-eye-iol-power-adjustment-calculator.html`:
    - 50% of the first-eye prediction error (Aristodemou 2011; Covert 2010; Zhang 2019);
    - works from rows copied from the second-eye printout, so it is formula-agnostic;
    - warns when the K difference is over 0.60 D or the first-eye error is over 1.5 D.
  - `personalised-iol-constant-optimisation-calculator.html`:
    - zero-mean-error optimisation per formula (SRK/T A, Holladay 1 SF, Hoffer Q pACD via the A-based conversion, Haigis a0 only when ACD is given);
    - reports mean absolute error and % within ±0.50/±1.00 D before and after;
    - example data is invented and recovers its true constant (119.2).
  - `paediatric-cycloplegic-eye-drops-guide.html`: regimens by age, each with its source:
    - UK product information: cyclopentolate not recommended under 3 months; 1% from 3 months to 12 years;
    - US/AOA: 0.5% under 1 year; AAO: Cyclomydril under 6 months;
    - atropine 1% twice daily for 3 days, not on the day;
    - precautions (brain disorders, prematurity, heart disease) and toxicity signs.
  - `keratoconus-progression-cross-linking-checker.html`:
    - Global Consensus 2-of-3 domains, Kmax ≥1 D, mean K ≥0.75 D, pachymetry down ≥2%, cylinder ≥1 D, SE ≥0.5 D;
    - posterior steepening is a tick box (no invented threshold);
    - approximate Amsler-Krumeich stage and a cross-linking screen (400 µm rule).
  - `glaucoma-target-iop-calculator.html`:
    - AAO: at least 25% for POAG, 20% for treated OHT/suspect (OHTS); 30% for NTG (CNTGS);
    - stricter 30% or 40% steps are labelled a teaching heuristic;
    - field projection uses Hodapp-Parrish-Anderson stages;
    - links to the official OHTS risk calculator. I did not rebuild the OHTS-EGPS model, because its coefficients could not be verified.
  - `strabismus-surgery-dosage-calculator.html`:
    - Parks-based table with Wright modifications (IntechOpen chapter), interpolated to 0.5 mm;
    - the bilateral LR resection column for ET was left out (the 25Δ value is a likely typo in the source);
    - +1 mm MR for adult divergence-insufficiency ET (PEDIG 2024);
    - notes that tables differ by about 0.5 mm (strabismus-measurement-reference gives 6.0 mm vs 5.5 mm for MR resection at 30Δ).
  - `ptosis-surgery-procedure-selector.html`: AAO EyeNet grades (levator function good ≥8, fair 5–7, poor 0–4 mm; ptosis mild 1–2, moderate 3–4, severe >4 mm), the phenylephrine test, and red flags (myasthenia, third nerve, Horner, CPEO, mechanical, exposure, amblyopia).
  - `dry-eye-diagnosis-checker-tfos-dews.html`:
    - TFOS DEWS III 2025 (OSDI-6 ≥4) and DEWS II (OSDI ≥13 / DEQ-5 ≥6);
    - signs: NIBUT <10 s, osmolarity ≥308 or a difference >8, staining (>5 corneal, >9 conjunctival, lid margin);
    - questionnaires are not reproduced.
- Linking:
  - eye-calculators.html has new tiles in three sections, including the toric planner.
  - The IOL calculator's "More IOL tools" strip now lists 9 tools.
  - Pointer notes on keratoconus, blepharoptosis, strabismus-measurement-reference, cycloplegic-refraction-children, artificial-tears-guide, cct-and-iop, glaucoma-staging, blurred-vision-after-cataract, sulcus-iol-power, biometry-checklist, iol-a-constant-reference and immediate-sequential-bilateral pages.
  - No note on the clinic page dry-eye-treatment.html.
- Dashboard: 750 pages. Checks clean, JSON-LD has no duplicate properties, all tools browser-tested with no JS errors.
- Delivered in sadbhaav-ALL-2026-11-30-FINAL-6.zip (replaces FINAL-5): 949 root files (171 new, 777 updated, sitemap), 65 images, 6 css/js/data files (new js/iol-formulas.js).
- Owner has not uploaded anything since 24 Nov (said on 30 Nov he will upload once the day's work is final).

### 134. Subspecialty landing pages simplified (owner's request, 30 Nov 2026)
- Owner found the hubs confusing (syllabus, picture-card grid and complete index on one page) and the card pictures uneven. New layout on all 10 hubs (lens, glaucoma, retina, cornea, uvea, neurophthalmology, pediatricophthalmology, oculoplasty, opticslectures, misc):
  - a jump bar “On this page”: Start here / Revise by syllabus / All N pages / Tools and calculators (when the hub has a tools group);
  - “Start here” with 6 hand-picked text-only tiles;
  - the syllabus checklist folded (“Show the N topics and tick them off”; tick-box saving still works);
  - the picture-card grid removed (141 cards in all); the pictures stay on the server;
  - the complete index kept as the one full list, with a “find a page” filter box.
- Indexes brought up to date from the dashboard: 69 missing pages added (e.g. lens: the new IOL tools, femto, difficult-cataract tips; also KC checker, target IOP, dry eye, ptosis, strabismus, paeds drops, retinoscopy simulator and others). Totals: lens 65, glaucoma 43, retina 87, cornea 64, uvea 26, neuro 41, paeds 53, oculoplasty 33, optics 86, misc 176.
- Typo “Posterior Capsulat Tear” fixed on lens, chop, iridectomy and phacotips.
- Tools: tools/hub_layout.py (layout; idempotent, marker <!--hub-start-->; START picks per hub) and tools/hub_index_sync.py (adds dashboard pages missing from each index, by subspecialty code, grouped by first use code; misc only takes hand-listed pages). Run hub_index_sync.py after registering new pages. Backups of the old hubs: /home/claude/bak-hubs/.
- Browser-tested desktop and 390 px: no sideways scroll, all jump links resolve, filter works, no JS errors. JSON-LD clean.
- Delivered in sadbhaav-ALL-2026-11-30-FINAL-7.zip (replaces FINAL-6): 949 root files (171 new, 777 updated, sitemap), 65 images, 6 css/js/data files.

### 135. Quiz look unified, "Learn for fun" menu, search box cleanup (owner, 30 Nov 2026, night)
- **Allied mocks:** the 30 field mocks (technician 1–5, nursing 1–4, and mocks 1–3 for orthoptics, optician, ocularist, eye bank, imaging, low vision, support) used a simple inline checker (coloured left border only). They now use js/mocktest.js like the other 32 mocks: start screen, timer (1 minute per question), navigator, flags, Practice mode, green/red answers, explanations. Questions are taken from the page HTML; all answer keys checked against the "Answer:" lines. No topic tags exist, so js/mocktest.js now hides the topic table when a mock has only one topic. mocktest.js ?v=20261130 on all 62 mock pages.
- **Module self-tests (80 pages):** same checker kept, but options are now boxed and, on "Check my score", the correct option turns green and a wrong choice red; explanations open under missed questions; reset clears all (inline <style id="tq-style">).
- Tool: tools/mock_unify.py (idempotent; backups in /home/claude/bak-mocks/). Run it after any rebuild with fieldbuild.py, study.py or techpages.py, because those builders still write the old checker.
- **Menu:** Eye Riddles, Fun with Eyes and Cases, Puzzles & Verse Books moved from Exam Prep to Learn, under a new header "Learn for fun" after Ophthalmology Explorer (751 pages). tools/menu_fun.py (idempotent), also called from build_generic.sitefix. Thesis Topics is still the last Exam Prep item (could move to For You › PG residents later).
- **Google search box:** the sidebar Programmable Search script and box (removed on 23 Nov) had come back on 188 pages built from an older template since 24 Nov (27 of them already uploaded). Removed again; build_generic.sitefix now strips it.
- Checks: broken links 0, JSON-LD clean, mock data valid on 62 pages; browser-tested timed and practice modes, self-test colours and reset, 390 px phone width; no JS errors.
- Delivered in sadbhaav-ALL-2026-11-30-FINAL-8.zip (replaces FINAL-7): 949 root files (171 new, 777 updated, sitemap), 65 images, 7 css/js/data files (incl. js/mocktest.js).

### 136. Theory pages made distinct; "Why I keep writing" (owner, 30 Nov 2026, night). QUEUED, not yet in a zip (FINAL-8 not uploaded; owner will ask for the final zip)
- Menu (751 pages, via tools/menu_fun.py RENAME, also applied by build_generic.sitefix): "Theory Short Notes" is now "Theory: 40 Most-Asked Short Notes (start here)"; "MD/MS/DNB Theory Question Bank" is now "Theory: RPC Past Questions (727, with outlines)".
- ophthalmology-theory-short-notes.html: the note wrongly said the question bank has questions "from university and DNB papers"; it is now "how this page fits": start here, then the RPC (AIIMS) MD past questions (727 plus 60 likely new). A "Past RPC questions on this" link (p.sn-pq) under each of the 9 section headings goes to the matching md-ophthalmology-theory-questions-* page with its count.
- rpcqbank.html: "Short of time?" box (#short-of-time) pointing to the 40 short notes.
- ophthalmology-exam-resources.html: same wrong wording fixed; now points to both pages in order.
- about-rpc-rounds.html: new section "Why I keep writing" (#why-i-write) after "Why RPC?", in Dr Patel's voice: emails from residents who passed MD/MS/DNB and practising doctors helped with clinic cases, from India and other countries; most found the site by chance; why it stays free; invites feedback to drdpatel87@gmail.com. No numbers. Suggested to the owner: add "read in N countries" only from Google Analytics figures, and short real quotes (first name and role) only with the writers' permission.
- Checks: broken links 0; pages render, no JS errors.

### 137. OKAT Decoded bestseller marketing; "more than 50 countries" (owner, 30 Nov 2026, night). QUEUED, not yet in a zip
- Evidence: owner's screenshot (30 Nov 2026), Amazon India Kindle Store, Bestsellers in Medical Entrance Exam eBooks, Top 100 bestsellers: Vol 1 #1, Vol 3 #2, Vol 2 #4. Ranks change hourly, so every claim is either the standing fact "#1 bestseller in Amazon India's Medical Entrance Exam eBooks" or dated "In November 2026 …". No ranks in images. Not added to Book JSON-LD.
- tools/okat_bestseller.py (idempotent; adds <style id="okat-best"> with the amber .okat-best badge and .okat-bestbox):
  - sidebar OKAT card on 559 pages: "#1 Bestseller" badge, "All 3 volumes in the top 4 of Amazon India's Medical Entrance Exam eBooks";
  - okat-decoded.html: #bestseller box ("Readers chose it", the November ranks), badges on the three volume cards (#1, Top 4, #2), meta/og/twitter descriptions start "Amazon India #1 bestseller.", last updated November 2026;
  - mykindlebooks (#okat-decoded promo badge and top-four line), which-exam-book-chooser card badge, aios-okat-exam-guide sentence, decoded-series table badge, dr-dhaval-patel Books row, about-rpc-rounds author line, the three OKAT sample mocks (badge line + link), blog home "Thank you, residents" note (#okat-bestseller-note) in Latest Updates.
  - book-carousel/books.json: OKAT Decoded was missing from the catalogue; the three volumes added (Vol 1 first in the list so it rotates in the floating widget; Vols 2–3 after FEBO Decoded), subtitles mention the bestseller ranks.
- "Read in more than 50 countries" (owner: 50–60): about-rpc-rounds "Why I keep writing" and the blog home welcome line.
- Checks: broken links 0; books.json valid; pages render, phone width OK, no JS errors.

### 138. Retinoscopy simulator: prescription entry redesigned (owner, 30 Nov 2026, night). QUEUED
- The "Your prescription" row wrapped badly (the "Cyl" label at the end of one line, its box on the next). Now a boxed panel (.rs-rx): heading, then three equal columns with labels above the boxes: Sphere (D), Cylinder (D), Axis (°); a live "Reads as: −1.25 / −0.75 × 90°" line (DS when cylinder is 0) and "Minus or plus cylinder: both are accepted". Same input ids, so checking logic unchanged. Fits on one line at 390 px.
- js/retinoscopy-sim.js ?v=20261130b. Browser-tested desktop and phone; Check works; no JS errors.

### 139. Surgery Simulator and six clinic simulators (owner: "go for all", 30 Nov 2026, night). QUEUED, not yet in a zip
- Two shared scripts (one download each, cached across pages): js/surgsim.js (SURGSIM, 11 modules, ~108 KB) and js/clinicsim.js (CLINSIM, 6 modules, ~64 KB), ?v=20261130. Source parts in /home/claude/work (surgsim-core.js, clinicsim-core.js, m-*.js, c-*.js), assembled by tools/build_sims.py. Core includes a generic step-by-step drill engine (proc) and a single-best-answer drill (quiz). All drawings original (canvas/SVG); all pages say they are teaching models.
- 18 new pages (tools/batche.py; content generated inline): hub surgery-simulator.html; capsulorhexis-simulator (6 cases; tear follows pull with outward drift that grows with distance from the tear front and falling OVD; runout >5 mm; scoring of diameter, roundness, centration, 6 mm optic overlap, outside-in closure; trypan, decompression, pupil ring), phaco-fluidics-surge-simulator (live peristaltic/venturi model: bottle, flow, vacuum, tubing compliance, tip bore, wound leak; IOP/vacuum chart and chamber depth; surge report with fixes), cataract-incision-architecture-simulator (seal, prolapse, oar-locking, Descemet risk, typical SIA ranges; wound drill), phaco-nucleus-management-simulator (4 cases), hydrodissection-simulator (wave, decompression, capsular block; posterior polar: hydrodelineation only), iol-insertion-orientation-simulator (Z = right way up, S = upside down, verified against Healio/Devgan and BU Phaco Primer; sulcus 3-piece, 0.5–1.0 D less unless optic capture, as on the PCR page), toric-iol-alignment-simulator (cyclotorsion; residual = 2C sin θ), posterior-capsule-rupture-simulator (3 cases incl. dropped nucleus), msics-steps-simulator, trabeculectomy-steps-simulator, intravitreal-injection-simulator (click the site: 3.5–4.0 mm pseudophakic, 4.0 mm phakic, inferotemporal preferred, avoid 3/9 o’clock; asepsis drill), rapd-swinging-flashlight-simulator (8 cases incl. cataract, Horner, third nerve palsy with reverse RAPD, bilateral symmetric; ND-filter grading), cover-test-simulator (9 cases; cover–uncover, alternate cover, prism bar; Hirschberg reflex fixed), goldmann-applanation-tonometry-simulator (7 cases: thick/thin mires, unequal semicircles, pulsation, astigmatism > 3 D, post-LASIK), focimeter-lensometer-simulator (6 lenses incl. oblique cyl and prism; plus-cyl answers accepted), gonioscopy-grading-practice (9 angles: Shaffer, deepest structure, finding; PAS, PXF/Sampaolesi, PDS, recession, NVA), fundus-grading-dr-rop-practice (9 DR fundi with 4-2-1 rule and DME; 6 ROP zone diagrams with ETROP type 1/2 decisions; drawings are left eyes).
- Bugs caught in testing and fixed: IOL Z/S drawing initially reversed; iris wedge artefact; IVI quadrant name mismatch; eye labels on fundus/ROP corrected to left eye; gonio answer always first (now rotated).
- Linking: Learn menu item "Surgery Simulator (rhexis, phaco, PCR and more)" after First 6 Months Track (769 pages; menu_fun.py, also via sitefix); 7 new Diagnostics Lab tiles; blog home note (#sim-new-note); pointer notes (#sim-ptr) on phaco-steps-beginners, phaco-machine-settings-fluidics, posterior-capsule-rupture-management, manual-small-incision-cataract-surgery, intravitreal-injection-protocol, gonioscopy-grading, diabetic-retinopathy-guide, rop, tonometers-compared, strabismus-measurement-reference, wet-lab-drills, wet-lab-training-guide, for-pg-residents; hub indexes synced (lens +10, glaucoma +4, retina +3, paeds +2, neuro +1, optics +1). Registered: dashboard 768, sitemap, search index; promote.py; okat_bestseller.py re-run for the new pages; CSS tag 20261124c.
- Checks: broken links 0; JSON-LD clean; us-spelling 21 (new one is the 2003 Wilkinson paper title "macular edema", as on the DR calculator); every module browser-tested (scripted runs: ideal and careless rhexis, surge presets, all drills completed, RAPD grading, cover/prism, applanation errors, focimeter, gonio, DR/ROP), no JS errors, 390 px without sideways scroll.

### 140. Surgery Simulator batch 2: suturing, retina and lasers, oculoplasty, pterygium, DMEK/DSAEK, strabismus (owner: "go ahead for all", 30 Nov 2026, late night). QUEUED
- 15 new modules in js/surgsim.js (now ~206 KB; parts work/m-suture.js, m-retina.js, m-laser.js, m-oculo.js, m-other.js) and 15 pages (tools/batchf.py, which imports batche.py and also rebuilds the hub):
  - Suturing: corneal-laceration-suturing-simulator (click entry/exit; checks crossing, equal bites, length by position [~1 mm central, 1.5–2 mm peripheral], perpendicularity, 90% depth, visual axis, limbus-first in corneoscleral wounds; Seidel test with leak streams; bury knots), keratoplasty-suturing-simulator (16 interrupted; cardinal order 12, 6, 3, 9; spacing; tension → estimated astigmatism and steep axis), lid-laceration-repair-simulator (drill: globe first, grey line first, partial-thickness tarsus, long ends away from cornea; canalicular laceration within ~24–48 h over a stent).
  - Retina: retinal-detachment-surgery-choice-simulator (4 cases: pneumatic, buckle, PPV with oil for PVR, giant tear), vitrectomy-steps-simulator (8 steps incl. infusion check), macular-hole-surgery-simulator, retinal-laser-prp-barrage-simulator (burns placed by click/patterns; power titration; macula 3 mm, disc 0.5 mm, vessels, overlap, quadrant counts; barrage coverage around a horseshoe tear), yag-capsulotomy-lpi-slt-laser-simulator (YAG energy/focus/pits/opening ≥3.5 mm; LPI site, patency, argon pre-treatment for thick irides; SLT titration below bubbles, ~50 spots/180°).
  - Oculoplasty: entropion-ectropion-surgery-simulator (6 cases incl. trachomatous trichiasis → BLTR, medial spindle, cicatricial graft, paralytic), ptosis-surgery-simulator (choice by levator function/phenylephrine + levator advancement steps), lacrimal-dcr-surgery-simulator (CNLDO, external DCR, acute dacryocystitis), chalazion-evisceration-enucleation-simulator.
  - Others: pterygium-surgery-simulator (CAU, limbus to limbus, glue/sutures; recurrent with cautious MMC), dmek-dsaek-simulator (inferior PI, orientation before air), strabismus-surgery-steps-simulator (recession and resection; partial-thickness scleral bites).
- Fixed in testing: paracentral wound moved off the visual axis; PK astigmatism scaling; vitrectomy section (retina arc, port positions, gas bubble no longer implies supine); ectropion drawing (exposed conjunctiva shown below the globe); lid labels contrast; donor-site label; a stray phrase in a ptosis history; two citations corrected (one dropped as unverifiable).
- Hub surgery-simulator.html rebuilt with sections: Cataract, Suturing, Retina and lasers, Oculoplasty, Cornea/glaucoma/strabismus (26 tiles; title and description updated). Blog home note and for-pg-residents note updated (26 simulators). Pointer notes (#sim-ptr2) on 18 topic pages (oculartrauma, iofb-adnexal-trauma, keratoplasty-types, retinal-detachment-guide, vitrectomy-dyes-triamcinolone-guide, macular-hole-staging, pco-yag-iol-dislocation, slt-first-line-light-trial, blepharoptosis, ptosis-surgery-procedure-selector, facial-palsy-blepharospasm, congenital-nasolacrimal-duct-obstruction, nasolacrimal, enucleation-evisceration-exenteration, pterygium-surgery-residents, strabismus-surgery-basics, strabismus-surgery-dosage-calculator, diabetic-retinopathy-guide). Clinic pages are not linked except chalazion.html, labelled "(patient page)".
- Registered (dashboard 783; Filter all 783 on 784 pages), promote.py, okat_bestseller.py re-run, hub indexes synced (oculoplasty +6, cornea +5, retina +4, lens/glaucoma/paeds +1). Checks: broken links 0; JSON-LD clean; us-spelling 21 (unchanged); every module played through with scripts; all 15 pages load without JS errors and fit 390 px.

### Delivery 30 Nov 2026 (late night): sadbhaav-ALL-2026-11-30-FINAL-9.zip
- Replaces FINAL-8 and every earlier zip; contains entries 134–140. Changed files compared with the 24 Nov afternoon upload: 982 root files (204 new pages, 777 updated, sitemap), 65 images, 9 css/js/data files (new js/surgsim.js and js/clinicsim.js; updated js/mocktest.js, js/retinoscopy-sim.js, books.json, search index, 2 css). Tools: tools/make_bundle.py <outdir>.
- Baseline is still the 24 Nov upload until the owner confirms this upload; then refresh base/ to the working copy.

### 141. iNotes 2027: Oculoplasty added; series now 10 volumes (owner, 1 Dec 2026). QUEUED
- ASIN B071WH568D, third edition; owner's cover resized to images/inotesoculoplasty.jpg. tools/inotes_oculo.py (idempotent).
- books.json entry after Neuro-Ophthalmology (amazon.in, tag dhavalb20-21). inotes.html: Oculoplasty card in the cover grid; "9 Volumes" → "10 Volumes" in the title, meta and heading; "nine subspecialty volumes" → "ten" in the descriptions (also search index and dashboard title). dr-dhaval-patel.html names ten volumes, including oculoplasty.
- images/inotes-2027-series.jpg rebuilt with all ten covers (two rows of five, no added text); its references now carry ?v=20261201 (inotes.html incl. og/twitter image, downloads.html, ophthalmology.html).
- The "exam-ready deep dive" box on 16 oculoplasty topic pages now points to the Oculoplasty volume (was the general Explorer book).

### 142. Rhexis simulator fixed: it ran out almost at once (owner, 1 Dec 2026). QUEUED
- Cause: each mouse move let the tear chase the pointer for up to 40 steps (2.4 mm), and the outward bias stopped it ever reaching the pointer, so one twitch could carry the tear to the periphery.
- New model: the tear advances only as far as the forceps moves (max 0.5 mm per move); it keeps its own heading and curls round the centre; the pull steers it; the capsule carries it slightly outside the line of the pull (more for young or pressurised capsules, a grasp far from the tear front, long pulls without regrasping, a shallow chamber), and past about 3.7 mm it runs away. Pulling sideways or backwards does not propagate the tear; a fresh regrasp re-aims the flap (rescue works). Hand jitter smoothed. Regrasp allowed within about 1.3 mm. Graded warnings at 3.3 mm (drifting) and 4.2 mm (periphery).
- Tested with scripted human-like hands: tracing the 5.5 mm ring completes every case (young capsule a little large); aiming slightly inside gives ideal results; sloppy or outward pulls run out; the white cataract runs out unless decompressed; rescue from both warnings works; clockwise and anticlockwise both work.

### 143. Lid laceration repair rebuilt as a hands-on simulator (owner: "does not seem natural", 1 Dec 2026). QUEUED
- New work/m-lid.js. Front (surgeon's) view of the right lower lid with lashes, grey line, meibomian orifices, tarsal plate under the skin, punctum and a gaping full-thickness wound. Check the globe and canaliculus first; choose margin (6-0 silk vertical mattress), tarsal (absorbable, partial or full thickness) or skin (7-0 nylon) sutures; click entry and exit. Each suture closes the wound locally; unequal heights leave a step; wrong layer or bite length flagged; order checked; margin suture ends long or short; "one week later" shows a smooth margin or a notch, with a scored table.
- Case 2 has a 0.7 mm step to correct; case 3 (canalicular laceration) stays as a decision drill with a new matching drawing (5 steps, incl. finding the cut ends and pericanalicular sutures). Page description and lead updated on lid-laceration-repair-simulator.html (and in batchf.py).

### 144. Review of all 26 surgical simulators (owner: "check all surgical tool once by yourself", 1 Dec 2026). QUEUED
- Answer position: in every decision drill and quiz the correct option is never shown first and its position rotates (surgsim and clinicsim cores; before, step 1 of case 1 and other combinations showed it first, and the IVI quiz always did).
- Drawings made more natural: PRP fundus vessels now smooth tapered arcades (the vessel-hit check uses the same curves); YAG capsule with Elschnig pearls and fibrosis and round openings; PK view shows iris and pupil through a clear graft and hazy host rim, clock labels readable; toric legend moved into the caption; IVI clock labels readable; nucleus drawn as one shaded disc (no crosshair), no crack lines after removal; PCR steps that place an IOL now show it; trabeculectomy cornea shows the iris; retinal detachments with curved, folded borders; macular hole gas drawn with a fluid level against the macula when face down; external eye figures (entropion/ectropion, ptosis, lacrimal, chalazion, evisceration) redrawn with lashes from the lid margins, puncta, caruncle, crease and brow, lacrimal system overlay with block, probe, massage, incision, bone window and ostium; pterygium and squint redrawn as the surgical field (vascular pterygium with cap, bare sclera, sutured autograft; striated rectus muscles at 5.5/6.9 mm with tendon, hook, locking sutures, old insertion). Light labels in all drill drawings get a dark halo (readable on sclera).
- Behaviour: YAG credits a cruciate opening (flaps retract) and flags an opening over 4.6 mm; hydrodissection traps fluid mainly after the wave crosses, so the cue to decompress is clear (about 1.3 s to react; less with PXF).
- js/surgsim.js and js/clinicsim.js rebuilt; ?v=20261130 → 20261201 on the 32 pages that load them. All 32 modules load without JS errors; checks: broken links 0, sitemap 0, JSON-LD clean.

### 145. Eye Nurse Decoded marketed on nursing pages (owner sent the listing and cover, ASIN B0GX33F84L, 1 Dec 2026). QUEUED
- New book page eye-nurse-decoded.html (tools/build_eyenurse.py, built from the OphthTech page; text in work/eyenurse-body.html, British spelling, chapter names converted from the book's US spelling): what is inside, 14 chapters, who it is for, how it pairs with the free nursing course (#free-course), series note (OphthTech Decoded, OptomDecoded), independence disclaimer. Book JSON-LD (ASIN, first edition 2027). Images from the owner's cover: eye-nurse-decoded-cover.jpg (600×960), -thumb.jpg (200×320), eye-nurse-decoded.jpg (1200×630 share image, no added text). books.json entry after OphthTech (category Allied eye care). No sample mocks (the book text was not supplied).
- tools/eyenurse_common.py + audience_books.py (idempotent): the 17 nursing pages (ophthalmic-nurs*) and the book page show Eye Nurse Decoded instead of OphthTech in the body promo, top strip and sidebar card; allied-eye-care, eye-care-careers and eye-ot-assistant-guide show both allied books; author line and footer book list on all pages ("Eye Nurse Decoded (nurses)").
- tools/eyenurse_pages.py (idempotent): decoded-series table row and promo; mykindlebooks promo (#eye-nurse-decoded); which-exam-book-chooser button, card 10 and table row; dr-dhaval-patel books row and list; mock-tests promo after the allied field tiles; blog home note (#eye-nurse-note); pointer line (p.en-ptr) on the nursing course hub and career guide.
- Registered (dashboard 784; register.py NEW, Z / Q,H / A), sitemap, search index. Checks: broken links 0, JSON-LD clean, no JS errors, 390 px fits.

### 146. YAG capsulotomy: one shot now opens a linear tear (owner: "opening is much bigger even with a single shot", 1 Dec 2026). QUEUED
- Each shot splits the taut capsule into a linear rent (about 2.7 mm by 1 mm at 1.5 mJ; longer with energy). A shot on the line of an existing rent extends it; a shot fired within 1.4 mm of the previous one tears towards it (ring technique); otherwise it splits radially. Capsule cut free inside a closed ring of tears drops back and counts as open. Caption explains this.
- Tested: a cross of 4 shots opens about 4 mm (enough); a ring of 10 shots frees the centre (4.0 mm); scattered or incomplete patterns do not. js/surgsim.js rebuilt (tag 20261201 unchanged: nothing uploaded since).

### 147. Strabismus and ocular motility simulator, 19 cases (owner's idea, 1 Dec 2026). QUEUED
- New CLINSIM module work/c-motility.js (in js/clinicsim.js, tag 20261201) and page strabismus-motility-syndromes-simulator.html (tools/batchg.py, imports batche.py; hub paeds, audience POTA; registered P,N / I,A,V; dashboard 785).
- Face with two eyes that follow a penlight (mouse, finger or a nine-gaze grid). Each case sets per-eye muscle limits and additions (abduction/adduction, elevation and depression in abduction and adduction, oblique overaction, baseline deviations, V pattern, head-tilt effect, ptosis and lid retraction, lid lag, proptosis, enophthalmos, retraction on adduction, pupils, nystagmus); both eyes get the same command (Hering's law) and a solver lets either eye fix, so secondary deviations appear. Tools: distance/near (with NPC), penlight (pupil reactions, corneal reflex), cover each eye (see-through occluder; phorias, DVD), fixing eye, head tilt, lift lids, glasses, +3.00 add, ice pack, and "Measure in this gaze" (alternate prism cover result).
- Cases: Duane 1 and 2, Brown, monocular elevation deficit, pupil-involving third nerve palsy, fourth nerve palsy (three-step test), sixth nerve palsy, INO, ocular myasthenia (fatigable ptosis), thyroid eye disease, trapdoor floor fracture, Möbius, Parinaud, infantile ET (cross-fixation, DVD), refractive accommodative ET, high AC/A ET, intermittent XT, convergence insufficiency, V-pattern ET with IO overaction. Each has 3 steps (diagnosis, key sign or test, management) with explanations and a list of signs at the end; titles describe the complaint, not the diagnosis; correct option never first.
- Links: Diagnostics Lab tile; surgery-simulator clinic list (also in batche.CT); blog home and for-pg-residents simulator notes; pointer notes (p#sim-ptr3) on 20 pages (cnpalsies, ino, myasthenia-gravis-eye, thyroid-eye-disease, convergence-insufficiency-excess, diplopia-approach, esotropia-exotropia-types, ocular-motility-made-easy, osce-paediatric-strabismus, practical-exam-case-squint, strabismus, strabismuslectures, strabismus-measurement-reference, strabismus-surgery-basics, mbbs-squint-amblyopia, orthoptics-m5, orthoptics-m6, orthoptics-study-course, cover-test-simulator, strabismus-surgery-steps-simulator); tools/motility_links.py (idempotent). Hub indexes synced (paeds, neuro).
- Tested: all 19 cases played through, no JS errors, desktop and 390 px; checks clean (broken links 0, JSON-LD clean).
- Possible additions later: skew deviation, bilateral fourth nerve palsy, A pattern with SO overaction, divergence insufficiency, CPEO, superior oblique myokymia.

### 148. OPD Simulator hub, slit-lamp simulator (18 cases) and fundus 90D/20D simulator (18 cases) (owner's idea, 1 Dec 2026). QUEUED
- New CLINSIM modules work/c-slitlamp.js and work/c-funduscopy.js (in js/clinicsim.js, tag 20261201 unchanged: nothing uploaded since).
- **Slit lamp** (slit-lamp-examination-simulator.html; hub cornea; registered C,U,L,G / I,A,V; POTA): diffuse light, a movable slit beam (optic section, AC cells and flare, van Herick, corneal thickness, lens layers), cobalt blue with fluorescein, retroillumination; lid eversion, dilation (refused in angle closure), phenylephrine 10%, corneal sensation, IOP. Cases: bacterial and adenoviral conjunctivitis, VKC, subconjunctival haemorrhage, episcleritis, scleritis, acute anterior uveitis, granulomatous uveitis, acute angle closure, bacterial, fungal and HSV keratitis, abrasion, keratoconus, nuclear cataract, PSC, PXF, traumatic hyphaema.
- **Fundus** (fundus-examination-90d-20d-simulator.html; hub retina; registered R,N,G / I,A,V; POTA): look around a drawn fundus through a 90D (posterior pole) or 20D (wide field; periphery needs scleral depression); image inverted as in clinic, with an "upright view" learning aid and a mini-map; 90D slit beam (Watzke–Allen, elevation), red-free, centre on disc or fovea. Cases: PDR, DMO, dry AMD with GA, wet AMD, CRVO, BRVO, CRAO, macular hole, CSR, RD with horseshoe tear, papilloedema, glaucomatous disc, malignant hypertension, RP, toxoplasmosis, choroidal melanoma, CMV retinitis, normal fundus.
- Each case: 3 steps (diagnosis, key sign or test, management) with explanations and a list of signs; titles describe the complaint; correct option never first.
- **OPD Simulator hub** opd-simulator.html (hub misc; Z / A,I; POTA): tiles in examination order (refraction; pupils and motility incl. the strabismus simulator; slit lamp, tonometry, gonioscopy; fundus and DR/ROP grading; Diagnostics Lab), suggested order for new residents, link to the Surgery Simulator. Learn menu item "OPD Simulator (slit lamp, fundus, squint and more)" after Surgery Simulator on all pages (tools/menu_fun.py, also applied by sitefix).
- Links (tools/opd_links.py, idempotent): Diagnostics Lab tiles and hub note; surgery-simulator clinic list and hub line; blog home and for-pg-residents simulator notes; pointer notes (p#sim-ptr4) on 39 doctor/student pages (red eye, conjunctivitis/VKC, uveitis, scleritis, keratitis, keratoconus, angle closure, cataract, PXF; examination lenses, indirect/direct ophthalmoscopy, DR, hypertensive retinopathy, AMD, RVO, macular hole, RD, papilloedema, POAG, CSCR, toxoplasmosis, CMV, naevus vs melanoma). Clinic pages skipped.
- Tools: tools/batchh.py (pages). Dashboard 788 pages. Checks: broken links 0, sitemap 0, us-spelling 21 (baseline), JSON-LD clean; all 36 new cases played through with no JS errors; desktop and 390 px fit.

### 149. OPD Simulator batch 2: watering eye, ptosis, lid lumps, orbit, dry eye, bedside neuro-ophthalmology (owner: "nothing missed", 1 Dec 2026). QUEUED
- Six new CLINSIM modules (js/clinicsim.js, tag 20261201 unchanged: nothing uploaded since) on a shared engine work/c-opdkit.js (case shell with tool rows, findings log, 3-step questions with the answer never first; original face and eye drawing in millimetres). Parts: c-lacrimal.js, c-ptosis.js, c-lidlumps.js, c-orbit.js, c-dryeye.js, c-neurobed.js.
- **Watering eye** (watering-eye-syringing-probing-simulator.html; oculo; O / I,A,V; POTA), 11 cases: CNLDO (probing under anaesthesia: hard stop, rotate 90°, "give" at the valve of Hasner, fluorescein to the nose), PANDO with chronic dacryocystitis, acute dacryocystitis (syringing refused), lacrimal sac tumour (bloody tears, mass above the medial canthal tendon), common canalicular block, punctal stenosis, canaliculitis (granules), medial ectropion, lacrimal pump failure, reflex watering from MGD, partial NLDO (Jones I negative, Jones II positive). Interactive syringing: choose punctum, dilate, vertical 2 mm then pull the lid laterally before going horizontal, hard or soft stop, saline flow animation (throat, same or other punctum, content colour).
- **Ptosis** (ptosis-examination-simulator.html; oculo; O,N), 11 cases: involutional (phenylephrine, Hering), congenital (lid lag on downgaze, brow-held LF), Marcus Gunn, Horner (dim light, apraclonidine reversal, carotid dissection), pupil-involving third nerve palsy, ocular myasthenia (60 s upgaze fatigue, Cogan twitch, ice), CPEO (ECG for Kearns–Sayre), BPES (FOXL2, ovarian insufficiency), TED pseudoptosis, dermatochalasis, plexiform neurofibroma. Close-up with a millimetre ruler; the user enters MRD1 and levator function for each eye and checks them (±1 mm and ±2 mm).
- **Lid lumps and lid position** (eyelid-lumps-lid-position-simulator.html; oculo; O), 11 cases: chalazion, stye, nodular BCC, sebaceous gland carcinoma, xanthelasma, molluscum with follicular conjunctivitis, involutional entropion, trachomatous trichiasis (Arlt line), floppy eyelid (OSA), infantile haemangioma (propranolol), keratoacanthoma. Eversion view, palpation, loupe, laxity, staining, nodes.
- **Proptosis and orbit** (proptosis-orbit-examination-simulator.html; oculo; O,N), 12 cases: active TED (CAS), dysthyroid optic neuropathy, orbital vs preseptal cellulitis, direct CCF, cavernous venous malformation, lacrimal gland pleomorphic adenoma, dermoid, idiopathic orbital inflammation, rhabdomyosarcoma, orbital varix (Valsalva), pseudoproptosis (high myopia). Views: front, from above, Hertel mirror with parallax to remove; user records Hertel readings (±1 mm).
- **Dry eye work-up** (dry-eye-workup-simulator.html; cornea; C), 9 cases: MGD, Sjögren, neurotrophic keratopathy, exposure (post-blepharoplasty lagophthalmos), Demodex, preservative toxicity, conjunctivochalasis, SLK, ocular mucous membrane pemphigoid. TBUT stopwatch (blink, watch for dry spots, stop), Schirmer strip animation and reading, fluorescein and lissamine green patterns, meibomian expression (click the lid), sensation, closure, fornix, upper conjunctiva.
- **Bedside neuro-ophthalmology** (neuro-ophthalmology-bedside-examination-simulator.html; neuro; N), 11 cases: optic neuritis, pituitary (bitemporal), occipital stroke (homonymous, macula spared), NAION, arteritic AION (GCA), ethambutol toxicity (centrocaecal), IIH (enlarged blind spots), Adie pupil (dilute pilocarpine), wet AMD vs optic nerve (photostress, Amsler), LHON, functional tubular field (1 m vs 2 m). Interactive confrontation field (click points; true defect shown after the case), Amsler grid as the patient sees it, original pseudo-isochromatic practice plate (not a test plate).
- OPD hub (batchh.py) rebuilt: new section "3. Lids, tears and orbit", dry eye under slit lamp, bedside neuro under pupils; title and description updated; suggested order updated.
- Links (tools/opd_links2.py, idempotent): pointer notes p#sim-ptr5 on 28 doctor/student pages (lacrimal, ptosis, myasthenia, facial palsy, eyelid tumours, entropion and chalazion simulators, TED, Hertel, orbital cellulitis, orbital fracture, proptosis case, dry eye pages, optic neuritis, NAION/AAION, fields, papilloedema, pupils, MBBS and OSCE oculoplasty pages); Diagnostics Lab tiles; surgery-simulator clinic list; blog home and for-pg-residents notes. Clinic pages skipped.
- Tools: tools/batchi.py (pages). Registered (dashboard 794). Checks: broken links 0, us-spelling 21 (baseline), JSON-LD clean; all 65 new cases played through with no JS errors (and the earlier 55 re-run); desktop and 390 px fit (the readings boxes were made narrower for phones).

### 150. Explore modes (retinoscopy, cover test) and children's eye examination simulator (owner, 1 Dec 2026, after comparing with the AAO retinoscopy simulator). QUEUED
- AAO pages used only as a topic checklist (retinoscopy, basic and complex strabismus simulators, ROP case training); nothing copied. The AAO interactive listing page itself would not load.
- **Retinoscopy (js/retinoscopy-sim.js, now ?v=20261201; backup /home/claude/bak-retsim-20261201.js):** three tabs: "1. Explore" (new, default), "2. Practise: neutralise 36 cases", "3. Test: quick reflex drill". Explore: sliders for the patient's sphere, cylinder and axis plus 7 presets (myope, hyperope, emmetrope, with-the-rule, oblique, keratoconus scissors, dense cataract), trial lenses and working distance; a live coloured label (with: add plus / against: add minus / neutral, near or far from neutral); a far-point diagram for the tested meridian (far point in front, behind or at infinity; between you and the patient = against, beyond = with, at the peephole = neutral). Bigger pupil view (canvas 640×480, wider column); an on-canvas dial to turn the streak by dragging (all modes). Page "How to use" updated (hand edit).
- **Cover test (work/c-cover.js; backup /home/claude/bak-c-cover.js):** "1. Explore" (set tropia or phoria, direction, deviating eye, size, alternating) with a plain-language note explaining each movement; "2. Practise: 9 patients" as before. New simultaneous prism cover test button (prism over the deviating eye as the fixing eye is covered; measures the tropia only). Page text and batche.py updated.
- **Children's eye examination** (childrens-eye-examination-simulator.html; tools/batchj.py; hub paeds; P,R / I,A,V; POTA), new module work/c-paeds.js, 10 cases: retinoblastoma (leukocoria + esotropia), bilateral congenital cataract, primary congenital glaucoma (corneal diameter on a ruler, haze, Haab striae, IOP), anisometropic amblyopia (Brückner asymmetry, fixation preference), strabismic amblyopia (Hirschberg), pseudostrabismus (epicanthus), ROP zone II stage 3 plus (type 1, treat), ROP zone II stage 2 no plus (review), aggressive ROP zone I, Leber congenital amaurosis (nystagmus, oculodigital sign, ERG). Tools: Brückner red reflex view, penlight Hirschberg, covers, original grating cards (0.32–26 cpd, baby looks to the stripes when resolved), cornea close-up with ruler, ROP fundus with zone overlay.
- OPD hub: tile added (section 2 renamed "Pupils, eye movements and children's eyes"); suggested order mentions the Explore mode and children's cases. Links (tools/opd_links3.py): pointer notes p#sim-ptr6 on 8 pages (rop, leukocoria, MBBS paediatric, amblyopia, patching, orthoptics M2, OSCE paediatric strabismus, paediatric cataract IOL); Diagnostics Lab tile; surgery-simulator list; blog home and for-pg-residents notes.
- Registered (dashboard 795). Checks: broken links 0, us-spelling 21, JSON-LD clean; all 10 new cases played through; retinoscopy explore tested (neutralising a −2.00 D myope at 66.7 cm with −0.50 D; dial turns the streak); cover explore and SPCT tested; desktop and 390 px fit; no JS errors.

### 151. Refractive surgery: phakic IOL planner and simulator; LASIK, PRK, SMILE and SILK simulator (owner, 1 Dec 2026: "we use all of them"). QUEUED
- **Shared hands-on step runner** (taskSim in work/m-phakic.js; also used by m-kerato.js): procedure/lens selector, step kinds (decision, buttons with timers, click targets, drags with pause detection), progress list, tips at the end, complications quiz tab.
- **Phakic IOL surgery simulator** (phakic-iol-icl-ipcl-surgery-simulator.html; M.phakic in js/surgsim.js, tag 20261201 unchanged): lens choice ICL EVO/EVO+, IPCL, Eyecryl Phakic (each spherical or toric) and iris-claw Artisan/Verisyse. PC lenses: selection criteria, loading, injection speed (fast injection can flip the lens), orientation-mark check (EVO: leading right/trailing left), tucking each footplate (IPCL six contact points) without touching the optic, toric rotation by dragging to the planned axis (±5°), viscoelastic removal and iridotomy decision (central port/hole), vault grading on a drawn OCT (low/ideal/high with management). Iris-claw: selection (ACD ≥ 3.2 mm US labelling), miosis, 5.2–6.2 mm tunnel, insertion, mid-peripheral enclavation by clicking (too central/peripheral flagged), iridotomy and sutures. Quiz: 6 complications.
- **LASIK, PRK, SMILE and SILK simulator** (lasik-prk-smile-silk-surgery-simulator.html; M.kerato): LASIK microkeratome (confirm suction, one smooth pass – stopping flagged, lift from the side opposite the hinge, ablation with eye-tracker jump to pause, replace flap, striae/gutters), femtosecond LASIK (docking, OBL), PRK (alcohol and brush-off coverage, MMC decision, bandage lens, no anaesthetic drops home), SMILE (suction loss rule, incision, anterior plane first, posterior plane, extraction, completeness check), SILK (biconvex lenticule, post-docking centration/cyclotorsion on ELITA, minimal dissection). Live cross-section with flap/cap, ablation/lenticule, residual bed and PTA (Munnerlyn estimate; CCT 540, −5.00 D, 6.5 mm zone). Quiz: 10 complications (striae, DLK vs pressure-induced interface fluid, buttonhole, free cap, ingrowth, ectasia, haze, suction loss, retained lenticule, why KLEx). Page teaching section: procedure comparison table and tips.
- **Phakic IOL planner** (phakic-iol-planner.html; tools/batchk.py, content work/k1-phakic.html): lens selector with sizes, power ranges, optics, iridotomy needs; checks age, stability, ACD against the lens minimum (ICL 3.0 mm US labelling, 2.8 mm elsewhere; IPCL/Eyecryl about 2.8 mm, check insert; iris-claw 3.2 mm), endothelial count (below 2000 stop; ICL age-related minimums quoted from labelling), angle, mesopic pupil vs optic (>1 mm larger flagged), other disease; corneal-plane refraction by meridian; sizing principles (manufacturer calculators); vault grading tool. Comparison table of the four lenses.
- No new corneal planner: the existing refractive-surgery-calculator.html already covers ablation depth, RSB and PTA for LASIK, PRK and SMILE; it is linked instead (pointer note added).
- Surgery Simulator hub: new "Refractive surgery" section (4 tiles) before Clinic test simulators (hand edit; do not re-run batchf.py, which would overwrite later hub edits). Pointer notes p#sim-ptr7 on refractive-surgery-residents, refractive-surgery-calculator, topography-keratoconus-screening, post-refractive-iol-calculation; blog home and for-pg-residents simulator notes. Clinic pages (lasik-treatment, phakic-iol-icl, lasik-vs-icl) not touched.
- Registered (dashboard 798). Checks: broken links 0, us-spelling 21, JSON-LD clean; every lens and procedure played through by script; desktop and 390 px fit; no JS errors.
- Facts (see below) checked against: EVO/EVO+ FDA SSED and DFU (sizes, powers, optic, marks, port), Visian TICL DFU (ACD 3.0 mm, ECD table), ESCRS report (IPCL 13 sizes 11–14 mm, +15 to −30 D, cyl to 12 D), Eyecryl reports (12.0–13.5 mm, −3 to −23 D, 4.65–5.50 mm optic), Artisan FDA DFU (ACD 3.2 mm, 8.5 mm, 5/6 mm optic), Santhiago PTA 40%, EyeWiki RSB 300 µm, Sachdev SILK study.


### Delivery 1 Dec 2026: sadbhaav-ALL-2026-12-01-FINAL-10.zip
- Replaces FINAL-9 and every earlier zip; contains entries 134–151. Changed files compared with the 24 Nov afternoon upload: 1-pages.zip 997 root files (219 new pages, the rest updated, sitemap.xml, _NEW-PAGES.txt), 2-images.zip 69 loose images, 3-css-js-data.zip 9 files (css/clinic-refresh.css, css/section-themes.css, js/clinicsim.js, js/surgsim.js, js/retinoscopy-sim.js, js/mocktest.js, js/iol-formulas.js, book-carousel/books.json, site-search/search-index.json) with COPY-THESE-FILES.txt; README-FIRST.txt. Built with tools/make_bundle.py into /home/claude/out-final10/.
- Final checks before packing: broken links 0, sitemap 0, all simulator scripts rebuilt from work/ parts; cache tags 20261201 on all 44 pages loading surgsim/clinicsim.
- Owner is uploading FINAL-10 (1 Dec 2026, 16:23) and asked that future zips contain only changes made after it. base/ refreshed to the working copy the same day (previous baseline kept in base_prev/). Next delivery = files changed after FINAL-10.


## After FINAL-10 (baseline = FINAL-10, 1 Dec 2026)

### 152. Kindle Store on Amazon.in closing: notices and automatic switch (owner, 1 Dec 2026). QUEUED
- Facts (Amazon India announcement, 1 Dec 2026): Amazon.in sells Kindle eBooks until 26 Feb 2027; from 27 Feb 2027 customers in India buy only on Amazon.com, paying with an internationally enabled credit/debit card or an Amazon.com gift card (UPI and other local methods not accepted); Kindle Unlimited stops renewing and new memberships close on 27 Jan 2027 and KU and Prime Reading end in India after 26 Feb 2027; bought eBooks stay in libraries. Owner: Indian KU income is small, not a concern.
- Static note (div.kin-note) after the lead on 17 book pages: decoded-series-ophthalmology-exam-books, okat, febo, fico, frcophth, okap-abo (wording has no UK/US spelling differences), optom, ophthtech, eye-nurse decoded pages, mykindlebooks, inotes, which-exam-book-chooser, learn-ophthalmology-differently-books, sherlocks-eye-clinic, ophthalmind, eye-court-ophthal-adalat, ophthal-gita. The "until 26 February 2027" sentence carries data-kin-until and hides itself from 27 Feb 2027. Blog home: Latest Updates note #kindle-india-note (also data-kin-until, hides itself after the date).
- js/amazon-store.js (backup /home/claude/bak-amazon-store-20261201.js), tag ?v=20261123 → 20261201 on 764 pages (and in build_generic.py): for readers whose time zone is India, adds a short note under the first Kindle link in the page body on pages without the static note (before the date: buy on Amazon.in, UPI works, books stay; after: buy on Amazon.com, how to pay). From 27 Feb 2027 00:00 IST, Kindle links (ASIN B0…) on Amazon.in are sent to Amazon.com with the US tag (dhavalb20-20), or hidden where an Amazon.com button sits beside them. Elements with data-kin-until are hidden after the date.
- book-carousel/book-carousel.js (backup /home/claude/bak-book-carousel-20261201.js): bcwKindleUrl() sends India readers' carousel links to Amazon.com after the date. Tag ?v=20261106 → 20261201 on all 994 pages that load it (and in the builders), so the next zip will contain almost every page.
- Tested with time zones India/US/UK and a simulated date of 1 Mar 2027: India now → Amazon.in + note; India after → Amazon.com only (carousel too), "until" text hidden; UK/US unchanged. Checks: broken links 0, us-spelling 21.
- Review in March 2027: remove the static "until" sentences permanently and consider switching books.json and page links to Amazon.com for India.

### 153. Kindle links for countries whose Amazon store has no Kindle shop (queued 1 Dec 2026)
- js/site-extras.js (tag ?v=20261106 → 20261201 on all 995 pages that load it): Amazon.ae, .sa, .sg, .eg, .pl, .se, .com.tr and .com.be do not sell Kindle eBooks. For readers in those countries (UAE, Oman, Saudi Arabia, Singapore, Egypt, Poland, Sweden, Turkey, Belgium), Kindle links (ASIN B0…) now go to Amazon.com with the US tag (dhavalb20-20). Equipment and product search links still go to the local store. Links that end up on Amazon.com without a tag (e.g. Qatar, Kuwait, Bahrain, which already defaulted to .com) now get the US tag too.
- Tested by time zone: Dubai, Riyadh, Singapore, Stockholm → Kindle on .com with US tag, products on local store; Qatar → .com with tag; Berlin → .de unchanged; Kolkata → .in unchanged. No page errors.
- Owner decision (1 Dec 2026): no direct UPI sales and no Indian paperbacks for now (books too long); plans Google Play Books (INR pricing) soon. KDP data Jan–Nov 2026: November was the best month (about $97 in sales), India about half of it from full-price OKAT/Explorer purchases; Indian KU page reads high in volume but low in value. Recheck KDP by marketplace in March–April 2027.

### Delivery 1 Dec 2026 (evening): sadbhaav-ALL-2026-12-01-FINAL-11.zip
- Only changes after FINAL-10 (entries 152–153): 1-pages.zip 995 root pages (no new pages; script tags only, plus the Kindle notes on 17 book pages and the blog home), 3-css-js-data.zip (js/amazon-store.js, js/site-extras.js, book-carousel/book-carousel.js) with COPY-THESE-FILES.txt; no images. Checks before packing at baseline (broken links 0, sitemap 0, us-spelling 21).
- After the owner uploads it, refresh base/ to the working copy.

### 154. IOL vision simulator with eye conditions (owner, 2 Dec 2026, after seeing madhavinetralaya.com/iol-simulator.html). QUEUED
- Their page was used only as an idea (three strips on one road photo, cataract stages and 8 lens types, day/night, far/middle/near); nothing copied. Ours uses no photo: the scene is drawn in code.
- New clinic page iol-vision-simulator.html (tools/build_ivs.py, built from iol-types-guide.html; text in work/ivs-body.html; CSS work/ivs-css.html). New js/iol-vision-sim.js?v=20261202 = work/ivs-scene.js + work/ivs-engine.js (rebuild: cat the two parts).
- Scene: driver's view of an Ahmedabad-style road (shops, auto-rickshaw, car ahead, oncoming traffic, median, street lamps, green gantry sign "Sabarmati / Gandhinagar / Motera Stadium"), dashboard with speedometer, radio/AC screen, mirror, steering wheel, and a phone with a short message (near). Day and night versions; night light sources list for halos.
- Options per strip (3): healthy eye; cataract (early, intermediate, advanced, mature; shown with distance glasses); monofocal, enhanced monofocal, monovision, EDOF non-diffractive, EDOF diffractive, bifocal, trifocal; astigmatism 0.75–3.50 D with axis and a "toric version" tick box. Depth blur per layer, contrast, haze and yellowing, night halos (rings for bifocal/trifocal/diffractive EDOF, starbursts and veil for cataract), directional smear for uncorrected astigmatism. Far/Middle/Near zoom; draggable dividers (keyboard too).
- Eye conditions: diabetic retinopathy without DMO (no change, explained), DMO (central blur and distortion), vitreous haemorrhage (dark red clouds), after PRP (dimmer periphery), early AMD, geographic atrophy (washed patches), wet AMD (dark patch, distortion), early, moderate (arcuate fading, nasal step) and advanced glaucoma (central island; shown as fading, not black). Gaze ring per strip; tap to move.
- Results table per strip (far, middle, near, night, centre and side vision), glasses-likely line, condition text, and advice: "usually not advised" for light-splitting lenses with DMO, bleeding, advanced/wet AMD or moderate/advanced glaucoma; cataract + condition = only the cataract part can be cleared. 7 ready-made examples.
- Page text: how to use, what a lens can and cannot change, lens table, conditions, toric, limits, 5 FAQs (FAQPage JSON-LD), MedicalWebPage + BreadcrumbList; WhatsApp/phone CTA. Reviewed line December 2026.
- Links (tools/ivs_links.py, idempotent): pointer box after the lead on iol-types-guide, cataract-surgery, cataract-surgery-packages, cataract-surgery-faq, diabetic-retinopathy-treatment, glaucoma-treatment, retina-treatment; blog pages questions-before-eye-surgery and eye-health-guides-for-patients labelled "(patient page)"; eyedepartment list item; sitemap and search index.
- Tested: all 198 lens x condition x day/night combinations render without errors; examples, zoom views and dividers checked on desktop and 390 px (no sideways scroll). Checks at baseline (broken links 0, sitemap 0, us-spelling 21); JSON-LD has no duplicate properties.
- Possible next steps: Gujarati/Hindi version; replacing the drawn scene with the owner's own photo of a local road (needs separate far/near photos, or a depth mask).

### 155. Refractive surprise analyser: cataract (IOL) and LASIK/PRK/SMILE (owner, 2 Dec 2026). QUEUED
- 154 follow-up: "Enhanced monofocal" in the IOL vision simulator relabelled "Advanced (enhanced) monofocal lens" (option, description and page table).
- New blog calculator refractive-surprise-analyser-cataract-lasik-prk.html (tools/batchl.py, content work/e1-postop.html with tk-css; uses js/iol-formulas.js; hubs lens and cornea; registered L,C / K,A; PO). Two tabs.
- IOL tab: prediction error for the lens actually implanted (SRK/T, Holladay 1, Hoffer Q, Haigis, SRK II, or the printout prediction), same lens with the other formulas (+ Wang–Koch row for long eyes), back-solved A-constant and the power that would have hit the target, axial length or K error that would explain the miss, pattern causes (wrong lens for errors of 1.5 D or more, previous myopic/hyperopic LASIK, RK, sulcus without power reduction, capsular block, CME, early refraction, K change). Astigmatism by vectors: keratometry + 0.30 D ATR posterior cornea (Koch 2012 average) + SIA − toric at corneal plane (ratio 0.69 default), against the refraction at the corneal plane; verdict "toric indicated" (expected 1.0 D or more; 0.75 borderline) with the toric size that would have been usual; for toric lenses, best fit of rotation (direction and degrees) or toric power scale; double-angle plot. Fixes: exchange power (if SE off by 0.75 D or more), piggyback rule, laser, toric rotation (links to the exchange/piggyback and toric rotation calculators), glasses.
- LASIK/PRK/SMILE tab: attempted vs achieved SE and %, Alpins vectors (TIA, SIA, difference vector, correction index, angle of error), Munnerlyn depth estimate (SMILE + 15 µm), residual bed/stroma and PTA now and after an enhancement. Causes: too early (PRK 3 months, others 1), regression (high correction, small zone, epithelial thickening from post-op pachymetry), ectasia (myopic drift with topography change, rising cylinder or risky tissue numbers: no enhancement), nuclear sclerosis, pseudomyopia, over-minused manifest (cycloplegic), age response, early PRK overshoot, steroids/PISK, interface haze, dry eye, axis error (about 90° = plus/minus transposition), cylinder under/over-correction, decentration. Enhancement advice by procedure (flap lift or PRK on flap; repeat PRK with MMC; PRK on cap or CIRCLE after SMILE) with RSB ≥300 µm and PTA ≤40% checks.
- Six worked examples (hyperopic surprise, rotated toric, no toric; myopic regression, axis error, overcorrection). Rotation maths checked by hand (19° anticlockwise fits the example). Teaching tables of causes for both.
- Links (tools/surprise_links.py, idempotent): notes p#ps-ptr on the exchange/piggyback, toric rotation, second-eye, post-refractive IOL, refractive surgery calculator and refractive-surgery-residents pages; first tile in the IOL group of eye-calculators.html; first item in the IOL calculator's "More IOL tools" strip. Dashboard 799 (sidebar counts updated on 800 pages).
- Checks: broken links 0, us-spelling 21, JSON-LD clean, no JS errors, desktop and 390 px.

### Delivery 2 Dec 2026: sadbhaav-ALL-2026-12-02-FINAL-12.zip
- All changes after FINAL-10 (entries 152–155); replaces FINAL-11. 1-pages.zip: 998 root files (2 new pages: iol-vision-simulator.html, refractive-surprise-analyser-cataract-lasik-prk.html; sitemap; _NEW-PAGES.txt). 3-css-js-data.zip: book-carousel.js, js/amazon-store.js, js/iol-vision-sim.js (new), js/site-extras.js, site-search/search-index.json. No images. After the owner confirms the upload, refresh base/ to the working copy.

### Planned for next week (owner, 2 Dec 2026; from the madhavinetralaya.com review)
- "My Surgery Plan" builder (EN/GU/HI): surgery date and toggles (both eyes, premium lens, GA, diabetes) give a dated plan of drops (weekly taper), bathing, check-ups and second eye; tick off, WhatsApp share, .ics calendar, print; stored only in the browser. Other procedures too (injection, YAG, pterygium, LASIK/ICL). Needs from the owner: his post-cataract drop regimen and taper, check-up days, bathing/hair-wash advice, gap before the second eye, list of procedures.
- On the same page: surgery-day walkthrough and a medicines check (blood thinners, tamsulosin/prostate, diabetes, BP, heart).
- "Our equipment, explained" page: needs the owner's list of machines.
- "Rate your visit" Google review button (link https://g.page/SadbhaavEyeDentalClinic?share is only on 404.html now): owner to decide (NMC review pending).
- Not to copy: AI chat assistant (needs a server; medical-advice risk), "best eye doctor"/city-comparison pages (comparative claims), their cost page (ours is fuller).

### 156. Menu fix on eyedepartment.html (owner, 2 Dec 2026, after uploading FINAL-12)
- ivs_links.py had inserted the IOL Vision Simulator link as a bare <li> after the Eye dropdown, so it showed in the navbar. Removed; the link now sits in the "Explore our eye services" paragraph. Script fixed. Sent as sadbhaav-fix-2026-12-02-eyedepartment.zip. Owner has uploaded FINAL-12, so base/ refreshed to the working copy (baseline = FINAL-12 + this fix).

### 157. IOL Vision Simulator card in the sidebar of all eye clinic pages (owner, 2 Dec 2026)
- tools/ivs_sidebar.py (idempotent): card "See what a new lens changes" with a small original three-strip icon, text and button, placed right after the WhatsApp card at the top of the sidebar on 70 eye pages (53 English, 16 Gujarati, 1 Hindi; Gujarati/Hindi text says the simulator is in English). Dental pages, 404 and the simulator page excluded. Text colours set with !important (the theme forces white headings in .cr-side-card). Gujarati and Hindi card text to be read by a native speaker.
- Sent as sadbhaav-2026-12-02-simulator-sidebar.zip (70 pages). base/ refreshed after packing.

### 158. Softer, more natural night halos in the IOL vision simulator (owner, 2 Dec 2026)
- Halos are drawn on their own layer as soft rings (radial-gradient bands) with a faint blue/orange colour fringe, much lower intensity (trifocal rings 0.13 and 0.085; bifocal 0.18; diffractive EDOF 0.06), then blurred 1.3 px and added with "lighter". Every light keeps a bright core and normal bloom; cataract starbursts fade along their length. js/iol-vision-sim.js?v=20261202b (iol-vision-simulator.html; build_ivs.py updated).
- Owner asked about using a real photo like madhavinetralaya.com: their image cannot be used (copyright). Option for later: owner's own day and night photos from the driver's seat (phone held at eye level, dashboard and a phone in view); I would mark far/middle/near regions by hand. Not started.
- Sent as sadbhaav-2026-12-02-softer-halos.zip (page + js file, loose). base/ refreshed.

## Still open
- **Google Play Books:** owner will bring Google Play editions of both the Indian and international books soon (OKAT etc. would need to leave KDP Select first). When live, add "Google Play" buttons on the book pages for India readers.
- **Next delivery:** only files changed after FINAL-10 (1 Dec 2026), in a new zip when the owner asks.
- Optional ideas offered with the 12 pages: printable leaflets and Gujarati/Hindi versions of the new patient pages; eye bank numbers on eyedonation.html still to be confirmed by the owner.
- **Suggestions given to the owner (23 Nov):** resubmit sitemap and request indexing for the five book pages in Search Console; add website links to the Amazon book descriptions in KDP; optional weekly "case of the week" on the blog home; patient-friendly rewrite of the remaining clinic pages.
- **Allied eye-care DECODED series (owner, 25 Nov 2026):** books for technician, nursing, orthoptics, dispensing, ocularistry, eye banking, imaging, low vision and support roles are being written in a separate project. The owner will hand them over here in a few weeks, after his review, for marketing on the site (book pages, links from the matching study course hubs and career guides, affiliate tags). Add each book only once it is live with its ASIN; no "coming soon" text before then.
- **Practical Eye Care series (8 books):** owner will publish in about a month. Add each only when live with its ASIN; no "coming soon" text before then.
- **FAICO Decoded series:** books ready, not published; owner will do this later. Add each book only once live, with its ASIN.
- **Four books:** owner to correct OphthalMIND 4.25 and 15.1/15.10 in the next Kindle revision.
- **GIC:** Gujarati/Hindi band text translation if wanted; native-speaker check of the GIC sentence on cataractpackages.html.
- **Patient-friendly text, possible next pages:** glaucoma-treatment, retina-treatment, diabetic-retinopathy-treatment, squint-treatment, oculoplasty-treatment, neuro-ophthalmology, dry-eye-treatment.
- Offered, not done: "practicing" → "practising" in the author box on about 499 pages.
- Possible future book suggested: "Ophthalmology for UKMLA and USMLE" for medical students.
- Suggested to the owner: set country-specific Kindle prices in KDP for US, UK and Canada.
- Owner plans Kindle books later (Landmark Trials, OSCE with drawings, Instruments Atlas).
- Owner to click-test the external tool links on eye-calculators.html, the Amazon search links, and the IOL calculator with a few real (anonymised) biometry printouts.
- MVU (item 11): waiting for the owner's topic list. Allied books for nursing and other fields: owner will send in a few weeks (see entry 130 for the sidebar mapping).
- Owner to check the paediatric IOL box wording and the "Our view" text on the femto page.
- Older items from the handover still apply: NMC advertising guideline review, native-speaker checks (Gujarati, French, Portuguese, Swahili), Search Console "Validate fix", Diagnostics Lab corrections, disability calculator check.

## Session 7 Dec 2026 (new baseline: owner's zip sadbhaav-website-2026-12-07-no-images.zip)

### 159. Review fixes (owner, 7 Dec 2026). QUEUED
- refractive-surprise-analyser-cataract-lasik-prk.html: site-extras.js and book-carousel.js tags ?v=20261106 → ?v=20261201 (the only page left on the old tags, so it missed the Kindle switch).
- "practicing" → "practising" on all 499 pages (author box on 497, Dr Dhara Patel's line); "practiced" → "practised" twice on nobelprize.html. Owner chose British spelling on all pages here, US-aimed pages included. us-spelling stays 21.
- Owner: ignore the "Best Ophthalmology Blog" title for now.

### 160. From Autorefraction to Prescription (owner sent the epub, cover and KDP text, ASIN B0HL984HVR, 7 Dec 2026). QUEUED
- Book 1 of the series "Practical Eye Care: From Machine to Decision". Add later volumes only when live with their ASIN.
- New book page from-autorefraction-to-prescription.html (tools/build_arp.py, built from eye-nurse-decoded.html; text in work/arp-body.html, written from the book's contents and description): why this book, 10 chapters, who it is for, free tools on this site (#free-tools), Kindle India note, Book JSON-LD (ASIN, series, en-GB). Audience POTA. Images from the owner's cover (work/arp-cover-source.jpg): images/from-autorefraction-to-prescription-cover.jpg (600×960), -thumb.jpg (200×320), from-autorefraction-to-prescription.jpg (1200×630 share image). books.json entry after OptomDecoded (category Optometrists, featured).
- tools/arp_common.py + arp_pages.py (idempotent): body promo (.arp-promo, after the existing book promo or before the cite box) on 47 refraction, optometry, practitioner and simulator pages (list TARGETS in arp_common.py); sidebar card (.sidebar-arp) first among the book cards on 41 of them (not on the 6 allied A pages, whose sidebar stays OphthTech only); author line and footer book list where Eye Nurse Decoded is listed; mykindlebooks promo (#from-autorefraction-to-prescription), dr-dhaval-patel books row and list, blog home note #arp-note. audience_books.py now re-applies ARP.market so the card survives a re-run.
- Registered (register.py NEW: X,Z / Q,H / POTA; dashboard 800), sitemap (lastmod 2026-12-07), search index, opticslectures index (hub_index_sync).
- Checks: broken links 0, sitemap 0, us-spelling 21, JSON-LD clean, no JS errors on the book page and sample pages at 1280 and 390 px (no sideways scroll).

### 161. Amazon tags written into 9 OptomDecoded links (owner approved, 7 Dec 2026). QUEUED
- nbeo-study-plan-on-a-budget, near-point-accommodation-convergence-npa-npc, uk-optometry-osce-guide: amazon.com/.co.uk/.ca links for B0HSMNPPMD now carry the US, UK and Canada tags in the HTML (amazon-store.js had been adding them only at load). No untagged amazon.in/.com/.co.uk/.ca links left in hrefs.
- _config.yml now also excludes script.sh, readme.txt, prepros-6.config and scss/ (owner approved, 7 Dec 2026): they stay in the repo but are not published.

### 162. Font Awesome kit replaced by self-hosted Font Awesome Free 6.7.2 (owner: kit pageview-limit emails; approved 7 Dec 2026). QUEUED
- New folder fontawesome/ (css/all.min.css, css/v4-shims.min.css, webfonts/*.woff2 and .ttf, LICENSE.txt), from the npm package @fortawesome/fontawesome-free 6.7.2.
- On all 997 pages the kit script (kit.fontawesome.com/8d5cac4b15.js) is replaced by two local stylesheet links (?v=20261207); the extra Font Awesome 4.7 CDN link on iol-a-constant-reference.html removed. v4-shims keeps the old names (fa fa-clock-o, fa-lightbulb-o, fa-pencil-square-o ...).
- Tested: all 93 prefix + icon combinations used on the site render (no missing glyphs, no 404s); no JS errors on sample pages; checks at baseline. Owner can delete the kit in his Font Awesome account after upload.

### 163. OKAP pages: additions after reviewing the AAO OKAP and Board Review Presentations page (owner approved all four, 7 Dec 2026). QUEUED
- AAO page = free topic slide decks by Dr Steven Flynn + a resident-made Anki deck; linked only, nothing copied (AAO terms forbid reproduction).
- tools/okap_aao.py (idempotent, US spelling): "Free outside resources worth using" box (.okap-free: Flynn decks, Anki deck on the Resident Knowledge Exchange, AAO OKAP and Board Exam Resources) on okap-study-plan, abo-written-qualifying-exam-study-plan and okap-mock-test; "Free on this site" column (2–4 own pages per BCSC section) in the OKAP plan's section table; PGY-1 row in "Adjust the plan to your year" (first six months page); Key sources made clickable (AAO OKAP exam page, OKAP and Board Exam Resources, abop.org); okap-mock-test pointer to the study plan (p.okap-ptr).
- Checks: broken links 0, us-spelling 21, no JS errors, 390 px fits.

### 164. Printable consent forms in English, Gujarati and Hindi (owner, 7 Dec 2026, from the DOS consent manual "Consent Forms in Ophthalmic Practice"). QUEUED
- New clinic pages consent-forms.html, consent-forms-gujarati.html, consent-forms-hindi.html (tools/build_consents.py; text in work/consent/en.py, gu.py, hi.py). Templates: chemical-eye-injury-first-aid / screens-gaming-eyes-gujarati / myopia-children-hindi.
- 21 procedures chosen from the DOS list (cataract + IOL, paediatric cataract, YAG, trabeculectomy, LPI, SLT/ALT, intravitreal injection, retinal laser, FFA/ICG, VR surgery, keratoplasty, pterygium, LASIK, PRK, phakic IOL, ptosis, entropion/ectropion, probing, DCR, squint, EUA). The DOS manual was used as a checklist of procedures and risk topics only; all wording is new. Screen-only source line credits DOS; not printed.
- Each page: procedure dropdown (grouped), patient name, age, sex, ID, eye, date (today), doctor (suggests Dr. Dhaval Patel), diagnosis and patient-specific risks; live preview; print button copies the sheet into #cf-print and prints only that (A4, 10 mm margins). URL hash selects a procedure (e.g. consent-forms.html#yag).
- Sheet: clinic header, patient table, about, anaesthesia (by type), what it can and cannot do, risks (2 columns), other options, specific risks, 7-point consent, signature boxes (patient/guardian, witness, doctor declaration).
- Tested: all 63 consents (21 × 3 languages) print on exactly one A4 page with long names and a filled specific-risks box; no JS errors; 390 px fits.
- Linked from patient-leaflets.html (p.cf-ptr); sitemap; search index. Gujarati and Hindi to be checked by a native speaker; owner to review clinical wording before use.
- Practitioner links (owner, 7 Dec 2026): tile "One-page consent forms" on for-practising-ophthalmologists (after ICD codes), desk-reference (after Informed consent) and clinic-print-tools (after the consent form generator); pointer p.cf-ptr after the lead on informed-consent-eye-surgery-practice, eye-surgery-consent-form-generator, starting-private-eye-practice-india, medico-legal-basics-eye-surgeons and (before the cite box) medical-certificates-eye-practice. Labelled "(patient page)". tools/consent_links.py.

### 165. "Practise hands-on" interlinking by audience (owner, 7 Dec 2026: "if I want to practise OCT I have to find where it is"). QUEUED
- tools/practice_links.py (idempotent; tool list T, audience groups GROUPS/SIDE): 
  - Sidebar box .rs-practice ("Practise hands-on", 6–8 links) right after "Start exploring" on all 801 blog pages, chosen by the page's audience: doctors/residents (Diagnostics Lab, OCT, fields, OPD sim, surgery sim, IOL calculator, biometry practice, retinoscopy); optometry (retinoscopy, subjective refraction, focimeter, cover test, OPD, OCT, fields, optometry mocks); allied (retinoscopy, focimeter, applanation, OPD, OCT, biometry, technician mocks); MBBS (direct ophthalmoscopy, RAPD, OPD, spotters, MBBS mocks, OSCE). A page never links to itself.
  - Tile section #practise (.practise-hub) near the top of for-pg-residents, for-practising-ophthalmologists, optometry, allied-eye-care, medical-students and the blog home, grouped by task (read tests, examine, operate, calculate the IOL, test yourself; tailored per audience).
- Checks: broken links 0, us-spelling 21; desktop and 390 px.

### 166. The Eye Doctor's Quick Guides: patient books (owner, 7 Dec 2026). QUEUED
- Book 1 Kids, Screens & Short-Sightedness (ASIN B0HV3KY8SS), Book 2 Cataract Surgery (ASIN B0HV3GP315). tools/build_quickguides.py (idempotent; strips and re-inserts its own blocks, marked `<!--/qg-->` and `sidebar-qg`).
- Owner: promotion only, no page of their own and no footer link. A first version had a series page (eye-doctors-quick-guides.html) and a sitewide "Books for Patients" footer link; both are removed again by the script (page, share images, footer and author-line links, sitemap and search entries).
- Images: images/kids-screens-short-sightedness-{cover,thumb}.jpg, images/cataract-surgery-quick-guide-{cover,thumb}.jpg. Sources in _dev/work/quickguides/.
- Book box (dark .book-promo .qg-promo; GU/HI text says the book is in English; cover and buttons go to Amazon with tags; "More books by Dr Patel" goes to mykindlebooks.html#quick-guides) on 35 patient pages: cataract (cataract-surgery, -faq, -packages, cataractpackages, after-cataract-surgery-care, iol-types-guide, blurred-vision-after-cataract-surgery, iol-vision-simulator, femto-laser-cataract-surgery-worth-it, caring-for-parent-after-eye-surgery[-gujarati/-hindi], eye-drop-timetable, cataractgujarati, cataract-hindi, after-cataract-hindi); children (myopia, atropinemyopia[gujarati], red-light-therapy-myopia-children/-gujarati/-hindi, childrens-first-glasses, child-eye-test-age-guide, pediatric-eye-checkup, screens-children-family-plan, myopia-control-2026, eye-care-for-gamers-esports-digital-eye-strain, myopia-children-hindi, screens-gaming-eyes-gujarati/-hindi, tvwatchgujarati); both books on patient-leaflets, patientzone, eye-health-guides-for-patients. Sidebar card (to Amazon) on the blog-theme ones. amazon-store.js added where missing.
- My Books: series box #quick-guides; books.json: 2 entries at the top of "Patients" (featured); dr-dhaval-patel.html patient book list (with Amazon links).
- Owner fixes the Cataract Surgery KDP disclaimer himself. Gujarati and Hindi box text needs a native-speaker read.
- Checks: broken links 0, us-spelling 21, JSON-LD clean, no JS errors, desktop and 390 px.

### 167. "See your glasses power": patient vision simulator (owner, 7 Dec 2026: "one and only on our site"). QUEUED
- New clinic page glasses-power-vision-simulator.html (tools/build_pvs.py, from the chemical-injury leaflet template; FAQPage JSON-LD) and engine js/power-vision-sim.js?v=20261207c (drawn scenes, no images, no network).
- Inputs: SPH/CYL/AXIS for each eye (left copies right until changed), age, reading distance (33/40/50/65 cm), light (day/dim), reading sample language (English: Tagore, Gitanjali 35; Gujarati: Narsinh Mehta, Vaishnav Jan To; Hindi: Kabir dohas; all public domain). Look with both eyes / right / left. Wearing: none, distance glasses, reading glasses, bifocal/progressive (the last two from age 40, add by age).
- Optics: age-based accommodation (Hofstetter minimum, floor 0.5 D), meridional blur along the cylinder axis (elliptical Gaussian, rotated), blur x1.5 in dim light, binocular = clearer eye. Outputs: blurred road scene and reading page with a drag slider to compare with clear vision, a plain-language explanation (myopia, hypermetropia, astigmatism, presbyopia, anisometropia with amblyopia note for children, natural monovision), approximate Snellen, and an "In focus" bar showing the range of distances that look sharp.
- Linked (p.pvs-ptr) from how-to-read-glasses-prescription, myopia, childrens-first-glasses, night-blur-sudden-glasses-number-change, child-eye-test-age-guide, presbyopia-eye-drops, lasik-treatment, iol-vision-simulator, patient-leaflets, eye-health-guides-for-patients, screens-children-family-plan; card on patientzone; sitemap + search.
- Checks: broken links 0, us-spelling 21, no JS errors, desktop and 390 px.

### 168. Goldmann three-mirror lens simulator (owner, 7 Dec 2026: "Goldmann 3 mirror test tool in OPD exam tools"). QUEUED
- New module CLINSIM.threemirror (_dev/work/c-threemirror.js), assembled into js/clinicsim.js by the new tools/build_clinicsim.py (same output as build_sims.py for the older modules; the new page loads clinicsim.js?v=20261207, other pages unchanged).
- New page three-mirror-goldmann-lens-simulator.html (tools/build_threemirror.py, from the 90D/20D fundus simulator page; POTA; registered in the dashboard via bk/register.py, so the sidebar page counts moved to 801).
- Simulator: a right eye drawn as an upright map with ora, pars plana, vortex ampullae, long ciliary nerves and the angle (iris to cornea). Rotate the lens (drag, slider, arrows); the central lens (upright posterior pole) and the 73°, 67° and 59° mirrors each show the opposite side, flipped along the mirror's line; a map shows what each mirror covers. 10 cases with a find-it task and MCQs: horseshoe tear, lattice, dialysis + angle recession, pars planitis snowbank, PDR NVE/PRP planning, NVA after CRVO, retinoschisis, RRD with Lincoff, angle foreign body, PAS. Plus an 8-question "Mirror rules" drill. Page: key points, lens table, technique, mistakes, flip cards, sources.
- Links: pointer p.tm-ptr on fundus 90D/20D simulator, gonioscopy-grading(-practice), indirect-ophthalmoscopy-scleral-depression, ophthalmic-examination-lenses, slitlamplaserlens, slit-lamp-examination-technique, opd-simulator; tile on diagnostics-lab; list item on surgery-simulator; "tml" in practice_links.py (Examine groups on the doctor and optometry hubs); sitemap + search.
- Checks: broken links 0, us-spelling 21, JSON-LD clean, no JS errors, desktop and 390 px; all 11 finds reachable.

### 169. Retinal laser simulator expanded to 7 cases (owner, 7 Dec 2026: "PRP and retinal laser barrage practice tool pages"). QUEUED
- The PRP and barrage simulator already existed (retinal-laser-prp-barrage-simulator.html, SURGSIM.prp, 3 cases). Same URL, now retitled "Retinal Laser Simulator: PRP, Barrage, Demarcation and Focal Macular Laser Practice".
- _dev/work/m-laser.js M.prp: 4 new cases. Sectoral PRP for an ischaemic superotemporal BRVO with NVE (flame haemorrhages, cotton wool spots, dilated vein; penalises crossing the raphe or going nasal). PRP fill-in (old pigmented scars inferiorly; penalises re-treating scars). Demarcation laser round a shallow localised detachment reaching the ora (line on attached retina, 20 sectors round the back and sides; burns on detached retina fail). Focal macular laser for centre-sparing CSMO (macular view, 12 leaking microaneurysms in an exudate ring and one inside 500 µm that must be left; 50/100/200 µm; hot above 1.15 x ideal).
- New tools/build_surgsim.py assembles js/surgsim.js from _dev/work (verified byte-identical to the previous build before the change). surgsim.js?v=20261207 on all 28 pages that load it.
- tools/build_retlaser.py (idempotent): page title, meta, key points, how to use, what it teaches, mistakes, flip cards, 3 more key sources (BVOS 1986, ETDRS report 1, DRCR.net 2007), dateModified and sitemap lastmod 2026-12-07; title in retina hub index, search index and batchf.py; surgery-simulator tile text; pointer p.rl-ptr on 11 pages (lasers, lasers-in-ophthalmology-made-easy, lasercomplications, retinal-vein-occlusion, landmark-trials-retinal-vein-occlusion, dme-oct-biomarkers, retinal-detachment-surgery-guide, practical-exam-case-retinal-detachment, slitlamplaserlens, three-mirror simulator, YAG/LPI/SLT simulator).
- Checks: broken links 0, JSON-LD clean, no JS errors, desktop and 390 px; good and bad plays of each new case graded as expected. us-spelling 23 (was 21): the 2 new hits are the original US spellings inside the cited paper titles.
- Owner: clinical review of the new case thresholds and wording.

### 170. Seven new procedure practice tools (owner, 7 Dec 2026: "if you can build all, go for all"). QUEUED
- New SURGSIM modules in _dev/work: m-pq.js (shared case engine: question stages plus hands-on canvas stages, answer order shuffled per case, retry per step), m-block.js, m-rop.js, m-cfb.js, m-endo.js, m-cyclo.js, m-ahmed.js, m-rgp.js; added to tools/build_surgsim.py; js/surgsim.js?v=20261207.
- New pages (tools/build_procsims.py, idempotent, built from the retinal laser simulator page; key points, how to use, technique, mistakes, flip cards, key sources, related posts, audience line, hub breadcrumb):
  - ocular-anaesthesia-block-simulator.html (PO, Lens & Cataract): front view entry site + side view of the orbit (globe, cone, optic nerve); needle type, first pass, upward angle, depth, volume; perforation, optic nerve, apex, intraconal vs extraconal, sub-Tenon's arc. 5 cases incl. AL 29.5 staphyloma, warfarin, retrobulbar with brainstem anaesthesia question.
  - rop-laser-treatment-simulator.html (PO, Paediatric): ETROP type 1/2 decisions; drag-to-laser on a fundus map; coverage of avascular retina (skip areas), ridge and posterior burns, power. 4 cases incl. A-ROP (anti-VEGF).
  - corneal-foreign-body-removal-simulator.html (POT, Ocular Trauma): instrument, needle angle and bevel; burr rust ring (healthy cornea touched counted; central case accepts a remnant); Seidel-positive and subtarsal cases.
  - endophthalmitis-tap-and-inject-simulator.html (PO, Retina): EVS decisions; vancomycin 1 mg/0.1 ml and ceftazidime 2 mg/0.1 ml dilution steps; tap site 3.5/4 mm, quadrant, needle, volume; bleb case.
  - cyclodiode-laser-simulator.html (PO, Glaucoma): G-probe applications around the limbus, power/duration, pops (reduce 250 mW), extent, 3/9 o'clock sparing; 3 cases.
  - ahmed-valve-glaucoma-drainage-device-simulator.html (PO, Glaucoma): plate quadrant and distance between the recti; priming; tube entry, angle, length and bevel on an angle cross-section; sulcus tube after PK.
  - rgp-contact-lens-fitting-simulator.html (POT, Cornea): live fluorescein pattern from the BOZR (sag model with edge lift); spherical, with-the-rule and keratoconus cases; tear lens power.
- Registered in the dashboard (bk/register.py; sidebar counts now 808), search index, sitemap (lastmod 2026-12-07); hub indexes synced with hub_index_sync.py (this also added the three-mirror simulator to the retina and glaucoma hub indexes).
- Surgery-simulator tiles (cataract, retina and lasers, cornea/glaucoma sections). Pointers (p.pq-ptr-<module>) on 29 pages, e.g. ocular-anaesthesia, rop, endophthalmitis-guide, ophthalmic-emergencies, glaucoma-drug-delivery-migs, contact-lens-calculator, keratoconus.
- Checks: broken links 0, JSON-LD clean, no JS errors, desktop and 390 px; every hands-on stage driven with good and bad attempts in Playwright. us-spelling 24: the new hit is "anesthesia" inside the cited Stevens 1992 paper title.
- Owner: clinical review of the thresholds, doses and wording (blocks, ROP, endophthalmitis doses especially).

### 171. One page for all simulators, linked from every sidebar (owner, 7 Dec 2026: "simulators in side bar which leads to simulator page ... from vision to final treatments"). QUEUED
- New page eye-simulators.html (tools/build_simhub.py, idempotent, from the surgery-simulator page; POTA; General & Miscellaneous breadcrumb): all 73 simulators and practice tools in clinical order: see what the patient sees, refraction and contact lenses, examination, investigations, IOL choice, lasers and injections, clinic procedures and emergencies, then surgery by subspecialty; "More ways to practise" links. The script asserts that every *simulator*.html page is listed, so a future simulator cannot be missed.
- Sidebar: an "All simulators" tile (first, full width) in "Start exploring" on every blog page (810 pages).
- surgery-simulator.html: key point now says 37 simulators; a note links to the new page.
- Registered in the dashboard (809 pages), search index, sitemap (priority 0.9). Search index: removed " | RPC Rounds" / " | Sadbhaav ..." suffixes from 97 titles so results read cleanly.
- Checks: broken links 0, JSON-LD clean, no JS errors, desktop and 390 px.
- Follow-up (owner: "that hub also includes simulators for students and doctors"): eye-simulators.html now opens with a line saying who each part is for, and a "Most used by learners" section of 12 tiles (visual fields, OCT, rhexis, phaco fluidics, nucleus, YAG/LPI/SLT, retinal laser, slit lamp, retinoscopy, 90D/20D, biometry, intravitreal injection) before the full list. The patient section is labelled "(for patients)".

## 172. Practical Eye Care books 2 to 5 placed by content (Amazon only)
- From Printout to Diagnosis (B0HMRSBGJV, OCT), From Biometry to the Right IOL (B0GX33VX5M), From Grey Scale to Decision (B0HQYYPLZY, visual fields), From Corneal Map to Decision (B0HSP6FG1P, topography). Placement chosen from each epub's chapter list.
- Book box (cover, blurb, 5 Amazon stores, "The whole series") on 54 matching practitioner pages and tools; sidebar card on blog-theme ones. Series box on My Books (#practical-eye-care), Diagnostics lab, and Simulators hub. Author page list, book carousel (books.json, Optometrists, featured).
- No separate pages or footer links. Covers: images/<slug>-cover.jpg and -thumb.jpg.
- Script: _dev/tools/build_pec.py (idempotent). Checks at baseline.

## 173. "−" and "+" step buttons on every simulator slider
- Owner: on the Goldmann tonometer dial "placing + and - on either end of bar so that user can precisely do +/- thing", and the same on every similar bar.
- New shared js/range-steps.js: wraps every input type=range with a − button before and a + button after. One tap moves one step of the slider's own step size (Goldmann dial 0.5 mmHg, PRP power 10 mW, YAG energy 0.1 mJ, retinoscopy lenses 0.25 D/0.25 D, etc.). Hold repeats; Enter/Space work on the focused button; the slider keeps its arrow keys. Fires input/change so each simulator updates. Buttons grey out at min/max. Picks up sliders created later (new steps, new cases).
- Skipped: the three-mirror lens rotation slider (it already has ⟲/⟳ step buttons) and the drag-to-compare splitters in the glasses power simulator. Opt out with class no-steps or data-steps="off".
- Loaded on the 53 pages that run clinicsim, surgsim or the retinoscopy simulator: _dev/tools/add_range_steps.py (idempotent; re-run after adding a simulator page).
- Tested: Goldmann dial by click, hold and keyboard; all 53 pages at 1280 and 390 px, no JS errors, no sideways scroll.

## 174. Cashless Help Desk for eye hospitals (insurer and TPA forms, emails, helplines)
- Owner: one page with all cashless pre-auth and claim forms, each company's cashless email, plus other needs; company list = his GIC account list (names only; no representatives, personal emails or onboarding status published).
- New page cashless-help-desk-insurance-forms-india.html (for practising ophthalmologists and allied/insurance desk): 43 companies (32 insurers incl. 4 public sector, 11 TPAs), current names, duplicates merged (Bajaj Allianz→Bajaj General, Future Generali→Generali Central, Reliance→IndusInd General, Hizuno→Zuno, Safeway→Health Assist, PHS=Paramount).
- Each card: pre-auth and claim form PDFs and/or official forms page, published cashless/claims email with Copy, helpline (tel links), and the official source of the contact. Contacts found for 35 of 43; others say so. Search plus Insurers/TPAs filter.
- Cashless email builder (client-side only, nothing stored or sent): fills To with the company's address, makes subject and body, ticks documents; copy buttons and mailto.
- IRDAI standard forms, 1-hour/3-hour rules (Master Circular 29 May 2024), cataract/eye checklist and deductions.
- 9 rows lack an official PDF: they point to the IRDAI standard form until the owner adds images/cashless/<key>-preauth.pdf / -claim.pdf (list: _dev/work/cashless/pdfs-to-add.txt); re-run _dev/tools/build_cashless.py.
- Data: _dev/work/cashless/links.txt and contacts.txt. Linked from cashless-facilities.html (doctors' note), starting-private-eye-practice-india.html, for-practising-ophthalmologists.html and allied-eye-care.html tiles; registered (dashboard, search, sitemap).
- Checks clean; tested search, filter, builder and copy at 1280 and 390 px.

## 175. Cashless forms hosted on the site (images/cashless/)
- Owner: host all cashless forms locally with a link to the latest copy at the source; supply the PDFs in an images folder.
- Cloud egress blocks insurer/TPA/KR hosts, so the 71-form download ran on the owner's Mac (Remote Control): 69 downloaded to ~/Downloads/sadbhaav-cashless/images/cashless/ (+ images-cashless.zip, report.txt). Official source first, KR copy as fallback.
- Not obtained: irdai-standard-preauth.pdf (irdai.gov.in SSL failure), indusind-claim-b.pdf (official link gone, no copy).
- Downloaded but NOT linked (wrong form): zk-preauth.pdf (FHPL form), star-claim.pdf (records consent letter, not claim form), volo-claim.pdf (page from a policy wording). Several others are the plain IRDAI standard form (acko, fhpl, medsave, ericson, volo preauth; digit and oriental claim): kept, as insurers accept the standard form.
- Page: 66 forms now download the local copy (download attribute) with a small "latest" link to the official source where one exists (38). List in _dev/work/cashless/hosted.txt; re-run _dev/tools/build_cashless.py after changes.

## 176. Cashless Help Desk: "Hard copy" field on every card
- Owner: some companies want couriered hard copies, others accept soft copies; add Yes/No and courier address.
- Each card now has a Hard copy line: "Soft copy accepted" (Care, Aditya Birla, Go Digit, SBI General), "Originals asked" (HDFC ERGO, Zurich Kotak), or "Not confirmed" for the other 37 where the official site does not say. Addresses shown only where an official page gives one, flagged "confirm before posting" (SBI health office, HDFC address on claim form). Source linked per line.
- Data: _dev/work/cashless/hardcopy.txt (key|no/originals|detail|address|source); add rows as the owner confirms with companies, then re-run build_cashless.py.

## 177. Cashless Help Desk: six more tools (owner: "all of them")
- Section menu (sticky chips) to jump between parts.
- Discharge and enhancement email builder (mode toggle; approved/final/revised amounts; enhancement reasons; documents; To filled from the company's published email; mailto; nothing stored).
- Replies to 8 common insurer queries (premium/toric IOL, OCT before anti-VEGF, day care without 24 h, VA justification, biometry, PED duration, second eye, deductions), each with Copy.
- Package rates: indicative, explains hospital agreements/policy sub-limits/co-pay; CGHS table from the older schedule (Jaipur list, 1 Feb 2024) clearly marked superseded on 13 Oct 2025 with the revision rules (OM 3 Oct 2025: X-city semi-private base, Y −10%, Z −20%, non-NABH −15%); PM-JAY note (41 ophthalmology packages, pre-auth mandatory, IOL barcode).
- Day care definition (IRDAI standard), proportionate deduction exceptions, co-pay, sub-limits, waiting periods, non-payable items, documents collected from hospital (master circular 2024).
- Grievance path: written reasons → insurer GRO → Bima Bharosa → Insurance Ombudsman (30 days no reply, within 1 year, up to Rs 50 lakh, free; cioins.co.in) → consumer commission.
- Printable one-page claim file cover sheet (fields + 18-item checklist; prints only the sheet, tested to 1 A4 page).
- Logic in _dev/tools/cashless_extra.py, imported by build_cashless.py. Checks clean; 1280/390 no overflow, no JS errors.
- To verify with official CGHS site when reachable: current (Oct 2025) eye procedure rates.

## 178. Cashless Help Desk: "A lighter note: dating or marriage?"
- Owner idea: reimbursement is like dating, cashless like marriage with the insurer; light-hearted, professional, not insulting practitioners or insurers.
- New section #lighter (and menu chip): 8-row comparison table, 6 "tips for a happy marriage" coping tips, closing line of respect for all parties. In _dev/tools/cashless_extra.py (lighter()). Checks clean; 1280/390 fine.

## 179. Cashless PDFs added to images/cashless (2026-12-08)
- 66 verified PDFs (all of hosted.txt) copied into images/cashless/, so the page's local download links resolve.
- Excluded wrong downloads: zk-preauth (FHPL form), star-claim (consent letter), volo-claim (policy page).
- Ready-to-copy set + zip for the owner: project files sadbhaav/cashless-pdfs/images/cashless and images-cashless.zip.

## 180. Thirteen binocular vision, refraction and clinic-test simulators (2026-12-08)
- Built only for topics that had an article but no hands-on tool (audit: retinoscopy, focimeter, cover test, Hess, motility, Prentice calculator etc. already existed, not duplicated).
- New pages: maddox-rod-maddox-wing-simulator, worth-four-dot-bagolini-simulator, stereopsis-test-simulator-titmus-tno-lang, synoptophore-simulator, parks-three-step-test-simulator, duochrome-test-simulator, jackson-cross-cylinder-simulator, subjective-refraction-binocular-balance-simulator, prism-simulator-prescribing-decentration (links to refraction-calculators.html#prism for Prentice), npa-npc-accommodation-simulator, fusional-reserves-prism-bar-simulator, contrast-sensitivity-test-simulator, visual-acuity-chart-logmar-scoring-simulator.
- Shared script js/bvsim.js (BVSIM), assembled from _dev/work/bv-*.js by _dev/tools/build_bvsims.py (idempotent; also does sitemap, search index, dashboard entries, hub tiles and counts, and one "Practise it" box per related article on 26 articles).
- eye-simulators.html: new "Binocular vision and orthoptic tests" section; refraction and exam groups extended; count 73 -> 86. build_simhub.py updated to match (dry-checked, not run).
- NOT done: sidebar "All simulators: 73 hands-on tools" tile on ~824 blog pages still says 73 (running build_simhub.py would bump it sitewide). Sidebar dashboard counts not bumped (register.py not run).
- Checks: check.py broken links 0, sitemap-missing 0, no findings on new pages; JSON-LD no duplicate keys; Playwright 1280/390 no JS errors, no sideways scroll.

## 181. Site-wide counts brought up to date (2026-12-09)
- Owner asked to update all page/tool/mock counts on every page.
- Sidebar counts on 824 pages (register.py count pass only): dashboard 823 pages; subjects N 49, P 67, X 99; use tags Viva 423, Calculators 133.
- "All simulators" sidebar tile 73 -> 86 on every page, and surgery-simulator count, via build_simhub.py. WARNING: build_simhub.py rebuilds eye-simulators.html from its template and drops the book promo and analogy box; the earlier hub was restored. Restore eye-simulators.html after any future run.
- Topic hubs via hub_index_sync.py: neurophthalmology +2 (49), pediatricophthalmology +7 (66), opticslectures +9 (98).
- Text claims: about-rpc-rounds (800+ guides, more than 800 pages, more than 60 mock tests; 63 mock pages exist), dr-dhaval-patel and ophthalmology (more than 800 pages), for-pg-residents (Surgery Simulator 37 simulators).
- Checks: check.py broken links 0, sitemap 0; spot-check of hubs and about page in browser: no JS errors, no overflow at 1280/390.

## 182. Elfsight widgets removed; static Google rating badge (2026-12-09)
- Owner: Elfsight free plan hit its view limit; remove all Elfsight widgets and show a 4.9 star rating badge instead (also loads faster).
- index.html: Elfsight Google reviews widget replaced by a static badge (4.9, five stars, "from 536+ Google reviews", links to https://g.page/SadbhaavEyeDentalClinic?share in a new tab). The three hand-written review cards below it stay.
- testimonials.html: six Elfsight widgets removed (Google reviews, Facebook, Instagram, X/Twitter, Pinterest, YouTube feeds). Replaced by the same badge plus plain icon links to the five social profiles.
- contactus.html: commented-out Elfsight widget deleted.
- Badge CSS is a small inline <style> block in the head of index.html and testimonials.html (classes g-rating-badge, social-follow), using the clinic-refresh colour variables; clinic-refresh.css untouched, so no ?v= bumps. No external scripts. No page loads apps.elfsight.com any more.
- If the rating or review count changes, edit the badge on both pages and the "4.9 on Google / 536+" trust bars.
- Checks: check.py same as before (broken links 0, sitemap-missing 0); JSON-LD no duplicate keys; Playwright 1280/390 no JS errors, no Elfsight requests.

## 183. ShareThis removed, Google Fonts self-hosted, in-text links underlined site-wide (2026-12-09)
- ShareThis script (platform-api.sharethis.com) removed from all 1,025 pages that loaded it. The 837 share boxes are now plain share links (`.share-links`): Facebook, X, LinkedIn, Copy link, plus the phone share sheet (`js/share-links.js`, no external calls). Clinic pages (32) also get a WhatsApp share link; blog pages do not, keeping the "no WhatsApp on blog pages" rule (on phones, their Share button opens the share sheet, which includes WhatsApp).
- Google Fonts (fonts.googleapis.com / fonts.gstatic.com) replaced on 1,025 pages by `fonts/fonts.css?v=20261209` with woff2 files in `fonts/google/` (Roboto 300/400/500/700 latin + latin-ext; Poppins 500/600/700 latin, latin-ext, devanagari; SIL OFL, `fonts/google/OFL.txt`).
- Owner reported links shown as plain text (e.g. the "New book on refraction" and "Eye Nurse Decoded" notes on the blog home). Browser audit of all 1,042 pages found about 2,300 in-text links without underline (blog .dr-note promo notes had the same colour as the text; most clinic-page paragraph links were never underlined). One rule at the end of css/section-themes.css now underlines classless links inside p, li, td, .dr-note, .faq-answer (skips nav, header strip, footer, sidebars, chips, card grids, buttons). Re-audit: 0 left in page text. section-themes.css now ?v=20261209 on every page.
- New `_dev/tools/selfhost_heads.py` applies all of this and is safe to repeat: run it after any build. check.py now flags any page with Google Fonts or ShareThis.
- Left as is: Google Analytics / Tag Manager and the Google Map on the contact page.

## 184. IOL and ICL loading and delivery simulators (2026-12-09)
- Owner asked for an IOL loading/delivery and an ICL loading/delivery tool. Audit first: iol-injectors-cartridges-guide.html already had a written "How to load a manual cartridge" section and problems table; iol-insertion-orientation-simulator starts with the lens already loaded; phakic-iol-icl-ipcl-surgery-simulator has one loading question and an upside-down check. No hands-on loading tool existed, so two simulator pages were built, each with the practical guide written into the same page (no separate guide page, nothing repeated from the injectors guide, which is linked).
- New pages: iol-loading-delivery-simulator.html (4 cases: single-piece manual cartridge, three-piece for the sulcus, +30 D, preloaded injector; 13 or 8 scored steps; hidden traps: caught haptic, plunger override, faulty preloaded window; "Fix the problem" tab with 8 problems) and icl-loading-delivery-simulator.html (spherical and toric; 13–14 scored steps; traps: twisted load, air bubbles, foam tip override, flip; 7 problems). ICL steps follow the STAAR MICROSTAAR directions for use (BSS + ~0.3 ml methylcellulose OVD, soaked foam tip, marks leading right/trailing left, centre marks at 12 o'clock, 1–2 minutes folded).
- Shared script js/loadsim.js (LDSIM, ?v=20261209), assembled from _dev/work/ld-*.js by _dev/tools/build_loadsims.py (idempotent): pages, sitemap, search index, dashboard entries, hub tiles (IOL tile before "IOL insertion" in Surgery: cataract; ICL tile after "Phakic IOL" in Surgery: cornea and refractive), "Practise it" boxes (class ld-ptr) on 11 blog pages, and the sitewide counts.
- Counts: hub 86 -> 88 tools; sidebar "All simulators: 88 hands-on tools" and "Filter all 825 pages" on every page; subject L 82, C 79; use tags S 153, A 135; surgery-simulator "all 88 eye simulators"; hub_index_sync: lens.html +2, cornea.html +1. About pages say "800+"/"more than 800": still true, unchanged. Surgery Simulator page count (37) unchanged: the new pages are not on that page's grid.
- Not linked from iol-types-guide.html or lasik-vs-icl.html: both are clinic (patient) pages, and doctors' tools stay off clinic pages.
- Checks: check.py same as before (broken links 0, sitemap-missing 0; blog-clinic-email +2 = the two new blog pages, like every blog page); JSON-LD no duplicate keys; Playwright 1280/390: every case played to the end, no JS errors, no sideways scroll.

## 185. Eleven hands-on skill simulators (2026-12-09)
- New pages, each a guide plus a scored step-by-step simulator with a "Fix the problem" tab: scrubbing-gowning-gloving-draping-simulator.html, phaco-machine-microscope-setup-simulator.html, ctr-malyugin-ring-iris-hooks-simulator.html, glued-iol-yamane-scleral-fixation-simulator.html, intracameral-antibiotic-mmc-dilution-simulator.html, punctal-plug-bandage-contact-lens-simulator.html, corneal-scraping-culture-simulator.html, keratometry-a-scan-technique-simulator.html, schiotz-rebound-tonometry-simulator.html, spectacle-measurements-pd-fitting-height-simulator.html, corneal-cross-linking-steps-simulator.html.
- Shared script js/skillsim.js (SKSIM, ?v=20261209), assembled from _dev/work/sk-core.js, sk-a.js, sk-b.js, sk-c.js, sk-tail.js by _dev/tools/build_skillsims.py, with page text in _dev/work/sk-pages.json. The builder adds the pages, sitemap, search index, dashboard entries, hub tiles, "Practise it" boxes (class sk-ptr) on 47 blog pages and the sitewide counts. Clinic pages get no boxes.
- Counts: hub 88 -> 99 tools; "Filter all 836 pages"; "All simulators: 99 hands-on tools"; surgery-simulator "all 99 eye simulators". The about pages' "800+" is still true.
- Checks: check.py broken links 0, sitemap-missing 0, other counts unchanged (blog-clinic-email +11 = the new blog pages); JSON-LD has no duplicate keys; Playwright at 1280 and 390 played every case to the end with no JS errors and no sideways scroll.

## 186. Book box stretched for readers in India (2026-12-09)
- Cause: js/amazon-store.js adds the India Kindle notice after the first Amazon link. On pages with a book-promo box that link was a cover image, so the notice was inserted inside the flex box as a third column, squeezing the text into a narrow strip and making the box very tall. Only visitors on India time saw it.
- Fix: cover links are skipped; the notice goes after a whole list, never inside it; and it is never inserted into a flex or grid row (it climbs out to the nearest normal block). amazon-store.js ?v=20261201 -> ?v=20261209 on 835 pages.
- Checked in India time on all 835 pages that load the script: no page puts the notice in a flex/grid row or inside a list; no JS errors; eye-simulators book box looks right at 1280 and 390.

## 187. International book sales: free samples, book data, page for readers abroad (2026-12-09)
- Owner asked how to raise sales outside India; chose A to C from the recommendations (paperbacks on hold; Kindle only).
- A. js/amazon-store.js: "Read a free sample" button (Amazon Kindle Instant Preview, https://read.amazon.com/kp/embed?asin=...&preview=newtab&linkCode=kpe&tag=dhavalb20-20; read.amazon.in with the India tag for India-time readers until 26 Feb 2027) added once to each row of .bp-btn/.ov-btn/.book-card-btn buttons for one Kindle ASIN, including the JS-built cards on mykindlebooks.html. storeOf() now ignores read.* hosts. ?v=20261209 -> 20261209b on 835 pages. Could not open read.amazon.* from the cloud: owner to click-test one sample button.
- B. Book JSON-LD on 13 pages (12 existing + 3 new OKAT Decoded volumes on okat-decoded.html): url = the book's page here; sameAs = Amazon US, UK, Canada, Australia, India. No price/offers (owner to supply per-store prices if wanted). Script: _dev/tools/book_ld.py.
- C. New page ophthalmology-books-outside-india.html: which-store table, books by region (UK FRCOphth; US/Canada OKAP-ABO, OptomDecoded, OphthTech, Eye Nurse; Europe FEBO; international FICO; ANZ), reasoning books, Practical Eye Care series, buying FAQ. Generator: _dev/tools/make_intl_books.py. Added to sitemap.xml and site-search; not added to the dashboard (a books page, so sitewide counts unchanged). Linked from mykindlebooks, decoded-series, which-exam-book-chooser, international-students, international-ophthalmology-exams and ophthalmology-exams-abroad.
- Checks: check.py same as before apart from the new page (broken links 0, sitemap-missing 0); JSON-LD no duplicate keys; Playwright in London, New York, Kolkata and Dubai time at 1280 and 390 px: no JS errors, no sideways scroll, store reordering and sample buttons correct.

## 188. Google Search Console follow-up: titles, LRI calculator, book boxes, iNotes preview (2026-12-09)
- Owner shared the Search Console export (3 months to 9 Dec 2026) and a GA4 snapshot; chose A, B, C and D from the findings. Built on top of entry 187 (international books); apply that update first.
- A. New <title>, meta/og/twitter descriptions, share titles and search-index entries on 19 pages with many impressions but low CTR (vision-acuity-explained, visualimpairment, disability-certificate-eyes, five Gujarati patient pages, retinallayers, gradings, chemicalinjury, eyeinjection, vision-standards-driving-jobs-india, retinoscopy-tips, gonioscopy-grading, irisnodules, iolcalculators, pathognomonic, lricalculator). The two 6/60 pages were competing for the same searches: vision-acuity-explained is now the patient page (meaning + glasses power), visualimpairment the doctors' page (new H1 "Visual Impairment Categories: 6/60, 3/60 and Legal Blindness (RPwD 2016, WHO, US)"); each has a one-line note pointing to the other (p.ctr-pair).
- B. lricalculator.html: working LRI calculator (NAPA nomogram, Nichamin, CRST Feb 2010 reprint): age, cylinder, steep axis, pachymetry, incision diameter -> paired arc length, arc positions, clock hours, mm, 90% blade depth, SVG drawing. The published WTR 0.75 D / 71-80 cell is blank and the tool says so. Widget source _dev/work/ctr/lri_widget.html.
- C. Full book box (5 stores, free-sample button from amazon-store.js, link to ophthalmology-books-outside-india.html) replaces the small rpc-cta note on 11 resident pages that Google shows abroad (same book as before), plus new boxes on fundusdrawing (iNotes Retina) and lricalculator (From Corneal Map to Decision). Marked data-src="ctr2612".
- D. inotes.html: clicking any old iNotes (2013) or iNotes 2020 PDF first shows the matching iNotes 2027 volume (cover, 5 stores, free sample) with "Download the old PDF" underneath; old PDFs kept, nothing redirected. Source _dev/work/ctr/inotes_gate.html. Readers who land on a PDF straight from Google still skip this (a cover page inside the PDFs would need the PDF files).
- D. Diagrams (owner supplied the files): images/fundus-drawing-colour-coding-chart.jpg and images/corneal-drawing-colour-code-chart.jpg are the owner's charts with a small "sadbhaavclinic.com" label added; used on fundusdrawing.html, cornealdrawing.html (img, og:image, JSON-LD) and the downloads.html tiles. Clear alt text on all three.
- D. images/layers-of-retina-diagram.jpg is a NEW ORIGINAL drawing (source _dev/work/ctr/layers-of-retina-diagram.svg, generator _dev/tools/draw_retina_layers.py, rendered at 1600 px): 10 layers in order with the mnemonic "In New Generation It Is Only Over Eating Rice Pudding", blood supply brackets, where each haemorrhage/exudate lies, and three tips (light in/signal out, nuclear vs plexiform, OCT bright vs dark). It replaces the old textbook figure (Berne and Levy Physiology, Mosby/Elsevier) on retinallayers.html (also og/twitter/JSON-LD image) and the basicsciences/exclusive tiles. Old files (retinallayers.jpeg, fundusdrawing.jpg, Corneal_Drawing_Chart.jpg) were left in images/ and are no longer linked from any page except image-check.html; the owner may delete retinallayers.jpeg.
- Script: _dev/tools/apply_search_ctr.py (idempotent; safe to re-run after other builds).
- Checks: check.py identical to before (broken links 0, sitemap-missing 0); JSON-LD no duplicate keys; Playwright at 1280 and 390 px in Kolkata and London time on 10 pages: no JS errors, no sideways scroll; LRI calculator and iNotes preview clicked through.

## 189. LASIK flap guide: Moria microkeratome ring selection, MEL 90 tips, other microkeratomes (2026-12-11)
- Owner asked (11 Dec 2026, after a LASIK list on MEL 90 with a Moria microkeratome) for one page for newer refractive surgeons. Built on top of entry 188.
- NEW lasik-microkeratome-ring-selection-mel-90-tips.html (hub cornea, audience PO; dashboard C / S,H). Source _dev/work/h1-microkeratome.html, build script _dev/tools/batchm.py (run from the repo root after the usual symlinks).
- Content: what ring, stop, head and speed do; ring choice step by step (steepest K for M2/M2SU, average K for One Use-Plus plastic rings, corneal diameter adjustment); pattern tables summarised from Moria nomograms 65024 (M2/M2SU) and 65041 (One Use-Plus plastic rings), with a box telling readers to use the chart supplied with their device; real flap thickness data; the pass step by step; flap complications table; MEL 90 tips; Hansatome, Zyoptix XP, Amadeus II, Nidek MK-2000 notes; printable pre-flight checklist.
- Owner to check: the ring-by-K table against his printed Moria chart; the M2SU 90 "use highest ring" rule; the oval-ring note; his own MEL 90 room-condition and fluence routine.
- Also: sitemap, search index, dashboard (register.py NEW list), cornea.html complete index (82 pages); "Related Posts" link added on refractive-surgery-residents, lasik-prk-smile-silk-surgery-simulator and refractive-surgery-calculator.
- Not changed: sidebar "Filter all 836 pages" on other pages (dashboard now lists 840 after entry 191); no site-wide count run.
- Checks: check.py unchanged apart from the new page (broken links 0, sitemap-missing 0); JSON-LD no duplicate keys; headless Chrome at 1280 and 390 px: no JS errors, no sideways scroll.

## 190. LASIK and PRK tips and tricks: optical zone, fluence test, PRK, mitomycin C (2026-12-11)
- Owner follow-up (11 Dec 2026): a concise combined tips page (smaller vs larger optical zone, the energy/fluence test, PRK pearls such as chilled drops, mitomycin C guide). No existing page covered this; refractive-surgery-residents and the MMC preparation guide touch parts of it.
- NEW lasik-prk-tips-optical-zone-mitomycin-c.html (hub cornea, audience PO; dashboard C / S,H). Source _dev/work/h2-lasik-prk-tips.html, build script _dev/tools/batchn.py.
- Content: OZ choice with a Munnerlyn depth table and Moshirfar 2021 (6.0 vs 6.5 mm); fluence test routine (ZEISS fluence test cards, failed-test rule, log); nomogram habits; LASIK day-of-surgery pearls; PRK epithelial removal, after-care, pain (AAO 2023 assessment), haze; MMC table (0.02%, 12-30 s, >75 µm or >-6 D, rinse, handling, storage per pharmacy); list checklist.
- Cross-links: microkeratome page (entry 189) and this page link to each other; "Related Posts" link added on refractive-surgery-residents, lasik-prk-smile-silk-surgery-simulator, refractive-surgery-calculator and mitomycin-c-5fu-preparation-guide. cornea.html index now 83 pages.
- Owner to check: alcohol strength and time, MMC time and rinse volume, NSAID/steroid pattern, and storage of MMC against his own protocol.
- Checks: as entry 189.

## 191. Refractive laser platform tips and lenticule extraction tips (2026-12-11)
- Owner follow-up (11 Dec 2026): similar tips for Alcon WaveLight, J&J and Nidek lasers, and for SILK / SMILE / SMILE pro type surgery.
- NEW refractive-laser-platforms-wavelight-visx-nidek-tips.html (source _dev/work/h3-laser-platforms.html, build _dev/tools/batcho.py): common steps for any laser, WaveLight EX500 and FS200 (Contoura Vision planning), J&J STAR S4 IR, iDesign, iFS, ELITA, Nidek EC-5000/Quest (OPDCAT, OATz, CATz), ZEISS and SCHWIND in brief, femtosecond flap problems.
- NEW smile-silk-lenticule-extraction-tips.html (source _dev/work/h4-lenticule.html, build _dev/tools/batchp.py): platforms table (SMILE, SMILE pro, SILK, CLEAR, SmartSight), case selection, docking, VisuMax suction-loss table, anterior-plane-first dissection and white ring sign, complications, enhancement options, post-op.
- All four refractive pages (entries 189-191) link to each other; "Related Posts" links on lasik-prk-smile-silk-surgery-simulator, refractive-surgery-residents and corneal-topography-tips. cornea.html index now 85 pages; dashboard 840.
- Owner to check: cap thickness and minimum lenticule edge numbers, the femto suction-loss summary, and platform features against the versions installed where he operates.
- Checks: as entry 189.

## 192. Regression, enhancements, screening and follow-up added to the LASIK and PRK tips page (2026-12-11)
- Owner's last follow-up before finalising: regression and any other useful tips.
- lasik-prk-tips-optical-zone-mitomycin-c.html (source _dev/work/h2-lasik-prk-tips.html, build batchn.py): new sections "Screening pearls before you operate" (tomography, epithelial maps, dry eye first, contact lens holiday, stability, presbyopic counselling, data card for future IOL calculation), "Regression and enhancements" (causes table including ectasia, when to enhance, bed limit 250 µm or 50% of original thickness, flap lift vs PRK on the flap with MMC, after PRK and after SMILE) and "Follow-up schedule and red flags" (visit table, steroid IOP and pressure-induced interface keratitis, dry eye). New title and description; search index, dashboard, cornea index and related-link labels updated to match.
- Owner to check: contact lens holiday times and the enhancement waiting rule (3 months plus 1 month per D myopia / 3 months per D hyperopia, one expert's approach).

## 193. Flap striae management and two refractive decision simulators (2026-12-11)
- Owner: "management of flap stria? also what about adding Lasik and smile/silk simulation pages?"
- lasik-microkeratome-ring-selection-mel-90-tips.html: new section "Flap striae: recognise, fix early, prevent" (macro vs micro table, repair on day 1 vs after 24 h, hydration/stretching, 10-0 nylon sutures, PTK for persistent microstriae, prevention) plus a short DLK/PISK note; key point and 2 flip cards added.
- NEW lasik-flap-complications-decision-simulator.html (6 cases: ring choice, flat cornea/free cap, steep cornea/buttonhole, suction loss mid-pass, day-1 striae, DLK/PISK) and lenticule-extraction-smile-silk-decision-simulator.html (4 cases: docking, suction loss by stage, planes and white ring sign, OBL/adhesion/fragment/enhancement). Modules SURGSIM.lasikflap and SURGSIM.lenticule in _dev/work/m-refr.js (proc engine, original SVG drawings).
- js/refrsim.js (NEW) = surgsim-core.js + m-refr.js, loaded only by the two new pages, so surgsim.js and its cache tag on other pages are unchanged. Build: python3 -I _dev/tools/build_refrsims.py <site> (also adds sitemap entries, surgery-simulator tiles and "Practise it" pointers). Run it AFTER batchm/batchn/batchp, because those rebuild the pages that carry the pointers.
- Hubs: surgery-simulator.html refractive section (2 tiles; "39 free browser simulators"), eye-simulators.html cornea section (2 tiles; page now says 101; its search-index/dashboard title corrected from the stale 73 to 101). Sidebar "99 hands-on tools" on other pages not changed.
- Share links: pages built from another page as template kept the template's share text; fixed for all 6 new pages (_dev/tools/fix_share_new.py; batchm-p now rebuild the share box themselves).
- Checks: check.py unchanged apart from new pages (broken links 0, sitemap-missing 0); JSON-LD no duplicate keys; headless Chrome at 390 and 1280 px: every case of both simulators clicked through to the end, no JS errors, no sideways scroll.

## 194. Site-wide counts brought up to date (2026-12-11)
- Owner approved. Full bk/register.py run: "Filter all 842 pages" and the subject / page-type counts in every blog sidebar (844 pages). "All simulators: 101 hands-on tools" in every sidebar (eye-simulators.html lists 101 unique tools).

## 195. Eight subspecialty decision simulators (2026-12-11)
- Owner: "all are promising..just check if we do not duplicate anything naan dear.." (after the simulator gap audit).
- Duplicate check first. SKIPPED as already covered: neuro-ophthalmology vision loss (neuro-ophthalmology-bedside-examination-simulator.html already has optic neuritis, GCA, papilloedema, NAION) and scleral buckle choice (retinal-detachment-surgery-choice-simulator.html). Built only the decision steps that no simulator had; the diagnosis drills stay in the slit-lamp, fundus, paediatric and lid simulators and are linked, not repeated.
- NEW (28 cases, modules in _dev/work/m-gap.js): uveitis-grading-workup-decision-simulator.html (4), ocular-oncology-naevus-melanoma-retinoblastoma-simulator.html (3), chemical-eye-injury-emergency-simulator.html (2), microbial-keratitis-treatment-decision-simulator.html (4), anti-vegf-clinic-oct-decision-simulator.html (2), trabeculectomy-aftercare-migs-decision-simulator.html (6), amblyopia-paediatric-cataract-decision-simulator.html (3), eyelid-tumour-orbital-fracture-decision-simulator.html (4).
- js/casesim.js (NEW) = surgsim-core.js + m-gap.js, loaded only by these 8 pages. Build: python3 -I _dev/tools/build_gapsims.py <site> (page data in _dev/tools/gapsims_pages.py); run AFTER build_refrsims.py, then bk/register.py and hub_index_sync.py.
- surgery-simulator.html: new section "Clinic decisions and grading" (renamed in 196) (uveitis, oncology, chemical) + tiles in retina, oculoplasty and cornea/glaucoma/strabismus; "47 free browser simulators", "all 109 eye simulators". eye-simulators.html: 8 tiles, 109 everywhere; sidebar "109 hands-on tools" on all blog pages; "Filter all 850 pages".
- "Practise it" pointers on 18 articles; one Related Posts line on 14 more; oculartrauma.html "Practise repairs" line now links the chemical injury trainer.
- Fixed: "Practise it" pointers from item 193 read "lASIK Flap Decision Simulator" / "lenticule Extraction ..." (build_refrsims.py now has ptr_name).

## 196. Atypical keratitis set, cataract grading (LOCS III) and optic disc simulator (2026-12-11)
- Owner: "there are many atypical microbial keratitis which are difficult to diagnose..can you add some tips-tricks-simulators-quiz type thing for them..." and "cataract gradings LOCS type page-simulator ... glaucoma disc simulators and then judging CDR n NRR".
- Duplicate check: microbialkeratitis, ocular-microbiology (organism table, one Pythium quiz question), acanthamoeba-keratitis, dendrites, herpes-zoster-ophthalmicus, practical-exam-case-corneal-ulcer, corneal-scraping-culture-simulator, slit-lamp simulator (diagnosis of common ulcers) and the treatment simulator (item 195) cover pieces; nothing gathered clue + stain + culture + confocal + PCR + trap for atypical organisms. Disc: ddls.html, ratios.html, oct-disc reference, one fundus-simulator glaucoma case; no grading practice. Cataract: LOCS III only as a flip card on gradings.html.
- NEW atypical-microbial-keratitis-diagnosis-tips.html (content _dev/work/h5-atypical-keratitis.html, build _dev/tools/batchq.py): organism table (filamentous fungi, yeast, Pythium, Nocardia, NTM, microsporidia, Acanthamoeba, crystalline keratopathy, HSV/VZV, non-infectious mimics), lab toolkit, 10 tips, first-line treatment, 15-question quiz. Related Posts line on 6 keratitis articles.
- NEW atypical-keratitis-diagnosis-simulator.html (8 cases; M.atypker), cataract-grading-locs-iii-simulator.html (M.locs: random lenses graded NO/NC/C/P against drawn standards, WHO simplified equivalents, surgical note; other systems table), optic-disc-cup-disc-ratio-glaucoma-simulator.html (M.disc: random discs; vertical CDR, disc size, narrowest rim, ISNT, notch/haemorrhage/PPA, DDLS by Spaeth table as on ddls.html, impression). All in js/casesim.js via build_gapsims.py (page data gapsims_pages.py; body() now takes an optional 'extra' section).
- Counts: surgery-simulator 50 tiles, section renamed "Clinic decisions and grading"; eye-simulators 112; sidebars "112 hands-on tools", "Filter all 854 pages".

## 197. 3D capsulorhexis simulator, pilot (2026-12-21)
- Owner: "lets do capsulorhexis pilot then.." (after advice that rhexis, hydrodissection, IOL loading, PCR, microkeratome and EOM gain from 3D; refraction-type tools do not).
- NEW capsulorhexis-3d-simulator.html (built from capsulorhexis-simulator.html as template; new body text). Same 6 cases and the same tear rules and scoring as SURGSIM.rhexis, on a 3D model eye: cornea, sclera, iris, lens dome (anterior radius 10 mm, equator 5.1 mm), zonules, ciliary body, OVD volume.
- 3D lessons: Side cutaway (true cross-section faces that follow the camera), the flap folds over, OVD loss moves the lens-iris diaphragm forward and steepens the dome (chamber depth shown), white intumescent lens has a steeper dome until decompressed, small pupil hides the tear front behind the iris, a runout is shown at the equator with the zonules of that sector in red.
- Controls: one finger / left mouse operates; two fingers / right mouse turns; Rotate button; presets Surgeon's view, Tilted view, Side cutaway; Cutaway and Labels toggles. Draws only when something changes.
- js/rhexis3d.js (NEW, about 600 KB, about 160 KB gzipped) = _dev/work/rhexis3d.js + three.js r187, bundled with esbuild; build notes in _dev/tools/build_rhexis3d.md. No CDN.
- Fallback: no WebGL, or the script fails to load or start -> the page loads js/surgsim.js and runs the 2D trainer in place.
- Links: capsulorhexis-simulator.html (pointer to 3D), eye-simulators.html and surgery-simulator.html (tile "Capsulorhexis in 3D (new)" after the rhexis tile), sitemap, search index. Counts ("112 hands-on tools", dashboard page counts) NOT changed: it is a second version of an existing simulator, and not added to the dashboard until the owner decides on the pilot.
- Checks: check.py shows no new flags (broken links 0, sitemap-missing 0); JSON-LD no duplicate keys; headless Chrome (software WebGL) at 1280 and 390 px with touch: full rhexis, runout, white case with trypan + decompression, small pupil with ring, shallow chamber; no JS errors, no sideways scroll; fallback tested with WebGL off.

## 198. Clinical protocols section: 26 protocols with HTML flowcharts and print-ready pages (2026-12-21)
- Owner: "can we build such protocol-practice guidelines sections...in html only with facility to download pdf also ...if yes, do for above all and more which you feel necessary" (14 uploaded hospital protocol PDFs used only as a topic checklist; all text and flowcharts written fresh for Indian clinics).
- NEW hub clinical-protocols.html (groups: emergencies and trauma, babies and children, cornea and lids, neuro-ophthalmology, retina; Open and Print links on each tile).
- NEW 26 pages *-protocol.html: allergic-eye-disease, chalazion, blepharokeratoconjunctivitis, periocular-infantile-haemangioma, chemical-eye-injury, concussion-vision-triage, congenital-cataract, congenital-nasolacrimal-duct-obstruction, corneal-abrasion-foreign-body, craniosynostosis-eye, congenital-dacryocystocele, diplopia, papilloedema, unexplained-vision-loss, acute-red-eye-triage, microbial-keratitis, orbital-preseptal-cellulitis, open-globe-injury, traumatic-hyphaema, acute-angle-closure, sudden-painless-vision-loss, flashes-floaters-retinal-detachment, post-cataract-endophthalmitis, ophthalmia-neonatorum, rop-screening, leukocoria-retinoblastoma. (intravitreal-injection-protocol.html is an older, separate page.)
- Each page: key points, protocol card (applies to, setting, team, version), Print this protocol and All protocols buttons, disclaimer, red flags, flowchart in plain HTML (css/protocols.css, classes pf-*), steps with tables and doses, follow-up, counselling, "Write in the notes" checklist, sources, flip cards.
- Print: css/protocols.css hides menus, sidebars, footer and extras so the browser's Print or Save as PDF gives only the protocol (body .text gets class pp-host).
- No PDFs on the site (owner, 21 Dec: "no need to upload whole or separate pdf on site"). Each protocol has a Print this protocol button (and hub tiles a Print link, which opens the page with #print and starts the print window) giving a clean A4 page; visitors choose Save as PDF to keep one. _dev/work/protocols/make_pdfs.js can still make PDFs for the owner's own use.
- Build: data in _dev/work/protocols/pdata1-3.py (helpers ph.py, hub hub.py); python3 -I _dev/tools/batchv.py [file ...] builds pages and hub and adds Related Posts lines to the topic pages; then bk/register.py (NEW block added), _dev/work/newtools/hubsync.py, _dev/tools/linkv.py <site> (pointer boxes class pp-ptr on 8 hubs and the topic pages), selfhost_heads.py.
- Links to clinic pages are labelled "(patient page)" automatically by batchv.py.

## 199. 3D simulators: eye muscles and palsies, IOL and ICL placement, gonioscopy (2026-12-21)
- Owner: "go for #1 to #3 then.." (after the rhexis pilot; suggested next 3D topics were EOM and nerve palsies, IOL/ICL in the bag or sulcus, gonioscopy).
- NEW extraocular-muscles-3d-simulator.html (template parks-three-step-test-simulator.html): two eyes with all six muscles wrapping the globe, trochlea and annulus. Modes: Muscle actions (pick a muscle, move the eye from abduction to adduction, see primary/secondary/tertiary actions change, pulling axis and plane), Palsies (sixth, fourth, third and partial third nerve palsies in nine gazes, head tilt, fixing eye, deviation in prism dioptres, Hess chart drawn from the model), Three-step quiz (8 single-muscle patterns). Model: fixed orbital pulling axes from origin and insertion, Hering's law, ocular counter-roll. Teaching colours (owner's idea, 21 Dec): weak muscle red and thin, same-eye antagonist amber, other-eye yoke orange, with tags on the model and a legend (Sherrington, Hering); gaze buttons shaded by deviation size with the worst gaze marked; the weak muscle glows in its field of action; dashed green line shows where the deviating eye should point; Play the H test sweeps the target. NEW mode Spot the weak muscle: 12 single-muscle palsies with colours hidden, tap the muscle on the model or pick it, then the colours reveal the answer; score kept.
- NEW iol-icl-placement-3d-simulator.html (template iol-insertion-orientation-simulator.html): 6 cases (single-piece and three-piece IOL in the bag, in the sulcus, optic capture, split haptics, upside-down, ICL sizing). Insertion animation, cross-section, tilt and decentration, iris contact marked in red, ICL vault from size and sulcus diameter.
- NEW gonioscopy-3d-simulator.html (template gonioscopy-grading-practice.html): the same 9 cases as CLINSIM.gonio on a 3D angle (Schwalbe's line, meshwork, spur, ciliary body band), gonio lens with a mirror that turns round the clock, mirror view inset (shows the opposite angle), indentation (appositional v synechial), without-lens view (total internal reflection), Shaffer grading.
- js/eye3d.js (NEW, about 650 KB, about 170 KB gzipped): one bundle for all three, sources _dev/work/eye3d/, build notes _dev/tools/build_eye3d.md. No CDN. Fallbacks: BVSIM.parks, SURGSIM.iol, CLINSIM.gonio.
- Links: pointer "New: try it in 3D" on the three 2D pages; tiles "... in 3D (new)" in eye-simulators.html (3), surgery-simulator.html (IOL tile, gonioscopy list item), diagnostics-lab.html (gonioscopy); sitemap; search index. Counts not changed (second versions of existing simulators), as for item 197.
- Checks: check.py no new flags; JSON-LD no duplicate keys; headless Chrome (software WebGL) at 1280 and 390 px with every simulator button clicked: no JS errors, no sideways scroll; fallback tested with WebGL off; node check of all 8 Parks patterns.

## 200. In-page teaching: colours, tap-to-name and coaches on six simulators (2026-12-21)
- Owner: "yes..ideally go for all as you suggested dear..lets help the world to make better eye therapist.." (after the eye muscle teaching colours, item 199).
- Visual fields: NEW PATHW.fields (js/pathways.js, source _dev/work/pathways.js) on perimetry-practice-visual-field-interpretation.html, section "Visual pathway explorer (new)": pathway from above with 12 lesion sites (optic nerves, junction, chiasm, tracts, Meyer's loops, parietal radiations, occipital cortex); fibres coloured by the half of the field they carry; both fields drawn; Spot the lesion quiz with score.
- Pupils: NEW PATHW.pupils on rapd-swinging-flashlight-simulator.html, section "Pupil pathway explorer (new)": afferent, parasympathetic and sympathetic pathways coloured; 10 lesions (optic nerves, tract, dorsal midbrain, third nerve, Adie, Horner first/second/third order, dilating drops); room, dark, bright, near, torch on each eye, swinging torch; anisocoria dark v light; Spot the lesion quiz.
- Hess: dx-hess.js "Show teaching colours" per chart: muscle labels in their fields of action, red underacting, orange overacting yoke, amber primary overaction, arrows from expected to actual; legend.
- OCT: dx-oct.js B-scan keeps a per-pixel label map; tap to name the layer or lesion; "Show fluid and lesions in colour" (IRF, SRF, sub-RPE, SHRM, vitelliform, exudate, ERM/hyaloid, hole, lamellar, schisis).
- Motility: c-motility.js "Show muscle map" (each eye's six muscles in diagnostic positions, yokes share a box; red weak, purple tight, pink blocked, amber overacting; opens by itself at the end of a case) and "Forced duction test" with a per-case result (19 cases).
- Retinoscopy (Practise) and JCC: coach line with the next step from the reflex or the patient's answer, and the control to use highlighted; Coach button turns it off.
- Cache tags: clinicsim.js and bvsim.js 20261221 on every page that loads them (18 and 14 pages), retinoscopy-sim.js, dx-hess.js, dx-oct.js 20261221; pathways.js 20261221. Sitemap lastmod 2026-12-21 for the 7 teaching pages. Counts not changed.

## 201. Phone fix for binocular vision pages; Practise links and case quizzes on the 26 clinical protocols (2026-12-21)
- Owner: "great..as I have not yet updated my website, lets do #1 to #3 and then I will update.."
- Phone width: `_dev/work/bv-core.js` `.ss-wrap` grid now `minmax(0,1fr)` with `min-width:0` children and `select{max-width:100%}`, so Stereopsis and Worth 4-dot no longer spill past 390 px. bvsim.js rebuilt; tag 20261221b on all 14 pages.
- Protocols: each of the 26 `*-protocol.html` pages (not intravitreal-injection-protocol.html) has a "Practise this in a simulator" box after the lead (links to the matching simulators) and "Test yourself: short cases" at the end (3 case MCQs with explanations, selftest.js quiz mode; 78 in all). Both are `pp-noprint`, so the printed protocol is unchanged.
- Source: `_dev/work/protocols/pextra.py` (links and quizzes); `_dev/tools/protocol_extras.py <site>` inserts or refreshes them in place (idempotent); `ph.py` page() also adds them on a full rebuild.
- blepharokeratoconjunctivitis-protocol.html: long title word now wraps (overflow-wrap on the h1 and citation), so the page fits at 390 px.

## 202. Nine improvements: flashcards, own test, progress, journal club, cases, protocols, score sheet, leaflets, My Surgery Plan (2026-12-23)
- Owner: "build #1 to #9 - while delivering final zip, do add above fix together.." and, for the plan, "patient adds date of surgery and the calendar builds up automatically.."
- Flashcards: `_dev/tools/build_banks.py . --anki` rebuilds `js/flashcards.json` (3,293 cards, old ids kept), `js/qbank/` (3,721 questions) and both Anki files in images/ (needs the Python package genanki). Run it after adding pages with quizzes or flip cards. Group A = nursing and technician cards, off by default.
- New learning pages (built by `_dev/tools/build_nine.py pages` from `_dev/work/nine/`): make-my-own-test, my-progress (backup file, restore), ophthalmology-journal-club-critical-appraisal, surgical-skill-score-sheet-eye-surgery-trainers. Mock tests and page quizzes now record answers in this browser only (`rpc-q-v1`, `rpc-hist-v1`).
- Daily case: 100 cases (`build_nine.py cases`, text in `_dev/work/nine/cases.py`).
- Protocols: 7 more, 33 in all (`_dev/work/protocols/pdata4.py`): glaucoma suspect, DMO, wet AMD, RVO, acute anterior uveitis, zoster, graft rejection.
- Patient pages: 10 Gujarati and Hindi leaflets and My Surgery Plan in 3 languages (`_dev/tools/build_leaf.py`; text `_dev/work/nine/leaf_gu.py`, `leaf_hi.py`, `plan_txt.py`).
- `js/surgery-plan.js` holds the owner's post-cataract schedule in STAGES and VISITS at the top. Change it there only; all three languages follow. Day 0 = day of surgery. The clock times are examples.
- Hair washing now says "after the first week" on after-cataract-surgery-care, caring-for-parent (EN, GU, HI) and after-cataract-hindi, to match the discharge sheet. The three printable PDFs in images/ (leaflet-after-eye-surgery-care*) were not in the working copy: check their bathing line.

## 203. Look polish: clinic home page and RPC Rounds (2026-12-23)
- Owner asked if the theme should change; chose "do both as suggested" after before/after pictures. Colours, wording and links unchanged.
- Home (EN, GU): NEW css/home-polish.css, one added <link> line in each page. Cards had a leftover margin-top:-70px (style.css) that put them under the white trust strip.
- Blog: css/section-themes.css only. Poppins headings (was Georgia), body weight 400 (was 300), darker muted text, "#1 Bestseller" badge text dark on yellow (.okat-best).
- Also re-delivered css/protocols.css and js/rhexis3d.js (with their _dev sources) from the 21 Dec FINAL-combined zip: the 23 Dec zip said it replaced that zip but left these out.
- Final full-site zip (2026-12-23): 18 Dec full site + 21 Dec + 23 Dec updates + this item, in one package; section-themes.css tag bumped to 20261223 on all pages.

## 204. Residency Essentials: hub, 3 new topic pages, 11 deeper pages, 18 drawings (2026-12-25)
- NEW residency-essentials.html, cataract-diagnosis-grading-work-up.html, dry-eye-diagnosis-management-residents.html, age-related-macular-degeneration-diagnosis-staging.html.
- DEEPER: slit lamp, indirect, OCT, fields, FFA, B-scan, microbialkeratitis, POAG, DR, RD, uveitis: drawings, step lists, differentials, "Write it like this" notes, quizzes, sources.
- images/essentials/: 18 original SVG drawings. Menu line "Residency Essentials" on 960 blog pages; links from for-pg-residents, start-here, first-six-months.
- Search index, sitemap, dashboard, flip cards, question bank and Anki decks rebuilt.
- Owner to review the clinical text.

## 205. Everyday topics that were thin: 8 new pages, 13 deeper pages, 22 drawings (2026-12-25)
- Owner asked to look for other simple things missing in the way the residency essentials were.
- NEW: blepharitis-meibomian-gland-dysfunction, conjunctivitis-bacterial-viral-chlamydial-allergic, marginal-keratitis-phlycten-thygeson-slk, posterior-vitreous-detachment-lattice-peripheral-retina, post-operative-cataract-visits-day-1-week-1-month-1, dacryocystitis-canaliculitis-adults, incidental-fundus-findings-guide, minor-eye-injuries-clinic-guide.
- DEEPER: blepharoptosis, eyelid-malpositions, eyelid-tumours, cnpalsies, retinal-vein-occlusion, rao, hypertensive-retinopathy, cscr, esotropia-exotropia-types, gonioscopy-grading, scleritis-episcleritis, dendrites, orbital-cellulitis.
- One pointer line on 11 older pages; Part 3 on residency-essentials.html; 22 SVG drawings in images/essentials/.
- Owner to review the clinical text and doses.
- Topics still thin after this step were all done in item 206.

## 206. The rest of the everyday topics: 10 new pages, 9 deeper pages, 19 drawings (2026-12-25)
- NEW: idiopathic-intracranial-hypertension-eye-clinic, trabeculectomy-aftercare-bleb-leak-suture-lysis, corneal-graft-follow-up-suture-removal, childhood-squint-infantile-accommodative-intermittent, ectopia-lentis-marfan-homocystinuria, aniridia-anterior-segment-dysgenesis, persistent-fetal-vasculature, albinism-foveal-hypoplasia, ocular-ischaemic-syndrome, gaze-palsies-ino-parinaud-skew.
- DEEPER: angleclosure, macular-hole-staging, epiretinal-membrane, opticneuritis, amblyopia, hyphema, openglobe, orbitalfracture, nystagmus.
- Pointer lines on 12 more older pages. Part 3 of residency-essentials.html now has 40 topics in six groups. Quiz answers in the whole set are spread over A to D.
- Owner to review the clinical text and doses.

## 207. RPC Rounds home: Latest Updates removed (2026-12-25)
- Owner's wish: no need to tell readers which books or topics are newest. Removed #latest-updates from ophthalmology.html with its book, simulator, Diagnostics Lab, Allied Eye Care, question bank, patient guide, mock test and desk reference notes. Every page named there is still linked from other pages.
- Kept: #kindle-india-note, shortened to one line above "Practise hands-on" (hidden from 27 Feb 2027 by a one-line script under it, because this page does not load js/amazon-store.js); the 11 clinical update articles, now "What has changed in practice" (#practice-updates) below the subject tiles.
- tools/eyenurse_pages.py and tools/arp_pages.py skip the blog home note when the section is absent.

## 208. Revise Ophthalmology: 200 topics (2026-12-25)
- The site said 189, but the lists held 187 (two lines went with the 16 December page merges: one in neuro-ophthalmology, one in oculoplasty).
- 13 new lines, each at the end of its subject: cornea 3, lens 2, retina 3, paediatrics and strabismus 3, oculoplasty 1, trauma 1. The other 8 new pages of 25 December are extra links on lines that already covered them.
- Totals corrected on revise-ophthalmology, about-rpc-rounds, ophthalmology (two places), start-here, dr-dhaval-patel and the hub pages. Tool: _dev/tools/revise_topics.py.

## 209. Revise Ophthalmology now covers the whole site: 505 topics in three parts (2026-12-26)
- Owner's wish: cover the whole site's content, divided into theory (310), PG exam (130) and surgical (65) revision.
- Theory: new lines at the end of the 11 subject lists, including the 45 topics of 18 December; related pages, protocols and tools are extra links on existing lines. Long lists fold on every hub.
- Exam and surgical lists are new on revise-ophthalmology.html (keys PE1 to PE7, PS1 to PS6 in localStorage rpc-revise-v1).
- Left out: patient, practice-management, book, career and index pages; MBBS, optometry and allied staff pages have their own checklists or courses, linked from the page.
- Lines in _dev/tools/revise_data.py, written by _dev/tools/revise_topics.py, which checks that no dashboard page is forgotten.

## 210. Bright Kids Corner: a section for parents, 0 to 20 years (2026-12-26)
- Owner's wish: a clinic page (not RPC Rounds) to help parents teach maths, science and puzzles by age, linked in all clinic sidebars. Name is a working name; the owner may change it (NAME in the build script).
- NEW: bright-kids-corner.html (main page), bright-kids-0-3, 3-5, 5-8, 8-12, 12-15, 15-18, 18-20-years.html, brain-games-for-kids.html; css/bright-kids.css, js/bright-kids.js (16 games, quiz, ticks), js/bright-kids-puzzles.js (built), images/bright-kids-banner.svg, images/bright-kids-corner.jpg.
- 110 puzzles, 63 quiz questions, 37 activities. Text in _dev/work/bright-kids/ages_a.py, ages_b.py, ages_c.py; built by `python3 -I _dev/tools/build_bright_kids.py .` (safe to repeat). Ticks are saved by position (localStorage bk-solved-v1), so add new puzzles only at the end of a list.
- Links: sidebar card on the 90 clinic pages that have a sidebar (EN, GU, HI), a line in the More menu of every clinic page, a card on patientzone.html, one line on 4 child eye pages. No RPC Rounds page was changed.
- Still possible: Gujarati and Hindi versions.

## 211. Year-by-year learning plan for parents, birth to 19 (2026-12-26)
Status: built, waiting for the final zip.
- 19 pages: main page, birth to 3, and one for each age from 3 to 19. Each has 12 months (steps for 0 to 3), six strands (maths, logic, science and world, words, heart, AI-age and life skills) and 36 questions with answers.
- Parents add a child (nickname and birth month, kept on the device only). The page gives five questions a day and brings old ones back after 1, 3, 7, 21 and 60 days.
- Fresh practice from age 3: maths, number series, picture puzzles, memory.
- Linked from the tabs, main page and age pages of Bright Kids Corner. Sources are on the main plan page.

## 212. Sanatan Gyan Corner: Vedas to Vedanta in three languages (2026-12-26)
Status: built, waiting for the final zip.
- Owner's wish: one main page that classifies the texts of Sanatan Dharma, then one page of crisp knowledge for each, readable in Gujarati, Hindi and English. The name is a working name (NAME in the build script).
- NEW: sanatan-dharma-knowledge.html and 19 topic pages (Vedas, Vedangas, Upanishads, Ramayana, Mahabharata, Gita, 18 Puranas, Bhagavat, six darshanas, Vedanta, smriti and niti, agamas, bhakti saints, core ideas, 16 sanskars, festivals, deities, daily shlokas, tirths), 326 entries; css/sanatan.css, js/sanatan.js, js/sanatan-index.json (built), images/sanatan-banner.svg, images/sanatan-corner.jpg.
- Links: sidebar card on the 90 clinic pages that have a sidebar (EN, GU, HI), a line in the More menu of every clinic page, a card on patientzone.html. No RPC Rounds page was changed.
- Open: the owner to read the Gujarati and Hindi text.

## 213. Sanatan Gyan Corner: full pages for the main texts (2026-12-26, written, waiting for upload)
Asked: the short entries are too short; one page for each, linked, for personal use and for patients.
Done first, to judge the depth: Gita chapter 2, Katha Upanishad, Sundara Kanda, Sabha Parva (about 1,200 to 1,300 words in each language: story or teaching in parts, key verses with meaning, daily life, misunderstandings, questions for home, sources).
Then, on Dhaval's go-ahead, the whole section: 195 full pages in 18 topics (Vedas 8, Upanishads 13, Ramayana 14, Mahabharata 26, Gita 18, Puranas 19, Bhagavat 12, Darshanas 6, Vedanta 8, Smriti and Niti 7, Agamas and Tantra 4, saints 13, core ideas 8, sanskars 4, festivals 12, deities 12, daily shlokas 4, sacred places 7). The main page lists them topic by topic. Small entries stay as short summaries.
To add one: write a new @slug block in _dev/work/sanatan/detail/, with @parent topic#entry-id (one page for each entry), then run build_sanatan.py.

## 215. Explore page, Today's Puzzle and Shloka, Elders' Corner, School Eye Kit (2026-12-26, built, waiting for the owner's check and upload)
- Asked: one Explore page and home page tiles; a daily puzzle and shloka with WhatsApp share; Elders' Corner; School Eye Kit. All in English, Hindi and Gujarati on one page with a language switch (localStorage sg-lang, shared with Sanatan Gyan Corner; ?lang= also works).
- NEW pages (12): explore, today-puzzle-shloka, elders-corner, preventing-falls-older-people, eye-drops-safety-older-people, large-print-reader, memory-games-older-people, caring-for-parents-family-checklist, school-eye-kit, school-eye-checklist-teachers, classroom-eye-care-poster, school-eye-letter-to-parents. css/explore.css, js/explore.js, js/today-data.js (built), images/{explore,today,elders,school}-banner.svg and -card.jpg.
- Changed: tiles on index.html and index-gujarati.html (below the doctors, between xp:tiles marks; the clinic and booking stay first), four lines in the More menu of every clinic page, three cards on patientzone.html, one pointer line on 11 patient pages (xp:ptr marks). No RPC Rounds page was changed.
- Text in _dev/work/explore/ (README.txt there); built by `python3 -I _dev/tools/build_explore.py .`, safe to repeat, run last.
- Printed sheets: E chart (6/12 at 6 m, letters 17.4 mm, with a 10 cm line to check the print size), class record, two letters, poster in three languages, falls list, family list.
- Open: the owner to read the medical text and the Hindi and Gujarati. Helplines on the pages (108, 112, Elderline 14567, cyber fraud 1930) to be confirmed by the owner.

## 216. Learning plan: sharp thinking and coding, ages 3 to 19 (2026-12-26)
- Owner asked for more logic, reasoning, coding and similar in the year plans. Every month from age 3 has two new rows (Sharp thinking, Coding) and two new questions: 408 new questions, 60 a year. Saved progress stays valid.
- New js/kids-lab.js: robot path (ages 3 to 14), read the code (8 to 19, plain words first, then Python), logic (4 to 19), shapes in the mind (4 to 19). The Today box has a third step, Sharpen.
- kids-learning-plan.html: eight strands, a coding path by age, and what studies say (three more sources). ?v=20261226c for the kids CSS and JS.
- Changed: all kids-learning-plan pages, Bright Kids pages (version number only), js/kids-plan.js, js/kids-plan/*.json, css/bright-kids.css, sitemap, search index, _dev/tools and _dev/work/curriculum.

## 214. Bright Kids Corner and year plans in Gujarati and Hindi, all ages (2026-12-26)
- 56 new pages: corner, games, seven age pages (0 to 3 up to 18 to 20), plan overview and 18 year plans (0 to 3, then 3 to 19), each as `-gujarati.html` and `-hindi.html`, with a language switch and hreflang.
- All 16 games, the daily questions, practice games and print sheets work in both languages. Gujarati and Hindi clinic pages now link to the corner in their own language.
- Text: `_dev/work/bright-kids/ui.txt`, `js.txt`, `gu/`, `hi/` and `_dev/work/curriculum/gu/`, `hi/`. Owner read the samples for ages 3 and 6 and agreed the wording.
- In the English plans for 15 to 19, six questions that repeated another question of the same year were replaced, in the same place. One new idea each, all three languages.

## 219. Sanatan Gyan Corner: festivals from January to December, and a theme of its own (2026-12-27)
- sanatan-festivals-january-to-december.html: 92 Hindu festivals, regional ones included, month by month in English, Hindi and Gujarati. Each has its 2027 date, tithi, how it began, why and how it is kept, region, notes on the date and on safety, and a link to its full page. Also a list of the whole year, Ekadashi dates, what a tithi is, and the names of the tithis. "Coming up next" is worked out from the visitor's own date.
- The first version had 2027 dates; they were removed.
- Changed the same day at the owner's request: the page is for any year. It gives tithis and usual months (from the tithi over 2000 to 2050), no dates of one year, so nothing needs a yearly update. Do not add year dates back. The list above describes the first version; "Coming up next" is now "Usually in this month", and the Ekadashis are listed by month and paksha.
- Theme for sanatan-*.html only: ivory, maroon and antique gold (last part of css/sanatan.css), fonts in fonts/sanatan/, banner drawn by _dev/tools/make_sanatan_banner.py. Approved by the owner on 27 Dec.
- Kids' links appear by themselves when kids-festival-activities.html, -hindi.html and -gujarati.html are on the site and build_sanatan.py is run again.

## 220. Bright Kids Corner: 52 weeks, coding for every age, weekly sheets, festivals and a new look (2026-12-27)
- Every year plan opens on "This week": two things to do together, a few questions and one game. The 12 months are now 52 weeks (4, 4 and 5 in each quarter). Weeks move on only when the parent presses "We finished this week". Ages 0 to 3 have 52 cards, about three weeks each. Everything else on the page is folded below. Saved progress from before is kept.
- Weeks 13, 26, 39 and 52: a small project, a look back and a short check that lists what to revise.
- "Print this week's sheet" gives one A4 page with answers upside down for the parent. All 52 weeks of all plans were measured in the three languages.
- Coding on all seven age pages: six short lessons each, and 11 new games in js/kids-code.js (13 coding games with the two older ones).
- New page kids-festival-activities.html (-gujarati, -hindi): story, craft or experiment and a puzzle for 17 festivals, with safety notes.
- New look for these pages only, calmer from 12 years. Approved by the owner on 27 Dec.

## 221. Learn Sanskrit: a full beginner's course (2026-12-27)
- Owner's brief: 12 lessons, speak first and rule after, for school students, adult beginners and Gita readers. 16 pages: main page, letters, 12 lessons, reading room, revision test. 109 exercises with a Sanskrit keyboard (Gujarati typing accepted), tracing pad, progress on the device.
- Peacock, white and saffron theme, approved by the owner on 27 Dec.
- Links: More menu, Explore and home page tiles, Patients' Zone card, a strip on nine Sanatan and Bright Kids pages, sitemap, search.
- Words and tables compared with a Sanskrit grammar program; well-known verses compared with published texts.
- Open: the owner is reading the Sanskrit, Hindi and Gujarati (list in _dev/work/sanskrit/to-check.md). Recordings of the sentences: on hold by the owner.
- Level 2 added the same day at the owner's request: lessons 13 to 20 (more nouns, verbs in -te and passive, participles, irregular verbs, long sentences, writing, reading the Gita alone), 75 more exercises, stories, and dictation without audio (look, hide, write). All Gita verses in the course compared with a published text.

## 222. Family Eye Health page (2026-12-27)
- New page family-eye-health.html: the eye check due at eight ages from newborn to 60 and over, who needs one sooner, same-day signs, a family planner (kept on the reader's device, can be printed), and a table of where Indian and foreign guidelines differ, with sources. English, Hindi and Gujarati.
- Links: strips on the Bright Kids main and age pages, a line on child-eye-test-age-guide.html and eye-examination-explained.html, a card on patientzone.html, sitemap, search. Elders' Corner and Explore are linked by build_explore.py.
- Open: the owner is to read the medical content, above all the adult intervals (clinic advice, more often than AAO), and the Hindi and Gujarati. After that, add the "Medically reviewed" line.
- Open: check the retinopathy intervals in the ADA Standards of Care 2027; the page cites the 2026 edition.

## 223. Yoga and Pranayam (2026-12-27)
- Nine new pages, each in English, Hindi and Gujarati: yoga-pranayam.html (main), yoga-for-children, yoga-for-teenagers, yoga-for-adults, yoga-for-older-people, surya-namaskar-12-steps, pranayam-breathing-guide, yoga-glaucoma-after-eye-surgery, yoga-safety-health-problems.
- 28 drawn poses. The reader ticks a health problem (11 of them) and each pose then says "Leave out" or "Change it"; the ticks go when the tab is closed. One-pose-at-a-time practice and a breathing circle.
- Sources are listed on the pages. No page says that yoga cures a disease or removes glasses.
- Own theme (indigo, coral, lilac), for these pages only. Strips on 13 related pages. The Explore tile and menu line come from build_explore.py through _dev/work/explore/links/yoga.txt.
- Open: the owner is to read the safety points in _dev/work/yoga/to-check.md. After that, add the "Medically reviewed" line.

## 226. Elders' Corner as a full section, Sanskrit word of the day, Report a mistake (2026-12-27)
- Elders' Corner has its own marigold and green look and 11 new pages in English, Hindi and Gujarati: 12 gentle exercises with drawings and a slow count, eight word and number games, conversation cards, daily routine, sleep, food and water, medicines, hearing, eyesight after 60, company, phone fraud. The main page shows four small things for the day. Older page names are unchanged.
- Today page: Sanskrit word of the day (53 words from the Learn Sanskrit course).
- "Found a mistake on this page?" with a WhatsApp button at the end of every Sanatan, Sanskrit and Bright Kids page; the page name and address are filled in.
- Sources read: NHS strength and balance exercises, US NIDCD (sudden deafness), US FDA (medicines), Harvard Health (sleep), Press Information Bureau (1930, digital arrest).
- Open: the owner is to read the medical text and the Hindi and Gujarati. An old-songs game was removed the same day at the owner's request: no songs in this section. The food page follows the NIN Dietary Guidelines 2024 from general knowledge; compare it with the document.

## 225. Healthy Indian Kitchen (2026-12-27)
- Asked: a section on everyday Gujarati and Indian food for diabetes, blood pressure and eye health, and a diet zone with tips. All recipes vegetarian. The owner chose an inviting tone (no pressure on people who eat otherwise).
- NEW (11 pages, English, Hindi and Gujarati on one page): healthy-indian-kitchen.html (make-your-thali tool) and kitchen-diabetes-food, -blood-pressure-low-salt, -food-for-eye-health, -gujarati-dishes-made-lighter, -healthy-recipes (12), -one-week-menu (prints), -fasting-festivals-diabetes, -food-labels-shopping, -healthy-diet-tips, -eating-vegetarian-well. css/kitchen.css, js/kitchen.js, images/healthy-indian-kitchen.jpg, fonts/kitchen/ (Anek, OFL).
- Turmeric, brinjal and steel theme, on these pages only. Sources are named at the foot of each page (ICMR-NIN, RSSDI, WHO, FSSAI, NEI and others).
- Links: More menu, Explore and home page tiles, Patients' Zone card, a strip on five diabetes pages, sitemap, search.
- Open: the owner to read the medical points, the recipes, and the Hindi and Gujarati.

## 224. Home First Aid (2026-12-27)
- 21 new pages, each in English, Hindi and Gujarati: home-first-aid.html (main, 112 and 108, how to call, numbers to save), 19 emergencies, and a first aid box list with an emergency card to print.
- Each page: when to call 112, steps, drawings, what not to do, when to go to hospital, sources. A beat for CPR and timers for cooling, washing and rinsing.
- Steps checked against AHA 2025, Resuscitation Council UK 2025, NHS, the Government of India snake bite guideline, the National Rabies Control Programme, ICMR and NCDC.
- Links: a card on patientzone.html, sitemap, search; the tile and the menu line come from build_explore.py through _dev/work/explore/links/firstaid.txt. Eye emergencies link to the existing eye pages.
- Open: the owner is to read _dev/work/first-aid/to-check.md, and the Hindi and Gujarati. After that, add the "Medically reviewed" line.

## 227. Home Exercise, no equipment (2026-12-27)
- New clinic-side section for middle-aged men and women: home-exercise.html (plans of 15, 20, 30, 45 and 60 minutes, strong days and heart days, week, 12-week build-up, safety check, follow-along timer), home-exercise-moves.html (39 exercises, each with a moving figure) and home-exercise-safety.html. English, Hindi and Gujarati.
- No equipment anywhere, only a floor and a wall. No jumping, no head-down position, no breath holding. No promise of cure or weight loss.
- Links: Explore, home page tiles and More menu through _dev/work/explore/links/exercise.txt.
- Open: the owner is to read the medical points (safety page) and the Hindi and Gujarati.

## 228. Menu fix on clinic pages, made while building the 28 December zip (2026-12-27)
- The longer More menu, and the Eye and Dental menus, were partly covered by the trust strip or the language bar. Two rules at the end of css/clinic-refresh.css (now ?v=20261228) keep an open menu on top and let it scroll on short screens.
- One dead search entry (sanatan-bhagavata-purana.html, renamed earlier to sanatan-bhagavata-introduction.html) was removed.

## 229. Footer column "Family & Learning" (2026-12-28)
- Asked: remove the Medical Associations column from the bottom bar and link the newer sections there instead.
- _dev/tools/footer_family.py changes all pages with the footer; to add or remove a line, edit LINKS there and run it again.

## 230. Sanskrit banner without the orange line (2026-12-28)
- Asked: why does one orange line go through the whole Sanskrit banner title. It was a design touch (the top line of the
  letters, stretched across the banner). Removed; do not bring it back.
- The thin orange guide line in the handwriting box (js/sanskrit.js) is a writing aid and stays.

## 231. Home Exercise: new man and woman (2026-12-28)
- Home Exercise: the owner's own man and woman. Dhaval sent two pictures (dark hair, dark grey and teal sportswear); all 39 exercises now show 3D models made after them, with new share picture images/home-exercise-card.jpg. Files: images/exercise/model-*, js/home-exercise-body.js, js/home-exercise-figure.js, 3 pages with version tag 20261228d.
- The older files images/exercise/person-* are no longer used. They can stay; nothing has to be deleted.

## 232. Respectful Gujarati and Hindi (2026-12-28)
- Asked: Gujarati and Hindi should be more respectful, on the whole website. The site now speaks in tame / aap everywhere,
  to children too. About 1,300 Gujarati and 2,000 Hindi lines.
- Not changed: scripture, saints' words, story dialogue, proverbs, quoted phrases, Sanskrit grammar examples.

## 233. Family Health Planner (2026-12-28)
- Asked: pick a person's age and see which check-ups and vaccines are due, with a printable health record for each family member. 4 pages, English, Hindi and Gujarati.
- 66 entries by age, sex and health condition; saved people and dates stay in the browser (localStorage fh-family-v1). Own deep teal look on these pages only.
- Open: the owner is to read _dev/work/family-health/to-check.md, and the Hindi and Gujarati. After that, add the "Medically reviewed" line.

## 234. Calm Mind (2026-12-28)
- Nine new pages, each in English, Hindi and Gujarati, own lotus-and-water look. Breathing guide, five-senses steps, worry sorter, bedtime finder,
  two-week phone plan to print, ten Gita verses, and a help page with helplines.
- Open: the owner is to read _dev/work/calm-mind/to-check.md and ring Jeevan Aastha once. No "Medically reviewed" line until then.

## 235. 21-Day Family Habits (2026-12-28)
- family-habits.html: 21 small daily challenges in three weeks, six spare ones, who should ask a doctor first, what to do after day 21. English, Hindi, Gujarati.
- family-habits-chart.html: two A4 charts for the fridge (the 21 challenges; two habits to keep), with the family's names.
- Fridge-door look on these two pages only. Ticks and names stay on the reader's device.
- Open: the owner is to read _dev/work/family-habits/to-check.md. After that, add the "Medically reviewed" line.

## 236. Season by Season (2026-12-28)
- Asked: staying well in summer heat, monsoon and winter, including dengue, stomach infections and red eyes. 7 new pages, English, Hindi and Gujarati
  on one page: main page with this month's advice, summer, monsoon (find the standing water picture, weekly round), monsoon fever and dengue (which day of
  fever is it), stomach infections and safe water, winter, eyes in every season.
- Heat stroke steps, child fever and ORS amounts for children, festival eye care and conjunctivitis are linked, not repeated.
- Open: the owner to read _dev/work/seasons/to-check.md, and the Hindi and Gujarati. No "Medically reviewed" line until the owner agrees.

## 237. Healthy Yatra and Travel (2026-12-28)
- Seven clinic-side pages in English, Hindi and Gujarati, own milestone look. "Plan my yatra" helper, packing ticks, printable yatra health card.
- Doctor's points to check: _dev/work/yatra/to-check.md. Amarnath and Kailash rules are those of 2026: check every spring.

## 238. Caring for Someone at Home (2026-12-28)
- Asked: a section for families who care for someone at home. 11 new pages, English, Hindi and Gujarati on one page: main page, getting the room
  ready, bathing and dressing, mouth teeth and eyes, toilet diapers and catheter, feeding and safe swallowing, preventing bed sores, moving and
  lifting, when to call a doctor, looking after yourself, daily care chart (writes the turning times, prints on one A4 page).
- Falls, medicines, sleep, food and the family checklist are linked from Elders' Corner, not repeated.
- Open: the owner to read _dev/work/home-care/to-check.md, and the Hindi and Gujarati. No "Medically reviewed" line until the owner agrees.

## 239. Understand Your Reports (2026-12-28)
- Asked: families choose from a dropdown of 35 to 40 common tests, enter the result and get common advice, with a disclaimer to consult the doctor first.
  40 tests, English, Hindi and Gujarati. It asks age, sex, pregnancy, unit, and fasting, diabetes, fever or blood thinner where they matter; takes the lab's
  printed range; questions an unlikely unit before explaining; saves results only in the reader's browser; prints a list for the doctor.
- Open: the owner to read _dev/work/reports/to-check.md, and the Hindi and Gujarati. No "Medically reviewed" line until the owner agrees.

## 240. Two new books live: FAICO Cataract & Phaco, Paradoxes in Ophthalmology (2026-12-28)
- Asked: add FAICO Decoded: Cataract & Phaco Surgery (ASIN B0HY1WCV51) and Paradoxes in Ophthalmology: 150 Concepts That Seem Wrong Until You Understand Them (ASIN B0HY1Z4VDJ) to the book pages.
- FAICO cataract: the card on faico-decoded-books.html now has the five store buttons (Read a free sample added by amazon-store.js) and Book JSON-LD; Amazon lines in the FAICO boxes on decoded-series and mykindlebooks; table row; new FAICO card (data-i 11) and row in which-exam-book-chooser.html; book box on lens.html (which now loads amazon-store.js); carousel entry.
- Paradoxes: new page paradoxes-in-ophthalmology.html (built from ophthalmind.html by _dev/work/books-2026-12-28/build_paradoxes.py; text written from the Kindle description, no passages from the book); cover images/paradoxes-in-ophthalmology-cover.jpg and -thumb.jpg. Added as the fifth "learn ophthalmology differently" book (page, ItemList, mykindlebooks box, sitewide sidebar box "five books" on 785 pages, promote.py), in the chooser's viva card and table, on ophthalmology-books-outside-india.html, a pointer on viva-hot-seat.html, carousel, sitemap and search.
- Script: _dev/work/books-2026-12-28/add_two_books.py. Not yet checked: that both ASINs open the right Amazon pages (the owner to click once).

## 241. Staff daily work log page (2026-12-30)
- New unlisted page staff-log.html in the main folder, supplied by the owner and connected to a Google Apps Script web app. Not in menus, sitemap or site search, on purpose.
- Changes to the owner's version: the list pauses during a save (taps made then were lost), a Sign out button, a clear message and Try again when names do not load.
- Not yet checked: real Google, real phones, WhatsApp (the owner to test).

## 242. Animated operations, step by step (2026-12-30)
- Asked by the owner after seeing another group's animated DCR: the same for all operations, on existing simulator pages with present cases kept. Original drawings and text.
- 20 operations, 200 steps: DCR, probing, trabeculectomy, Ahmed valve, levator resection, frontalis sling, entropion, ectropion, recession, resection, phaco, MSICS, pterygium, PK, DSAEK, DMEK, vitrectomy, scleral buckle, evisceration, enucleation.
- New pages: animated-eye-surgery.html (hub), phaco-surgery-steps-simulator.html. Links on 15 related pages. Simulator count corrected to 118.
- Held for one combined upload zip; the owner will ask for it.

## 243. Animated operations, second set (2026-12-30)
- 28 more, asked for by the owner: open globe, lid margin tear, canalicular tear, chalazion, intravitreal injection, needle blocks, sub-Tenon's block, YAG capsulotomy, laser iridotomy, childhood cataract, Yamane, goniotomy, trabeculotomy, trabecular stent, DALK, cross-linking, LASIK, SMILE, ICL, macular hole, pneumatic retinopexy, endonasal DCR, inferior oblique recession; and five "how it works": aqueous flow and angle closure, pupil pathway, visual pathway, accommodation, how a retinal detachment forms.
- Total 48 animations, 412 steps, on 30 pages plus the hub; links on 38 related pages. No new pages in this set. Patient pages left alone.
- Held for the same combined upload zip.

## 244. Misplaced pages corrected (2026-12-31)
- Owner's report: the animated operations sat under "Cataract surgery" on surgery-simulator.html and eye-simulators.html. Now a section of their own by subspecialty, and a list on each of 9 subject pages.
- Whole-site check of trails, subject indexes, dashboard codes and hub tiles; corrections are in _dev/tools/fix_placement.py.
- Owner's choices the same day: wet lab, logbook, skill score sheet, OT assistant guide and eye anaesthesia are General (Z), not Lens; presbyopia drops are Optics; retinoblastoma genetics is under Oculoplasty and also Retina.
- Side-box page counts changed by a few on about 940 pages. Not shipped (counts only); they come right with the next large update, after build_surgplay.py.

## 244. Fees, booking, dental problem guide, how we sterilise (2026-12-31)
- Asked by the owner after comparing goeldentalcare.com. Four new pages: clinic-fees.html, book-appointment.html, dental-problem-guide.html, how-we-sterilise-dental-instruments.html. Text and drawings are original.
- "Plan your visit" strip on 35 existing clinic pages. Cataract packages pages (English, Gujarati) have a new Basic row from Rs 25,000; ranges updated on the pages that quote them.
- Fees live in one list: FEES in _dev/tools/build_clinic_easy.py. Change there and run it again (python3 -I _dev/tools/build_clinic_easy.py .). Safe to repeat. Run it LAST when building a full site, because it edits shared pages.
- Booking opens a ready WhatsApp message; nothing is stored or sent by the page.
- Confirmed by the owner (31 Dec 2026): all seven sterilisation steps; Rs 25,000 cataract = MICS with a basic IOL; LASIK Rs 40,000 is for both eyes; implant fee is without the crown.
- Eye test fees added (31 Dec 2026): glaucoma package Rs 6,000 both eyes; per eye: OCT 1,500, OCT angiography 2,500, perimetry 1,500, optical biometry 2,500. Strip now on 40 pages. The owner has approved the dental guide.
- Also added: topography 1,500 and YAG capsulotomy 3,500 and laser iridotomy 7,500 per eye; fundus photo 600 both eyes. Glaucoma package = RNFL OCT, perimetry, fundus photos. Strip now on 44 pages.
- Confirmed: biometry is not charged extra to patients who have their cataract operation here.
- Fee list is final (owner, 31 Dec 2026): anything not listed goes through the "Ask a fee on WhatsApp" button.
- Later (owner): before and after slider, patient videos, fees for patients from abroad.

## 245. Clinic-only home page, shorter More menu and footer (2026-12-31)
- Owner: the home page should carry nothing that is not about the clinic. The 21-card section and the floating books box are off index.html and index-gujarati.html. No page was deleted and no address changed.
- Fees, Book a visit and Dental problem guide sit just below the banner on both home pages. "How we sterilise" moved from the home strip to the Patients menu group.
- More menu on 652 clinic pages: Patients (10), Doctors (4) and one Family & Learning link to explore.html. Tap to open on phones, columns on computers.
- Footer on 1,633 pages: the Family & Learning column is now one link in Patients' Zone.
- Also fixed: on phones a long open menu could not be scrolled to its end once the page had scrolled; the fixed bar could go under the trust strip.

## 246. LASIK flap hinge: nasal or superior (2026-12-31)
- Owner uses a Moria microkeratome with a nasal hinge. The LASIK animation now offers both: nasal (linear microkeratome, shown first) and superior (femtosecond laser). Link to one with #operation=lasik&option=superior.
- core.js: an operation may carry `vary` (versions). It stays one operation, so totals are still 48. steps.json holds the versions; build_surgplay.py writes both in words.
- surgsim.js: microkeratome case = nasal hinge, femtosecond case = superior hinge. New section "Nasal or superior hinge?" on the page between the hinge markers.

## 247. Family & Health box in the sidebar (2027-01-01)
- Asked by the owner: more exposure for the family pages from the sidebar of the eye and dental pages. Clinic and patient boxes stay above; Family & Health, then My Books, below.
- One box with six links and See all (explore.html) on 90 pages, in English, Gujarati or Hindi by page language. It replaces the separate Bright Kids Corner and Sanatan Gyan Corner boxes. The home pages stay clinic-only.
- Built by _dev/tools/build_family_side.py; look in css/family-side.css. build_bright_kids.py and build_sanatan.py no longer add sidebar boxes.

## 248. Clinic search, insurance forms and lens notes (2027-01-01)
- Owner: could reach the Cashless Help Desk only from the blog. Now in the More menu (Patients), at the top of cashless-facilities.html and in the cashless box of 187 pages. Search button in the menu bar of 652 clinic pages, label in the page's language, visible on phones.
- Search ranks titles first, accepts words in any order, and an insurer or TPA name opens its own card. 43 entries added.
- Help desk: Cashless and Reimbursement groups on all 43 cards, plus a filter. All 66 saved PDFs were opened. Found: bajaj-claim.pdf is only an intimation letter; magma-claim.pdf is Part B only; fhpl, mediassist and sompo claim files are Part A only; indusind-claim-a.pdf holds both parts (dead Part B link removed); generali has one patient form; digit-claim.pdf and oriental-claim.pdf are the same IRDAI standard form.
- Linked, not hosted (the cloud cannot download them): Star and Galaxy claim forms, Galaxy pre-auth, Magma claim A and B and Zurich Kotak pre-auth (Paramount TPA's site), Bajaj claim A and B (Bandhan Bank's site). Each was read before linking.
- Still without an own form: cashless for Shriram and Kshema (and the four public sector insurers); reimbursement for Kshema and Narayana, and for TPAs Ericson, Good Health, Health Assist, Health India, MDIndia, Medsave, Paramount, Vidal, Volo (card says to use the insurer's form).
- Owner's notes: insurance limit and lens choice, three things behind a good result, fixed fees the same for everyone (confirmed by the owner). Left out on purpose: any hint that care suffers when a patient bargains.
- Menu bar between 992 and 1199 px no longer wraps to two lines.

## 249. Patient guides from the blog linked on clinic pages (2027-01-01)
- Owner: some patient pages sit in the RPC Rounds blog; link them from the clinic. 20 guides found that are written for patients. 65 clinic pages show the 1 to 4 that fit; patientzone.html and eyeinformation.html list all 20; "Eye Health Guides" added in More > Patients. Gujarati and Hindi pages use the Gujarati or Hindi version where one exists, and say "in English" where not.
- Not linked, because the text is written for doctors although patients ask about it: eyelid-twitching-myokymia, headache-and-the-eyes, visual-snow-and-unusual-visual-symptoms, watering-eye-adults-approach, weight-loss-drugs-bariatric-surgery-eye, semaglutide-naion, presbyopia-eye-drops, myopia-control-2026. Optician pages also left out: sunglasses, spectacle lens types, new glasses not suiting.
- No dental page for patients exists in the blog.

## 250. Where will I need glasses? Pictures for each lens (2027-01-01)
- Asked by the owner: choose an IOL and see pictures of what needs glasses and what does not, joined to the IOL vision simulator.
- New section #glasses on iol-vision-simulator.html: 5 lens choices, 12 everyday tasks in three groups (usually no glasses, sometimes, usually glasses), astigmatism none / toric / not corrected, night note, comparison table, sources (read in PubMed, 1 Jan 2027).
- Linked both ways with the simulator; direct links such as iol-vision-simulator.html#glasses-multi.
- Gujarati and Hindi: see 252.
- One EDOF choice and one Multifocal / Trifocal choice (owner, same day: too many options confuse). Joined in the pictures, the simulator, its table and FAQ. Ratings follow the more careful of the two types; the night line says designs differ, and a line says a trifocal is usually better at computer distance. Old links (#glasses-edofnd, -edofd, -bifocal, -trifocal) still open the right choice.
- Disclaimer shown with every lens, at the owner's wish: clear vision also depends on the retina, optic nerve, cornea and the rest of the eye. Keep it.
- "Which lens fits my daily life?" (#choose, owner, same day): the patient ticks tasks to do without glasses and answers five questions; the page shows a best match and one alternative as "Lens types to discuss with your doctor". Same pictures and ratings as the guide. Rules are in suggest() in js/iol-glasses.js: the simplest lens wins unless another covers more; an eye problem leaves only the two monofocals; night driving or dislike of halos removes multifocal / trifocal. Nothing is saved or sent. The disclaimer that the doctor decides stays with the result.

## 251. Lens chooser linked from all eye and cataract pages (2027-01-01)
- Asked by the owner ("try to link this in all eye-cataract pages").
- A box with a button on 15 pages about cataract and lenses (list in `_dev/tools/link_lens_chooser.py`); the sidebar lens card on 69 eye pages now opens the chooser, with a second link to the road simulator; "Which Lens Fits Me?" in the Eye menu after "IOL Lens Types Guide" on all clinic pages.
- Left out on purpose: blog pages for doctors, dental pages, cards on the home pages.

## 252. Lens chooser and glasses pictures in Gujarati and Hindi (2027-01-01)
- Agreed by the owner. Pages which-lens-fits-me-gujarati.html and which-lens-fits-me-hindi.html: chooser, pictures (words in the drawings too), table, both disclaimers. Same rules and ratings as the English page.
- Linked from the boxes, sidebar cards and menu of the Gujarati and Hindi pages, from patient-leaflets.html and the leaflet rows. The road simulator stays in English and the links say so.
- Waiting for the owner to check the wording. No "reviewed by" line until then.

## 253. Five cataract packages from the owner's sheet (2027-01-01)
- Premium Freedom 1,00,000 to 1,20,000 (toric 1,20,000 to 1,40,000), Monofocal Advanced / Active 60,000 (75,000), Standard HD 45,000 (60,000), Standard Comfort 30,000 to 35,000, Essential Care 25,000. Medicines and goggles (about 500) currently free.
- The old aspheric and yellow packages are merged into Standard HD 45,000; whether the lens is aspheric, yellow or both depends on the company (owner).
- Replaced: Basic lens with MICS 25,000, Monofocal Spheric 35,000, Aspheric 40,000, Aspheric Yellow 45,000, Enhanced Monofocal and its Yellow version 60,000, and "quoted after biometry" for toric, EDOF, multifocal and trifocal.
- International pages: same prices, without the 25,000 package, in rupees and about US dollars at 95.
- Owner confirmed the range as per the list: 25,000 to 1,20,000, up to 1,40,000 with toric.

## 254. Patient leaflets on eyelid twitching, headache and watering eyes (2027-01-01)
- Agreed by the owner. The blog pages on these topics are for doctors, so patients now get clinic leaflets in plain words, in English, Gujarati and Hindi.
- New: eyelid-twitching, headache-from-eyes, watering-eyes-gujarati, watering-eyes-hindi and the other language versions (8 pages). watering-eyes.html existed (5 Nov 2026, adults only): same address, now with babies, home care, warning signs and an original drawing of the tear drain.
- Linked from the leaflet library, Patients' Zone, Eye & Related Diseases, netragyan, the "Helpful guides" boxes (23 guides on 85 clinic pages) and the blog's guide list. The three doctors' pages link to the leaflets.
- Facts checked on 1 Jan 2027 with NHS, NICE, EyeWiki, Mayo Clinic, patient.info, Glaucoma Research Foundation, Hull NHS and PubMed abstracts.
- Text read and approved by the owner (1 Jan 2027); "Medically reviewed" line on all nine pages. The owner wants HTML pages only, no PDFs.

## 255. More symptom pages, eye and dental (2027-01-01)
Owner: "you can also add such similar issue's pages if you feel...to get better SEO when patient search for these terms".
- 39 new pages (13 topics in English, Gujarati and Hindi where no page existed, plus Hindi floaters). List and rules: CLAUDE.md, "More symptom pages".
- Older pages kept at their own address and linked: floaters.html (new title and description only), floatersgujarati, styegujarati, conjunctivitis (three languages), chalazion, dental-problem-guide, eight dental treatment pages, dentalinformation.
- Status: eye text approved by the owner (1 Jan 2027), review line added. Clove oil advice changed at the owner's request (toothache pages and dental-problem-guide). Dental text reviewed by Dr Dhara Patel (confirmed by the owner, 1 Jan 2027), review line added. Ready for the next upload.

## 256. Patient animations, eye and dental (2027-01-02)
- Asked by the owner ("patient explanation animations ... whole sections for patient education"). Three samples shown on 1 Jan; the owner chose "Yes, make the rest" on 2 Jan and wrote "all are good .. go ahead" and, when asked about Dr Dhara Patel, "yes...go for both eye n dental pages animations - all are okay".
- 18 topics. Eye operations: cataract, pterygium, LASIK, eye injection, glaucoma laser. Eye tests: vision and glasses, air puff pressure, dilated check, OCT, field test, lens measurement. Dental: scaling, filling, root canal, crown, implant, extraction, braces.
- Reviewer lines on all 18 topics: eye Dr Dhaval Patel, dental Dr Dhara Patel (the owner confirmed both on 2 Jan 2027).
- A filling has no treatment page of its own, so that animation is only on the section page.

## 257. Daily Life Hacks (2027-01-02)
- Owner approved the list (2 Jan 2027) and asked for car, two-wheeler and journey tips, a colourful animated page, and the tips from the rest of the site in one place.
- New page daily-life-hacks.html, 15 groups, every hack with its own animated drawing. Short health and eye hacks link to their full pages.
- Full-screen player, search, saved hacks, today's hack, leaving check with a card to print, WhatsApp link to one hack.
- Tile on explore.html, sitemap and search entry. Not in the menu, footer or home page.
- Also linked in the Family & Health sidebar box (added with the 2 January zip; to undo, remove its line in LINKS of `build_family_side.py` and run it).

## 258. Tips for myopia-control glasses (2027-01-02)
- From Udenia H et al., Rom J Ophthalmol 2026;70(4):498-518 (doi 10.22336/rjo.2026.70), sent by the owner. Trial figures for HAL wear time, 6-year DIMS and rebound checked against the PubMed abstracts.
- Parents: myopia.html#myopia-glasses-tips. Doctors: myopia-control-2026.html#lens-tips. Wear advice in the spectacle guide changed from 10-12 hours to 12 hours or more.
- Approved by the owner; lines that followed the article closely were rewritten, and the checklist order is our own. Article credited and linked on both pages.
- Gujarati and Hindi pages not changed.
