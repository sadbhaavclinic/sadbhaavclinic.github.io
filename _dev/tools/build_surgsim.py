# Assemble js/surgsim.js from _dev/work/surgsim-core.js and the m-*.js modules.
# Usage: python3 -I _dev/tools/build_surgsim.py [site]
import sys, os
site = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/wsite'
W = os.path.join(site, '_dev/work/')
mods = ['m-rhexis', 'm-fluidics', 'm-incision', 'm-nucleus', 'm-hydro', 'm-iol', 'm-toric', 'm-pcr', 'm-sics', 'm-trab', 'm-ivi', 'm-suture',
        'm-lid', 'm-retina', 'm-laser', 'm-oculo', 'm-other', 'm-phakic', 'm-kerato',
        'm-pq', 'm-block', 'm-rop', 'm-cfb', 'm-endo', 'm-cyclo', 'm-ahmed', 'm-rgp']
body = ''.join(open(W + m + '.js', encoding='utf-8').read() + '\n' for m in mods if os.path.exists(W + m + '.js'))
t = open(W + 'surgsim-core.js', encoding='utf-8').read().replace(' /*__MODULES__*/', body)
open(os.path.join(site, 'js/surgsim.js'), 'w', encoding='utf-8').write(t)
print('surgsim.js', len(t))
