CARING FOR SOMEONE AT HOME: HOW THE TEXT FILES WORK
Build: python3 -I _dev/tools/build_home_care.py <site>    (then build_explore.py, then footer_family.py last)

Order of three languages on a line:  English || Hindi || Gujarati.   **word** is bold.   [[page.html]] is a link "See here".
Hindi always aap, Gujarati always tame. The person cared for is unhe / temne, never "patient" in a cold way.

NN-*.txt, one page each; main.txt is the main page
  @slug  @icon (Font Awesome solid)  @group (1 every day, 2 most care, 3 for the carer)  @title  @desc (English, for search engines)  @name  @sub  @say (line on the main page)
  L opening    # heading    #x do not    #h doctor box    #c red box with 108 and 112    #n phone numbers (number: text)
  1 numbered step    . bullet    [ tick (saved by position: add only at the end)    = paragraph    > key box    ! red warning    P picture | caption (figures.py)    W chart
  @src name | address    @more page.html three languages
Pages in URGENT (in the builder) leave out the clinic's sticky bar and WhatsApp button, as on Home First Aid.
In the drawings red is the carer and blue the person cared for. make_card.js draws the share picture.
Points for the doctor: to-check.md. No "Medically reviewed" line until the owner agrees to it.
