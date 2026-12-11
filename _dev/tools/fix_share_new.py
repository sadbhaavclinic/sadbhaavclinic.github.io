# Rebuild the share-links box of the given pages from each page's own canonical URL and <title>
# (pages built from another page as a template keep the template's share text otherwise). Usage: python3 -I fix_share_new.py site page.html ...
import sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from selfhost_heads import share_block, page_url, page_title
os.chdir(sys.argv[1])
for f in sys.argv[2:]:
    t = open(f, encoding='utf-8').read()
    blog = 'theme-blog' in t
    new = share_block(page_url(f, t), page_title(t), blog)
    t2, n = re.subn(r'<div class="share-links".*?</div>', lambda m: new, t, flags=re.S)
    if t2 != t: open(f, 'w', encoding='utf-8').write(t2)
    print(f, n)
