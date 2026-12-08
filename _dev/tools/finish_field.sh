#!/bin/bash
# usage: finish_field.sh <fieldmodule>
set -e
cd /home/claude
python3 -I tools/build_field.py "$1" | tail -1
python3 -I tools/study.py > /dev/null
python3 -I - <<'PY'
p='/home/claude/tools/bk/register.py'; s=open(p).read()
ins=''
for f in open('/tmp/field_files.txt').read().split():
    if f"'{f}'" in s: continue
    u="['Q']" if 'mock-test' in f else "['V', 'Q']"
    ins+=f" ('{f}', ['Z'], {u}, 'T'),\n"
s=s.replace("NEW = [\n","NEW = [\n"+ins,1); open(p,'w').write(s); print('registered', ins.count('\n'))
PY
python3 -I tools/bk/register.py | tail -1
python3 -I tools/bk/promote.py | tail -1
cd "/home/claude/site/sad website copy 12"
sed -i 's/section-themes\.css?v=20261118/section-themes.css?v=20261124c/g' $(cat /tmp/field_files.txt) $(cat /tmp/files.txt)
grep -oh 'Filter all [0-9]* pages' *.html | sort | uniq -c
cd /home/claude && python3 -I tools/check.py "site/sad website copy 12" 2>&1 | grep -E '^== (us-spelling|broken|blog-has|sitemap-missing|cataract|clinic-blog)'
python3 -I tools/check.py "site/sad website copy 12" 2>&1 | grep -A8 '^== broken' | head -10
cd "/home/claude/site/sad website copy 12" && python3 -I - <<'PY'
import re
W=['color','center','behavior','favorite','organize','realize','recognize','analyze','pediatric','anesthe','hemorrhage','edema','labor ','tumor','fetus','program ','gray','fiber','counseling','liter ','meter ','orthopedic','esophag','optimize','defense','license ']
for f in open('/tmp/field_files.txt').read().split():
    t=open(f).read(); vis=re.sub(r'<[^>]+>',' ',re.sub(r'<script.*?</script>|<style.*?</style>','',t,flags=re.S|re.I))
    for w in W:
        for m in re.finditer(r'\b'+w,vis,re.I):
            print(f[:40],w,'|',vis[max(0,m.start()-50):m.end()+30].replace('\n',' '))
PY
