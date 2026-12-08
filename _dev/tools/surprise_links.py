# Links to the refractive surprise analyser (idempotent). Usage: python3 -I surprise_links.py
import re
S = '/home/claude/site/sad website copy 12'
U = 'refractive-surprise-analyser-cataract-lasik-prk.html'
A = '<a href="' + U + '">refractive surprise analyser</a>'
NOTES = {
 'refractive-surprise-iol-exchange-piggyback-calculator.html': 'Not sure why the eye missed? The ' + A + ' compares the outcome with the prediction for the lens implanted, checks the formula, biometry and toric astigmatism, and lists the causes to check before you plan the fix here.',
 'toric-iol-rotation-calculator.html': 'To check whether the residual fits rotation, a wrong toric power or uncorrected posterior corneal astigmatism, use the ' + A + '.',
 'second-eye-iol-power-adjustment-calculator.html': 'Big first-eye error? Find the cause with the ' + A + ' before adjusting the second eye.',
 'post-refractive-iol-calculation.html': 'Already operated and missed? The ' + A + ' works out the prediction error and the power that would have hit the target.',
 'refractive-surgery-calculator.html': 'Under- or overcorrected after LASIK, PRK or SMILE? The ' + A + ' checks attempted against achieved correction, the axis error, regression and ectasia flags, and whether an enhancement is safe.',
 'refractive-surgery-residents.html': 'Post-operative surprises after LASIK, PRK, SMILE or cataract surgery: work through a case in the ' + A + '.',
 'iol-power-calculator-srkt-holladay-hoffer-haigis.html': None,
}
n = 0
for f, txt in NOTES.items():
    p = S + '/' + f; t = open(p, encoding='utf-8').read(); o = t
    if f == 'iol-power-calculator-srkt-holladay-hoffer-haigis.html':
        if U not in t:
            a = '<strong>More IOL tools:</strong> '
            t = t.replace(a, a + '<a href="' + U + '" style="color:#1D4E89;text-decoration:underline;font-weight:600">Why did it miss? (surprise analyser)</a> · ', 1)
    elif 'id="ps-ptr"' not in t:
        m = re.search(r'<p class="lead">.*?</p>', t, re.S)
        t = t[:m.end()] + '\n<p class="grad-note" id="ps-ptr">' + txt + '</p>' + t[m.end():]
    if t != o: open(p, 'w', encoding='utf-8').write(t); n += 1
# calculator hub tile, placed first in the IOL grid
p = S + '/eye-calculators.html'; t = open(p, encoding='utf-8').read()
if U not in t:
    a = '<div class="dr-grid calc-grid"><a class="dr-tile" href="toric-iol-rotation-calculator.html">'
    assert a in t
    t = t.replace(a, '<div class="dr-grid calc-grid"><a class="dr-tile" href="' + U + '"><strong>Refractive Surprise Analyser</strong><span>Why cataract, LASIK, PRK or SMILE missed: sphere, toric, axis and enhancement checks</span><em class="calc-badge">Calculator</em></a><a class="dr-tile" href="toric-iol-rotation-calculator.html">', 1)
    open(p, 'w', encoding='utf-8').write(t); n += 1
print('pages edited', n)
