# Audience-specific book marketing (idempotent). Run after any rebuild of optometry or allied pages.
# A pages: OphthTech Decoded only (sidebar, body promo, strip). AT: OphthTech + OptomDecoded. T (and teal PT): OptomDecoded only in the sidebar.
# All pages: OphthTech and Eye Nurse Decoded in the author line and footer book list.
# Nursing pages (ophthalmic-nurs*, eye-nurse-decoded): Eye Nurse Decoded only. Allied hub, careers hub, OT assistant guide: both allied books.
import sys, glob, os, re
sys.path.insert(0, '/home/claude/tools')
from ophthtech_common import market_allied, sidebar_only, sitewide
import optom_common as OC
import eyenurse_common as EN
import arp_common as ARP  # From Autorefraction to Prescription: refraction pages (re-added after the cards are reset)
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/site/sad website copy 12')
from collections import Counter; c = Counter()
for f in glob.glob('*.html'):
    t = open(f, encoding='utf-8').read(); o = t
    m = re.search(r'class="rpc-aud" data-aud="(\w+)"', t); a = m.group(1) if m else '-'
    if a == 'A' and not EN.NURSING(f): t = market_allied(t)
    elif a == 'AT': t = market_allied(t, OC.SIDEBAR)
    elif (a == 'T' or (a == 'PT' and 'theme-optom' in t)) and 'href="optom-decoded.html" aria-label' in t: t = sidebar_only(t, [OC.SIDEBAR])
    t = sitewide(t)
    if EN.NURSING(f): t = EN.market_nursing(t)
    elif f in EN.BOTH: t = EN.market_both(t)
    t = EN.sitewide(t)
    t = ARP.market(f, t)
    if t != o: open(f, 'w', encoding='utf-8').write(t); c[a] += 1
print('changed', dict(c))
