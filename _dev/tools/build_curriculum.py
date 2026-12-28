# Year-by-year home plan. Run by build_bright_kids.py (it uses that script's shell, e, rd, wr and names); do not run alone.
# Text: _dev/work/curriculum/age-NN.txt (age-00 = 0 to 3 years). Page script: js/kids-plan.js. Styles: css/bright-kids.css.
CDIR = os.path.join(SITE, "_dev/work/curriculum"); LDIR = ""; PLAN = "kids-learning-plan.html"; PNAME = "Year-by-year learning plan"
STR = [("M", "Maths", "fa-calculator"), ("L", "Logic", "fa-puzzle-piece"), ("S", "Science and world", "fa-flask"), ("W", "Words", "fa-comments"), ("H", "Heart (EQ)", "fa-heart"), ("A", "AI-age and life skills", "fa-cogs")]
SHARP = [("R", "Sharp thinking", "fa-lightbulb-o"), ("C", "Coding", "fa-code")]  # ages 3 and up; with them each month has 5 questions, the last 2 for these strands
def cslug(n): return "kids-learning-plan-0-3-years.html" if n == 0 else "kids-learning-plan-age-%d.html" % n
def clabel(n): return "0 to 3" if n == 0 else str(n)
def band(n):
    return AGES[0 if n == 0 else 1 if n < 5 else 2 if n < 8 else 3 if n < 12 else 4 if n < 15 else 5 if n < 18 else 6]
def NQM(n): return 3 if n == 0 else 5
def strands(n): return STR if n == 0 else STR + SHARP
def parse_year(n):
    d = {"n": n, "units": []}; u = None
    for ln in open(os.path.join(CDIR, LDIR, "age-%02d.txt" % n), encoding="utf-8").read().splitlines():
        ln = ln.strip()
        if not ln: continue
        m = re.match(r"(title|sub|lead|brain|goals|shelf|projects|skip|schools): (.*)", ln)
        if m and u is None:
            d[m.group(1)] = [x.strip() for x in m.group(2).split(" | ")] if m.group(1) in ("brain", "goals", "shelf", "projects", "skip") else m.group(2); continue
        m = re.match(r"(\d+) (.+)", ln)
        if m and (u is None or len(u["q"]) == NQM(n)):
            assert int(m.group(1)) == len(d["units"]) + 1, (n, ln); u = {"t": m.group(2), "q": []}; d["units"].append(u); continue
        m = re.match(r"([MLSWHARC]): (.+)", ln)
        if m: assert m.group(1) not in u, (n, ln); u[m.group(1)] = m.group(2); continue
        assert ln.startswith("q ") and " = " in ln, (n, ln)
        q, a = re.split(r"(?<=[?.!:)]) = ", ln[2:], maxsplit=1); u["q"].append((q, a))
    assert len(d["units"]) == 12, (n, len(d["units"]))
    for u in d["units"]: assert len(u["q"]) == NQM(n) and all(k in u for k, _, _ in strands(n)), (n, u["t"])
    for k in ("title", "sub", "lead", "brain", "goals", "shelf", "projects", "skip", "schools"): assert k in d, (n, k)
    return d
PLANS = {n: parse_year(n) for n in YEARS}
def school_row(n):
    eng = {3: "Nursery", 4: "Reception"}.get(n) or ("Year %d" % (n - 4) if n < 18 else "After school")
    us = {3: "Preschool", 4: "Pre-K", 5: "Kindergarten"}.get(n) or ("Grade %d" % (n - 5) if n < 18 else "College or work")
    ind = {3: "Nursery (Balvatika 1)", 4: "LKG (Balvatika 2)", 5: "UKG (Balvatika 3)"}.get(n) or ("Class %d" % (n - 5) if n < 18 else "College or work")
    sg = {3: "Nursery 2", 4: "Kindergarten 1", 5: "Kindergarten 2"}.get(n) or ("Primary %d" % (n - 5) if n < 12 else "Secondary %d" % (n - 11) if n < 16 else "Junior college or polytechnic" if n < 18 else "After school")
    ib = "Primary Years (PYP)" if n < 11 else "PYP or Middle Years (MYP)" if n == 11 else "Middle Years (MYP)" if n < 16 else "Diploma (DP)" if n < 18 else "After school"
    return (eng, us, ind, sg, ib)
def strip(cur=None):
    o = '<nav class="kp-strip" aria-label="Year plans by age"><a href="%s"%s>All years</a>' % (PLAN, ' aria-current="page"' if cur == "hub" else "")
    for n in YEARS: o += '<a href="%s" style="--t:%s"%s>%s</a>' % (cslug(n), band(n)["tint"], ' aria-current="page"' if cur == n else "", ("Age " if n else "") + clabel(n))
    return o + "</nav>"
SCHOOLS = ("England", "United States", "India", "Singapore", "IB")
def minutes(n): return "a few minutes at a time, many times a day" if n < 4 else "about 10 minutes a day" if n < 6 else "about 15 minutes a day" if n < 9 else "about 20 minutes a day" if n < 13 else "20 to 30 minutes, four or five days a week"

WEEKS = [4, 4, 5] * 4  # weeks in each month; the fifth week of a quarter is for a project and the short check
def week_rows(n, i, k, u, d):
    """What belongs to week k (0 to 4) of month i (1 to 12): rows for the list, and question numbers."""
    S = {a: (nm, ic, u[a]) for a, nm, ic in strands(n)}
    if k == 4:
        p = d["projects"][i // 3 - 1] if i < 12 else "Let your child show the family three things from this year. Take a photo, or write one line about each."
        return [("Project" if i < 12 else "Show and tell", "fa-cube", p), ("Look back", "fa-history", "Look at the pages and photos of the last weeks together. What was hard at first and is easy now?")], []
    if n: return [S[a] for a in ("MH", "LW", "SA", "CR")[k]], [[1], [2], [3], [4, 5]][k]
    if k == 3: return [("Favourites again", "fa-repeat", "Choose the two things your child liked most in this step. Do them again in a slightly new way: another room, another toy, a slower voice."), ("Look back", "fa-history", "Write down one new thing your child did. Small notes are lovely to read later.")], []
    return [S[a] for a in ("MH", "LW", "SA")[k]], [[1], [2], [3]][k]

def year_page(n):
    d = PLANS[n]; b0 = band(n); who = "0 to 3 years" if n == 0 else "Age %d" % n
    per, wn = ("Step", "Card") if n == 0 else ("Month", "Week")
    li = lambda L: "".join("<li>%s</li>" % e(x, False) for x in L)
    b = ['<p class="bk-printhead">%s: %s &middot; sadbhaavclinic.com</p>' % (NAME, who), strip(n)]
    b.append('<p class="lead">%s</p>' % e(d["lead"], False))
    b.append('<section class="kp-today no-print" id="today" data-kp-today data-age="%d" data-band="%s" data-np="%d"><h2 style="margin-top:0">This week with your child</h2><p>Open this page with JavaScript switched on to see one week at a time. The full plan is below.</p></section>' % (n, b0["slug"], len(b0["puzzles"])))
    b.append('<h2 class="kp-choose">Everything else, when you want it</h2>')
    M = '<p>%s Use %s.</p>' % ("Each step covers about three months, and each card about three weeks." if n == 0 else "Each month has one small theme and four weeks. Every third month has a fifth week for a project and a short check.", minutes(n)); w = 0
    for i, u in enumerate(d["units"], 1):
        head = "%s %d%s" % (per, i, ", %d to %d months" % (3 * i - 3, 3 * i) if n == 0 else ""); body = ""; w0 = w + 1
        for k in range(WEEKS[i - 1]):
            w += 1; rows, qn = week_rows(n, i, k, u, d)
            body += '<section class="kp-week" id="w%d" data-w="%d" data-m="%d" data-t="%s"%s><h3>%s %d</h3><dl>%s</dl>%s</section>' % (
                w, w, i, e("%s: %s" % ("%s %d" % (per, i), u["t"])), " data-check" if k == 4 else "", wn, w,
                "".join('<div class="kp-row"><dt><span class="fa %s" aria-hidden="true"></span>%s</dt><dd>%s</dd></div>' % (ic, e(nm), e(x, False)) for nm, ic, x in rows),
                "".join('<details class="kp-card" data-c="%d-%d"><summary>%s</summary><p>%s</p></details>' % (i, j, e(u["q"][j - 1][0], False), e(u["q"][j - 1][1], False)) for j in qn))
        M += '<details class="kp-month" id="m%d"><summary><span>%s</span> %s <small>%ss %d to %d</small></summary>%s</details>' % (i, head, e(u["t"], False), wn, w0, w, body)
    assert w == 52
    b.append(fold("months", "All 52 %ss" % wn.lower(), "Twelve %ss, one small theme each" % per.lower(), M))
    if n >= 3:
        b.append(fold("coding", "Coding games", "New rounds every time, for this age", '<div class="bk-gamecard bk-games no-print" data-kp-practice data-set="code" data-age="%d"><p>This part needs JavaScript switched on.</p></div><p><a href="%s#coding">Six coding lessons for %s years</a></p>' % (n, b0["slug"], yrs(b0))))
        b.append(fold("practice", "Fresh practice", "Sums, series, memory, logic and shapes that never run out", '<p class="no-print">The level can be changed below. Five minutes is plenty. Practice makes a child better at these puzzles; by itself it does not raise general intelligence, so keep the talking, reading and playing going.</p><div class="bk-gamecard bk-games no-print" data-kp-practice data-age="%d"><p>This part needs JavaScript switched on.</p></div>' % n))
    b.append(fold("goals", "What to expect", "How they think now, and goals for the %s" % ("stage" if n == 0 else "year"), '<div class="bk-grid"><div class="bk-mind" style="margin:0"><h3 style="margin-top:0">How they think now</h3><ul>%s</ul></div><div class="bk-card"><h3 style="margin-top:0">By the end of this %s</h3><ul>%s</ul><p>Many children reach these earlier or later. Use the list to choose what to do next, not to judge.</p></div></div>' % (li(d["brain"]), "stage" if n == 0 else "year", li(d["goals"]))))
    b.append(fold("projects", "Projects and things to have", "Three projects, a shelf list and what to skip", '<div class="bk-grid"><div class="bk-card"><h3>Three projects for the %s</h3><ul>%s</ul></div><div class="bk-card"><h3>On the shelf</h3><ul>%s</ul></div><div class="bk-card"><h3>What to skip</h3><ul>%s</ul></div></div>' % ("stage" if n == 0 else "year", li(d["projects"]), li(d["shelf"]), li(d["skip"]))))
    if n >= 3:
        b.append(fold("school", "How this fits with school", "Which class this is in five school systems", '<p>%s</p><div class="table-responsive"><table class="table table-bordered kp-school"><thead><tr>%s</tr></thead><tbody><tr>%s</tr></tbody></table></div><p class="bk-src">Usual class for a child who is %d when the school year starts. Cut-off dates differ, so your school may use the class above or below.</p>' % (
            e(d["schools"], False), "".join("<th>%s</th>" % x for x in SCHOOLS), "".join("<td>%s</td>" % x for x in school_row(n)), n)))
    else: b.append('<p>%s</p>' % e(d["schools"], False))
    b.append('<div class="bk-note eye"><p><strong>From the eye clinic.</strong> %s</p></div>' % b0["eye"])
    b.append('<div class="bk-note"><p><strong>Keep it safe.</strong> %s</p></div>' % e(b0["safe"], False))
    b.append('<p>More for this age: <a href="%s">puzzles, experiments and quiz for %s years</a> and the <a href="%s">games page</a>.</p>' % (b0["slug"], yrs(b0), GAMES))
    k = YEARS.index(n)
    b.append('<nav class="bk-pn" aria-label="Other years">%s%s</nav>' % (
        '<a href="%s">Before: %s</a>' % (cslug(YEARS[k - 1]), ("age " if YEARS[k - 1] else "") + clabel(YEARS[k - 1]) + ("" if YEARS[k - 1] else " years")) if k else '<a href="%s">All years</a>' % PLAN,
        '<a href="%s">Next: age %d</a>' % (cslug(YEARS[k + 1]), YEARS[k + 1]) if k + 1 < len(YEARS) else '<a href="%s">All years</a>' % PLAN))
    PSTYLE[cslug(n)] = ' style="--bk:%s;--bks:%s"' % (b0["tint"], b0["soft"])
    title = "Home Learning Plan, Birth to 3 Years: 52 Cards for Parents" if n == 0 else "Age %d Home Learning Plan: 52 Weeks of Maths, Logic and Coding" % n
    desc = ("A free home learning plan from birth to 3 years in 52 small cards: talk, first maths, play, feelings and safe habits, with questions to ask and revise." if n == 0 else
            "Free week-by-week home curriculum for age %d: maths, logic, coding, science, words and feelings in 52 small weeks, with printable sheets." % n)
    shell(cslug(n), title, desc, who + " plan", "%s: your year at home" % who if n else "0 to 3 years: your plan at home", d["sub"],
          '<a class="cr-btn cr-btn-primary" href="#today">%s</a><a class="cr-btn cr-btn-ghost" href="#months">All 52 %ss</a>' % ("Open this week" if n else "Open our card", wn.lower()), "\n".join(b), age="0-3" if n == 0 else "%d-%d" % (n, n + 1), after_js=PJS)
    wr("js/kids-plan/%sage-%d.json" % (LDIR + "/" if LDIR else "", n), json.dumps([[q, a] for u in d["units"] for q, a in u["q"]], ensure_ascii=False, separators=(",", ":")) + "\n")
    return cslug(n), title
PJS = AFTER
os.makedirs(os.path.join(SITE, "js/kids-plan"), exist_ok=True)

def plan_hub():
    b = [strip("hub")]
    b.append('<p class="lead">One page for each year of childhood, to use at home on top of whatever school teaches. Each year is cut into 52 small weeks, and the page shows you only the week you are on: two things to do together, a few questions that come back until they stick, and one coding game. Begin on any date.</p>')
    b.append('<section class="kp-today no-print" data-kp-hub id="start"><h2 style="margin-top:0">Start with your child</h2><p>Choose an age from the row above.</p></section>')
    b.append('<h2 id="years">Choose a year</h2><div class="kp-years">')
    for n in YEARS:
        d = PLANS[n]; b0 = band(n)
        b.append('<a class="bk-agecard" href="%s" style="--t:%s;--s:%s"><b>%s</b><span>%s</span></a>' % (cslug(n), b0["tint"], b0["soft"], "0 to 3" if n == 0 else "Age %d" % n, e(d["sub"], False)))
    b.append('</div><h2 class="kp-choose">If you want to know more</h2>'); X = '<div class="bk-grid">'
    for t, x in (("Maths", "Number sense first, then methods, then ideas such as chance, change and proof. A little ahead of the class where a child enjoys it, never at the cost of understanding."),
                 ("Logic", "Patterns, puzzles, true and false, planning ahead and explaining why. This is the reasoning that many IQ tests ask for."),
                 ("Science and world", "Ask, guess, test, measure, and look again. Later: bodies, energy, the Earth, and how we know what we know."),
                 ("Words", "Talking, stories, reading for meaning, writing clearly, and arguing kindly. Every other subject rests on it."),
                 ("Heart (EQ)", "Naming feelings, calming down, friendship, fairness, courage and saying sorry well."),
                 ("AI-age and life skills", "Clear instructions, checking facts, money, planning, and using smart tools without letting them do the thinking."),
                 ("Sharp thinking", "Strategy games, shapes turned in the mind, memory methods, fair tests of an argument, and finding the flaw. From age 3."),
                 ("Coding", "Orders, loops, if and else, and finding bugs. Without a screen at first, then blocks, then Python and real projects. From age 3.")):
        X += '<div class="bk-card"><h3>%s</h3><p>%s</p></div>' % (t, x)
    b.append(fold("strands", "Eight strands, every month", "Maths, logic, science, words, feelings, life skills, sharp thinking and coding", X + "</div>"))
    b.append(fold("method", "The method: ask, wait, teach back, return", "Five steps that work at every age", '<ol class="kp-steps">'
      '<li><strong>Ask</strong> before you explain. A guess wakes the mind up, even when it is wrong.</li>'
      '<li><strong>Wait</strong> ten seconds. Then give a hint, not the answer.</li>'
      '<li><strong>Do it</strong> with hands, a drawing or real things.</li>'
      '<li><strong>Teach back.</strong> The child explains it to you, a grandparent or a teddy.</li>'
      '<li><strong>Return.</strong> The page brings each question back after 1 day, 3 days, a week, three weeks and two months. A missed one comes back tomorrow.</li></ol>'
      '<p>Mix old and new. Five questions with two old ones among them are better than ten new ones.</p>'))
    b.append(fold("iq", "Can this raise my child\'s IQ?", "An honest answer, with the studies", '<div class="bk-card"><p><strong>Learning does help, slowly.</strong> A review of 42 data sets with more than 600,000 people found that each extra year of education went with a gain of about 1 to 5 IQ points. That is schooling over years. It is not a promise for this plan, which has not been tested in a study.</p>'
      '<p><strong>Brain-training games alone do little.</strong> Memory training makes children better at the memory task, with little carry-over to other skills.</p>'
      '<p><strong>Feelings and self-control count too.</strong> School programmes that taught social and emotional skills also improved school results on average. Self-control grows with practice that slowly gets harder, including music, sport and thoughtful play.</p>'
      '<p>So this plan spends most of its time on reasoning, words, knowledge and character, and only a few minutes on puzzles. Sleep, food, play, love and good eyesight and hearing come before all of it.</p></div>'))
    C = ('<p>Coding here means thinking in clear steps. A child can start years before the first real program.</p><div class="table-responsive"><table class="table table-bordered kp-school"><thead><tr><th>Age</th><th>What they do</th><th>With what</th></tr></thead><tbody>%s</tbody></table></div><p class="bk-src">The makers of ScratchJr intend it for ages 5 to 7 and Scratch for ages 8 to 16. Both are free. An adult should set up any account.</p>' % "".join("<tr><td>%s</td><td>%s</td><td>%s</td></tr>" % x for x in (
        ("3 to 4", "Orders in the right order, again and again, stop and go", "Toys, claps and arrow cards. No screen"), ("5 to 7", "Paths, loops, if and else, finding the mistake", "Paper, the robot path game, then ScratchJr with an adult"),
        ("8 to 10", "Variables, tests, small games, reading a program by hand", "Scratch and paper"), ("11 to 13", "Python: loops, lists, functions, first projects", "Python on a computer"),
        ("14 to 16", "Data, web pages, simulations, working with others", "Python, HTML and open data"), ("17 to 19", "Models, algorithms, AI systems and their limits", "A project for real users"))))
    b.append(fold("coding", "Coding, step by step", "From toys and claps to Python", C + '<div class="bk-card"><h3>Does this make a child sharper?</h3><p>It helps with what is practised, and often a little beyond. A review of 105 studies found that people who learnt programming also did better at tasks such as reasoning and maths, and gained least in school marks and reading. Reviews of spatial training found that turning and building shapes in the mind can be learnt, and that it helps maths a little, more so with real blocks than on a screen. So keep the blocks, paper and board games, and use the screen for a few minutes.</p></div>'))
    b.append(fold("ai", "What will matter in the age of AI?", "Five abilities that are a safe bet", '<p>Nobody knows which jobs will exist. These abilities are a safe bet, and each year page builds them: asking a good question, checking whether an answer is true, understanding numbers and chance, explaining clearly, making things, and getting on with people. Before about 13 a child should use AI tools only together with an adult; UNESCO suggests 13 as the lower age limit for using generative AI in the classroom. Many services set their own limits, so check them.</p>'))
    b.append(fold("schools", "Which class is this?", "Ages and classes in five school systems", '<p>The plan draws on the usual order of topics in England, the United States, India, Singapore and the International Baccalaureate. It follows no single one, and it is not a school syllabus.</p><div class="table-responsive"><table class="table table-bordered kp-school"><thead><tr><th>Age</th>%s</tr></thead><tbody>%s</tbody></table></div><p class="bk-src">Age when the school year starts. Cut-off dates differ between countries and states.</p>' % (
        "".join("<th>%s</th>" % x for x in SCHOOLS), "".join("<tr><td>%d</td>%s</tr>" % (n, "".join("<td>%s</td>" % x for x in school_row(n))) for n in range(3, 18)))))
    b.append(fold("faq", "Questions parents ask", "Too easy, too hard, missed weeks, two children", '<div class="bk-card">'
      '<details><summary>My child finds the year too easy or too hard.</summary><p>Open \"More for this week, and settings\" and use the six-question check. Move a whole year up or down if you need to. A child can be on different years for different strands, and that is normal.</p></details>'
      '<details><summary>We missed three weeks, or we want to begin in the middle of the year.</summary><p>That is fine. The weeks are not tied to dates. The page stays on your week until you press the finished button, and nothing piles up.</p></details>'
      '<details><summary>Where is my child\'s information kept?</summary><p>Only in this browser, on this device. A nickname is enough. Nothing is sent to the clinic. You can copy the progress to another phone from the settings under this week.</p></details>'
      '<details><summary>Can two children use it?</summary><p>Yes. Add each child, and each one keeps separate progress.</p></details>'
      '<details><summary>Is this a replacement for school or for help with learning difficulties?</summary><p>No. If reading, speech, attention or maths stays very hard, talk to the teacher and your child\'s doctor. Early help works better than more worksheets.</p></details></div>'))
    b.append(fold("sources", "Where the advice comes from", "Studies and school programmes", '<ul class="bk-src">'
      '<li>Ritchie and Tucker-Drob, 2018, on education and intelligence: <a href="https://doi.org/10.1177/0956797618774253" target="_blank" rel="noopener">Psychological Science</a></li>'
      '<li>Dunlosky and colleagues, 2013, on self-testing and spacing: <a href="https://doi.org/10.1177/1529100612453266" target="_blank" rel="noopener">Psychological Science in the Public Interest</a></li>'
      '<li>Working memory training in children aged 3 to 16, a meta-analysis: <a href="https://researchonline.lse.ac.uk/id/eprint/102203" target="_blank" rel="noopener">LSE Research Online</a></li>'
      '<li>Diamond and Lee, 2011, on self-control and planning in children: <a href="https://doi.org/10.1126/science.1204529" target="_blank" rel="noopener">Science</a></li>'
      '<li>Durlak and colleagues, 2011, on social and emotional learning: <a href="https://doi.org/10.1111/j.1467-8624.2010.01564.x" target="_blank" rel="noopener">Child Development</a></li>'
      '<li>Scherer and colleagues, 2019, on learning to program: <a href="https://doi.org/10.1037/edu0000314" target="_blank" rel="noopener">Journal of Educational Psychology</a></li>'
      '<li>Uttal and colleagues, 2013, on training spatial skills: <a href="https://doi.org/10.1037/a0028446" target="_blank" rel="noopener">Psychological Bulletin</a></li>'
      '<li>Hawes and colleagues, 2022, on spatial training and maths: <a href="https://doi.org/10.1037/dev0001281" target="_blank" rel="noopener">Developmental Psychology</a></li>'
      '<li>UNESCO on generative AI in education: <a href="https://news.un.org/en/story/2023/09/1140477" target="_blank" rel="noopener">UN News</a></li>'
      '<li>England, mathematics programmes of study: <a href="https://www.gov.uk/government/publications/national-curriculum-in-england-mathematics-programmes-of-study" target="_blank" rel="noopener">GOV.UK</a></li></ul>'
      '<p class="bk-src">Study details were checked in PubMed or in the publishing institute\'s own record. All questions and activities are our own wording.</p>'))
    b.append('<p>Back to <a href="%s">%s</a>.</p>' % (HUB, NAME))
    t = "Year-by-Year Home Curriculum for Children, 0 to 20 Years"
    d = "Free home learning plan with a page for each year of age: 52 small weeks of maths, logic, coding, science, words and EQ, with printable sheets."
    shell(PLAN, t, d, PNAME, "A learning plan for every year", "Ask, teach and revise at home, from birth to 20",
          '<a class="cr-btn cr-btn-primary" href="#start">Start with my child</a><a class="cr-btn cr-btn-ghost" href="#years">Choose a year</a>', "\n".join(b), age="0-20", after_js=PJS)
    return PLAN, t
CURR_PAGES = [plan_hub()] + [year_page(n) for n in YEARS]
