# Building js/eye3d.js (3D eye muscle, IOL/ICL and gonioscopy simulators)

Source: `_dev/work/eye3d/` (ES modules):
- core.js: shared stage (renderer, camera, orbit controls, labels, view buttons, mirror inset, CSS)
- eom-model.js: the muscle model (fixed orbital pulling axes, Hering's law, palsies, Parks patterns)
- eom.js: EYE3D.eom (extraocular-muscles-3d-simulator.html)
- iol.js: EYE3D.iol (iol-icl-placement-3d-simulator.html)
- gonio.js: EYE3D.gonio (gonioscopy-3d-simulator.html)
- entry.js: sets window.EYE3D

Built on 21 Dec 2026 with three 0.187.0 and esbuild (about 650 KB, about 170 KB gzipped). One file
serves all three pages, so the browser caches it once.

```
mkdir -p /tmp/e3 && cd /tmp/e3 && npm init -y >/dev/null && npm i three@0.187.0 esbuild
cp -r "<repo>/_dev/work/eye3d" ./src
npx esbuild src/entry.js --bundle --minify --format=iife --target=es2018 --legal-comments=none --banner:js="/* RPC Rounds 3D eye simulators (sadbhaavclinic.com): extraocular muscles, IOL and ICL placement, gonioscopy. Includes three.js r187, MIT License, Copyright (c) 2010-2026 three.js authors: https://github.com/mrdoob/three.js/blob/dev/LICENSE */" --outfile="<repo>/js/eye3d.js"
```

After a rebuild, bump `js/eye3d.js?v=` in the three pages (current: 20261221).

Each page checks for WebGL first. Without it, or if eye3d.js fails to load or start, it loads the
2D simulator in the same place: BVSIM.parks (js/bvsim.js), SURGSIM.iol (js/surgsim.js),
CLINSIM.gonio (js/clinicsim.js).

Model check for the muscles: in node, import eom-model.js and run binocular() for each PARKS code
with parksWeak(); the hyper side, worse gaze and worse tilt must match the table on
parks-three-step-test-simulator.html.
