import re,sys,html
f=sys.argv[1]; t=open(f,encoding='utf-8').read()
a=t.find('</nav>'); z=t.find('class="gic-band"'); z=z if z>0 else t.find('<footer')
body=t[a:z]
body=re.sub(r'(?s)<(script|style)[^>]*>.*?</\1>','',body)
body=re.sub(r'(?s)<div class="col-lg-4 sidebar.*','',body) if 'col-lg-4 sidebar' in body and False else body
for m in re.finditer(r'(?s)<(h[1-4]|p|li|td|th|summary|figcaption)\b[^>]*>(.*?)</\1>',body):
    s=re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',m.group(2)))).strip()
    if s: print(f'[{m.group(1)}] {s}')
