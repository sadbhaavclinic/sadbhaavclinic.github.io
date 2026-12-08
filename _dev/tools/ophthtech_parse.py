import re, json, sys
src, out = sys.argv[1], sys.argv[2]
L = open(src, encoding='utf-8').read().split('\n')
L = [x.rstrip() for x in L if not re.fullmatch(r'\s*\d{1,4}\s*', x) and x.strip() != '\f']
L = [x.replace('\f', '') for x in L]
def find(s, start=0):
    for i in range(start, len(L)):
        if L[i].strip() == s: return i
    raise ValueError(s)
res = {}
heads = {1: 'Mock Exam 1: COA Format', 2: 'Mock Exam 2: COT Format', 3: 'Mock Exam 3: India and Gulf Technician', 4: 'Mock Exam 4: Ophthalmic Imaging (CRA'}
for n in (1, 2, 3, 4):
    i0 = [i for i, x in enumerate(L) if x.strip().startswith(heads[n])][-1]
    ik = find(f'Mock Exam {n} — Answer Key', i0); ie = find(f'Mock Exam {n} — Answers and Explanations', ik)
    iend = len(L)
    if n < 4: iend = [i for i, x in enumerate(L) if x.strip().startswith(heads[n + 1])][-1]
    # questions
    Q = {}; cur = None; k = 1
    for x in L[i0 + 1:ik]:
        s = x.strip()
        if not s: continue
        m = re.match(r'^(\d+)\.\s+(.*)', s)
        if m and int(m.group(1)) == k:
            cur = {'q': m.group(2), 'o': []}; Q[k] = cur; k += 1; continue
        m = re.match(r'^([A-D])\)\s+(.*)', s)
        if cur is not None and m and len(cur['o']) == 'ABCD'.index(m.group(1)):
            cur['o'].append(m.group(2)); continue
        if cur is None: continue
        if cur['o']: cur['o'][-1] += ' ' + s
        else: cur['q'] += ' ' + s
    key = dict((int(a), 'ABCD'.index(b)) for a, b in re.findall(r'(\d+)-([A-D])', ' '.join(L[ik:ie])))
    E = {}; cur = None; k = 1; mode = None
    for x in L[ie + 1:iend]:
        s = x.strip()
        if not s: continue
        m = re.match(r'^(\d+)\.\s+Answer:\s+([A-D])\s+—\s+(.*)', s)
        if m and int(m.group(1)) == k:
            cur = {'ans': 'ABCD'.index(m.group(2)), 'e': m.group(3), 'w': '', 'tag': ''}; E[k] = cur; k += 1; mode = 'e'; continue
        if cur is None: continue
        if s.startswith('Why not:'): cur['w'] = s[8:].strip(); mode = 'w'; continue
        if re.match(r'^M\d\s+·', s): cur['tag'] = s; mode = None; continue
        if mode == 'e': cur['e'] += ' ' + s
        elif mode == 'w': cur['w'] += ' ' + s
    bad = [i for i in Q if len(Q[i]['o']) != 4 or i not in key or i not in E or E[i]['ans'] != key[i]]
    print(n, len(Q), len(key), len(E), 'bad', bad[:10])
    res[n] = {i: dict(Q[i], a=key[i], e=E[i]['e'], w=E[i]['w'], tag=E[i]['tag']) for i in Q if i not in bad}
json.dump(res, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
