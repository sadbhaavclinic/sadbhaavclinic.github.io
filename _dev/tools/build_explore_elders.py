"""The Elders' Corner part of build_explore.py, which loads this file (do not run it by itself).
Text: _dev/work/explore/{elders,care,exercises,talk}.txt. Look: css/elders.css. Games, counter, routine: js/elders.js (both edited by hand)."""
GROUP = (  # anchor on the main page, name, icon, colour, pages
  ("play", ("Mind and memory", "मन और याददाश्त", "મન અને યાદશક્તિ"), "play", ("memory-games-older-people", "word-number-games-older-people", "remember-when-conversation-cards", "large-print-reader")),
  ("move", ("Move safely", "सुरक्षित चलें-फिरें", "સલામત હરો-ફરો"), "move", ("gentle-exercises-older-people", "preventing-falls-older-people")),
  ("care", ("Take care", "अपना ध्यान", "પોતાની સંભાળ"), "care", ("eyesight-changes-with-age", "eye-drops-safety-older-people", "medicines-safety-older-people", "sleep-older-people", "food-and-water-older-people", "hearing-older-people")),
  ("home", ("Day, home and family", "दिन, घर और परिवार", "દિવસ, ઘર અને પરિવાર"), "home", ("daily-routine-older-people", "feeling-lonely-older-people", "phone-fraud-safety-older-people", "caring-for-parents-family-checklist")))
INGROUP = {s: g for g in GROUP for s in g[3]}
CARDICON.update({"daily-routine-older-people": "fa-sun", "sleep-older-people": "fa-moon", "food-and-water-older-people": "fa-bowl-food", "medicines-safety-older-people": "fa-pills", "hearing-older-people": "fa-ear-listen",
                 "eyesight-changes-with-age": "fa-eye", "feeling-lonely-older-people": "fa-comments", "phone-fraud-safety-older-people": "fa-phone-slash", "gentle-exercises-older-people": "fa-person-walking", "word-number-games-older-people": "fa-calculator",
                 "remember-when-conversation-cards": "fa-clock-rotate-left"})
assert set(INGROUP) == {p["slug"] for p in ELD[1:]}, set(INGROUP) ^ {p["slug"] for p in ELD[1:]}

# ---------- drawings: one person built from joints, so that all pictures match ----------
SKIN, HAIR, TOP, LEG, BACK, WOOD = "#9A6440", "#E9E4DC", "#C24A2B", "#2B4C7E", "#1E365C", "#7A4B22"
def line(p, w, c): return '<path d="M%s" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round"/>' % ("L".join("%g %g" % x for x in p), c, w)
def face(x, y, look=1):
    return ('<circle cx="%g" cy="%g" r="15" fill="%s"/><path d="M%g %ga15 15 0 0 1 30 0q-6 -7 -15 -7t-15 7Z" fill="%s"/><circle cx="%g" cy="%g" r="4.600" fill="none" stroke="#1E1A17" stroke-width="1.800"/>'
            % (x, y, SKIN, x - 15, y - 2, HAIR, x + 7 * look, y + 1)) + line([(x + 5 * look, y + 9), (x + 10 * look, y + 8)], 1.8, "#5A2E1A")
def side(head, neck, hip, legs, arm, arm2=None, belly=0):
    """legs: two lists knee, ankle, toe (the far one first); arm: elbow, hand"""
    o = ""
    for (k, a, t), c in zip(legs, (BACK, LEG)): o += line([hip, k, a], 14, c) + line([a, t], 9, "#3A2A20")
    if arm2: o += line([(neck[0], neck[1] + 8), arm2[0], arm2[1]], 9, "#A33C21") + '<circle cx="%g" cy="%g" r="5.500" fill="%s"/>' % (*arm2[1], SKIN)
    o += line([neck, (neck[0], neck[1] - 10)], 10, SKIN) + line([(neck[0], neck[1] + 8), hip], 29, TOP)
    if belly: o += '<ellipse cx="%g" cy="%g" rx="%g" ry="17" fill="%s"/>' % (hip[0] + 12, hip[1] - 14, belly, TOP)
    o += face(*head) + line([(neck[0], neck[1] + 8), arm[0], arm[1]], 10, "#D8643F") + '<circle cx="%g" cy="%g" r="6" fill="%s"/>' % (*arm[1], SKIN)
    return o
CHAIR = '<g stroke="%s" stroke-width="8" stroke-linecap="round" fill="none"><path d="M58 58V182M58 130H112M108 130V182"/><path d="M58 84h0" /></g>' % WOOD
COUNTER = '<path d="M150 96h46v88h-40v-80h-6Z" fill="#D9CBB6"/><path d="M146 92h52v9h-52Z" fill="#6B6257"/>'
def arrow(d): return '<path d="%s" fill="none" stroke="#1C4A33" stroke-width="4.500" stroke-linecap="round" stroke-dasharray="1 8"/>' % d
FLOOR = '<path d="M10 186H200" stroke="#B9A88F" stroke-width="4" stroke-linecap="round"/>'
SK, SA, ST_ = (130, 122), (130, 176), (144, 180)  # seated knee, ankle, toe
def seat(legs=None, arm=((104, 100), (124, 112)), arm2=None, belly=0, head=(84, 40)): return CHAIR + side(head, (84, 66), (82, 118), legs or [[(126, 122), (124, 176), (138, 180)], [SK, SA, ST_]], arm, arm2, belly)
def stand(dy=0, legs=None, arm=((122, 86), (148, 90)), x=104):
    return side((x, 34 + dy), (x, 60 + dy), (x, 112 + dy), legs or [[(x - 2, 146 + dy), (x - 6, 176 + dy), (x + 8, 181)], [(x + 2, 146 + dy), (x, 176 + dy), (x + 14, 181)]], arm)
def front(look=0, hands=((70, 128), (130, 128)), cloth=False, eyes="open"):
    o = '<g stroke="%s" stroke-width="8" stroke-linecap="round" fill="none"><path d="M64 60V182M136 60V182M64 70H136"/></g>' % WOOD
    o += line([(90, 124), (84, 140), (84, 176)], 15, LEG) + line([(110, 124), (116, 140), (116, 176)], 15, LEG) + line([(84, 178), (80, 182)], 9, "#3A2A20") + line([(116, 178), (120, 182)], 9, "#3A2A20")
    s = look * 5
    o += line([(100, 56), (100, 66)], 10, SKIN) + '<path d="M%g 74Q100 60 %g 74L122 128H78Z" fill="%s"/>' % (76 + s, 124 + s, TOP)
    o += line([(80 + s, 80), (68 + s, 104), hands[0]], 10, "#D8643F") + line([(120 + s, 80), (132 + s, 104), hands[1]], 10, "#D8643F") + "".join('<circle cx="%g" cy="%g" r="6" fill="%s"/>' % (*h, SKIN) for h in hands)
    x = 100 + look * 7
    return o + '<circle cx="100" cy="38" r="17" fill="%s"/><path d="M83 36a17 17 0 0 1 34 0q-8 -9 -17 -9t-17 9Z" fill="%s"/>' % (SKIN, HAIR) + '<g fill="none" stroke="#1E1A17" stroke-width="1.800"><circle cx="%g" cy="40" r="5"/><circle cx="%g" cy="40" r="5"/></g>' % (x - 6, x + 6) + line([(x - 3, 50), (x + 3, 50)], 1.8, "#5A2E1A")
def bigface(kind):
    o = '<path d="M40 186Q46 142 105 142T170 186Z" fill="%s"/><circle cx="105" cy="90" r="56" fill="%s"/><path d="M49 84a56 56 0 0 1 112 0q-22 -26 -56 -26t-56 26Z" fill="%s"/>' % (TOP, SKIN, HAIR)
    if kind == "open": o += "".join('<ellipse cx="%d" cy="94" rx="13" ry="8.500" fill="#fff"/><circle cx="%d" cy="94" r="6" fill="#2B211C"/>' % (x, x) for x in (83, 127))
    if kind == "shut": o += line([(71, 95), (77, 99), (83, 100), (89, 99), (95, 95)], 3.5, "#2B211C") + line([(115, 95), (121, 99), (127, 100), (133, 99), (139, 95)], 3.5, "#2B211C")
    if kind == "cloth": o += '<path d="M52 80Q105 68 158 80V108Q105 118 52 108Z" fill="#F7F3EA" stroke="#B9C8D6" stroke-width="2.500"/><path d="M62 88Q105 78 148 88M62 100Q105 108 148 100" stroke="#B9C8D6" stroke-width="2" fill="none"/>' + "".join('<path d="M%d 58q-6 -8 0 -16t0 -16" stroke="#7FA6C4" stroke-width="4" fill="none" stroke-linecap="round"/>' % x for x in (80, 105, 130))
    return o + line([(92, 122), (105, 127), (118, 122)], 3.5, "#5A2E1A")
bowl = '<path d="M52 120H158Q152 170 105 170T52 120Z" fill="#8FB3CC"/><ellipse cx="105" cy="120" rx="53" ry="11" fill="#CFE6F2"/>' + "".join('<path d="M%d 100q-7 -9 0 -19t0 -19" stroke="#7FA6C4" stroke-width="4.500" fill="none" stroke-linecap="round"/>' % x for x in (80, 105, 130)) + '<path d="M130 118l34 -8 8 46 -30 8Z" fill="#F7F3EA" stroke="#B9C8D6" stroke-width="2.500"/>'
POSE = {
  "sitstand": (seat(arm=((106, 96), (128, 104))), CHAIR + stand(x=122, arm=((132, 90), (128, 112)))),
  "march": (seat(arm=((76, 100), (84, 124))), seat(arm=((76, 100), (84, 124)), legs=[[(126, 122), (124, 176), (138, 180)], [(128, 98), (134, 150), (148, 153)]]) + arrow("M164 150V112")),
  "legout": (seat(), seat(legs=[[(126, 122), (124, 176), (138, 180)], [(132, 116), (180, 112), (184, 97)]]) + arrow("M176 166Q190 148 188 128")),
  "heeltoe": (seat(legs=[[(126, 118), (124, 168), (138, 181)], [(130, 118), (130, 168), (144, 181)]]) + arrow("M112 178V156"), seat(legs=[[(126, 122), (126, 178), (140, 167)], [SK, (132, 178), (146, 166)]]) + arrow("M162 180V158")),
  "arms": (seat(), seat(arm=((112, 48), (108, 14)), arm2=((102, 46), (94, 12))) + arrow("M136 84Q140 50 126 24")),
  "turn": (front(), front(1, ((112, 128), (142, 118))) + arrow("M72 22Q100 6 132 20")),
  "heelraise": (COUNTER + stand(), COUNTER + stand(-9, legs=[[(102, 137), (98, 164), (112, 180)], [(106, 137), (104, 164), (118, 180)]], arm=((122, 80), (148, 88))) + arrow("M78 176V146")),
  "tandem": (COUNTER + stand(), COUNTER + stand(legs=[[(94, 146), (82, 176), (96, 181)], [(114, 146), (112, 176), (126, 181)]])),
  "oneleg": (COUNTER + stand(), COUNTER + stand(legs=[[(102, 146), (102, 176), (116, 181)], [(122, 136), (104, 160), (114, 168)]]) + arrow("M136 172V146")),
  "breath": (seat(arm=((100, 104), (104, 106)), belly=6), seat(arm=((106, 102), (116, 104)), belly=22) + arrow("M112 46H150")),
  "blink": (bigface("open"), bigface("shut")),
  "warm": (bowl, bigface("cloth"))}
def pic(k, i): return '<svg viewBox="0 0 210 192" aria-hidden="true">%s%s</svg>' % ("" if k in ("blink", "warm") else FLOOR, POSE[k][i])

# ---------- exercises ----------
EXG = {"chair": ("On the chair", "कुर्सी पर", "ખુરશી પર"), "stand": ("Standing, with a firm hold", "खड़े होकर, मज़बूत सहारे के साथ", "ઊભા રહીને, મજબૂત ટેકા સાથે"), "breath": ("Breathing", "साँस", "શ્વાસ"), "eyes": ("Comfort for tired eyes", "थकी आँखों को आराम", "થાકેલી આંખોને આરામ")}
def howmuch(kind, n):
    return {"reps": ("%d times, slowly" % n, "%d बार, धीरे-धीरे" % n, "%d વાર, ધીમે ધીમે" % n), "sides": ("%d times on each side" % n, "हर तरफ़ %d बार" % n, "દરેક બાજુ %d વાર" % n), "hold": ("Up to %d seconds on each side" % n, "हर तरफ़ %d सेकंड तक" % n, "દરેક બાજુ %d સેકન્ડ સુધી" % n),
            "breath": ("%d slow breaths" % n, "%d धीमी साँसें" % n, "%d ધીમા શ્વાસ" % n), "none": ("Once a day", "दिन में एक बार", "દિવસમાં એક વાર")}[kind]
EX = []
for line_ in src("exercises.txt").split("\n"):
    if not line_.strip() or line_[0] == "#": continue
    k, v = line_.split(" ", 1)
    if k == "@ex":
        a, g, h = [x.strip() for x in v.split(" | ")]; h = h.split(); EX.append({"k": a, "g": g, "how": h[0], "n": int(h[1]) if len(h) > 1 else 0, "s": [], "w": None})
    elif k == "n": EX[-1]["name"] = tri(v)
    elif k == "1": EX[-1]["s"].append(tri(v))
    elif k == ">": EX[-1]["w"] = tri(v)
assert len(EX) == 12 and {x["k"] for x in EX} == set(POSE)
def exercises():
    o = ""; last = None; n = 0
    for x in EX:
        if x["g"] != last: o += "<h2>%s</h2>" % T(EXG[x["g"]]); last = x["g"]
        n += 1
        o += '<section class="el-ex" id="%s"><h3><b>%d</b> %s</h3><div class="el-pics">%s%s</div><div class="el-how"><ol>%s</ol><p class="el-much">%s</p>%s%s</div></section>' % (
            x["k"], n, T(x["name"]), pic(x["k"], 0), pic(x["k"], 1), "".join("<li>%s</li>" % T(s) for s in x["s"]), T(howmuch(x["how"], x["n"])), '<p class="el-safe">%s</p>' % T(x["w"]) if x["w"] else "",
            '<button type="button" class="xp-btn" data-count="%s" data-n="%d"><span class="fa-solid fa-play" aria-hidden="true"></span> %s</button>' % (x["how"], x["n"], T(("Count with me", "मेरे साथ गिनें", "મારી સાથે ગણો"))) if x["how"] != "none" else "")
    return o

# ---------- conversation cards ----------
TALK = []
for line_ in src("talk.txt").split("\n"):
    if line_.startswith("# ") and " || " in line_: TALK.append((tri(line_[2:]), []))
    elif line_.strip() and line_[0] != "#": TALK[-1][1].append(tri(line_))

# ---------- main page ----------
DOOR = {
 "play": '<rect x="18" y="26" width="50" height="66" rx="8" fill="#fff" transform="rotate(-9 43 59)"/><circle cx="43" cy="59" r="14" fill="#C24A2B" transform="rotate(-9 43 59)"/><rect x="72" y="22" width="50" height="66" rx="8" fill="#fff" transform="rotate(7 97 55)"/><path d="M97 38l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1Z" fill="#1C4A33" transform="rotate(7 97 55)"/>',
 "move": '<g transform="translate(22 0) scale(.52)">%s</g>' % seat(arm=((112, 48), (108, 14)), arm2=((102, 46), (94, 12))),
 "care": '<path d="M70 92C20 62 26 24 50 24c12 0 18 9 20 15 2-6 8-15 20-15 24 0 30 38-20 68Z" fill="#C24A2B"/><path d="M36 56h18l7-16 11 32 8-20 5 4h20" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>',
 "home": '<path d="M70 16L20 52h12v40h76V52h12Z" fill="#fff"/><path d="M14 54L70 14l56 40" fill="none" stroke="#C24A2B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="58" y="60" width="24" height="32" rx="2" fill="#1C4A33"/><circle cx="44" cy="64" r="6" fill="#F2B233"/><circle cx="96" cy="64" r="6" fill="#F2B233"/>'}
def doors():
    o = '<div class="el-doors">'
    for a, n, k, pages in GROUP:
        o += '<section class="el-door el-%s" id="%s"><svg viewBox="0 0 140 100" aria-hidden="true">%s</svg><h2>%s</h2><ul>%s</ul></section>' % (a, a, DOOR[k], T(n), "".join('<li><a href="%s.html"><span class="fa-solid %s" aria-hidden="true"></span><b>%s</b><small>%s</small></a></li>' % (s, CARDICON[s], T(BY[s]["name"]), T(BY[s]["sub"])) for s in pages))
    return o + "</div>"
def today4(): return '<div class="el-today" data-eltoday></div>'
def elnav(slug):
    cur = INGROUP.get(slug, (None,))[0]
    return '<nav class="el-nav" aria-label="Elders\' Corner"><a href="%s"%s><span class="fa-solid fa-house-user" aria-hidden="true"></span> %s</a>%s</nav>' % (ELDERS, "" if cur else ' aria-current="page"', T(BY["elders-corner"]["name"]), "".join('<a href="%s#%s"%s>%s</a>' % (ELDERS, a, ' aria-current="true"' if a == cur else "", T(n)) for a, n, k, pages in GROUP))
def eldata():
    care = [s for a in ("care", "home") for s in INGROUP_PAGES[a] if s != "daily-routine-older-people"]
    wr("js/elders-data.js", "/* Built by _dev/tools/build_explore.py from _dev/work/explore. Do not edit here. */\nwindow.ELDERS=" + json.dumps(
        {"ex": [[x["k"], x["name"], howmuch(x["how"], x["n"]), pic(x["k"], 1)] for x in EX], "talk": TALK, "care": [[s + ".html", BY[s]["name"], BY[s]["sub"]] for s in care]}, ensure_ascii=False, separators=(",", ":")) + ";\n")
INGROUP_PAGES = {g[0]: g[3] for g in GROUP}
