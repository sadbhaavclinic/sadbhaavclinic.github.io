import sys, importlib
sys.path.insert(0, '/home/claude/tools'); sys.path.insert(0, '/home/claude/tools/fields')
import fieldbuild
mod = importlib.import_module(sys.argv[1])
SITE = '/home/claude/site/sad website copy 12'
TPL = open('/home/claude/orig/sad website copy 12/slitlamplaserlens.html', encoding='utf-8').read()
files = fieldbuild.build(mod.CFG, SITE, TPL)
open('/tmp/field_files.txt', 'w').write(' '.join(files))
print(len(files), 'built')
