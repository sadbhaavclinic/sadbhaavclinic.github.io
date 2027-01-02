#!/usr/bin/env python3
"""Cashless Help Desk: two groups, Cashless and Reimbursement, on every insurer and TPA card, and the company entries in the site search.
Usage: python3 -I _dev/tools/cashless_groups.py <site folder>
Sorting is in _dev/work/cashless/groups.py. Works on the page in place and is safe to run again. Run it after build_cashless.py
(that script writes the old ungrouped buttons) and after any tool that rewrites site-search/search-index.json."""
import html, importlib.util, json, os, re, sys
sys.dont_write_bytecode = True
S = sys.argv[1]; P = "cashless-help-desk-insurance-forms-india.html"
sp = importlib.util.spec_from_file_location("groups", os.path.join(S, "_dev/work/cashless/groups.py")); G = importlib.util.module_from_spec(sp); sp.loader.exec_module(G)
rd = lambda f: open(os.path.join(S, f), encoding="utf-8", newline="").read()
def wr(f, t): open(os.path.join(S, f), "w", encoding="utf-8", newline="").write(t)
E = lambda s: html.escape(s, quote=True)
IRDAI = ("https://irdai.gov.in/documents/37343/365525/Modification+of+existing+format+for+%E2%80%9CRequest+for+Cashless+Hospitalization+f.pdf/"
         "4006c458-334a-b89b-b793-b822c93f4458?version=1.0&t=1631531182821&download=true")
def btn(u, label, name, latest=""):
    if u == G.STD: return '<a class="cf-btn cf-btn-std" href="%s" target="_blank" rel="noopener">IRDAI standard cashless request form <small>PDF</small></a>' % E(IRDAI)
    if u.startswith("http"):
        return '<a class="cf-btn" href="%s" target="_blank" rel="noopener" aria-label="%s: %s">%s%s</a>' % (E(u), E(name), E(label), E(label), " <small>PDF</small>" if u.endswith(".pdf") else "")
    assert os.path.exists(os.path.join(S, "images/cashless", u)) or u in HOSTED, u
    std = label.startswith("IRDAI")
    o = '<a class="cf-btn%s" href="images/cashless/%s" download aria-label="%s: %s">%s <small>PDF</small></a>' % (" cf-btn-std" if std else "", u, E(name), E(label), E(label))
    return o + ('<a class="cf-latest" href="%s" target="_blank" rel="noopener" aria-label="Latest %s from %s">latest</a>' % (latest, E(label[0].lower() + label[1:]), E(name)) if latest else "")
HOSTED = set(rd("_dev/work/cashless/hosted.txt").split())
t = rd(P); LATEST = {}; names = {}; rep = []
def card(m):
    c = m[0]; k = re.search(r'id="cf-(\w+)"', c)[1]; typ = re.search(r'data-t="(\w+)"', c)[1]
    name = html.unescape(re.search(r"<strong>(.*?)</strong>", c)[1]); names[k] = name
    b = re.search(r'(?s)<div class="cf-btns">.*?</div>(?=<div class="cf-line)|<!--cg-->.*?<!--/cg-->', c)[0]
    for f, l in re.findall(r'href="images/cashless/([\w-]+\.pdf)"[^>]*>[^<]*<small>PDF</small></a><a class="cf-latest" href="([^"]*)"', b): LATEST[(k, f)] = l
    page = re.search(r'<a class="cf-btn cf-btn-o" .*?</a>', b); L = lambda f: LATEST.get((k, f), "")
    # cashless
    if k in G.CASHLESS: fs, note = G.CASHLESS[k]
    elif typ == "psu": fs, note = [(G.STD, "")], G.PSU_NOTE
    else: fs, note = [(k + "-preauth.pdf", "Pre-auth form")], ""
    c1 = "".join(btn(u, l, name, L(u)) for u, l in fs); n1 = note; s1 = fs
    # reimbursement
    if k in G.REIMB: fs, note = G.REIMB[k]
    elif k in G.BOTH: fs, note = [(k + ("-claim-a.pdf" if k == "indusind" else "-claim.pdf"), G.AB)], ""
    elif k in ("abhi", "zk"): fs, note = [(k + "-claim-a.pdf", G.A), (k + "-claim-b.pdf", G.B)], ""
    else: assert typ == "tpa", k; fs, note = [], G.TPA_NOTE
    c2 = "".join(btn(u, l, name, L(u)) for u, l in fs)
    rep.append((name, [l or u for u, l in s1], [l for u, l in fs], n1, note))
    grp = lambda cls, h, b_, n: '<div class="cf-g %s"><p class="cf-gh">%s</p>%s%s</div>' % (cls, h, '<div class="cf-btns">%s</div>' % b_ if b_ else "", '<p class="cf-gn">%s</p>' % E(n) if n else "")
    new = "<!--cg-->" + grp("cf-g-c", "Cashless <small>before treatment</small>", c1, n1) + grp("cf-g-r", "Reimbursement <small>after paying the bill</small>", c2, note) + \
          ('<div class="cf-btns cf-all">%s</div>' % page[0] if page else "") + "<!--/cg-->"
    return c.replace(b, new)
t, n = re.subn(r'<div class="cf-card".*', card, t); assert n == 43, n

CSS = """<style id="cf-g-css">
.cf-g{border-left:4px solid #1D4E89;background:#F4F8FC;border-radius:0 8px 8px 0;padding:7px 10px 3px;margin:6px 0}
.cf-g-r{border-left-color:#B45309;background:#FDF6EC}
.cf-gh{margin:0 0 4px;font-weight:700;font-size:13.5px;color:#1D4E89;line-height:1.3}.cf-g-r .cf-gh{color:#8A3F06}.cf-gh small{font-weight:400;color:#4a5a6a}
.cf-g .cf-btn{background:#fff}.cf-g .cf-btn:hover{background:#1D4E89}.cf-g-r .cf-btn{border-color:#B45309;color:#8A3F06!important}.cf-g-r .cf-btn:hover{background:#8A3F06;color:#fff!important}
.cf-gn{margin:0 0 6px;font-size:12.5px;line-height:1.45;color:#4a5a6a}.cf-all{margin-top:8px}
.cf-card{scroll-margin-top:125px}
.cf-grid.only-c .cf-g-r,.cf-grid.only-r .cf-g-c{display:none}
.cf-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin:10px 0 14px}.cf-two .cf-g{margin:0;padding:10px 14px}.cf-two p{margin:0 0 4px;font-size:14.5px}.cf-two .cf-gh{font-size:16px}
.cf-gf-l{font-size:13.5px;font-weight:600;color:#33475b}
@media (max-width:767px){.cf-f,.cf-gf{min-height:40px}.cf-g .cf-btn{padding:8px 11px}.cf-g .cf-latest{padding:8px 4px}}
</style>"""
t = re.sub(r'(?s)<style id="cf-g-css">.*?</style>\n?', "", t); t = t.replace("</head>", CSS + "\n</head>", 1)
TWO = """<!--cg2--><div class="cf-two"><div class="cf-g cf-g-c"><p class="cf-gh">Cashless form</p><p>Sent before treatment. The patient and the hospital fill the pre-authorisation form, and the hospital sends it to the insurer or TPA for approval.</p></div>
<div class="cf-g cf-g-r"><p class="cf-gh">Reimbursement form</p><p>Sent after the patient has paid the bill. The patient fills Part A and the hospital fills Part B. Send it with the bills, discharge summary and reports.</p></div></div>
<p style="font-size:14px"><strong>Cashless case closing?</strong> Some claim forms ask the hospital for Part B with the original pre-authorisation form in place of Part A.</p><!--/cg2-->
"""
t = re.sub(r"(?s)<!--cg2-->.*?<!--/cg2-->\n?", "", t)
t, n = re.subn(r'(<h2 class="grad-section" id="companies">.*?</h2>\n)', lambda m: m[1] + TWO, t, count=1); assert n == 1
GF = '<div class="cf-tools cf-gfs" role="group" aria-label="Kind of form"><span class="cf-gf-l">Show forms:</span><button type="button" class="cf-f cf-gf" data-g="" aria-pressed="true">Both</button><button type="button" class="cf-f cf-gf" data-g="only-c" aria-pressed="false">Cashless</button><button type="button" class="cf-f cf-gf" data-g="only-r" aria-pressed="false">Reimbursement</button></div>\n'
t = re.sub(r'<div class="cf-tools cf-gfs".*\n', "", t)
t = t.replace('<p class="cf-count" id="cf-n"', GF + '<p class="cf-count" id="cf-n"', 1)
t = t.replace("fs=document.querySelectorAll('.cf-f')", "fs=document.querySelectorAll('.cf-f:not(.cf-gf)')", 1); assert ".cf-f:not(.cf-gf)" in t
JS = """<script id="cf-g-js">(function(){var g=document.querySelector('.cf-grid'),b=[].slice.call(document.querySelectorAll('.cf-gf'));b.forEach(function(x){x.addEventListener('click',function(){g.classList.remove('only-c','only-r');var c=x.getAttribute('data-g');if(c)g.classList.add(c);b.forEach(function(y){y.setAttribute('aria-pressed',y===x?'true':'false')})})})})();</script>"""
t = re.sub(r'<script id="cf-g-js">.*?</script>\n?', "", t); t = t.replace("</body>", JS + "\n</body>", 1)
for a, b in [
 ("<li>Find any of 32 insurers and 11 TPAs below: its pre-authorisation and claim forms, cashless email and helpline, each taken from the company's own website.</li>",
  "<li>Find any of 32 insurers and 11 TPAs below. Each card shows its <strong>cashless</strong> form and its <strong>reimbursement</strong> form separately, with its published cashless email and helpline.</li>"),
 ("Patients looking for cashless treatment at Sadbhaav should see <a href=\"cashless-facilities.html\">cashless facilities</a>.</p>",
  "Patients can use it too: find your insurer, then choose the cashless or the reimbursement form. For cashless treatment at Sadbhaav, see <a href=\"cashless-facilities.html\">cashless facilities (patient page)</a>.</p>"),
 ("A dashed button is the IRDAI standard form, used where the company does not publish its own.", "A dashed button is the IRDAI standard form, shown where no form, or no Part B, of the company's own was found."),
]:
    if b not in t: assert t.count(a) == 1, a; t = t.replace(a, b)
wr(P, t)

# ---------- site search: one entry per company, and everyday words for the two cashless pages ----------
ix = json.loads(rd("site-search/search-index.json")); raw = rd("site-search/search-index.json")
ix = [x for x in ix if not x["url"].startswith(P + "#")]
GENERIC = {"insurance", "health", "general", "tpa", "company", "the", "and", "india", "services", "formerly", "limited", "allied", "family", "plan", "group", "assurance", "ms", "central"}
KEYS = {P: "insurance form claim form mediclaim cashless form reimbursement form pre-auth preauthorisation TPA insurer part a part b વીમો વીમા ફોર્મ કેશલેસ बीमा फॉर्म कैशलेस",
        "cashless-facilities.html": "insurance mediclaim cashless TPA policy GIC health insurance વીમો વીમા કેશલેસ बीमा कैशलेस"}
for x in ix:
    if x["url"] in KEYS: x["keys"] = KEYS[x["url"]]
assert sum("keys" in x for x in ix) == 2
for k, name in names.items():
    co = " ".join(w for w in re.findall(r"[A-Za-z]+", name) if w.lower() not in GENERIC)
    co = co or " ".join(re.findall(r"[A-Za-z]+", name.split(" Insurance")[0]))   # "Health India" has only everyday words
    ix.append({"title": E(name) + ": cashless and reimbursement forms", "url": P + "#cf-" + k, "desc": "Cashless Help Desk: forms, published email and helpline.", "co": co})
sep = (", ", ": ") if '", "url"' in raw[:400] else (",", ":"); ind = 1 if raw.startswith("[\n {") else (0 if raw.startswith("[\n{") else (2 if raw.startswith("[\n  {") else None))
wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, separators=sep if ind is None else None, indent=ind) + ("\n" if raw.endswith("\n") else ""))
for r in rep: print(" | ".join([r[0], "C: " + ", ".join(r[1]), "R: " + (", ".join(r[2]) or "-")]))
