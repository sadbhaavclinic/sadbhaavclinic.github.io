import sys, json, re, html, importlib
sys.path.insert(0, '/home/claude/tools/qb'); sys.path.insert(0, '/home/claude/tools/bk'); sys.path.insert(0, '/home/claude/tools')
import build_generic as BG
import build_trials as BT
BT.HUBS['qbank'] = ('RPC MD Exam Question Bank', 'rpcqbank.html', 'rpcqbank.html', 'theory questions by subspecialty')
SITE = '/home/claude/site/sad website copy 12'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
Q = json.load(open('/home/claude/qb/q.json', encoding='utf-8'))
E = lambda s: html.escape(s, quote=False)
ST = ' style="color:var(--brand-secondary,#1D4E89);text-decoration:underline;font-weight:500"'

SECTIONS = {
 'GL': dict(ready=True, file='md-ophthalmology-theory-questions-glaucoma.html', name='Glaucoma', hub='glaucoma', ans='ans_gl',
   links={1: ['angle.html', 'gonioscopy-grading.html'], 2: ['glaucoma-medications-chart.html'], 3: ['cct-and-iop.html'], 4: ['gonioscopy-grading.html', 'angle.html'],
          5: ['oct-disc-glaucoma-reference.html', 'disc-haemorrhage-glaucoma.html'], 6: ['visual-field-reference.html', 'perimetry-interpretation-tips.html', 'perimetry-practice-visual-field-interpretation.html'],
          7: ['oct-disc-glaucoma-reference.html'], 8: ['glaucoma.html'], 9: ['target-iop-glaucoma.html'], 10: ['glaucoma-staging-progression-calculator.html', 'oct-disc-glaucoma-reference.html'],
          11: ['tonometers-compared.html'], 12: ['poag-ocular-hypertension.html', 'glaucoma-staging-progression-calculator.html'], 13: ['poag-ocular-hypertension.html', 'landmark-trials-glaucoma.html'],
          14: ['angleclosure.html', 'osce-glaucoma.html'], 15: ['angleclosure.html'], 16: ['angleclosure.html'], 17: ['pigmentdispersion.html'], 18: ['angleclosure.html'],
          19: ['ntg.html'], 20: ['glaucoma.html'], 21: ['landmark-trials-glaucoma.html'], 22: ['congenitalglaucoma.html'], 23: ['congenitalglaucoma.html'], 24: ['congenitalglaucoma.html'],
          25: ['congenitalglaucoma.html'], 26: ['lens-induced-secondary-glaucoma.html'], 27: ['lens-induced-secondary-glaucoma.html'], 28: ['glaucoma.html'], 29: ['glaucoma.html'],
          30: ['glaucoma.html'], 31: ['posner-schlossman-syndrome.html'], 32: ['pigmentdispersion.html'], 33: ['posner-schlossman-syndrome.html'], 34: ['glaucoma.html'],
          35: ['specular-microscopy-practice-interpretation.html'], 36: ['pseudoexfoliation-cataract-surgery.html'], 37: ['glaucoma.html'], 38: ['glaucoma-medications-chart.html'],
          39: ['glaucoma-medications-chart.html'], 40: ['glaucoma-drug-delivery-migs.html'], 41: ['glaucoma-drug-delivery-migs.html'], 42: ['glaucoma-drug-delivery-migs.html', 'slt-first-line-light-trial.html'],
          43: ['glaucoma-laser-slt-iridotomy.html'], 44: ['bleb-grading-hypotony.html'], 45: ['bleb-grading-hypotony.html'], 46: ['bleb-grading-hypotony.html'], 47: ['bleb-grading-hypotony.html'],
          48: ['bleb-grading-hypotony.html'], 49: ['glaucoma-drug-delivery-migs.html'], 50: ['glaucoma.html'], 51: ['glaucoma.html'], 52: ['practical-exam-case-glaucoma.html'],
          53: ['congenitalglaucoma.html'], 54: ['slt-first-line-light-trial.html'], 55: ['glaucoma-drug-delivery-migs.html'], 56: ['glaucoma.html']}),
}

import dsl, os
INDEX = [x for x in json.load(open(f'{SITE}/site-search/search-index.json', encoding='utf-8'))]
BLOG = set(f for f in os.listdir(SITE) if f.endswith('.html') and 'theme-blog' in open(f'{SITE}/{f}', encoding='utf-8').read())
STOP = set('the a an of and or in on with to for its their his her by as at from is are be this that these those what which describe discuss management features clinical types role write short note notes classification classify including special reference principles applications recent advances indications complications treatment diagnosis eye ocular ophthalmology modern current various other methods detail outline compare'.split())
def toks(s): return [w[:7] for w in re.findall(r'[a-z0-9]+', s.lower()) if len(w) > 2 and w not in STOP]
EXCL = {'rpcqbank.html', 'resident-learning-dashboard.html', 'ophthalmology.html', 'start-here.html'}
import math
DOCS = [(x['url'], set(toks(x['title'])), set(toks(x.get('desc', '')))) for x in INDEX if x['url'] in BLOG and x['url'] not in EXCL and not x['url'].startswith('md-ophthalmology-theory-questions')]
DF = {}
for u, tt, dd in DOCS:
    for w in tt | dd: DF[w] = DF.get(w, 0) + 1
IDF = {w: math.log(len(DOCS) / c) for w, c in DF.items()}
BAD = {'posterior-cortical-atrophy-eye-clinic.html', 'ophthalmic-equipment-maintenance-calibration-log.html', 'eye-referral-letter-templates.html', 'eye-health-guides-for-patients.html', 'odds.html', 'weight-loss-drugs-bariatric-surgery-eye.html', 'visual-snow-and-unusual-visual-symptoms.html', 'eye-care-for-athletes-sports-vision.html', 'sia-toric-calculator.html', 'eye-drugs-pregnancy-breastfeeding.html'}
def autolinks(text, n=2):
    q = set(toks(text)); best = []
    for u, tt, dd in DOCS:
        hit = q & tt
        if not hit or max(IDF[w] for w in hit) < 3.2: continue
        sc = sum(2 * IDF[w] for w in hit) + sum(IDF[w] for w in (q & dd) - tt)
        if sc >= 15 and u not in BAD: best.append((sc, u))
    best.sort(reverse=True)
    out = [best[0][1]] if best else []
    if len(best) > 1 and best[1][0] >= 0.75 * best[0][0]: out.append(best[1][1])
    return out

def title_of(f):
    t = open(f'{SITE}/{f}', encoding='utf-8').read()
    return html.unescape(re.search(r'<title>(.*?)</title>', t, re.S).group(1).split(' | ')[0].strip())

NAMES = {'BS': ('basic-sciences', 'Basic Sciences', 'misc'), 'OP': ('optics-refraction', 'Optics, Refraction and Low Vision', 'optics'),
 'IN': ('instruments-investigations', 'Instruments, Imaging and Investigations', 'misc'), 'CO': ('cornea', 'Cornea, Ocular Surface and Refractive Surgery', 'cornea'),
 'LC': ('lens-cataract', 'Lens and Cataract', 'lens'), 'UV': ('uvea', 'Uvea and Ocular Inflammation', 'uvea'), 'RE': ('retina', 'Retina and Vitreous', 'retina'),
 'TR': ('ocular-trauma', 'Ocular Trauma', 'misc'), 'NO': ('neuro-ophthalmology', 'Neuro-ophthalmology', 'neuro'), 'SQ': ('strabismus-paediatrics', 'Strabismus and Paediatric Ophthalmology', 'paeds'),
 'OL': ('oculoplasty-orbit', 'Oculoplasty, Orbit and Lacrimal', 'oculo'), 'ON': ('ocular-oncology', 'Ocular Oncology', 'misc'), 'SY': ('systemic-disease', 'Systemic Disease and General Topics', 'misc'),
 'CM': ('community-ophthalmology', 'Community Ophthalmology', 'misc')}
for k, (slug, nm, hub) in NAMES.items():
    if k not in SECTIONS:
        SECTIONS[k] = dict(file=f'md-ophthalmology-theory-questions-{slug}.html', name=nm, hub=hub,
                           ready=os.path.exists(f'/home/claude/tools/qb/ans/{k}.txt'))

def build(code):
    S = SECTIONS[code]
    A = dict(importlib.import_module(S['ans']).A) if S.get('ans') else {}
    if os.path.exists(f'/home/claude/tools/qb/ans/{code}.txt'):
        for k, v in dsl.load(f'/home/claude/tools/qb/ans/{code}.txt').items():
            A.setdefault(k, v)
    S.setdefault('links', {})
    qs = [q for q in Q if q['code'] == code]
    nans = sum(1 for q in qs if q['n'] in A); nhy = sum(q['hy'] for q in qs)
    o = [f'<p class="lead">All {len(qs)} {E(S["name"].lower())} theory questions from the <a href="rpcqbank.html">MD, MS and DNB question bank</a>, grouped by topic. '
         + (f'Tap a question to open its model answer outline. ' if nans == len(qs) else f'Tap a question to open it. <strong>{nans}</strong> have a model answer outline (all {nhy} high-yield questions first). ') + 'Every question links to the pages on this site to revise it from.</p>',
         '<div class="dr-note" style="font-size:15px;padding:10px 14px"><b>How to use this page:</b> read the question, write or say your own answer in about ten minutes '
         '(introduction, classification, features, investigations, management, recent advances, one diagram), then open the outline and compare. '
         f'The outlines show the points examiners look for; they are not word-for-word answers. Questions are as recalled by candidates, not official papers.</div>',
         '<p style="font-size:14px"><span style="background:#FCE8D5;color:#8a3b00;border-radius:4px;padding:1px 7px;font-weight:700">HIGH-YIELD</span> asked often: prepare these first. '
         '<span style="background:#E3EEF9;color:#1D4E89;border-radius:4px;padding:1px 7px;font-weight:700">DNB / UNIV</span> asked in DNB and other university exams.' + (' <span style="background:#E2F2E6;color:#245c33;border-radius:4px;padding:1px 7px;font-weight:700">NEW</span> added in the 2026 update: likely future questions.' if any(q.get('new') for q in qs) else '') + '</p>']
    topic = None
    for q in qs:
        if q['topic'] != topic:
            topic = q['topic']; o.append(f'<h2 class="grad-section" id="{re.sub(r"[^a-z]+", "-", topic.lower()).strip("-")}">{E(topic)}</h2>')
        tags = (' <span style="background:#FCE8D5;color:#8a3b00;border-radius:4px;padding:0 6px;font-size:12px;font-weight:700">HIGH-YIELD</span>' if q['hy'] else '') + \
               (' <span style="background:#E3EEF9;color:#1D4E89;border-radius:4px;padding:0 6px;font-size:12px;font-weight:700">DNB / UNIV</span>' if q['dnb'] else '') + \
               (' <span style="background:#E2F2E6;color:#245c33;border-radius:4px;padding:0 6px;font-size:12px;font-weight:700">NEW</span>' if q.get('new') else '')
        from overrides import O
        key = f"{code} {q['n']}"
        lk = S['links'].get(q['n']) if q['n'] in S['links'] else (O[key] if key in O else autolinks(q['text']))
        lk = [x for x in lk if __import__('os').path.exists(f'{SITE}/{x}')]
        links = ', '.join(f'<a href="{f}"{ST}>{E(title_of(f))}</a>' for f in lk)
        body = ''
        if q['n'] in A:
            body += '<div class="qb-ans" style="margin-top:8px">' + A[q['n']] + '</div>'
        body += f'<p class="mb-0 mt-2" style="font-size:14px"><span class="fa fa-book mr-1" aria-hidden="true"></span><b>Revise from:</b> {links}</p>' if links else ''
        o.append(f'<details id="{code.lower()}{q["n"]}" style="border:1px solid #dfe6ee;border-radius:8px;padding:8px 14px;margin:8px 0;background:#fff">'
                 f'<summary style="cursor:pointer"><strong>{code} {q["n"]}.</strong> {E(q["text"])}{tags}'
                 + (' <span style="font-size:12px;color:#2e7d32;font-weight:700">· outline</span>' if q['n'] in A else '') + f'</summary>{body}</details>')
    o.append(S.get('further', '<h2 class="grad-section">Practise further</h2><p>Test the same topics in the <a href="mock-tests.html">free mock tests</a>, the <a href="viva-hot-seat.html">Viva Hot Seat</a> and the <a href="ophthalmology-osce-stations.html">OSCE spot stations</a>; for close differentials, <a href="eye-court-ophthal-adalat.html">The Eye Court</a> and <a href="sherlocks-eye-clinic.html">Sherlock’s Eye Clinic</a> turn them into cases.</p>'))
    o.append('<p>Other subspecialties: ' + ' · '.join(f'<a href="{v["file"]}">{E(v["name"])}</a>' for k, v in SECTIONS.items() if k != code and v.get('ready')) + '</p>')
    P = dict(file=S['file'], hub='qbank', aud='P', body='\n'.join(o),
             title=f'MD/MS/DNB Ophthalmology Theory Questions: {S["name"]} ({len(qs)} Questions with Answer Outlines)',
             short=f'{S["name"]} theory questions',
             desc=f'All {len(qs)} {S["name"].lower()} theory questions for MD, MS and DNB ophthalmology exams (past and likely new questions), by topic, each with a model answer outline and links to revise it.',
             cards=[{"f": "Structure of a 10-mark answer", "b": ["Introduction, applied basics, classification, features", "Investigations, management flow chart, recent advances, conclusion"]},
                    {"f": "What separates top answers", "b": ["Named classifications and landmark trials", "At least one labelled diagram or flow chart"]}],
             sources=['Questions: MD, MS and DNB ophthalmology theory question bank (subspecialty-wise compilation, 2026 edition), as recalled by candidates.',
                      'Answer outlines: written for this site from standard texts and the trials and classifications named in each answer.'],
             related=[('rpcqbank.html', 'RPC MD exam question bank'), ('ophthalmology-theory-short-notes.html', 'Theory short notes'), ('mock-tests.html', 'Mock tests')])
    BG.build(SITE, P, TPL)
    # QAPage-style FAQ JSON-LD for answered questions
    f = f'{SITE}/{S["file"]}'; t = open(f, encoding='utf-8').read()
    ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q['text'], "acceptedAnswer": {"@type": "Answer", "text": re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', A[q['n']])).strip()}}
        for q in qs if q['n'] in A]}
    t = t.replace('</head>', '<script type="application/ld+json">\n' + json.dumps(ld, ensure_ascii=False, indent=1) + '\n</script>\n</head>', 1)
    open(f, 'w', encoding='utf-8').write(t)
    print('built', S['file'], len(qs), 'questions', nans, 'answers')

if __name__ == '__main__':
    for c in sys.argv[1:]: build(c)
