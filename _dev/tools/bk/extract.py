import re,json
md=open('/home/claude/books_in/md/sherlock.md',encoding='utf-8').read()
toc=md[md.find('## Table of Contents'):md.find('# Volume I: Classic Cases')]
vols=[];cur=None
for ln in toc.split('\n'):
    m=re.match(r'\*\*\[(Volume [IV]+: [^\]]+)\]',ln)
    if m: cur={'name':m.group(1),'cases':[]}; vols.append(cur); continue
    m=re.match(r'\[(\d+)\. ([^\]]+)\]\([^)]*\) — (.*)',ln)
    if m and cur: cur['cases'].append([int(m.group(1)),m.group(2),m.group(3)])
print([(v['name'],len(v['cases'])) for v in vols])
def case(anchor):
    i=md.find('{#'+anchor+'}'); s=md.rfind('\n## ',0,i); e=md.find('\n---',i)
    return md[s:e].strip()
json.dump({'vols':vols,'c1':case('v1-case-1'),'m1':case('v3-case-1')},open('/home/claude/books_in/sherlock.json','w'),ensure_ascii=False,indent=1)
# Eye court docket
T=open('/home/claude/books_in/a7563d58-The-Eye-Court-Ophthal-Adalat.txt',encoding='utf-8').read()
a=T.find('TABLE OF CONTENTS'); b=T.find('CASE No. D1')
docket=[];sec=None
lines=T[a:b].split('\n'); buf=''
for ln in lines:
    s=ln.strip()
    if re.match(r'^(DISTRICT COURT|HIGH COURT|SUPREME COURT|SPECIAL FORMAT)',s):
        sec={'name':s,'cases':[]}; docket.append(sec); continue
    m=re.match(r'•\s*([A-Z]{1,2}\d+) — (.*)',s)
    if m and sec: sec['cases'].append([m.group(1),m.group(2)]); continue
    if sec and sec['cases'] and s and not s.startswith('•') and not re.match(r'^[A-Z ]+—',s) and len(s)<80 and not s.isupper():
        sec['cases'][-1][1]+=' '+s
FIX={'Hiv/aids':'HIV/AIDS','The Sle Class':'The SLE Class','Gpa (wegener’s)':'GPA (Wegener’s)','Vitamin a Deficiency':'Vitamin A Deficiency','Post-lasik':'Post-LASIK'}
for d in docket:
    d['name']=d['name'].replace('SPECIAL FORMAT: ','')
    for c in d['cases']:
        c[1]=re.sub(r'\s*Total: \d+ cases','',c[1]).strip().rstrip('—').strip()
        for a,b in FIX.items(): c[1]=c[1].replace(a,b)
print([(d['name'][:40],len(d['cases'])) for d in docket])
json.dump(docket,open('/home/claude/books_in/court.json','w'),ensure_ascii=False,indent=1)
