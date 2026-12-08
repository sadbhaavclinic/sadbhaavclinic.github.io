# Unify quiz look. Idempotent. Usage: python3 -I mock_unify.py "<site>"
# 1) *mock-test*.html pages that use the simple .tq checker -> js/mocktest.js engine (timer, navigator, green/red, explanations).
# 2) other pages with .tq self-tests -> same checker, but options are coloured like the engine (green right, red wrong).
import re, json, sys, os, html, glob
SITE = sys.argv[1]; os.chdir(SITE)
MJS = '<script src="js/mocktest.js?v=20261130" defer></script>'
TQ_RE = re.compile(r'<div class="tq dr-note" data-a="(\d)"[^>]*><p class="mb-2"><b>\d+\.</b> (.*?)</p>(.*?)<details class="mt-2"><summary>Show answer</summary><p class="mb-0"><b>Answer: (.*?)</b>\s*(.*?)</p></details></div>', re.S)
SCRIPT_RE = re.compile(r'<script>\(function\(\)\{var g=document.getElementById\(\'tq-go\'\).*?\}\)\(\);</script>', re.S)
BTN_RE = re.compile(r'<p><button type="button" id="tq-go".*?</button></p><div id="tq-out" aria-live="polite"></div>\s*', re.S)
TXT = lambda s: html.unescape(re.sub(r'<[^>]+>', '', s)).strip()

NEWJS = ('<script>(function(){var g=document.getElementById(\'tq-go\'),o=document.getElementById(\'tq-out\');'
 'function clr(q){q.classList.remove(\'tq-ok\',\'tq-bad\',\'tq-skip\');q.querySelectorAll(\'label\').forEach(function(l){l.classList.remove(\'tq-right\',\'tq-wrong\');});}'
 'g.addEventListener(\'click\',function(){var s=0,t=0,u=0;document.querySelectorAll(\'.tq\').forEach(function(q){t++;clr(q);var a=q.getAttribute(\'data-a\'),c=q.querySelector(\'input:checked\'),'
 'ls=q.querySelectorAll(\'label\');ls.forEach(function(l){var i=l.querySelector(\'input\');if(i&&i.value===a)l.classList.add(\'tq-right\');});var d=q.querySelector(\'details\');'
 'if(!c){u++;q.classList.add(\'tq-skip\');if(d)d.open=true;return;}if(c.value===a){s++;q.classList.add(\'tq-ok\');}else{c.parentNode.classList.add(\'tq-wrong\');q.classList.add(\'tq-bad\');if(d)d.open=true;}});'
 'o.innerHTML=\'<div class="dr-note"><p class="mb-0"><b>Score: \'+s+\' / \'+t+\' (\'+Math.round(100*s/t)+\'%)</b>\'+(u?\' · \'+u+\' not answered\':\'\')+\'. Correct answers are shown in green; explanations are open under the ones you missed.</p></div>\';o.scrollIntoView({behavior:\'smooth\',block:\'center\'});});'
 'document.getElementById(\'tq-reset\').addEventListener(\'click\',function(){document.querySelectorAll(\'.tq input\').forEach(function(i){i.checked=false;});document.querySelectorAll(\'.tq\').forEach(function(q){clr(q);var d=q.querySelector(\'details\');if(d)d.open=false;});o.innerHTML=\'\';});})();</script>')
STYLE = ('<style id="tq-style">.tq label{border:1px solid #cfd9e6;border-radius:8px;padding:8px 12px;margin:0 0 6px;cursor:pointer;background:#fff}'
 '.tq label:hover{border-color:#8fa8c4}.tq label input{margin-right:8px}.tq label.tq-right{border-color:#2E7D32;background:#E8F5E9;color:#1B5E20;font-weight:600}'
 '.tq label.tq-wrong{border-color:#C62828;background:#FDECEA;color:#8E1B1B}.tq.tq-ok{border-left:5px solid #2E7D32}.tq.tq-bad{border-left:5px solid #C62828}.tq.tq-skip{border-left:5px solid #b0b8c4}</style>')

conv = self_ = 0
for f in sorted(glob.glob('*.html')):
    t = open(f, encoding='utf-8').read()
    if 'class="tq dr-note"' not in t: continue
    blocks = list(TQ_RE.finditer(t))
    if 'mock-test' in f and f != 'mock-tests.html':
        Q = []
        for m in blocks:
            opts = [TXT(o) for o in re.findall(r'<label class="d-block"><input[^>]*>(.*?)</label>', m.group(3), re.S)]
            Q.append({'q': TXT(m.group(2)), 'o': opts, 'a': int(m.group(1)), 'e': TXT(m.group(5)) or TXT(m.group(4))})
            assert TXT(m.group(4)).rstrip('.') == opts[int(m.group(1))].rstrip('.'), (f, m.group(4), opts)
        title = TXT(re.search(r'<h1[^>]*>(.*?)</h1>', t, re.S).group(1))
        data = {'id': f[:-5], 'title': title, 'minutes': len(Q), 'scoring': 'plain', 'q': Q}
        a = blocks[0].start(); lead = t.rfind('<p class="lead">Set a timer', 0, a)
        if lead > 0 and a - lead < 400: a = lead
        b = SCRIPT_RE.search(t, blocks[-1].end()).end()
        new = ('<p class="lead">Timed test: about one minute per question. Choose <b>Practice mode</b> on the start screen to see each answer straight away.</p>\n'
               '<div id="mocktest"></div>\n<script type="application/json" id="mock-data">' + json.dumps(data, ensure_ascii=False).replace('</', '<\\/') + '</script>')
        t = t[:a] + new + t[b:]
        if 'js/mocktest.js' not in t: t = t.replace('<script src="js/main.js', MJS + '\n<script src="js/main.js', 1)
        conv += 1
    else:
        if SCRIPT_RE.search(t): t = SCRIPT_RE.sub(lambda m: NEWJS, t, count=1)
        if 'id="tq-style"' not in t: t = t.replace('</head>', STYLE + '\n</head>', 1)
        self_ += 1
    open(f, 'w', encoding='utf-8').write(t)
print('mocks converted', conv, 'self-test pages restyled', self_)
