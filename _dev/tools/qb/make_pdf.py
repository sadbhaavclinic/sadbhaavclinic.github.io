import json, sys
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import Color, white
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Table, TableStyle,
                                Spacer, Flowable, PageBreak, NextPageTemplate, KeepTogether, CondPageBreak)
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER

F = '/usr/share/fonts/truetype/crosextra/'
for n, f in [('Sans', 'Carlito-Regular'), ('SansB', 'Carlito-Bold'), ('SansI', 'Carlito-Italic'),
             ('Serif', 'Caladea-Regular'), ('SerifB', 'Caladea-Bold'), ('SerifI', 'Caladea-Italic')]:
    pdfmetrics.registerFont(TTFont(n, F + f + '.ttf'))
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily('Sans', normal='Sans', bold='SansB', italic='SansI', boldItalic='SansB')

W, H = A4
NAVY = Color(0.122, 0.176, 0.267); INK = Color(0.145, 0.188, 0.247); GREY = Color(0.42, 0.447, 0.502)
LGREY = Color(0.605, 0.629, 0.67); GOLD = Color(0.722, 0.604, 0.369); CREAM = Color(0.969, 0.957, 0.933)
RULE = Color(0.890, 0.902, 0.925)
HY_BG, HY_FG = '#F3DED3', '#8A4A2E'
DN_BG, DN_FG = '#DCE5F1', '#2F4A6E'
NW_BG, NW_FG = '#DDF0E2', '#245C33'

def _t(c): return (c.red, c.green, c.blue) if isinstance(c, Color) else c
def mix(c, f):  # f = share of white
    c = _t(c)
    return Color(c[0] + (1 - c[0]) * f, c[1] + (1 - c[1]) * f, c[2] + (1 - c[2]) * f)
def dark(c, f):
    c = _t(c)
    return Color(c[0] * f, c[1] * f, c[2] * f)
def hexc(c):
    return '#%02X%02X%02X' % tuple(int(round(x * 255)) for x in (c.red, c.green, c.blue))

SEC = [
 ('BS', 'Basic Sciences', 'Basic Sciences', (0.431, 0.416, 0.62), 'Embryology · Anatomy · Physiology · Pharmacology · Immunology · Genetics',
  "The foundation for every 'applied' question. Examiners repeatedly ask development, colobomas, barriers, pigment epithelium and genetics — learn them with diagrams."),
 ('OP', 'Optics, Refraction & Low Vision', 'Optics, Refraction & Low Vision', (0.31, 0.541, 0.545), 'Physiological optics · Refraction · Accommodation · Colour & contrast · Low vision',
  "Optics questions reward clean ray diagrams and formulae. Accommodation, colour vision, Sturm's conoid, prisms and LVA recur across boards."),
 ('IN', 'Instruments, Imaging & Investigations', 'Instruments & Imaging', (0.357, 0.482, 0.651), 'Principles · Optics · Interpretation · Care of instruments',
  'A favourite of RPC examiners. For every instrument, learn: principle, optics (diagram), procedure, interpretation, advantages, limitations and recent advances.'),
 ('CO', 'Cornea, Ocular Surface & Refractive Surgery', 'Cornea & Refractive Surgery', (0.69, 0.541, 0.353), 'Conjunctiva · Keratitis · Dystrophies · Keratoplasty · Eye banking · Refractive surgery',
  'Large, high-scoring section. Infective keratitis, dry eye, chemical injury, stem cells, keratoconus and keratoplasty are perennial favourites across boards.'),
 ('LC', 'Lens & Cataract', 'Lens & Cataract', (0.604, 0.431, 0.561), 'Lens biology · Cataract surgery · Phaco · IOLs · Paediatric cataract · Complications',
  'Expect at least one cataract question every paper. Developmental cataract, phaco principles, newer IOLs and complication management are the heavy hitters.'),
 ('GL', 'Glaucoma', 'Glaucoma', (0.373, 0.561, 0.455), 'Aqueous dynamics · Angle · Diagnostics · Medical, laser & surgical management',
  'Aqueous dynamics, angle anatomy and grading, secondary glaucomas, perimetry and trabeculectomy complications make up most questions across boards.'),
 ('UV', 'Uvea & Ocular Inflammation', 'Uvea & Ocular Inflammation', (0.69, 0.431, 0.431), 'Classification · Investigations · Specific entities · Infections · Complications',
  'Classification (SUN), investigative approach, anterior and intermediate uveitis, VKH and sympathetic ophthalmitis are the most repeated. Know infectious uveitis common in India.'),
 ('RE', 'Retina & Vitreous', 'Retina & Vitreous', (0.612, 0.482, 0.357), 'Medical retina · Vascular disease · Macula · RD & vitreoretinal surgery · ROP',
  'The largest section. AMD, DR/DME, RVO, CSR, ROP and RD recur in almost every paper — learn trial evidence and current protocols.'),
 ('TR', 'Ocular Trauma', 'Ocular Trauma', (0.659, 0.435, 0.471), 'Classification · Open & closed globe · IOFB · Chemical injury · Prevention',
  'Trauma questions demand a systematic answer: BETTS classification, OTS, investigations, step-wise management and prevention.'),
 ('NO', 'Neuro-ophthalmology', 'Neuro-ophthalmology', (0.478, 0.431, 0.639), 'Visual pathway · Optic nerve · Pupil · Ocular motor nerves · Nystagmus',
  'Anatomy with clean diagrams scores well here. Localisation of field defects, pupil pathways, optic neuropathies and cranial nerve palsies are repeat topics across boards.'),
 ('SQ', 'Strabismus & Paediatric Ophthalmology', 'Strabismus & Paediatrics', (0.31, 0.549, 0.612), 'EOM anatomy · Binocular vision · Eso/exo deviations · Amblyopia · Surgery · Paediatrics',
  'Binocular vision, infantile esotropia, exodeviations and amblyopia are the core. Diagrams of muscle actions and test set-ups earn marks.'),
 ('OL', 'Oculoplasty, Orbit & Lacrimal', 'Oculoplasty, Orbit & Lacrimal', (0.541, 0.435, 0.612), 'Lids · Ptosis · Lacrimal system · Orbit · Thyroid eye disease',
  'Proptosis (adult and child), ptosis, lid tumours and lacrimal obstruction dominate. A clear clinical algorithm is the scoring formula.'),
 ('ON', 'Ocular Oncology', 'Ocular Oncology', (0.612, 0.416, 0.514), 'Retinoblastoma · Leukocoria · Uveal melanoma · Other tumours · Phakomatoses',
  'Retinoblastoma is the single most repeated oncology topic — classification, genetics, histopathology and modern management of bilateral disease.'),
 ('SY', 'Systemic Disease & General Topics', 'Systemic Disease & General', (0.4, 0.471, 0.62), 'Systemic associations · Infections · Iatrogenic · Hospital practice',
  "Broad 'outline' questions test integration. Prepare tables of systemic disease vs ocular signs."),
 ('CM', 'Community Ophthalmology', 'Community Ophthalmology', (0.431, 0.569, 0.388), 'NPCBVI · VISION 2020 · Surveys · Screening · Rehabilitation · Disability',
  'Always asked. Quote current programme names and figures, draw organograms, and end with a practical plan for your region.'),
]

Q = json.load(open('/home/claude/qb/q.json'))
TOT = len(Q); NHY = sum(q['hy'] for q in Q); NNEW = sum(1 for q in Q if q.get('new'))
CUR = {'sec': None, 'col': None}
PAGES = json.load(open(sys.argv[2])) if len(sys.argv) > 2 else {}
FOUND = {}

def pill(t, bg, fg):
    t = t.replace(' ', '&nbsp;')
    return f'&nbsp;&nbsp;<font name="SansB" size="7.2" color="{fg}" backColor="{bg}">&nbsp;{t}&nbsp;</font>'

def footer(c, doc):
    c.saveState()
    c.setStrokeColor(RULE); c.setLineWidth(0.5); c.line(48, 46, W - 48, 46)
    c.setFont('Sans', 8.2); c.setFillColor(GREY)
    c.drawString(48, H - 813, 'MD · MS · DNB Ophthalmology  ·  Theory Question Bank')
    c.setFont('SansB', 9); c.setFillColor(NAVY); c.drawRightString(W - 48, H - 813, str(doc.page))
    if CUR['sec']:
        c.setFont('Sans', 8.2); c.setFillColor(dark(CUR['col'], 0.75)); c.drawRightString(W - 80, H - 813, CUR['sec'])
    top = mix(CUR['col'], 0.3) if CUR['col'] else Color(0.25, 0.28, 0.33)
    c.setStrokeColor(top); c.setLineWidth(1.2 if CUR['col'] else 0.8); c.line(48, H - 24, W - 48, H - 24)
    c.restoreState()

def cover(c, doc):
    c.saveState()
    c.setFillColor(CREAM); c.rect(0, 0, W, H, stroke=0, fill=1)
    c.setFillColor(NAVY); c.rect(0, 0, 176, H, stroke=0, fill=1)
    c.setFillColor(GOLD); c.rect(176, 0, 3, H, stroke=0, fill=1)
    c.saveState(); c.translate(80, H - 110); c.rotate(-90)
    tx = c.beginText(0, -3); tx.setFont('Sans', 8.5); tx.setFillColor(LGREY); tx.setCharSpace(3.2)
    tx.textOut('MD · MS · DNB  OPHTHALMOLOGY'); c.drawText(tx); c.restoreState()
    for i, s in enumerate(SEC):
        c.setFillColor(mix(s[3], 0.35)); c.rect(150, H - 700 - 11 + i * 15.85, 14, 11, stroke=0, fill=1)
    x = 227
    c.setFillColor(GOLD); c.setFont('SansB', 10.5); c.drawString(x, H - 176, 'MD  ·  MS  ·  DNB  OPHTHALMOLOGY')
    c.setStrokeColor(GOLD); c.setLineWidth(0.8); c.line(x, H - 187, 414, H - 187)
    c.setFillColor(NAVY); c.setFont('SerifB', 40); c.drawString(x, H - 251, 'Theory'); c.drawString(x, H - 297, 'Question Bank')
    c.setFillColor(GREY); c.setFont('SerifI', 15); c.drawString(x, H - 336, 'A subspecialty-wise compilation')
    c.setFillColor(INK); c.setFont('Sans', 10.5)
    c.drawString(x, H - 398, f'{TOT} questions  ·  15 subspecialties  ·  {NHY} high-yield  ·  {NNEW} new')
    c.setFillColor(GOLD); c.setFont('SansB', 8.5); c.drawString(x, H - 454, 'CONTENTS')
    for i, s in enumerate(SEC):
        col, row = (0, i) if i < 8 else (1, i - 8)
        xx = x + col * 164; yy = H - 474 - row * 17.6
        c.setFillColor(Color(*s[3])); c.rect(xx, yy - 1, 4, 9, stroke=0, fill=1)
        c.setFillColor(INK); c.setFont('Sans', 9.6); c.drawString(xx + 11, yy, s[2])
    c.setFillColor(GREY); c.setFont('Sans', 9.5); c.drawString(x, H - 786, '2026 Edition (updated November 2026)')
    c.restoreState()

class SecMark(Flowable):
    def __init__(self, s): super().__init__(); self.s = s
    def wrap(self, *a): return (0, 0)
    def draw(self):
        if self.s is None: CUR['sec'] = None; CUR['col'] = None; return
        CUR['sec'] = self.s[1]; CUR['col'] = Color(*self.s[3])
        FOUND[self.s[0]] = self.canv.getPageNumber()

class SecHeader(Flowable):
    def __init__(self, idx, s, n, hy, dn, nw):
        super().__init__(); self.idx, self.s, self.n, self.hy, self.dn, self.nw = idx, s, n, hy, dn, nw
    def wrap(self, aw, ah): self.aw = aw; return (aw, 118)
    def draw(self):
        c = self.canv; a = self.s[3]; acc = Color(*a)
        c.setFillColor(mix(a, 0.84)); c.rect(6, 0, self.aw - 6, 113, stroke=0, fill=1)
        c.setFillColor(acc); c.rect(6, 0, 6, 113, stroke=0, fill=1)
        c.setFillColor(mix(a, 0.62)); c.setFont('SerifB', 64); c.drawRightString(self.aw - 14, 30, '%02d' % self.idx)
        c.setFillColor(dark(a, 0.75)); c.setFont('SansB', 8.5); c.drawString(35, 86, f'SECTION {self.idx:02d}  ·  {self.s[0]}')
        c.setFillColor(NAVY); c.setFont('SerifB', 23)
        t = self.s[1]
        if pdfmetrics.stringWidth(t, 'SerifB', 23) > self.aw - 150: c.setFont('SerifB', 20)
        c.drawString(35, 60, t)
        c.setFillColor(dark(a, 0.8)); c.setFont('Sans', 9.8); c.drawString(35, 40, self.s[4])
        c.setFillColor(dark(a, 0.65)); c.setFont('Sans', 9)
        st = f'{self.n} questions   ·   {self.hy} high-yield   ·   {self.dn} DNB / university'
        if self.nw: st += f'   ·   {self.nw} new'
        c.drawString(35, 20, st)

class TopicHead(Flowable):
    def __init__(self, t, a): super().__init__(); self.t, self.a = t, a
    def wrap(self, aw, ah): self.aw = aw; return (aw, 30)
    def draw(self):
        c = self.canv
        c.setFillColor(dark(self.a, 0.7)); c.setFont('SerifB', 12.5); c.drawString(6, 8, self.t)
        w = pdfmetrics.stringWidth(self.t, 'SerifB', 12.5)
        c.setStrokeColor(mix(self.a, 0.6)); c.setLineWidth(0.6); c.line(6 + w + 14, 12, self.aw - 6, 12)

QS = ParagraphStyle('q', fontName='Sans', fontSize=10.6, leading=14, textColor=INK)
CS = ParagraphStyle('c', fontName='SansB', fontSize=8.5, leading=10, alignment=TA_CENTER)
IS = ParagraphStyle('i', fontName='SansI', fontSize=10.5, leading=15, textColor=INK)
BS = ParagraphStyle('b', fontName='Sans', fontSize=10.8, leading=15, textColor=INK)
SM = ParagraphStyle('s', fontName='Sans', fontSize=9, leading=12.5, textColor=GREY)
H1 = ParagraphStyle('h1', fontName='SerifB', fontSize=19, leading=24, textColor=NAVY, spaceAfter=10)

def esc(t): return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')

def qrow(q, a, zebra):
    tags = (pill('HIGH-YIELD', HY_BG, HY_FG) if q['hy'] else '') + (pill('DNB / UNIV', DN_BG, DN_FG) if q['dnb'] else '') + \
           (pill('NEW', NW_BG, NW_FG) if q.get('new') else '')
    code = Paragraph(f'<font color="{hexc(dark(a, 0.545))}">{q["code"]} {q["n"]}</font>', CS)
    t = Table([[code, Paragraph(esc(q['text']) + tags, QS)]], colWidths=[48, 451])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (0, 0), mix(a, 0.70)),
        ('BACKGROUND', (1, 0), (1, 0), mix(a, 0.93) if zebra else white),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (1, 0), (1, 0), 8), ('RIGHTPADDING', (1, 0), (1, 0), 8),
        ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 7),
        ('LINEBELOW', (0, 0), (-1, -1), 0.8, white)]))
    return t

def intro(s):
    a = s[3]
    t = Table([[Paragraph(esc(s[5]), IS)]], colWidths=[493])
    t.setStyle(TableStyle([('LINEBEFORE', (0, 0), (0, 0), 1.2, mix(a, 0.3)), ('LEFTPADDING', (0, 0), (0, 0), 10),
                           ('TOPPADDING', (0, 0), (0, 0), 2), ('BOTTOMPADDING', (0, 0), (0, 0), 4)]))
    return t

story = [NextPageTemplate('body'), PageBreak(), SecMark(None)]
# How to use
story.append(Paragraph('How to use this book', H1))
story.append(Paragraph('Questions are arranged by subspecialty and grouped under topic headings. Each carries a reference code (e.g. <b>GL 12</b>) for quick cross-reference during revision. '
                       'The same codes are used on the RPC Rounds website, where every question opens to a model answer outline.', BS))
story.append(Spacer(1, 10))
leg = [[Paragraph(pill('HIGH-YIELD', HY_BG, HY_FG).replace('&nbsp;&nbsp;', '', 1), BS), Paragraph('Frequently asked — prepare these first.', BS)],
       [Paragraph(pill('DNB / UNIV', DN_BG, DN_FG).replace('&nbsp;&nbsp;', '', 1), BS), Paragraph('Asked in DNB and other university MD/MS examinations.', BS)],
       [Paragraph(pill('NEW', NW_BG, NW_FG).replace('&nbsp;&nbsp;', '', 1), BS), Paragraph(f'Added in the November 2026 update ({NNEW} questions): current topics examiners are likely to ask. These are not from past papers.', BS)],
       [Paragraph('<font name="SansB" size="8" color="#6B7280">No tag</font>', BS), Paragraph('Standard topic — suitable for long answers and short notes.', BS)]]
t = Table(leg, colWidths=[88, 411])
t.setStyle(TableStyle([('BACKGROUND', (0, 0), (-1, -1), Color(0.965, 0.961, 0.949)), ('LINEBELOW', (0, 0), (-1, -2), 1, white),
                       ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'), ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 7), ('LEFTPADDING', (0, 0), (-1, -1), 9)]))
story += [t, Spacer(1, 26), Paragraph('Structuring a 10-mark answer', H1)]
steps = [('Introduction', 'Definition / one-line overview. Add epidemiology if relevant (Indian figures score).'),
         ('Applied basics', 'Anatomy, physiology or pathogenesis — always with a labelled diagram.'),
         ('Classification', 'Use the current, named classification (e.g. ICROP3, IC3D, SUN, BETTS).'),
         ('Clinical features', 'Symptoms, signs, a table for differential diagnosis.'),
         ('Investigations', 'Rank by utility; mention what each adds to management.'),
         ('Management', 'Flow chart: medical → laser → surgical; include landmark trials.'),
         ('Recent advances', 'Two or three genuinely current points — this is where marks separate.'),
         ('Conclusion', 'One line on prognosis or public-health relevance.')]
rows = [[Paragraph(f'<font name="SerifB" size="11" color="{hexc(NAVY)}">{i + 1}</font>', ParagraphStyle('n', alignment=TA_CENTER, fontSize=11, leading=13)),
         Paragraph(f'<b>{a}</b>', BS), Paragraph(b, BS)] for i, (a, b) in enumerate(steps)]
t = Table(rows, colWidths=[28, 102, 369])
t.setStyle(TableStyle([('BACKGROUND', (0, 0), (0, -1), Color(0.925, 0.937, 0.957)), ('LINEBELOW', (0, 0), (-1, -1), 0.6, RULE),
                       ('LINEABOVE', (0, 0), (-1, 0), 0.6, RULE), ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                       ('TOPPADDING', (0, 0), (-1, -1), 6), ('BOTTOMPADDING', (0, 0), (-1, -1), 7)]))
story += [t, Spacer(1, 10), Paragraph('Write with headings and underline key words; include at least one labelled diagram or flow chart; cite named classifications, '
                                      'landmark trials and current national programme data; budget time equally across questions.', SM), PageBreak()]

# Contents
class Contents(Flowable):
    def wrap(self, aw, ah): self.aw = aw; return (aw, 470)
    def draw(self):
        c = self.canv; y0 = 470
        c.setFillColor(NAVY); c.setFont('SerifB', 19); c.drawString(6, y0 - 20, 'Contents')
        c.setFillColor(GREY); c.setFont('SansB', 7.8)
        c.drawString(43, y0 - 52, 'SUBSPECIALTY'); c.drawString(298, y0 - 52, 'QUESTIONS'); c.drawString(460, y0 - 52, 'PAGE')
        mx = max(sum(1 for q in Q if q['code'] == s[0]) for s in SEC)
        for i, s in enumerate(SEC):
            a = s[3]; y = y0 - 78 - i * 27.5
            n = sum(1 for q in Q if q['code'] == s[0]); hy = sum(q['hy'] for q in Q if q['code'] == s[0])
            c.setFillColor(mix(a, 0.70)); c.rect(0, y - 8, 37, 27.5, stroke=0, fill=1)
            c.setFillColor(dark(a, 0.55)); c.setFont('SansB', 9); c.drawCentredString(18.5, y + 3, s[0])
            c.setFillColor(INK); c.setFont('Serif', 11.5); c.drawString(43, y + 2, s[1])
            c.setFillColor(Color(0.933, 0.941, 0.953)); c.rect(298, y + 3, 107, 6, stroke=0, fill=1)
            c.setFillColor(mix(a, 0.55)); c.rect(298, y + 3, 107 * n / mx, 6, stroke=0, fill=1)
            c.setFillColor(Color(*a)); c.rect(298, y + 3, 107 * hy / mx, 6, stroke=0, fill=1)
            c.setFillColor(INK); c.setFont('Sans', 10); c.drawRightString(438, y + 2, str(n))
            c.setFont('SansB', 10); c.setFillColor(NAVY); c.drawRightString(482, y + 2, str(PAGES.get(s[0], '')))
            c.setStrokeColor(RULE); c.setLineWidth(0.5); c.line(0, y - 8, self.aw, y - 8)
        c.setFillColor(GREY); c.setFont('Sans', 9)
        c.drawString(6, y0 - 78 - 15 * 27.5 + 2, 'Bar shows the number of questions per section; the darker portion marks high-yield questions.')
        c.drawString(6, y0 - 78 - 15 * 27.5 - 10, f'Total {TOT} questions: {NHY} high-yield, {NNEW} new in the November 2026 update.')
story += [Contents(), PageBreak()]

for idx, s in enumerate(SEC, 1):
    a = s[3]; qs = [q for q in Q if q['code'] == s[0]]
    story.append(SecMark(s))
    story.append(SecHeader(idx, s, len(qs), sum(q['hy'] for q in qs), sum(q['dnb'] for q in qs), sum(1 for q in qs if q.get('new'))))
    story += [Spacer(1, 12), intro(s), Spacer(1, 10)]
    topic = None; z = 0
    for q in qs:
        if q['topic'] != topic:
            topic = q['topic']; z = 0
            story.append(CondPageBreak(90)); story.append(TopicHead(topic, Color(*a))); story.append(Spacer(1, 4))
        story.append(qrow(q, a, z % 2 == 0)); z += 1
    story.append(PageBreak())

story.append(SecMark(None))
story.append(Spacer(1, 250))
story.append(Paragraph('Best wishes for your examinations', ParagraphStyle('e', fontName='SerifB', fontSize=19, leading=24, alignment=TA_CENTER, textColor=NAVY)))
story.append(Spacer(1, 10))
story.append(Paragraph('Revise high-yield questions first, practise timed answers with diagrams, and keep your answers updated with new classifications, trials and guidelines. '
                       'Model answer outlines for every question are free on RPC Rounds: www.sadbhaavclinic.com/rpcqbank.html', ParagraphStyle('e2', parent=SM, alignment=TA_CENTER, fontSize=9.5, leading=13.5)))
story.append(Spacer(1, 30))
story.append(Paragraph('Question sources: Dr. R.P. Centre for Ophthalmic Sciences (AIIMS) MD theory papers; DNB Ophthalmology papers; university MD/MS ophthalmology papers '
                       '(MUHS, KLE, RGUHS, BHU, Dibrugarh, Assam). Questions marked NEW are editorial additions on current topics, not from past papers.',
                       ParagraphStyle('e3', parent=SM, alignment=TA_CENTER, fontSize=8, leading=11)))

out = sys.argv[1]
doc = BaseDocTemplate(out, pagesize=A4, leftMargin=48, rightMargin=48, topMargin=44, bottomMargin=62,
                      title='MD / MS / DNB Ophthalmology Theory Question Bank', author='Dr Dhaval Patel, RPC Rounds',
                      subject=f'{TOT} theory questions, 2026 edition (updated November 2026)')
fr = Frame(48, 62, W - 96, H - 106, id='f', leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
doc.addPageTemplates([PageTemplate('cover', [Frame(0, 0, W, H)], onPage=cover), PageTemplate('body', [fr], onPageEnd=footer)])
doc.build(story)
json.dump(FOUND, open('/home/claude/qb/pdf_pages.json', 'w'))
print('pages', FOUND)
