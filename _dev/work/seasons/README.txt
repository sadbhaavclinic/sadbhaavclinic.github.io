SEASON BY SEASON: HOW THE TEXT FILES WORK
Build: python3 -I _dev/tools/build_seasons.py <site>          the seven pages only
       python3 -I _dev/tools/build_seasons.py <site> --link   also Patients' Zone card, strips on nine related pages (ss:ptr marks), sitemap, search
Then build_explore.py (menu line and tile come from _dev/work/explore/links/seasons.txt) and last footer_family.py.
One file is one page. Every text has three languages in this order:  English || Hindi || Gujarati
  @slug @title @desc (search engines, English)   @season sum, mon, win or all (sets the colours and the sky)   @name @sub @lead @short   @src source name :: link
  # id | heading    ## small heading    = paragraph    =n note    - bullet    1 numbered step    X do not    + tinted box
  AH heading of a red box, then A lines    TH / TR table, cells split by ::    QA question :: answer    [ tick line (saved by position: add only at the end)
  MO season :: month :: headline :: advice (12 lines)    HS place :: advice (8 lines, same order as SPOT and the drawing in the builder)
  FD days :: name :: what you may see :: what to do      @w built-in part (nav, print, clear, fever)
  [[page.html|words]] makes a link, **words** makes bold.
Rules: tame / aap always. Never change a dose, day count or danger sign without its source. No "Medically reviewed" line until the owner has read the pages. Points to read: to-check.md.
