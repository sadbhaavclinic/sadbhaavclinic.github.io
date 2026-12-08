ASIN='B0HSMNPPMD'
AMZ_IN=f'https://www.amazon.in/dp/{ASIN}?tag=dhavalb20-21'
AMZ_US=f'https://www.amazon.com/dp/{ASIN}'
AMZ_UK=f'https://www.amazon.co.uk/dp/{ASIN}'
AMZ_AU=f'https://www.amazon.com.au/dp/{ASIN}'
AMZ_CA=f'https://www.amazon.ca/dp/{ASIN}'
def A(url,txt,cls): return f'<a class="{cls}" href="{url}" target="_blank" rel="noopener sponsored">{txt}</a>'
PROMO=('<div class="book-promo optom-promo"><div class="bp-covers"><a href="optom-decoded.html"><img src="images/optom-decoded-thumb.jpg" alt="OptomDecoded: Comprehensive Optometry book cover" width="74" height="118" loading="lazy"></a></div>'
 '<div><h3>New for optometrists: OptomDecoded</h3><p>5,885 original MCQs, 150 OSCE stations and 800 viva questions for optometry licensing exams (NBEO, OCANZ, OEBC, UK and India), every option explained with a "why not" and a pearl.</p>'
 '<div class="bp-btns">'+A(AMZ_IN,'Amazon India','bp-btn')+A(AMZ_US,'Amazon US','bp-btn bp-ghost')+A(AMZ_UK,'Amazon UK','bp-btn bp-ghost')+A(AMZ_AU,'Amazon Australia','bp-btn bp-ghost')+A(AMZ_CA,'Amazon Canada','bp-btn bp-ghost')
 +'<a class="bp-btn bp-ghost" href="optom-decoded.html#free-mocks">4 free sample mocks</a></div></div></div>')
SIDEBAR=('<a class="sidebar-okat sidebar-dec" href="optom-decoded.html" aria-label="OptomDecoded, the optometry licensing exam book by Dr Dhaval Patel">\n'
 '  <div class="so-covers"><img src="images/optom-decoded-thumb.jpg" alt="" width="200" height="320" loading="lazy"></div>\n'
 '  <strong>New: OptomDecoded</strong>\n'
 '  <span>5,885 MCQs, 150 OSCE stations and 800 viva questions for optometry licensing exams. Every option explained.</span><br>\n'
 '  <em>See the book &rarr;</em>\n</a>\n')
STRIP_OLD='<a href="decoded-series-ophthalmology-exam-books.html" class="mr-3"><span class="fa fa-lightbulb-o mr-1"></span> <strong>New:</strong> FICO, OKAP &amp; ABO and FEBO Decoded</a>'
STRIP_NEW='<a href="optom-decoded.html" class="mr-3"><span class="fa fa-lightbulb-o mr-1"></span> <strong>New:</strong> OptomDecoded for optometry licensing exams</a>'
AUTH_OLD='📚 Also the author of <a href="okat-decoded.html">OKAT Decoded</a>,'
AUTH_NEW='📚 Also the author of <a href="optom-decoded.html">OptomDecoded</a> (optometry licensing exams), <a href="okat-decoded.html">OKAT Decoded</a>,'
FOOT_OLD='<li><a href="febo-decoded.html"><span class="fa fa-chevron-right mr-2"></span>FEBO Decoded</a></li>'
FOOT_NEW=FOOT_OLD+'\n                <li><a href="optom-decoded.html"><span class="fa fa-chevron-right mr-2"></span>OptomDecoded (optometry)</a></li>'
SIDE_ANCHOR='<a class="sidebar-okat sidebar-dec" href="decoded-series-ophthalmology-exam-books.html"'
import re
CTA_RX=re.compile(r'<div class="rpc-cta" style="background:#fdf6ee;[^"]*">\s*<p[^>]*>📘.*?</p>\s*</div>',re.S)
def market(t, top_promo=False):
    """Apply OptomDecoded marketing to one optometry page. Returns (text, list of changes)."""
    ch=[]
    if 'optom-promo' not in t:
        t2,n=CTA_RX.subn(PROMO,t,count=1)
        if n: t=t2; ch.append('cta')
        else:
            i=t.find('<div class="cite-box"')
            if i>0: t=t[:i]+PROMO+'\n'+t[i:]; ch.append('cta-ins')
    if STRIP_OLD in t: t=t.replace(STRIP_OLD,STRIP_NEW); ch.append('strip')
    if 'href="optom-decoded.html" aria-label' not in t and SIDE_ANCHOR in t:
        t=t.replace(SIDE_ANCHOR,SIDEBAR+SIDE_ANCHOR,1); ch.append('sidebar')
    if AUTH_OLD in t and 'optom-decoded.html">OptomDecoded</a> (optometry' not in t: t=t.replace(AUTH_OLD,AUTH_NEW); ch.append('author')
    if FOOT_OLD in t and 'OptomDecoded (optometry)</a></li>' not in t: t=t.replace(FOOT_OLD,FOOT_NEW); ch.append('footer')
    return t,ch
