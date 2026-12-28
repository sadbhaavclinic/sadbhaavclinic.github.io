HEALTHY YATRA AND TRAVEL: HOW THE TEXT FILES WORK
Build: python3 -I _dev/tools/build_yatra.py <site>   (before build_explore.py, which adds the menu line and tiles from _dev/work/explore/links/yatra.txt)

Order of three languages on a line:  English || Hindi || Gujarati.   **word** makes a word bold.
1-main.txt to 7-kit.txt, one page each; the number sets the order of the cards
  @slug  @icon (Font Awesome solid)  @title  @desc (English, for search engines)  @name  @sub  @say (line on the main page)
  !  red box item      !T  heading of the red box when it is not the usual one      !>  what to do, last line of the red box
  #  heading   =  paragraph   .  bullet   1  numbered step   X  do not / warning item   >  key line   [  tick line (kept on the phone by position: add only at the end of the page's list)
  TH / TR  table heading / row, cells separated by  ;;
  @w  built-in part: profile, planner, cards, numbers, card        @src  name | address        @more  page.html three languages
planner.txt   the lines of "Plan my yatra" (format at its top)
Medical facts were checked on 28 December 2026 against the sources on each page. Points for the doctor: to-check.md.
The Amarnath and Kailash rules are those of 2026: check them again every spring.
