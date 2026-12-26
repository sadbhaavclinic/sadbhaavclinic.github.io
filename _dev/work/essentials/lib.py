import re, html
HGT = {}
def S(txt, doi): return f'{txt}. <a href="https://doi.org/{doi}" target="_blank" rel="noopener">doi:{doi}</a>'
def fig(name, alt, cap, mw=640):
    h = HGT[name]
    return (f'\n<figure class="embryo-fig"><img src="images/essentials/{name}.svg" alt="{html.escape(alt)}" width="560" height="{h}" loading="lazy" '
            f'style="max-width:{mw}px;width:100%;height:auto;border:1px solid #e3eaf3;border-radius:8px"><figcaption>{cap} <em>Original drawing.</em></figcaption></figure>\n')
def H2(i, t): return f'\n<h2 id="{i}" class="grad-section">{t}</h2>\n'
def H3(i, t): return f'\n<h3 id="{i}" class="mt-4" style="color: var(--brand-accent);">{t}</h3>\n'
def table(head, rows):
    return ('\n<div class="table-responsive"><table class="table table-bordered table-sm grad-table"><thead><tr>' + ''.join(f'<th>{x}</th>' for x in head) + '</tr></thead><tbody>\n'
            + '\n'.join('<tr>' + ''.join(f'<td>{x}</td>' for x in r) + '</tr>' for r in rows) + '\n</tbody></table></div>\n')
def write(label, txt): return f'\n<div class="dr-note"><p style="margin:0"><strong>{label}:</strong> {txt}</p></div>\n'
