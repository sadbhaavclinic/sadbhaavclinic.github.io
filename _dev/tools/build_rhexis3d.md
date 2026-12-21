# Building js/rhexis3d.js (3D capsulorhexis simulator)

Source: `_dev/work/rhexis3d.js` (ES module). It imports Three.js and OrbitControls, and is bundled
into one self-hosted file, so the live site loads nothing from a CDN.

Built on 21 Dec 2026 with three 0.187.0 and esbuild (bundled size about 600 KB, about 160 KB gzipped).

```
mkdir -p /tmp/r3 && cd /tmp/r3 && npm init -y >/dev/null && npm i three@0.187.0 esbuild
cp "<repo>/_dev/work/rhexis3d.js" ./rhexis3d-src.js
npx esbuild rhexis3d-src.js --bundle --minify --format=iife --target=es2018 --legal-comments=none --banner:js="/* RPC Rounds 3D capsulorhexis simulator (sadbhaavclinic.com). Includes three.js r187, MIT License, Copyright (c) 2010-2026 three.js authors: https://github.com/mrdoob/three.js/blob/dev/LICENSE */" --outfile="<repo>/js/rhexis3d.js"
```

After a rebuild, bump `js/rhexis3d.js?v=` in capsulorhexis-3d-simulator.html (current: 20261221).

The page checks for WebGL first. Without it, or if rhexis3d.js fails to load or start, the page loads
js/surgsim.js and runs the 2D trainer (SURGSIM.rhexis) in the same place.
Three.js is MIT-licensed (copyright 2010-2026 three.js authors).
