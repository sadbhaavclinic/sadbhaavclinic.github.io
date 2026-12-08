# Assemble js/clinicsim.js from _dev/work/clinicsim-core.js and the c-*.js modules (same order as build_sims.py, plus c-threemirror.js).
# Usage: python3 -I _dev/tools/build_clinicsim.py [site]. Output is identical to build_sims.py for the older modules.
import sys, os
site = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/wsite'
W = os.path.join(site, '_dev/work/')
mods = ['c-rapd.js', 'c-cover.js', 'c-applan.js', 'c-foci.js', 'c-gonio.js', 'c-fundus.js', 'c-motility.js', 'c-slitlamp.js', 'c-funduscopy.js',
        'c-opdkit.js', 'c-lacrimal.js', 'c-ptosis.js', 'c-lidlumps.js', 'c-orbit.js', 'c-dryeye.js', 'c-neurobed.js', 'c-paeds.js', 'c-threemirror.js']
body = ''.join(open(W + m, encoding='utf-8').read() + '\n' for m in mods if os.path.exists(W + m))
t = open(W + 'clinicsim-core.js', encoding='utf-8').read().replace(' /*__MODULES__*/', body)
open(os.path.join(site, 'js/clinicsim.js'), 'w', encoding='utf-8').write(t)
print('clinicsim.js', len(t))
