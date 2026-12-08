"""Load js/range-steps.js (the shared - / + slider step buttons) on every page that
runs a simulator engine with sliders. Idempotent."""
import glob, re, sys, os
os.chdir(sys.argv[1] if len(sys.argv) > 1 else '.')
V = '20261207'
TAG = f'<script src="js/range-steps.js?v={V}" defer></script>'
ENG = re.compile(r'js/(clinicsim|surgsim|retinoscopy-sim)\.js')
n = 0
for f in sorted(glob.glob('*.html')):
    t = open(f, encoding='utf-8').read(); o = t
    t = re.sub(r'<script src="js/range-steps\.js[^"]*" defer></script>\n?', '', t)
    if ENG.search(t): t = t.replace('</body>', TAG + '\n</body>', 1)
    if t != o: open(f, 'w', encoding='utf-8').write(t); n += 1
print('pages changed', n, 'pages with tag', sum('range-steps.js' in open(f, encoding='utf-8').read() for f in glob.glob('*.html')))
