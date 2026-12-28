Sanatan Gyan Corner: one file per page, in page order. Built by _dev/tools/build_sanatan.py.
Every text line has three languages: English || Hindi || Gujarati.
@slug @group @glyph; @name @sub @lead; @fact label :: value; @src title | link
# section   ~ section intro   * entry   - text   + the one line to remember   > note (correction, safety)
% Sanskrit in Devanagari (Gujarati letters and roman are made by the script; %r gives roman by hand for Hindi and Gujarati verses)
@link other page slug
Titles and descriptions for search engines, the groups and the main page text are in the build script.

FULL PAGES (detail/*.txt): one file per long page
@slug, @title (62 letters or fewer), @desc (165 or fewer), @name, @sub, @lead, @fact, @src as above.
@parent topic-slug#entry-id : the short entry that gets the "Read the full page" button.
@note small print above the sources.
# section   = paragraph   % verse (one or more), always followed by  : its meaning
. bullet    ? question, then ! answer (opens on tap)    * card, then - text and + line
+ the one line to remember    > note    @link other-slug
A file may hold several pages; each starts at its @slug line. Ready-made section titles, alone on a line: #life #wrong #ask #who #home
"English, Hindi and Gujarati." is added to @desc by the script.

FESTIVAL YEAR (year/*.txt): one page, sanatan-festivals-january-to-december.html
The page is for any year: write tithis and usual months, never the dates of one year.
0-intro.txt is in the full-page format. In the other files, for each festival
* key | usual months (10,11) or a nearly fixed date (=01-14) | MM-DD that sets its month and order on the page | full page to link, or - | M for a major festival
n name   r region   t tithi   b how it began   w why and how we celebrate   x about the date   v take care
Keys are the #addresses on the page; kids-festival-activities.html uses the same keys. Do not change them.
