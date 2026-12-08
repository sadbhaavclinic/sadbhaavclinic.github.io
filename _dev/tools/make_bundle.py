# Build changed-files bundle vs base/. Usage: python3 -I make_bundle.py <outdir>
import os,hashlib,zipfile,sys
S='/home/claude/site/sad website copy 12'; B='/home/claude/base/sad website copy 12'; O=sys.argv[1]; os.makedirs(O,exist_ok=True)
h=lambda p: hashlib.md5(open(p,'rb').read()).hexdigest()
pages=[];imgs=[];other=[];new=[]
for root,ds,fs in os.walk(S):
    ds[:]=[d for d in ds if not d.startswith('.')]
    for f in fs:
        if f.startswith('.'): continue
        p=os.path.join(root,f); r=os.path.relpath(p,S); b=os.path.join(B,r)
        if os.path.exists(b) and h(b)==h(p): continue
        if '/' not in r:
            pages.append(r)
            if r.endswith('.html') and not os.path.exists(b): new.append(r)
        elif r.startswith('images/'): imgs.append(r)
        else: other.append(r)
with zipfile.ZipFile(O+'/1-pages.zip','w',zipfile.ZIP_DEFLATED) as z:
    for r in sorted(pages): z.write(os.path.join(S,r),r)
    z.writestr('_NEW-PAGES.txt','\n'.join(sorted(new)))
with zipfile.ZipFile(O+'/2-images.zip','w',zipfile.ZIP_DEFLATED) as z:
    for r in sorted(imgs): z.write(os.path.join(S,r),os.path.basename(r))
with zipfile.ZipFile(O+'/3-css-js-data.zip','w',zipfile.ZIP_DEFLATED) as z:
    for r in sorted(other): z.write(os.path.join(S,r),r)
    z.writestr('COPY-THESE-FILES.txt','\n'.join(f'{os.path.basename(r)}  ->  goes in the {os.path.dirname(r)} folder' for r in sorted(other))+'\n')
print(len(pages),len(new),len(imgs),other)
