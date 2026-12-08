import html
def render(src):
    out=[]; ul=False
    for line in src.strip().split('\n'):
        l=line.strip()
        if not l: continue
        if l.startswith('# '):
            if ul: out.append('</ul>'); ul=False
            out.append(f'<p class="mb-1"><strong>{l[2:]}</strong></p>')
        elif l.startswith('- '):
            if not ul: out.append('<ul>'); ul=True
            out.append(f'<li>{l[2:]}</li>')
        else:
            if ul: out.append('</ul>'); ul=False
            out.append(f'<p>{l}</p>')
    if ul: out.append('</ul>')
    return ''.join(out)
def load(path):
    """File format: '@@ N' starts answer N; following lines are DSL."""
    A={}; cur=None; buf=[]
    for line in open(path,encoding='utf-8'):
        if line.startswith('@@ '):
            if cur is not None: A[cur]=render('\n'.join(buf))
            cur=int(line[3:].strip()); buf=[]
        else: buf.append(line.rstrip('\n'))
    if cur is not None: A[cur]=render('\n'.join(buf))
    return A
