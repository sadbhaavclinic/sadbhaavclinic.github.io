YOGA AND PRANAYAM: text and drawings. Built by  python3 -I _dev/tools/build_yoga.py <site>
Every text is  English || Hindi || Gujarati  on one line. Links inside text: [words](page.html).

poses.txt   P id | name || .. | meaning || ..        one pose. id = the drawing in figures.py (two drawings: id+id)
            - a step      b breath and how long      e an easier way
            c G:x.head K:~small ...                  who leaves it out (x) or changes it (~), with a note key
            N key | text                             a note
            C code | short name | full name          a health condition; codes are used in the c lines and in js/yoga.js
pages.txt   @slug @title @desc @name @sub @lead @who (adult, child, elder) @hero (drawing ids)
            # id | heading    = paragraph    . bullet    > quiet note    ! warning    1 numbered step
            TH / TR cells split by ::        POSES ids   WIDGET name     LINKS href | name | line
            SRC line of a source (English only)
The medical rules (c lines, condition sections and the after-surgery table) are for the owner to check: see to-check.md.
