#!/usr/bin/env python3
"""Bright Kids Corner (clinic section for parents, not RPC Rounds).
Run from anywhere:  python3 -I _dev/tools/build_bright_kids.py <site>
Text: _dev/work/bright-kids/ages_a.py, ages_b.py, ages_c.py. Header and footer come from child-eye-test-age-guide.html.
Writes 9 pages and js/bright-kids-puzzles.js; adds the sidebar card and the More-menu line to every clinic page,
pointer lines on a few child pages, and sitemap and search entries. Safe to run again.
js/bright-kids.js and css/bright-kids.css are edited by hand: bump VER after a change."""
import html, json, os, re, sys

SITE = os.path.abspath(sys.argv[1]); SRC = os.path.join(SITE, "_dev/work/bright-kids")
VER = "20261226"; DAY = "2026-12-26"; URL = "https://www.sadbhaavclinic.com/"
ns = {}
for f in ("ages_a.py", "ages_b.py", "ages_c.py"):
    exec(open(os.path.join(SRC, f), encoding="utf-8").read(), ns)
AGES = [ns["A%d" % i] for i in range(7)]
HUB, GAMES = "bright-kids-corner.html", "brain-games-for-kids.html"
NAME = "Bright Kids Corner"
e = html.escape
rd = lambda p: open(os.path.join(SITE, p), encoding="utf-8").read()
def wr(p, t): open(os.path.join(SITE, p), "w", encoding="utf-8").write(t)
yrs = lambda a: a["key"].replace("-", " to ")

GAME = {  # id: (title, one line, ages)
 "river": ("Cross the river", "A man, a lion, a goat and a box of vegetables. The boat takes the man and one more.", "5 to 12"),
 "stick": ("Cut the stick", "How many cuts for 100 parts? Guess first, then watch.", "5 to 12"),
 "dots": ("Quick dots", "See the dots for two seconds and say how many, without counting one by one.", "3 to 6"),
 "pattern": ("What comes next?", "Shape patterns for little ones, number patterns for older ones.", "3 to 12"),
 "memory": ("Find the pairs", "Turn two cards and remember where they were.", "3 to 8"),
 "sudoku": ("Mini sudoku", "A 4 by 4 grid with the numbers 1 to 4. Each puzzle has one answer.", "6 to 12"),
 "tables": ("Sixty-second tables", "Practise one table or a mix. Compete only with yourself.", "7 to 12"),
 "magic": ("Magic square", "Place 1 to 9 so that every line adds to 15.", "8 to 15"),
 "jugs": ("Two jugs", "Measure 4 litres with a 3 litre and a 5 litre jug.", "8 to 15"),
 "hanoi": ("Tower of Hanoi", "Move the tower, one disc at a time, never big on small.", "8 and up"),
 "guess": ("I will guess your number", "Think of a number from 1 to 100. Seven questions are enough. Why?", "8 to 15"),
 "nim": ("Twenty-one sticks", "Take 1, 2 or 3. Take the last one to win. There is a secret plan.", "9 and up"),
 "coins": ("The heavy coin", "Nine coins, one heavier, only two weighings.", "11 and up"),
 "queens": ("Quarrelling queens", "Place queens so that none can attack another.", "11 and up"),
 "monty": ("Three doors", "Stay or swap? Play a few rounds, then let the computer play 1,000.", "14 and up"),
 "birthday": ("Same birthday", "How many people until two probably share a birthday?", "14 and up"),
}

def game(g):
    t, d, a = GAME[g]
    return ('<div class="bk-gamecard bk-games no-print" id="game-%s"><h3>%s</h3><p>%s <span class="bk-kind">Ages %s</span></p>'
            '<div data-bk-game="%s"><p>This game needs JavaScript switched on in your browser.</p></div></div>') % (g, e(t), e(d), a, g)

# ---------- shell from an existing clinic page ----------
base = rd("child-eye-test-age-guide.html")
i_hero = base.index('<section class="hero-wrap'); i_foot = base.index('<footer class="ftco-footer">')
HEAD, FOOT = base[:i_hero].replace('nav-item dropdown active', 'nav-item dropdown'), base[i_foot:]
FOOT = FOOT.replace("%20regarding%20IOL%20Lens%20Types%20Explained", "")

def shell(slug, title, desc, crumb, h1, sub, actions, body, extra_js="", age=None, after_js=""):
    h = HEAD
    h = re.sub(r"<title>.*?</title>", lambda m: "<title>%s</title>" % e(title, False), h, count=1)
    for a in ('name="description"', 'property="og:description"', 'name="twitter:description"'):
        h = re.sub(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, e(desc)), h, count=1)
    for a in ('property="og:title"', 'name="twitter:title"'):
        h = re.sub(r'<meta %s content="[^"]*">' % a, lambda m: '<meta %s content="%s">' % (a, e(title)), h, count=1)
    h = h.replace(URL + "images/child-eye-test-age-guide.jpg", URL + "images/bright-kids-corner.jpg")
    h = h.replace(URL + "child-eye-test-age-guide.html", URL + slug)
    h = h.replace('<link rel="stylesheet" href="css/clinic-refresh.css?v=20261124c">', '<link rel="stylesheet" href="css/clinic-refresh.css?v=20261124c">\n    <link rel="stylesheet" href="css/bright-kids.css?v=%s">' % VER)
    crumbs = [("Home", "index.html"), (NAME, HUB)] + ([(crumb, None)] if slug != HUB else [])
    ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        dict({"@type": "ListItem", "position": i + 1, "name": n}, **({"item": URL + u} if u and u != slug else {})) for i, (n, u) in enumerate(crumbs)]}
    lr = {"@context": "https://schema.org", "@type": "LearningResource", "name": h1, "description": desc, "url": URL + slug, "inLanguage": "en",
          "isAccessibleForFree": True, "learningResourceType": "Puzzles, activities and quiz", "audience": {"@type": "ParentAudience"},
          "publisher": {"@type": "Organization", "name": "Sadbhaav Eye & Dental Clinic", "url": URL}}
    if age: lr["typicalAgeRange"] = age
    b = h.index('<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "BreadcrumbList"'); c = h.index("</head>")
    h = h[:b] + "".join('<script type="application/ld+json">\n%s\n</script>\n' % json.dumps(x, ensure_ascii=False, indent=1) for x in (ld, lr)) + "  " + h[c:]
    cr = "".join('<span class="mr-2"><a href="%s">%s <i class="fa fa-chevron-right"></i></a></span> ' % (u, e(n)) for n, u in crumbs[:-1]) + "<span>%s</span>" % e(crumbs[-1][0])
    hero = ('<section class="hero-wrap hero-wrap-2 bk-hero" style="background-image: url(\'images/bright-kids-banner.svg?v=%s\');">\n      <div class="overlay"></div>\n      <div class="container">\n'
            '        <div class="row no-gutters slider-text align-items-end justify-content-center">\n          <div class="col-md-9 mb-5 text-center">\n            <p class="breadcrumbs mb-0">%s</p>\n'
            '            <h1 class="mb-0 bread">%s</h1>\n            <h2 class="mb-0 bread h3">%s</h2>\n            <div class="cr-hero-actions">%s</div>\n          </div>\n        </div>\n      </div>\n    </section>\n') % (VER, cr, e(h1), e(sub), actions)
    foot = FOOT.replace('<script src="js/site-extras.js', extra_js + '<script src="js/bright-kids.js?v=%s" defer></script>\n%s<script src="js/site-extras.js' % (VER, after_js), 1)
    wr(slug, h + hero + '\n<section class="ftco-section pt-4">\n<div class="container bk-page"%s>\n' % PSTYLE.get(slug, "") + body + "\n</div>\n</section>\n" + foot)

PSTYLE = {a["slug"]: ' style="--bk:%s;--bks:%s"' % (a["tint"], a["soft"]) for a in AGES}

def tabs(cur=None):
    out = '<nav class="bk-tabs" aria-label="Choose an age">'
    for a in AGES:
        out += '<a href="%s" style="--t:%s;--s:%s"%s>%s<small>years</small></a>' % (a["slug"], a["tint"], a["soft"], ' aria-current="page"' if a["slug"] == cur else "", yrs(a))
    out += '<a href="%s" style="--t:#5B2410;--s:#FBEFE4"%s>Games<small>all ages</small></a>' % (GAMES, ' aria-current="page"' if cur == GAMES else "")
    return out + '<a href="kids-learning-plan.html" style="--t:#0B6E75;--s:#E6F4F5">Year plan<small>daily</small></a></nav>'

def plan_box(i):
    """Links from an age tab to the matching pages of the year-by-year plan."""
    lo, hi = [(0, 0), (3, 4), (5, 7), (8, 11), (12, 14), (15, 17), (18, 19)][i]
    L = [n for n in YEARS if lo <= n <= hi]
    return '<div class="bk-card no-print" id="plan" style="margin:22px 0;border-left:5px solid #0B6E75"><h2 style="margin-top:0;font-size:22px">A daily plan for this age</h2><p>Five questions to ask, one thing to teach and old questions brought back for revision, month by month.</p><p style="margin:0">%s</p></div>' % " ".join(
        '<a class="cr-btn cr-btn-primary" style="margin:4px 6px 4px 0" href="%s">%s</a>' % ("kids-learning-plan-0-3-years.html" if n == 0 else "kids-learning-plan-age-%d.html" % n, "Plan for 0 to 3 years" if n == 0 else "Plan for age %d" % n) for n in L)

def puzzle(a, i, p):
    lv, kind, q, hint, ans, nxt = p
    return ('<article class="bk-puz" data-id="%s-%02d"><p class="bk-kind">%d. %s <i aria-hidden="true">%s</i><span class="sr-only">, %s</span></p><p class="bk-pq">%s</p>'
            '<details><summary>Hint</summary><p>%s</p></details><details><summary>Answer</summary><p>%s</p><p class="bk-next"><strong>Ask next:</strong> %s</p></details></article>') % (
            a["key"], i, i, e(kind, False), "★" * lv + "☆" * (3 - lv), ("easy", "medium", "hard")[lv - 1], e(q, False), e(hint, False), e(ans, False), e(nxt, False))

def quiz(a):
    out = '<div class="bk-quiz">'
    for n, (q, opts, ok, why) in enumerate(a["quiz"], 1):
        assert 0 <= ok < len(opts), q
        out += '<div class="bk-q" data-ok="%d"><p>%d. %s</p><div class="bk-opts">%s</div><p class="bk-why" hidden>%s</p></div>' % (
            ok, n, e(q, False), "".join('<button type="button">%s</button>' % e(o, False) for o in opts), e(why, False))
    return out + '<p class="bk-score" role="status" aria-live="polite"></p><button type="button" class="bk-btn bk-again">Start the quiz again</button></div>'

def age_page(n, a):
    J = [("mind", "How they think"), ("teach", "What to teach"), ("puzzles", "Puzzles"), ("ask", "Questions to ask"), ("experiments", "Experiments"), ("quiz", "Quiz")]
    if a["games"]: J.append(("games", "Games"))
    J += [("week", "A week to try"), ("eyes", "Eyes and safety")]
    b = ['<p class="bk-printhead">%s, puzzles for %s years &middot; sadbhaavclinic.com</p>' % (NAME, yrs(a)), tabs(a["slug"]), '<nav class="bk-jump" aria-label="On this page">%s</nav>' % "".join('<a href="#%s">%s</a>' % x for x in J)]
    b.append('<p class="lead">%s</p>' % e(a["lead"], False))
    b.append(plan_box(n))
    b.append('<div class="bk-mind" id="mind"><h2 style="margin-top:0">How children think at this age</h2><ul>%s</ul></div>' % "".join("<li>%s</li>" % e(x, False) for x in a["mind"]))
    b.append('<h2 id="teach">What you can teach at home</h2><div class="bk-grid">')
    for t, ic, L in a["learn"]:
        b.append('<div class="bk-card bk-learn"><h3><span class="fa %s" aria-hidden="true"></span>%s</h3><dl>%s</dl></div>' % (ic, e(t, False), "".join("<dt>%s</dt><dd>%s</dd>" % (e(x, False), e(y, False)) for x, y in L)))
    b.append("</div>")
    b.append('<h2 id="puzzles">%s</h2><p>Give the puzzle, then wait. Open the hint before the answer. The last line in each answer keeps the talk going.</p>' % e(a["puz_title"], False))
    b.append('<div class="bk-pbar no-print"><span class="bk-count" role="status">%d puzzles</span><button type="button" class="bk-btn" data-bk-print="plain">Print without answers</button><button type="button" class="bk-btn" data-bk-print="answers">Print with answers</button></div>' % len(a["puzzles"]))
    b.append('<div class="bk-puzzles">%s</div>' % "\n".join(puzzle(a, i, p) for i, p in enumerate(a["puzzles"], 1)))
    b.append('<h2 id="ask">Questions for the dinner table or the car</h2><p>These have no single right answer. Listen first, then say what you think.</p><ul class="bk-ask">%s</ul>' % "".join("<li>%s</li>" % e(x, False) for x in a["ask"]))
    b.append('<h2 id="experiments">%s</h2><p>Always ask for a guess before you start. Being wrong is the interesting part.</p><div class="bk-grid">' % ("Things to test and build" if n == 6 else "Experiments and play" if n == 0 else "Science experiments at home"))
    for t, need, do, why, safe in a["exper"]:
        b.append('<div class="bk-card bk-exp"><h3>%s</h3><p><strong>You need:</strong> %s</p><p><strong>Do this:</strong> %s</p><p><strong>Why it works:</strong> %s</p>%s</div>' % (
            e(t, False), e(need, False), e(do, False), e(why, False), '<p class="bk-safe"><strong>Safety:</strong> %s</p>' % e(safe, False) if safe else ""))
    b.append("</div>")
    b.append('<h2 id="quiz">%s</h2>%s' % (e(a["quiz_title"], False), quiz(a)))
    if a["games"]:
        b.append('<h2 id="games">Games to play here</h2><p class="no-print">They run on this page with no sign-in and no adverts. <a href="%s">See all %d games</a>.</p>%s' % (GAMES, len(GAME), "".join(game(g) for g in a["games"])))
    b.append('<h2 id="week">A week to try</h2><p>Ten to fifteen minutes a day is plenty. Skip a day without guilt.</p><div class="table-responsive"><table class="table table-bordered bk-week"><tbody>%s</tbody></table></div>' % "".join("<tr><td>%s</td><td>%s</td></tr>" % (x, e(y, False)) for x, y in a["week"]))
    b.append('<div class="bk-card"><h3>What does not help</h3><ul>%s</ul></div>' % "".join("<li>%s</li>" % e(x, False) for x in a["avoid"]))
    b.append('<div id="eyes" style="scroll-margin-top:90px"><div class="bk-note"><p><strong>Keep it safe.</strong> %s</p></div><div class="bk-note eye"><p><strong>From the eye clinic.</strong> %s</p></div></div>' % (e(a["safe"], False), a["eye"]))
    pv = AGES[n - 1] if n else None; nx = AGES[n + 1] if n < 6 else None
    b.append('<nav class="bk-pn" aria-label="Other ages">%s%s</nav>' % (
        '<a href="%s">Younger: %s years</a>' % (pv["slug"], yrs(pv)) if pv else '<a href="%s">%s</a>' % (HUB, NAME),
        '<a href="%s">Older: %s years</a>' % (nx["slug"], yrs(nx)) if nx else '<a href="%s">%s</a>' % (HUB, NAME)))
    acts = '<a class="cr-btn cr-btn-primary" href="#puzzles">Go to the puzzles</a><a class="cr-btn cr-btn-ghost" href="#%s">%s</a>' % (("games", "Play the games") if a["games"] else ("experiments", "Play ideas"))
    shell(a["slug"], a["title"], a["desc"], yrs(a) + " years", a["h1"], a["sub"], acts, "\n".join(b), age=a["key"])

NP = sum(len(a["puzzles"]) for a in AGES); NX = sum(len(a["exper"]) for a in AGES); NQ = sum(len(a["quiz"]) for a in AGES)

def hub():
    b = [tabs()]
    b.append('<p class="lead">Here is a question to try tonight: you want to cut one stick into 100 parts. How many times must you cut it? Most people say 100. It is not 100, and working out why is worth more than ten pages of sums. This corner is full of questions like that, sorted by age.</p>')
    b.append('<p>It is free for every parent, anywhere. There is no sign-in, and any ticks or scores stay on your own device. You will find %d puzzles with hints and answers, %d quiz questions, %d things to try at home and %d games.</p>' % (NP, NQ, NX, len(GAME)))
    b.append('<h2 id="ages">Choose your child\'s age</h2><p>Ages are a guide. If a page feels too easy or too hard, move one step up or down.</p><div class="bk-grid">')
    for a in AGES:
        b.append('<a class="bk-agecard" href="%s" style="--t:%s;--s:%s"><b>%s years</b><strong>%s</strong><span>%s</span></a>' % (a["slug"], a["tint"], a["soft"], yrs(a), e(a["stage"]), e(a["sub"], False)))
    b.append('<a class="bk-agecard" href="%s" style="--t:#5B2410;--s:#FBEFE4"><b>All games</b><strong>Sixteen to play</strong><span>River crossing, tower of Hanoi, heavy coin, mini sudoku and more</span></a></div>' % GAMES)
    b.append('<div class="bk-card no-print" id="plan" style="margin:26px 0;border-left:5px solid #0B6E75"><h2 style="margin-top:0">Want a plan for the whole year?</h2><p>The year-by-year learning plan has a page for birth to 3 and one for each age from 3 to 19. It covers maths, logic, science, words, feelings and skills for the age of AI. Add your child, and it gives you a few questions a day and brings the old ones back for revision.</p><p style="margin:0"><a class="cr-btn cr-btn-primary" href="kids-learning-plan.html">Open the learning plan</a></p></div>')
    b.append('<h2 id="puzzle">A puzzle for right now</h2><p>Pick an age and read it aloud. Good for the car, the dinner table or a waiting room.</p><div class="bk-pick no-print" data-bk-picker><p>Choose an age above to see its puzzles.</p></div>')
    b.append('<h2 id="play">Two favourites to start with</h2>' + game("river") + game("stick"))
    b.append('<h2 id="how">How to ask, so that they enjoy it</h2><div class="bk-grid">'
      '<div class="bk-card"><h3>Wait</h3><p>Count silently to ten before you help. Most good ideas arrive after the first silence.</p></div>'
      '<div class="bk-card"><h3>Make it smaller</h3><p>Stuck on 100? Try 2, then 3, then 4. Look for the pattern. This one habit solves a surprising number of problems.</p></div>'
      '<div class="bk-card"><h3>Ask how, not only what</h3><p>"How did you get that?" is useful when the answer is right and when it is wrong.</p></div>'
      '<div class="bk-card"><h3>Praise the method</h3><p>"You drew a picture, that helped" teaches more than "You are so clever". Children who are praised only for being clever may avoid hard things later.</p></div>'
      '<div class="bk-card"><h3>Stay curious yourself</h3><p>"I don\'t know, let us find out" shows that not knowing is where learning starts.</p></div>'
      '<div class="bk-card"><h3>Stop while it is fun</h3><p>Ten happy minutes a day beat one tense hour on Sunday.</p></div></div>')
    b.append('<div class="bk-note"><p><strong>An honest word.</strong> No puzzle can promise a higher IQ or better marks. What puzzles do give is practice in thinking slowly, checking, and staying with a hard question, along with time spent together. Sleep, play, reading aloud and time outdoors matter just as much.</p></div>')
    b.append('<div class="bk-note eye"><p><strong>From the eye clinic.</strong> A child who avoids reading, holds books close or loses interest at school may simply not see well. <a href="child-eye-test-age-guide.html">When should my child have an eye test?</a> For screens: the World Health Organization does not recommend screen time for babies and one-year-olds, and says no more than one hour a day from 2 to 4 years. More time outdoors in daylight may lower the chance of short-sightedness. <a href="myopia.html">Read about myopia</a>.</p></div>')
    b.append('<h2 id="faq">Questions parents ask</h2><div class="bk-card">'
      '<details><summary>My child is behind the age on the tab. Should I worry?</summary><p>Start with the page they enjoy, whatever the number says. If school work, speech, hearing, attention or eyesight worries you, talk to the teacher and to your child\'s doctor.</p></details>'
      '<details><summary>I was never good at maths. Can I still do this?</summary><p>Yes. Every puzzle has a hint and an answer with the reason. Solving it together, and being stuck together, works very well.</p></details>'
      '<details><summary>Should I use the games or paper?</summary><p>Real objects first for young children: toys for the river puzzle, a strip of paper for the stick. The games are there to check ideas and for older children. Every age page can also be printed, with or without the answers.</p></details>'
      '<details><summary>My two children are different ages.</summary><p>Give the older one the puzzle and ask them to explain it to the younger one. Both learn.</p></details></div>')
    b.append('<h2 id="sources">Where the advice comes from</h2><ul class="bk-src">'
      '<li>World Health Organization: <a href="https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more" target="_blank" rel="noopener">screen time, activity and sleep under 5 years</a></li>'
      '<li>UNICEF Parenting: <a href="https://www.unicef.org/parenting/child-care/playtime-anytime" target="_blank" rel="noopener">play in everyday moments</a></li>'
      '<li>Education Endowment Foundation: <a href="https://educationendowmentfoundation.org.uk/news/storybooks-and-board-games-can-boost-early-maths-skills-new-eef-guidance/" target="_blank" rel="noopener">storybooks and board games in early maths</a></li>'
      '<li>Mueller and Dweck, 1998: <a href="https://www.columbia.edu/cu/psychology/courses/3615/Readings/Mueller_Dweck.pdf" target="_blank" rel="noopener">praise for intelligence and children\'s motivation</a></li>'
      '<li>Cochrane review: <a href="https://www.cochrane.org/CD013549" target="_blank" rel="noopener">time outdoors and myopia in children</a></li>'
      '<li>American Academy of Pediatrics: <a href="https://healthychildren.org/English/safety-prevention/at-home/Pages/Water-Beads-Harmful.aspx" target="_blank" rel="noopener">why water beads are harmful</a></li></ul>'
      '<p class="bk-src">The river, jug, coin and tower puzzles are old classics told and retold for generations. The wording, drawings and games here are our own.</p>')
    d = "Free puzzles, science experiments, quizzes and games for parents and children, sorted by age from birth to 20. River crossing, stick cutting and more, with answers."
    shell(HUB, "Bright Kids Corner: Puzzles, Maths and Science by Age, 0 to 20", d, NAME, NAME, "Puzzles, maths and science for parents and children, from 0 to 20 years",
          '<a class="cr-btn cr-btn-primary" href="#ages">Choose an age</a><a class="cr-btn cr-btn-ghost" href="#puzzle">Give me a puzzle</a>', "\n".join(b), '<script src="js/bright-kids-puzzles.js?v=%s" defer></script>\n' % VER, "0-20")

def games():
    b = [tabs(GAMES), '<p class="lead">Each game teaches one idea. Play them together, and after each win ask "Will that always work?"</p>',
         '<nav class="bk-jump" aria-label="Games">%s</nav>' % "".join('<a href="#game-%s">%s</a>' % (g, e(GAME[g][0])) for g in GAME)]
    b += [game(g) for g in GAME]
    b.append('<div class="bk-note eye"><p><strong>From the eye clinic.</strong> Play for ten or fifteen minutes, then look out of a window or go outside. Children under 2 do not need any screen games.</p></div><p><a href="%s">Back to %s</a></p>' % (HUB, NAME))
    shell(GAMES, "Free Brain Games for Kids: River Crossing, Hanoi, Sudoku and More", "Sixteen free brain games for children and teenagers: river crossing, stick cutting, Tower of Hanoi, two jugs, heavy coin, mini sudoku, times tables and more.",
          "Brain games", "Brain games for kids and teens", "Sixteen small games, one good idea in each", '<a class="cr-btn cr-btn-primary" href="#game-river">Start with the river</a><a class="cr-btn cr-btn-ghost" href="%s">Puzzles by age</a>' % HUB, "\n".join(b), age="3-20")

YEARS = sorted(int(re.search(r"age-(\d+)", f).group(1)) for f in os.listdir(os.path.join(SITE, "_dev/work/curriculum")) if f.startswith("age-"))
for i, a in enumerate(AGES): age_page(i, a)
hub(); assert len(GAME) == 16; games()
wr("js/bright-kids-puzzles.js", "/* Built by _dev/tools/build_bright_kids.py. Edit the text in _dev/work/bright-kids/, not here. */\nwindow.BK_PUZZLES = " +
   json.dumps([dict(a=a["key"], k=p[1], q=p[2], h=p[3], s=p[4], n=p[5]) for a in AGES for p in a["puzzles"]], ensure_ascii=False, separators=(",", ":")).replace("},{", "},\n{") + ";\n")

exec(compile(open(os.path.join(SITE, "_dev/tools/build_curriculum.py"), encoding="utf-8").read(), "build_curriculum.py", "exec"))

# ---------- links on clinic pages ----------
T = {"en": ("Bright Kids Corner", "Puzzles, maths and science for children and teens, from 0 to 20 years. Free for every parent.", "Pick an age", ""),
     "gu": ("બાળકો માટે Bright Kids Corner", "0 થી 20 વર્ષનાં બાળકો માટે કોયડા, ગણિત અને વિજ્ઞાન. દરેક માતા-પિતા માટે મફત. (પેજ અંગ્રેજીમાં છે)", "ઉંમર પસંદ કરો", ' lang="gu"'),
     "hi": ("बच्चों के लिए Bright Kids Corner", "0 से 20 साल के बच्चों के लिए पहेलियाँ, गणित और विज्ञान। हर माता-पिता के लिए मुफ़्त। (पेज अंग्रेज़ी में है)", "उम्र चुनें", ' lang="hi"')}
ICON = ('<svg viewBox="0 0 120 40" width="120" height="40" aria-hidden="true" style="display:block;margin:0 0 8px"><rect x="1" y="16" width="22" height="22" rx="4" fill="#1971C2"/><path d="M40 14 L54 38 H26Z" fill="#237032"/><circle cx="70" cy="26" r="12" fill="#C2255C"/>'
        '<path d="M101 4 L106 16 L119 17 L109 25 L112 38 L101 31 L90 38 L93 25 L83 17 L96 16Z" fill="#F59F00"/></svg>')
def side(l):
    n, d, c, at = T[l]
    return ('<!-- bk:side --><div class="cr-side-card bk-side"%s style="background:#EDF5FC;border:1px solid #BFD9EF">%s<h3 style="color:#17456F!important">%s</h3><p style="color:#33414F">%s</p>'
            '<a class="cr-btn" href="%s" style="background:#1864AB;color:#fff!important">%s</a></div><!-- /bk:side -->\n') % (at, ICON, n, d, HUB, c)
nside = nmenu = 0
for f in sorted(os.listdir(SITE)):
    if not f.endswith(".html"): continue
    t = o = rd(f)
    if not re.search(r'<body class="theme-clinic[^"]*"', t): continue
    t = re.sub(r"<!-- bk:side -->.*?<!-- /bk:side -->\n", "", t, flags=re.S)
    lang = re.search(r'<html lang="(\w+)', t).group(1)
    m = re.search(r'<div class="sidebar-box[^"]*sidebar-box-mykindlebooks">', t)
    if m: t = t[:m.start()] + side(lang if lang in T else "en") + t[m.start():]; nside += 1
    item = '<a class="dropdown-item" href="%s">%s</a>' % (HUB, NAME)
    if item not in t:
        t = re.sub(r'(<div class="dropdown-menu" aria-labelledby="moreNavDropdown">\n)(\s*)', lambda k: k.group(1) + k.group(2) + item + "\n" + k.group(2), t, count=1)
    nmenu += item in t
    if t != o: wr(f, t)
PTR = '<p class="bk-ptr" style="font-size:16px;background:#EDF5FC;padding:10px 14px;border-radius:8px"><strong>For parents:</strong> <a href="%s">%s</a> has puzzles, maths and science ideas for each age, from 0 to 20 years.</p>\n' % (HUB, NAME)
for f in ("child-eye-test-age-guide.html", "childrens-first-glasses.html", "patching-for-amblyopia.html", "sports-eye-protection.html"):
    t = rd(f)
    if "bk-ptr" not in t:
        i = t.index('<div class="intl-contact') if '<div class="intl-contact' in t else None
        if i is None: print("no pointer place:", f); continue
        wr(f, t[:i] + PTR + t[i:])
t = rd("patientzone.html")
if 'class="intl-card" href="%s"' % HUB not in t:
    k = '<a class="intl-card" href="child-eye-test-age-guide.html">'; assert k in t
    wr("patientzone.html", t.replace(k, '<a class="intl-card" href="%s"><strong>%s</strong><span>Puzzles, maths and science for children by age, 0 to 20 years</span></a>\n          ' % (HUB, NAME) + k, 1))
# ---------- sitemap and search ----------
pages = [(HUB, "Bright Kids Corner: Puzzles, Maths and Science by Age, 0 to 20")] + [(a["slug"], a["title"]) for a in AGES] + [(GAMES, "Free Brain Games for Kids: River Crossing, Hanoi, Sudoku and More")] + CURR_PAGES
sm = rd("sitemap.xml"); ix = json.loads(rd("site-search/search-index.json")); have = {x["url"]: x for x in ix}
for u, t in pages:
    if URL + u + "<" not in sm:
        sm = sm.replace("</urlset>", "  <url>\n    <loc>%s%s</loc>\n    <lastmod>%s</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n</urlset>" % (URL, u, DAY))
    d = html.unescape(re.search(r'<meta name="description" content="([^"]*)"', rd(u)).group(1))
    if u in have: have[u].update(title=t, desc=d)
    else: ix.append({"title": t, "url": u, "desc": d})
    assert len(d) <= 165, (u, len(d))
wr("sitemap.xml", sm); wr("site-search/search-index.json", json.dumps(ix, ensure_ascii=False, indent=1) + "\n")
print("puzzles", NP, "quiz", NQ, "try", NX, "games", len(GAME), "| sidebars", nside, "menus", nmenu)
