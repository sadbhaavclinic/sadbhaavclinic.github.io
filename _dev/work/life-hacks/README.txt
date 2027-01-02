DAILY LIFE HACKS: texts and animated pictures of daily-life-hacks.html
Files 1.txt, 2.txt, 3.txt. Built by:  python3 -I _dev/tools/build_life_hacks.py <site>   (after build_explore.py, before build_menu_home.py and footer_family.py; safe to repeat)
Never edit daily-life-hacks.html by hand. Every text line has three languages: English || Hindi || Gujarati.

  # id | picture | English || Hindi || Gujarati      a new group (its colours are in LOOK in the builder)
  @ hack-id :: scene                                 a new hack. NEVER rename an id: WhatsApp links and saved hacks use it
  t  title        d  text        s  step caption (three of them, only for featured hacks)
  > page.html                                        link to the full page on this site (the builder stops if the page is missing)

SCENE, drawn on a 320 x 200 board by js/life-hacks-art.js
  background> sprite:option@x,y,size,turn,opacity | T:x,y,size,turn,opacity | ... #from-to ; next sprite ...
  Backgrounds: room, kitchen, out, road, night. T and from-to are percent of one loop. Left out values stay as they were.
  ~w, ~b, ~s make a sprite wobble, bounce or spin. Sprites are the names in S in life-hacks-art.js. Own drawings only, no pictures from the internet.

RULES
  Health hacks say only what the linked page of this site says. Road, phone and money facts: sources are in SRCS in the builder and at the foot of the page.
  No drug names or doses, no "best", no count of hacks on the page. Short words; a picture that explains itself.
