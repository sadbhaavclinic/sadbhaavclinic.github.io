EXPLORE, TODAY, ELDERS' CORNER AND SCHOOL EYE KIT: HOW THE TEXT FILES WORK
Build: python3 -I _dev/tools/build_explore.py <site>   (run it LAST, after bright_kids, sanatan, sanskrit, family_eyes and every other builder)

Every line has three languages in this order:  English || Hindi || Gujarati

elders.txt and school.txt (pages)
  @slug starts a page. @title and @desc are for search engines (English). @name, @sub, @lead are the page name, the line under it and the opening.
  # heading     . bullet     1 numbered step     > tip box     ! urgent box     [ checklist line     @w a built-in part (cards, games, reader, chart and so on)
  Ticks are saved by position on the reader's phone. Add a checklist line at the end of the page's list, and do not change the order.

puzzles.txt     ? question, then = answer. Add new ones only at the end. The builder adds number and series puzzles by itself.
care.txt        more Elders' Corner pages, same format. "@more? page ..." shows a link only when that page is on the site.
                Groups and card icons are in _dev/tools/build_explore_elders.py (GROUP, CARDICON). It also draws the exercise figures and writes js/elders-data.js.
exercises.txt, talk.txt     the 12 exercises and the conversation cards. No songs or song games in this section (owner, 27 Dec 2026).
words.txt       Sanskrit word of the day: word :: meaning x3 | a sentence of the course. The sentence meaning comes from _dev/work/sanskrit. Add only at the end.
links/*.txt     one file for each section built elsewhere: page | icon | #colour | name x3 :: line x3. Its tile (Explore and both home pages) and
                More menu line appear only when that page is on the site.
js/elders.js    the day's four things, slow counting, eight word and number games, and cards. No timers and no scores, on purpose. Edited by hand.
The "Report a mistake" strip on every Sanatan, Sanskrit and Bright Kids page is also added by the builder (xp:rep marks).

shlokas.txt     first words of the verse | source page | source in three languages. The verse and meaning come from _dev/work/sanatan. Add only at the end.
stories.txt     @s title, then one paragraph on each line (large-print reader). Fables retold in our own words.
make_images.js  draws the four banners and share pictures (images/explore-*, today-*, elders-*, school-*).

The day's puzzle and shloka are chosen from the date in India, so everyone sees the same one. A link with ?d=YYYY-MM-DD opens a past day.
After changing js/explore.js or css/explore.css by hand, raise VER in the builder and build again.
