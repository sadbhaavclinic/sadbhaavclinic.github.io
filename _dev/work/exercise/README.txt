HOME EXERCISE: HOW THE FILES WORK
Build: python3 -I _dev/tools/build_exercise.py <site>   (before build_explore.py)
moves.txt   one block for each exercise. "@id | group" (W warm-up, S strength, H heart, B balance, C cool-down), then lines in English || Hindi || Gujarati:
            n name, p working parts, 1 2 3 steps, e easier way, h harder way, c take care.
Plans, page text, safety text and sources are in _dev/tools/build_exercise.py. Each place in a plan is 50 seconds (40 + 10 to change); the builder stops if a plan does not add up.
Poses are in js/home-exercise-figure.js: add('id', view, keys, options). Numbers are metres. check.js here tests every pose (limb reach, floor, wall, speed): node check.js <site>
After changing the js or css by hand, raise VER in the builder.

THE MAN AND THE WOMAN (3D)
js/home-exercise-body.js draws them with WebGL2, no library. Their shapes and pictures are in images/exercise/. If WebGL2 or a file is missing, the page shows the flat drawn figure instead.
They were made with _dev/tools/exercise-people/*.py (pack, human, build, textures, outfits) from MakeHuman data, licence CC0, taken from the npm package ara3d-data. See images/exercise/LICENSE.txt.
The tools hold three designs of each person (environment variable V=1, 2 or 3) and an OUT folder. In use: Woman 1 (blonde ponytail) and Man 1 (fair, clean shaven), both young adults, in outfit 1 of outfits.py (sports clothes), chosen by the owner on 27 Dec 2026.
A pony tail has its own bone ("tail" in the mesh file), which js/home-exercise-body.js lets hang down.
