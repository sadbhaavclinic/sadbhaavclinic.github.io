# Helpers that turn the protocol data (pdata1-3.py) into page content. Used by _dev/tools/batchv.py.
import html as _h
VERSION = 'Version 1.0, December 2026'
def ul(*items, cls=''):
    c = f' class="{cls}"' if cls else ''
    return f'<ul{c}>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>'
def ol(*items): return '<ol>' + ''.join(f'<li>{i}</li>' for i in items) + '</ol>'
def chk(*items): return ul(*items, cls='pp-chk')
def tbl(head, rows):
    o = '<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr>' + ''.join(f'<th>{x}</th>' for x in head) + '</tr></thead><tbody>'
    for r in rows: o += '<tr>' + ''.join(f'<td>{x}</td>' for x in r) + '</tr>'
    return o + '</tbody></table></div>'
def flag(title, *items): return f'<div class="dr-flag"><p><strong>{title}</strong></p>' + ul(*items) + '</div>'
def note(t): return f'<p class="grad-note">{t}</p>'
KIND = {'start': 'pf-start', 'q': 'pf-q', 'do': '', 'urgent': 'pf-urgent', 'ok': 'pf-ok', 'info': 'pf-info'}
def _render(steps):
    out = []
    for i, s in enumerate(steps):
        if i: out.append('<div class="pf-arr" aria-hidden="true"></div>')
        if s[0] == 'br':
            out.append('<div class="pf-br">' + ''.join(f'<div class="pf-col"><div class="pf-lab">{lab}</div>{_render(sub)}</div>' for lab, sub in s[1]) + '</div>')
        else:
            out.append(f'<div class="pf-n {KIND[s[0]]}">{s[1]}</div>')
    return ''.join(out)
def flow(steps, label):
    return (f'<div class="pf" role="group" aria-label="{_h.escape(label)}">' + _render(steps) + '</div>'
            '<div class="pf-key" aria-hidden="true"><span><i class="k-q"></i>Decision</span><span><i></i>Action</span><span><i class="k-u"></i>Urgent or refer</span><span><i class="k-o"></i>Routine care or discharge</span></div>')
DISC = ('This protocol is a teaching guide written to support, not replace, clinical judgement. Adapt it to the patient in front of you, your hospital\'s formulary and '
        'local referral routes. Check every dose against the patient\'s weight, age, kidney and liver function and allergies before prescribing.')
def page(P):
    slug = P['file'][:-5]
    o = ['<link rel="stylesheet" href="css/protocols.css?v=20261221">', '<div id="pp-doc" class="pp">']
    o.append(f'<div class="pp-printhead"><span>RPC Rounds clinical protocol · Sadbhaav Eye &amp; Dental Clinic, Ahmedabad</span><span>www.sadbhaavclinic.com/{P["file"]}</span></div>')
    o.append('<div class="key60" role="note"><p class="key60-h"><span class="fa fa-clock-o mr-1" aria-hidden="true"></span>Key points in 60 seconds</p><ul>'
             + ''.join(f'<li><strong>{a}:</strong> {b}</li>' for a, b in P['key']) + '</ul></div>')
    m = P['meta']
    o.append('<div class="pp-card"><div class="pp-meta">'
             f'<div><b>Applies to</b>{m[0]}</div><div><b>Setting</b>{m[1]}</div><div><b>Team</b>{m[2]}</div><div><b>Version</b>{VERSION}</div></div>'
             '<div class="pp-tools pp-noprint"><button type="button" class="pp-btn pri" onclick="window.print()"><span class="fa fa-print" aria-hidden="true"></span> Print this protocol</button>'
             '<a class="pp-btn" href="clinical-protocols.html"><span class="fa fa-list" aria-hidden="true"></span> All protocols</a></div>'
             '<p class="pp-disc pp-noprint" style="margin-top:6px">Print this protocol gives a clean A4 page with only the protocol (no menus or sidebars). To keep a PDF, choose "Save as PDF" in the print window.</p>'
             f'<p class="pp-disc">{DISC}</p></div>')
    o.append(f'<p class="lead">{P["lead"]}</p>')
    import pextra; _prac, _quiz = pextra.html(P)  # "Practise this" box and short case quiz (21 Dec 2026)
    if _prac: o.append(_prac)
    if P.get('flags'): o.append(flag(P['flags'][0], *P['flags'][1:]))
    o.append(f'<h2 id="pp-flow" class="grad-section">The pathway at a glance</h2>')
    o.append(flow(P['flow'], P['short'] + ' pathway'))
    for sid, head, body in P['secs']:
        o.append(f'<h2 id="pp-{sid}" class="grad-section">{head}</h2>\n{body}')
    if P.get('topic'):
        o.append(f'<p class="pp-noprint">Background, examination signs and treatment detail are on the topic page: {P["topic"]}.</p>')
    o.append('<h2 id="pp-docs" class="grad-section">Write in the notes</h2>' + chk(*P['docs']))
    if _quiz: o.append(_quiz)
    o.append(f'<div class="pp-printfoot">{DISC} Written by Dr Dhaval Patel (MD, AIIMS New Delhi) for RPC Rounds. {VERSION}.</div>')
    o.append('</div>')
    o.append('<script>window.addEventListener("load",function(){if(location.hash==="#print")setTimeout(function(){window.print()},400)});</script>')
    return '\n'.join(o)
