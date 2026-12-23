# sadbhaavclinic.com: working rules for Claude Code

Static HTML site for Sadbhaav Eye & Dental Clinic (Dr Dhaval Patel, ophthalmology; Dr Dhara Patel, dentistry), served by GitHub Pages from this repository (custom domain in `CNAME`). The full change history is in `_dev/website-queue.md` (entries 65–158). Read the "After FINAL-10" section and "Still open" before starting.

## Git
- The owner pushes to GitHub himself. Do not push or merge unless he asks. Work on a branch; when a job is done, tell him which files changed.
- `_dev/` holds build scripts and sources. Jekyll does not publish folders starting with `_`, and `_config.yml` also excludes `CLAUDE.md` and `_dev`. Never delete `CNAME` or `_config.yml`.

## Before running any script in `_dev/tools`
The scripts were written in a cloud workspace and use absolute paths. Recreate them once per session (run from the repo root):
```
mkdir -p /home/claude/site
ln -sfn "$PWD" "/home/claude/site/sad website copy 12"
ln -sfn "$PWD/_dev/tools" /home/claude/tools
ln -sfn "$PWD/_dev/work" /home/claude/work
```
If symlinks are not possible, replace those paths in the script you need. Run Python with `-I`. Node and Playwright (Chromium) are used for checks and screenshots.

## Site structure and themes
- Clinic pages: orange/brown, `<body class="theme-clinic refresh">`, `css/clinic-refresh.css`. English, Gujarati (`*gujarati*.html`, lang="gu") and a few Hindi pages.
- RPC Rounds blog (doctors, students, allied staff): blue, `css/section-themes.css`. Optometry and allied pages teal; MBBS pages purple.
- Icons: Font Awesome Free 6.7.2 is self-hosted in `fontawesome/` (all.min.css + v4-shims.min.css, ?v=20261207). Do not add the Font Awesome kit script or a CDN copy back (the free kit hit its pageview limit).
- Fonts are self-hosted (9 Dec 2026): `fonts/fonts.css` + `fonts/google/*.woff2` (Roboto 300–700, Poppins 500–700, OFL). Share buttons are plain links (`.share-links`, `js/share-links.js`); ShareThis is gone. Do not add Google Fonts links or the ShareThis script back. After any build, run `python3 -I _dev/tools/selfhost_heads.py .` (safe to repeat); check.py flags any page that still has them. Google Analytics and the contact-page Google Map stay.
- In-text links are underlined site-wide by one rule at the end of `css/section-themes.css` (classless links inside p, li, td, .dr-note, .faq-answer). Give a link a class only when it should not look like a text link (buttons, chips, cards).
- When a CSS or JS file changes, bump its `?v=` cache tag on every page that loads it (current: main.js 20261208 (dropdown click fix), section-themes.css 20261223, fonts.css 20261209, share-links.js 20261209, clinic-refresh.css 20261124c, surgsim.js 20261201, clinicsim.js 20261221, amazon-store.js 20261209b, site-extras.js 20261201, book-carousel.js 20261201, iol-vision-sim.js 20261202b, retinoscopy-sim.js 20261221, bvsim.js 20261221b, dx-hess.js 20261221, dx-oct.js 20261221, pathways.js 20261221, mocktest.js 20261130, rhexis3d.js 20261221, eye3d.js 20261221).

## Contacts
- Clinic pages: WhatsApp and callback +91 70169 12180, sadbhaavclinic@gmail.com.
- Blog pages: no WhatsApp; drdpatel87@gmail.com.
- Address: SF 5-6, Second Floor, Palladium Business Hub, opposite PVR Cinema, above Pantaloons, Visat-Gandhinagar Highway, Motera, Ahmedabad 382424. Free parking in Palladium's two basements; three lifts. Hours Mon–Sat 10:00–1:00 and 5:00–8:00; Sunday closed.
- GIC empanelled (Common Empanelment No. 1016644, from 12 Nov 2026); always add "subject to policy terms and pre-authorisation"; eye care only.

## Content rules
- British spelling everywhere, except the US-aimed pages listed in `_dev/tools/check.py` (okap-abo-decoded and its sample mock, okap-study-plan, abo-written..., nbeo..., ophthalmology-rotation-guide..., usmle..., us-ophthalmology-residency...).
- "25,000+ cataract surgeries"; never mention CFS / Centre for Sight.
- No newsletter, "coming soon", "coming next" or "updated yearly" promises. Add a book only when it is live with its ASIN.
- No dates or counts printed inside images. No images from the internet; drawings must be original. Never publish real patient data.
- Third-party books, decks, websites and simulators are used only as topic checklists; all text is written fresh.
- Clinic patient pages: plain sentences, every medical term explained; never drop important details to shorten. No doctors' notes on clinic pages. Blog pages that link to clinic pages label the link "(patient page)".
- NMC advertising guidelines: no comparative claims ("best", "one of the few"); the owner is keeping counters, testimonials and review quotes for now and will revisit.
- Book ranks are either a standing fact or dated ("In November 2026 …").
- Structured data: no property may appear twice in a JSON-LD block (check after every edit).

## Amazon
- Tags: India dhavalb20-21, US dhavalb20-20, UK dhavalb2007-21, Canada dhavalb200c-20; Australia and other stores untagged. Tags only on clickable links, not in JSON-LD.
- `js/amazon-store.js` picks the reader's store and re-adds tags; `js/site-extras.js` routes amazon.in links by country (Kindle links for ae, sa, sg, eg, pl, se, com.tr, com.be go to Amazon.com). Any page with Amazon links loads amazon-store.js. It also adds a "Read a free sample" button (Amazon Kindle preview, read.amazon.com/kp/embed, read.amazon.in for India readers until 26 Feb 2027) to every row of `.bp-btn`, `.ov-btn` or `.book-card-btn` buy buttons for a single Kindle book.
- Readers abroad: `ophthalmology-books-outside-india.html` lists the books by exam and region with all five store buttons, a which-store table and buying FAQ (built by `_dev/tools/make_intl_books.py` from which-exam-book-chooser.html; hand edits are fine after that). Add new exam books there too. Book JSON-LD: `url` is the book's page on this site and `sameAs` lists the five Amazon stores (`_dev/tools/book_ld.py`).
- Amazon.in stops selling Kindle eBooks after 26 Feb 2027; the scripts switch India readers to Amazon.com automatically. In March 2027: remove the static "until 26 February 2027" sentences and the blog home note #kindle-india-note.

## Building and checking
- Blog pages are built with `_dev/tools/build_generic.py` through the batch scripts (batche–batchl). After building: run selfhost_heads.py (sets section-themes.css to ?v=20261223, self-hosts fonts and share links), add the page to `NEW` in `_dev/tools/bk/register.py`, then run register.py, promote.py, okat_bestseller.py <site>, hub_index_sync.py, audience_books.py.
- Do not re-run batchf.py (it would overwrite hand edits on surgery-simulator.html).
- IOL and ICL loading simulators: sources `_dev/work/ld-*.js`, built (with their pages, hub tiles, pointers and sitewide counts) by `_dev/tools/build_loadsims.py <site>`; then run hub_index_sync.py and selfhost_heads.py. js/loadsim.js ?v=20261209.
- Hands-on skill simulators (11 pages: scrubbing/gowning/draping, phaco and microscope setup, CTR/Malyugin/hooks, glued/Yamane IOL, intracameral and MMC/5-FU dilutions, punctal plugs and BCL, corneal scraping, keratometry and A-scan, Schiotz and iCare, spectacle measurements, cross-linking): sources `_dev/work/sk-*.js` and page text `_dev/work/sk-pages.json`, built by `_dev/tools/build_skillsims.py <site>` (pointer boxes class sk-ptr); then run hub_index_sync.py and selfhost_heads.py. js/skillsim.js ?v=20261209.
- Simulators: sources in `_dev/work` (c-*.js, m-*.js, *-core.js); `_dev/tools/build_sims.py` assembles js/clinicsim.js and js/surgsim.js. IOL vision simulator: `cat _dev/work/ivs-scene.js _dev/work/ivs-engine.js > js/iol-vision-sim.js`; page from `_dev/tools/build_ivs.py`.
- 3D capsulorhexis simulator: source `_dev/work/rhexis3d.js`, bundled with Three.js into `js/rhexis3d.js` (steps in `_dev/tools/build_rhexis3d.md`). Its page falls back to the 2D SURGSIM.rhexis when WebGL is missing.
- 3D eye muscle, IOL/ICL and gonioscopy simulators: sources in `_dev/work/eye3d/`, bundled with Three.js into one file `js/eye3d.js` (steps in `_dev/tools/build_eye3d.md`). Pages: extraocular-muscles-3d-simulator.html, iol-icl-placement-3d-simulator.html, gonioscopy-3d-simulator.html; each falls back to its 2D simulator when WebGL is missing.
- Pathway explorers: `_dev/work/pathways.js` is copied as is to `js/pathways.js` (PATHW.fields on the perimetry page, PATHW.pupils on the RAPD page). Teaching colours live in dx-hess.js (DXH.toggle), dx-oct.js (DXO.tap, DXO.toggle; the B-scan keeps a label map), c-motility.js (muscle map, forced duction), retinoscopy-sim.js and bv-refr.js (coach lines).
- Before telling the owner a job is done: `python3 -I _dev/tools/check.py .` (baseline: broken links 0, sitemap-missing 0, us-spelling 21, blog-has-whatsapp 1, cataract-count 16), a JSON-LD duplicate-key check, a browser test for JS errors, and a 390 px phone-width check.
- New pages go in sitemap.xml and site-search/search-index.json; blog pages also in the dashboard (register.py does this).

- Clinical protocols (21 Dec 2026): hub `clinical-protocols.html` and 26 `*-protocol.html` pages with HTML flowcharts (`css/protocols.css?v=20261221`) and a Print this protocol button (clean A4 print view; no PDFs hosted on the site). Text lives in `_dev/work/protocols/pdata1-3.py`; build with `_dev/tools/batchv.py`, then register.py, hubsync, `_dev/tools/linkv.py`, selfhost_heads.py (queue item 198). Practise links and case quizzes: `_dev/work/protocols/pextra.py`, applied in place with `python3 -I _dev/tools/protocol_extras.py <site>` (also built by ph.py; queue item 201).

- FAICO Decoded (21 Dec 2026): `faico-decoded-books.html` shows the 10 subspecialty books (covers `images/faico-decoded-<key>.jpg`, keys comprehensive, cataract, refractive, cornea, glaucoma, retina, uvea, paediatric, oculoplasty, neuro) and a free 20-question D3 sample mock per book (all sets in one `#faico-sets` JSON block; the page script swaps them into js/mocktest.js; localStorage keys rpc-mock-faico-hard-<key>). The owner asked for the page before the books are live, an exception to the "only when live with its ASIN" rule. When an ASIN arrives, replace that book's `.fd-status` span with the five store buttons (class bp-btn, tags as above) and add Book JSON-LD. Built by `_dev/work/faico/build.py` from the book .docx files (parse.py, select.py, balance.py; balance.py reorders options so answer letters are even and rewrites the "why not" letters).

## Retired pages (merged 16 Dec 2026; now redirect stubs, keep them)
procedure-preparation-checklist → pre-operative-guide; nasolacrimal → congenital-nasolacrimal-duct-obstruction; electrophysiology-reference → electrophysiology-made-easy; uveitis → uveitis-made-easy; disc-drusen-vs-papilloedema → papilledema. They are out of the sitemap, search index and dashboard. Some older build scripts in `_dev/tools` still name these slugs; if you re-run one, point its links at the new page.

- Six clinical tools (16 Dec 2026): ocular-trauma-score-calculator, ocular-hypertension-glaucoma-risk-calculator, giant-cell-arteritis-classification-calculator, thyroid-eye-disease-activity-severity-calculator, uveitis-immunosuppression-monitoring-planner, surgical-logbook-cataract-outcome-audit. Built from hydroxychloroquine-dose-calculator.html as template by `_dev/work/newtools/make.py <site>` (page text in `_dev/work/newtools/bodies/`, settings in pages.json); `link.py <site>` adds hub tiles, pointer boxes (class rpc-newtool), dashboard, sitemap and search entries. Both scripts read `/tmp/gen/`: change that path if you re-run them. The logbook keeps cases only in the browser (localStorage key rpc-surgical-logbook-v1).

- Traumatic macular hole guide (17 Dec 2026): `traumatic-macular-hole.html`, built by `_dev/tools/batchr.py` from `_dev/work/h6-traumatic-mh.html` (has an observe-or-operate teaching helper and a quiz). Registered with register.py (subspecialties R and T). For hub indexes use `_dev/work/newtools/hubsync.py`, which also covers oculartrauma.html; `_dev/tools/hub_index_sync.py` skips the trauma hub.

- Blunt trauma set (18 Dec 2026): commotio-retinae-choroidal-rupture-retinal-dialysis, traumatic-cataract-lens-subluxation, angle-recession-glaucoma, laser-pointer-solar-retinopathy. Built by `_dev/tools/batchs.py` from `_dev/work/h7`–`h10` (each page entry carries its register codes and the pages that get a Related Posts line).
- Everyday clinic gaps (18 Dec 2026): cystoid-macular-oedema-after-cataract-surgery, polypoidal-choroidal-vasculopathy-pcv, steroid-induced-glaucoma, toxic-optic-neuropathy-ethambutol-methanol, vitreous-haemorrhage-causes-work-up. Built by `_dev/tools/batcht.py` from `_dev/work/h11`–`h15`. Keep US spellings out of citation titles too (check.py counts them).
- 45 gap topics (18 Dec 2026): glaucoma (NVG, malignant/plateau, ICE, JOAG, uveitic, ghost cell), retina (MacTel, Coats, XLRS, lamellar/VMT, pachychoroid, GRT, vasculitis, PAMM/AMN, radiation, RAM, silicone oil, endogenous and post-traumatic endophthalmitis, dengue), cornea (EKC, Mooren, band keratopathy, LSCD/SLET, Demodex, exposure, bullous, contact lens keratitis), cataract complications (IFIS, suprachoroidal haemorrhage, TASS, dropped nucleus, UGH, Descemet detachment, capsular block, IOL opacification), neuro/orbit (transient vision loss, CCF, migraine aura, CVI, orbital tumours, mucormycosis), ARN, abusive head trauma, HLA-B27 uveitis. Built by `_dev/tools/batchu.py` with specs in `batchu_spec.py` from `_dev/work/j01`–`j45`; flashcards come from each page's key60 bullets and Related lists from the links in the content. Links to clinic pages carry "(patient page)".
- Learning tools and patient plan (23 Dec 2026, queue 202): `make-my-own-test.html`, `my-progress.html`, journal club and surgical skill score sheet pages; `js/qbank/` and `js/flashcards.json` come from `_dev/tools/build_banks.py . --anki`: rerun it after adding quiz or flip-card pages. My Surgery Plan (EN/GU/HI) schedule lives only in `js/surgery-plan.js` (STAGES, VISITS). Protocols are now 33. Daily case bank: 100 cases.

- Look polish (23 Dec 2026, queue 203): `css/home-polish.css?v=20261223` is loaded only by index.html and index-gujarati.html (light feature cards, one-line top bar, shorter banner, smaller gaps). RPC Rounds headings are now Poppins and body text weight 400; the rules are the "BLOG: reading polish" block at the end of `css/section-themes.css`. Tag 20261223 on every page.

## Planned next (from the owner, 2 Dec 2026)
- My Surgery Plan: cataract version is live-ready (23 Dec 2026). Still possible: the same for injections, YAG, pterygium and LASIK/ICL, once the owner gives those schedules.
- "Our equipment, explained" page (needs the owner's machine list).
- Optional "Rate your visit" Google review button (owner to decide).
- Optional: owner's own day/night road photos for the IOL vision simulator.
