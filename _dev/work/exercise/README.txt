HOME EXERCISE: HOW THE FILES WORK
Build: python3 -I _dev/tools/build_exercise.py <site>   (before build_explore.py)
moves.txt   one block for each exercise. "@id | group" (W warm-up, S strength, H heart, B balance, C cool-down), then lines in English || Hindi || Gujarati:
            n name, p working parts, 1 2 3 steps, e easier way, h harder way, c take care.
Plans, page text, safety text and sources are in _dev/tools/build_exercise.py. Each place in a plan is 50 seconds (40 + 10 to change); the builder stops if a plan does not add up.
Poses are in js/home-exercise-figure.js: add('id', view, keys, options). Numbers are metres. check.js here tests every pose (limb reach, floor, wall, speed): node check.js <site>
After changing the js or css by hand, raise VER in the builder.

THE MAN AND THE WOMAN (3D)
js/home-exercise-body.js draws them with WebGL2, no library. Their shapes and pictures are in images/exercise/. If WebGL2 or a file is missing, the page shows the flat drawn figure instead.
In use since 28 Dec 2026: the pair made after two pictures given by the owner (dark hair, dark grey and teal sportswear), files model-w* and model-m*. The older files person-* are no longer used.
They were made with _dev/tools/exercise-people/*.py. The bodies come from MakeHuman data, licence CC0, taken from the npm package ara3d-data (pack, human, build). Our own work: toon.py (puts a person together, sportswear, shoes), face.py (shape of the face), features.py (eyes, brows, nose and lips as curves), head.py (hair, and the measures read from the two pictures). See images/exercise/LICENSE.txt.
Run: OUT=<folder>/ V=1 python3 -I toon.py w   (or m). It writes person-w.js and four pictures; copy them as model-w.js and model-w-*.webp. The paths at the top of the files point to the work folder and must be set first.
Give the files a new name when they change, or visitors may see old and new parts mixed.
Her pony tail has its own bone ("tail" in the mesh file), which js/home-exercise-body.js lets hang down. Her fine loose strands are the part called "brow".
