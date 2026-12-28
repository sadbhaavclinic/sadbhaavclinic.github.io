HEALTHY INDIAN KITCHEN: HOW THE TEXT FILES WORK
Build: python3 -I _dev/tools/build_kitchen.py <site>   then build_explore.py last (it reads _dev/work/explore/links/kitchen.txt for the menu line and tile).
One file is one page. Every text has three languages in this order:  English || Hindi || Gujarati
  @slug @title @desc (search engines, English)   @name @sub @lead @short   @icon and @pic (drawn foods, names in FOOD in the builder)   @src source name :: link
  # id | heading     ## small heading     = paragraph     - bullet     ! red care box     + green tip box
  TH / TR table head and rows, cells split by ::     SW usual dish :: lighter way :: why     QA question :: answer     [ tick line (saved by position: add only at the end)
  R id :: tags :: name :: time, then RI ingredients, RS steps, RG good to know, RC care.   Tags: d diabetes, b blood pressure, e eyes, q 30 minutes
  DAY name, then four ML lines (morning, lunch, evening, dinner)     @w built-in part (thali, nav, filter, index, print, wk, /wk)
  [[page.html|words]] makes a link, **words** makes bold.
ask-first.txt is the "ask your doctor first" box on every page. Thali maker words are in js/kitchen.js.
Rules: vegetarian recipes only, friendly voice, nothing against people who eat otherwise, nothing about the owner's own habits. No food is said to cure disease or replace a medicine.
