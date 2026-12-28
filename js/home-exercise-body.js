/* The exercise woman and man in 3D (Dec 2026): own WebGL2 code. Mesh and textures come from MakeHuman data (CC0, public domain).
   HXB.load(who) fetches one person, HXB.paint(g, solved, cam, who, spots) draws that person on a 2D canvas. When WebGL2 or a file is missing, the drawn figure stays. */
(function (w) {
  var PARTS = ['skin', 'cloth', 'shoe', 'eye', 'brow', 'lash', 'hair'], EXT = { skin: 'jpg', cloth: 'jpg', shoe: 'jpg' }, BASE = 'images/exercise/', NB = 67;
  var cv = null, gl = null, P = {}, prog, shad, flat, depth, SM = 1024, ready = {}, state = {}, dead = false;
  /* vectors */
  function add(a, b, s) { return [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]; }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a) { return Math.sqrt(dot(a, a)); }
  function unit(a) { var l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function lerp(a, b, t) { return add(a, sub(b, a), t); }
  function off(v, n) { return unit(add(v, n, -dot(v, n))); }
  function step(a, b, x) { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); }
  /* frames are [along, side, third], three world vectors; rot(rest, now) carries one frame to the other as rows of a 3x3 */
  function fr(ax, ref) { var a = unit(ax), b = off(ref, a); return [a, b, cross(a, b)]; }
  function rot(R, N, s) { var m = [], i, j; for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) m.push(N[0][i] * R[0][j] * (s || 1) + N[1][i] * R[1][j] + N[2][i] * R[2][j]); return m; }
  function mul(m, v) { return [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]]; }
  function mm(a, b) { var o = [], i, j; for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) o.push(a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]); return o; }
  function swing(a, b) { a = unit(a); b = unit(b); var c = dot(a, b), v = cross(a, b), k = 1 / (1 + Math.max(-.9995, c)); return [c + v[0] * v[0] * k, v[0] * v[1] * k - v[2], v[0] * v[2] * k + v[1], v[0] * v[1] * k + v[2], c + v[1] * v[1] * k, v[1] * v[2] * k - v[0], v[0] * v[2] * k - v[1], v[1] * v[2] * k + v[0], c + v[2] * v[2] * k]; }
  function quat(m) { var t = m[0] + m[4] + m[8], s, q; if (t > 0) { s = Math.sqrt(t + 1) * 2; q = [(m[7] - m[5]) / s, (m[2] - m[6]) / s, (m[3] - m[1]) / s, s / 4]; } else if (m[0] > m[4] && m[0] > m[8]) { s = Math.sqrt(1 + m[0] - m[4] - m[8]) * 2; q = [s / 4, (m[1] + m[3]) / s, (m[2] + m[6]) / s, (m[7] - m[5]) / s]; } else if (m[4] > m[8]) { s = Math.sqrt(1 + m[4] - m[0] - m[8]) * 2; q = [(m[1] + m[3]) / s, s / 4, (m[5] + m[7]) / s, (m[2] - m[6]) / s]; } else { s = Math.sqrt(1 + m[8] - m[0] - m[4]) * 2; q = [(m[2] + m[6]) / s, (m[5] + m[7]) / s, s / 4, (m[3] - m[1]) / s]; } return q; }
  function half(A, B, t) { var a = quat(A), b = quat(B), d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = d < 0 ? -1 : 1, q = [0, 1, 2, 3].map(function (i) { return a[i] * (1 - t) + b[i] * t * s; }), l = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]), x = q[0] / l, y = q[1] / l, z = q[2] / l, u = q[3] / l; return [1 - 2 * (y * y + z * z), 2 * (x * y - z * u), 2 * (x * z + y * u), 2 * (x * y + z * u), 1 - 2 * (x * x + z * z), 2 * (y * z - x * u), 2 * (x * z - y * u), 2 * (y * z + x * u), 1 - 2 * (x * x + y * y)]; }
  function strip(m) { return half(m, m, 0); }
  var UP = [0, 1, 0], FW = [1, 0, 0], RT = [0, 0, 1], ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  function around(ax, d) { var r = d * Math.PI / 180, c = Math.cos(r), s = Math.sin(r), k = 1 - c, x = ax[0], y = ax[1], z = ax[2]; return [c + x * x * k, x * y * k - z * s, x * z * k + y * s, x * y * k + z * s, c + y * y * k, y * z * k - x * s, x * z * k - y * s, y * z * k + x * s, c + z * z * k]; }

  /* the posed skeleton -> one 3x4 matrix for each bone of the mesh */
  function bones(s, J) {
    var M = new Float32Array(NB * 12), hipR = lerp(J.L.hip, J.R.hip, .5);
    function put(i, m, from, to) { var t = sub(to, mul(m, from)); M.set([m[0], m[1], m[2], t[0], m[3], m[4], m[5], t[1], m[6], m[7], m[8], t[2]], i * 12); }
    function T(F, v) { return rot(ID, F, 1); }
    var mP = T(s.P), mC = T(s.C), mM = half(mP, mC, .5), mH = T(s.H), mN = half(mC, mH, .35), mN2 = half(mC, mH, .7), waR = [hipR[0], hipR[1] + (J.nk[1] - hipR[1]) * .36, hipR[2]], up = J.nk[1] - hipR[1];
    /* pelvis, waist, chest; the chest is set so that the shoulders of the mesh meet the shoulders of the pose */
    var shR = lerp(J.L.sh, J.R.sh, .5), shN = lerp(s.sho[0], s.sho[1], .5);
    put(0, mP, hipR, s.pel);
    var cheT = sub(shN, mul(mC, sub(shR, waR))), wa = add(s.pel, s.M[1], waR[1] - hipR[1]); wa = lerp(wa, cheT, .5);
    put(1, mM, waR, wa); put(2, mC, shR, shN);
    var nkN = add(shN, mul(mC, sub(J.nk, shR)), 1), hdN = add(nkN, mul(mN, sub(J.hd, J.nk)), 1);
    put(3, mN, J.nk, nkN); put(4, mN2, lerp(J.nk, J.hd, .55), lerp(nkN, hdN, .55)); put(5, mH, J.hd, hdN);
    if (J.tail) { /* a pony tail or plait hangs down, beside the neck when the face looks at the floor, and rests on the floor when lying */
      var tr = J.tail[0], tv = sub(J.tail[1], tr), tl = len(tv), t0 = unit(mul(mH, tv)), tw0 = add(hdN, mul(mH, sub(tr, J.hd)), 1), sd = mul(mH, RT), fc = mul(mH, FW)[1], tk = step(-.75, .2, t0[1]), tb = step(.35, .8, fc);
      var td = unit(add(add(add([0, 0, 0], t0, 1 - tk * (.8 - .1 * tb)), UP, -tk * (1 - tb)), sd, tk * (.45 + .55 * tb))), ty = (.022 - tw0[1]) / tl;
      if (td[1] < ty) { var tq = Math.sqrt(Math.max(.01, 1 - ty * ty) / Math.max(1e-6, td[0] * td[0] + td[2] * td[2])); td = unit([td[0] * tq, ty, td[2] * tq]); }
      put(66, mm(swing(t0, td), mH), tr, tw0);
    }
    [0, 1].forEach(function (i) {
      var k = i ? 'R' : 'L', R = J[k], a = Object.assign({}, s.arm[i], { a: add(s.arm[i].a, s.C[2], (i ? 1 : -1) * (J.dw || 0)) }), l = s.leg[i], sg = i ? 1 : -1, o = i;
      /* collar bone follows the shoulder */
      var clN = add(shN, mul(mC, sub(R.cl, shR)), 1), mK = mm(swing(mul(mC, sub(R.sh, R.cl)), sub(a.a, clN)), mC); put(6 + o, half(mC, mK, .8), R.sh, a.a);
      /* arm */
      var rU = unit(sub(R.el, R.sh)), rF = unit(sub(R.wr, R.el)), nU = unit(sub(a.j, a.a)), nF = unit(sub(a.e, a.j)), rB = off(sub(rF, rU), rU), nB, lU = len(sub(a.j, a.a)) / len(sub(R.el, R.sh)), lF = len(sub(a.e, a.j)) / len(sub(R.wr, R.el));
      var mS = mm(swing(mul(mC, rU), nU), mC), def = mul(mS, rB), bd = sub(nF, nU), bl = len(bd);
      nB = bl > .001 ? off(add(add([0, 0, 0], unit(def), 1 - step(.12, .5, bl)), off(bd, nU), step(.12, .5, bl)), nU) : off(def, nU);
      var fU = rot(fr(rU, rB), fr(nU, nB), lU), fUn = strip(rot(fr(rU, rB), fr(nU, nB), 1)), u1 = half(mS, fUn, .5);
      put(8 + o, mm(u1, rot(ID, ID, 1)), R.sh, a.a); put(10 + o, fU, R.el, a.j);
      /* fore-arm and hand: the palm faces the wall, the floor or the body */
      var rfB = off(sub(rU, rF), rF), nfB = off(add(mul(swing(nU, nF), [0, 0, 0]), mul(swing(nU, nF), nB), -1), nF); if (bl > .3) nfB = off(add(nfB, off(sub([0, 0, 0], nU), nF), -0), nF);
      var fF = rot(fr(rF, rfB), fr(nF, nfB), lF), fFn = rot(fr(rF, rfB), fr(nF, nfB), 1);
      var hR = unit(sub(R.kn, R.wr)), pR = unit(cross(sub(R.l, R.i), hR)); if (i) pR = sub([0, 0, 0], pR); /* palm direction at rest */
      var hd = unit(a.hd), cs = dot(hd, nF), neutral = mul(mm(swing(nF, hd), fFn), pR), pn = a.pn ? unit(a.pn) : null, side = off(nF, hd), t = pn ? 1 : 1 - step(.3, .75, cs);
      if (!pn) { pn = off(neutral, hd); if (t > 0) pn = off(add(add([0, 0, 0], pn, 1 - t), side, t), hd); }
      var mH2 = rot(fr(hR, pR), fr(hd, pn), 1), tw = half(fFn, mm(swing(hd, nF), mH2), .62);
      put(12 + o, fF, R.el, a.j); put(14 + o, tw, R.wr, a.e); put(16 + o, mH2, R.wr, a.e);
      /* fingers bend about the line across the knuckles */
      var ax = unit(sub(R.l, R.i)), c = a.c, fl = 1 - .9 * t * (1 - c);
      R.f.forEach(function (F, n) {
        var x = unit(cross(sub(F[1], F[0]), pR)), g = 0, at = add(a.e, mul(mH2, sub(F[0], R.wr)), 1), m = mH2, k;
        for (k = 0; k < 3; k++) { g += ([8, 9, 6][k] + ([72, 76, 26][k] - (c < .9 ? n * 3 : 0)) * c) * fl; m = mm(mH2, around(x, g)); put(42 + n * 6 + k * 2 + o, m, F[k], at); at = add(at, mul(m, sub(F[k + 1], F[k])), 1); }
      });
      /* the thumb folds across the fingers in a fist */
      var tb = unit(sub(R.t3, R.t1)), tc = unit(sub(R.t2, R.t3)), w1 = unit(add(add(add([0, 0, 0], hR, .75), pR, .62), ax, -.12)), w2 = unit(add(add(add([0, 0, 0], hR, .35), pR, .1), ax, .9)), I9 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
      var q1 = half(I9, swing(tb, w1), c), q2 = half(I9, swing(tc, w2), c), t1 = add(a.e, mul(mH2, sub(R.t1, R.wr)), 1), t3 = add(t1, mul(mm(mH2, q1), sub(R.t3, R.t1)), 1); put(18 + o, mm(mH2, q1), R.t1, t1); put(20 + o, mm(mH2, q2), R.t3, t3);
      /* leg */
      var rT = unit(sub(R.ne, R.hip)), rS = unit(sub(R.an, R.ne)), nT = unit(sub(l.j, l.a)), nS = unit(sub(l.e, l.j)), lT = len(sub(l.j, l.a)) / len(sub(R.ne, R.hip)), lS = len(sub(l.e, l.j)) / len(sub(R.an, R.ne));
      var kb = sub(nT, nS), kl = len(kb), g = unit(l.fd), k0 = off(add(mul(mm(swing(mul(mP, rT), nT), mP), FW), off(g, nT), .8 * (1 - Math.abs(dot(g, nT)))), nT), kt = step(.1, .5, kl), tR = kl > .001 ? off(add(add([0, 0, 0], k0, 1 - kt), off(kb, nT), kt), nT) : k0, sR = off(mul(swing(nT, nS), tR), nS);
      var mT = rot(fr(rT, FW), fr(nT, tR), lT), mTn = rot(fr(rT, FW), fr(nT, tR), 1), mS1 = rot(fr(rS, FW), fr(nS, sR), lS), mSn = rot(fr(rS, FW), fr(nS, sR), 1), mTs = mm(swing(mul(mP, rT), nT), mP);
      put(22 + o, half(mTs, mTn, .5), R.hip, l.a); put(24 + o, mT, R.ne, l.j); put(26 + o, mS1, R.ne, l.j);
      var fR = unit([R.to[0] - R.an[0], 0, R.to[2] - R.an[2]]), fN = unit(l.fd), fU2 = off(sub([0, 0, 0], nS), fN); if (Math.abs(dot(fN, nS)) > .9) fU2 = off(sR, fN);
      fR = unit([.98, 0, sg * .12]); if (l.up) fU2 = off(l.up, fN); var mF = rot(fr(fR, UP), fr(fN, fU2), 1); put(28 + o, half(mSn, mm(swing(mul(mF, rS), nS), mF), .5), R.an, l.e); put(30 + o, mF, R.an, l.e);
      var toe = l.td ? rot(fr(fR, UP), fr(l.td, off(UP, l.td)), 1) : mF, tp = lerp(R.to, R.to5, .5); put(32 + o, toe, tp, add(l.e, mul(mF, sub(tp, R.an)), 1));
      /* joints that bend half way keep their roundness */
      put(34 + o, half(mP, mTn, .5), R.hip, l.a); put(36 + o, half(mTn, mSn, .5), R.ne, l.j); put(38 + o, half(half(mC, mK, .8), u1, .5), R.sh, a.a); put(40 + o, half(fUn, fFn, .5), R.el, a.j);
    });
    return M;
  }

  /* ---- WebGL ---- */
  var VS = '#version 300 es\nprecision highp float;precision highp int;layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 u;layout(location=3) in uvec4 b;layout(location=4) in vec4 k;uniform vec4 B[' + NB * 3 + '];uniform vec3 lo,sz;uniform mat4 V,L;uniform vec4 G;out vec3 wp,wn;out vec2 uv;out vec3 lp,rp;' +
    'void main(){vec4 q=vec4(lo+p*sz,1.);vec3 a=vec3(0),m=vec3(0);for(int i=0;i<4;i++){int j=int(b[i])*3;vec4 r=B[j],s=B[j+1],t=B[j+2];a+=k[i]*vec3(dot(r,q),dot(s,q),dot(t,q));m+=k[i]*vec3(dot(r.xyz,n),dot(s.xyz,n),dot(t.xyz,n));}' +
    'if(G.w>0.){a-=G.xyz*(a.y/G.y);a.y=0.;}wp=a;wn=m;uv=u;rp=q.xyz;lp=(L*vec4(a,1.)).xyz*.5+.5;gl_Position=V*vec4(a,1.);}';
  var FS = '#version 300 es\nprecision highp float;in vec3 wp,wn;in vec2 uv;in vec3 lp,rp;out vec4 o;uniform vec4 grey;uniform int pass;uniform sampler2D C,NM;uniform highp sampler2DShadow S;uniform vec3 key,eye,fill;uniform int kind;uniform float hasN;uniform vec4 spot[16];uniform vec3 spn[16];uniform int ns;uniform float glow;' +
    'vec3 lin(vec3 c){return c*c*(.3*c+.7);}' +
    'float sh(vec3 n){float s=0.;vec3 q=lp;q.z-=.0045;for(int i=0;i<9;i++){vec2 d=vec2(i%3-1,i/3-1)*1.6/1024.;s+=texture(S,vec3(q.xy+d,q.z));}return s/9.;}' +
    'void main(){vec4 t=texture(C,uv);float cv=1.;if(kind==6){cv=smoothstep(.08,.62,t.a);if(pass==0?cv<.97:(cv>=.97||cv<.02))discard;}else if(kind==3&&t.a<.5)discard;else if(kind>3&&t.a<.03)discard;vec3 n=normalize(wn);if(!gl_FrontFacing&&kind!=0)n=-n;' +
    'if(hasN>0.){vec3 a=dFdx(wp),b=dFdy(wp);vec2 c=dFdx(uv),d=dFdy(uv);vec3 x=cross(b,n),y=cross(n,a),T=x*c.x+y*d.x,U=x*c.y+y*d.y;float m=inversesqrt(max(dot(T,T),dot(U,U))+1e-20);vec3 q=texture(NM,uv).xyz*2.-1.;n=normalize(T*m*q.x*hasN+U*m*q.y*hasN+n*max(q.z,.2));}' +
    'vec3 c=lin(t.rgb);if(kind==6)c=mix(c,vec3(.115,.112,.112)*(.3+t.g*3.),grey.w*smoothstep(grey.x,grey.y,rp.y)*smoothstep(.03,.07,abs(rp.z)));float nl=dot(n,key),s=sh(n),nv=max(dot(n,eye),0.),f=pow(1.-nv,4.);vec3 h=normalize(key+eye);float nh=max(dot(n,h),0.);' +
    'vec3 amb=mix(vec3(.30,.31,.38),vec3(.62,.68,.80),n.y*.5+.5)*.62+vec3(.10,.16,.28)*max(-n.y,0.)*.5;float fl=max(dot(n,fill),0.);vec3 r;' +
    'if(kind==0){float w=smoothstep(-.28,1.,nl);vec3 d=vec3(pow(w,.85),pow(w,1.12),pow(w,1.22))*mix(.3+.7*vec3(s),vec3(s),.75);r=c*(amb+d*vec3(1.62,1.5,1.4)+fl*vec3(.24,.26,.32));r+=s*max(nl,0.)*(pow(nh,28.)*.10+pow(nh,9.)*.035)+f*vec3(.10,.12,.15)*(.5+.5*n.y);}' +
    'else if(kind==3){r=c*(amb*1.05+max(nl*.5+.5,0.)*mix(.55,1.,s)*1.0)+pow(nh,160.)*1.2+pow(max(dot(n,normalize(key*.6+eye+vec3(0,.35,0))),0.),420.)*.9;}' +
    'else if(kind==6){float a=pow(nh,18.)*.09+pow(max(dot(n,normalize(key+eye+vec3(0,.7,0))),0.),40.)*.06;r=c*(amb*1.05+max(nl*.75+.25,0.)*mix(.35,1.,s)*1.55+fl*.25)+a*mix(.4,1.,s)*vec3(1.,.92,.86)*(.35+t.g*2.)+f*.05*vec3(.7,.8,1.);}' +
    'else if(kind>3){r=c*(amb+.8);}' +
    'else{float w=max(nl*.88+.12,0.);r=c*(amb*1.02+w*mix(.16,1.,s)*vec3(1.55,1.5,1.42)+fl*vec3(.2,.22,.28))+f*.07*vec3(.8,.9,1.);if(kind==2)r+=pow(nh,30.)*.12*s;}' +
    'if(kind<3){float e=0.;for(int i=0;i<ns;i++){float d=length(wp-spot[i].xyz)/spot[i].w;e+=(1.-e)*(1.-smoothstep(.15,1.,d))*smoothstep(-.35,.25,dot(n,spn[i]));}float y=dot(r,vec3(.3,.6,.1));r=mix(r,vec3(1.05,.10,.045)*(.42+y*1.0)+vec3(.02,0.,0.),e*glow);}' +
    'r=r/(1.+max(max(r.r,r.g),r.b)*.16)*1.06;o=vec4(sqrt(clamp(r,0.,1.)),cv);if(kind==6&&pass==1)o.rgb*=cv;else o.a=1.;if(kind==4||kind==5){o.a=t.a;o.rgb*=o.a;}}';
  var FD = '#version 300 es\nprecision highp float;in vec2 uv;out vec4 o;uniform sampler2D C;uniform int kind;uniform vec4 col;void main(){if(kind>=4&&texture(C,uv).a<.45)discard;o=col;}';
  function program(v, f) { var p = gl.createProgram(); [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p)); var u = {}, i, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (i = 0; i < n; i++) { var a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); } return { p: p, u: u }; }
  function init() {
    if (gl) return true; if (dead) return false;
    try {
      cv = document.createElement('canvas'); cv.width = cv.height = 64; gl = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: true }); if (!gl || gl.getParameter(gl.MAX_VERTEX_UNIFORM_VECTORS) < NB * 3 + 16) throw 0;
      cv.addEventListener('webglcontextlost', function () { dead = true; gl = null; ready = {}; P = {}; state = { w: 'no', m: 'no' }; });
      prog = program(VS, FS); flat = program(VS, FD); var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SM, SM);
      [[gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
      depth = { t: t, f: gl.createFramebuffer() }; gl.bindFramebuffer(gl.FRAMEBUFFER, depth.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.NONE]); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return true;
    } catch (e) { if (w.console && e) console.warn('3D person off:', e.message || e); dead = true; gl = null; return false; }
  }
  function pic(src) { return new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); }
  function tex(i, key, x) { var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, i); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); var a = gl.getExtension('EXT_texture_filter_anisotropic'); if (a) gl.texParameteri(gl.TEXTURE_2D, a.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; }
  function data(who, b) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = b + '.js'; s.onload = function () { ok(w.HXB_DATA[who]); }; s.onerror = no; document.head.appendChild(s); }); }
  function load(who) {
    if (ready[who]) return ready[who]; if (!init()) { state[who] = 'no'; return (ready[who] = Promise.resolve(false)); } state[who] = 'wait';
    var b = BASE + 'person-' + who;
    return (ready[who] = Promise.all([data(who, b), 0, pic(b + '-clothn.jpg')].concat(PARTS.map(function (k) { return pic(b + '-' + k + '.' + (EXT[k] || 'webp')); }))).then(function (r) {
      var h = r[0].h, bin = Uint8Array.from(atob(r[0].b), function (c) { return c.charCodeAt(0); }), o = { h: h, t: {} }, S = 24; o.va = gl.createVertexArray(); gl.bindVertexArray(o.va); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, bin.subarray(0, h.n * S), gl.STATIC_DRAW);
      [[0, 3, gl.UNSIGNED_SHORT, 0], [1, 3, gl.BYTE, 8], [2, 2, gl.UNSIGNED_SHORT, 12], [4, 4, gl.UNSIGNED_BYTE, 20]].forEach(function (a) { gl.enableVertexAttribArray(a[0]); gl.vertexAttribPointer(a[0], a[1], a[2], true, S, a[3]); }); gl.enableVertexAttribArray(3); gl.vertexAttribIPointer(3, 4, gl.UNSIGNED_BYTE, S, 16);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, bin.subarray(h.n * S, h.n * S + h.idx * 2), gl.STATIC_DRAW); gl.bindVertexArray(null);
      o.nm = tex(r[2]); PARTS.forEach(function (k, i) { o.t[k] = tex(r[3 + i]); }); P[who] = o; state[who] = 'ok'; delete w.HXB_DATA[who]; return true;
    }).catch(function (e) { if (w.console) console.warn('person not loaded', e); state[who] = 'no'; return false; }));
  }
  function view(R, U, F, sx, sy, sz, ox, oy, oz) { return new Float32Array([R[0] * sx, U[0] * sy, F[0] * sz, 0, R[1] * sx, U[1] * sy, F[1] * sz, 0, R[2] * sx, U[2] * sy, F[2] * sz, 0, ox, oy, oz, 1]); }
  function each(o, u, all) { o.h.parts.forEach(function (p) { var k = PARTS.indexOf(p[0]); if (!all && (k === 4 || k === 5)) return; gl.uniform1i(u.kind, k); if (all) { gl.uniform1f(u.hasN, k === 1 ? .8 : 0); gl.uniform1i(u.pass, 0); if (k === 4 || k === 5) { gl.enable(gl.BLEND); gl.depthMask(false); } else { gl.disable(gl.BLEND); gl.depthMask(true); } if (k === 0 || k === 2) gl.enable(gl.CULL_FACE); else gl.disable(gl.CULL_FACE); } gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, o.t[p[0]]); gl.drawElements(gl.TRIANGLES, p[2], gl.UNSIGNED_SHORT, p[1] * 2); if (all && k === 6) { gl.uniform1i(u.pass, 1); gl.enable(gl.BLEND); gl.depthMask(false); gl.drawElements(gl.TRIANGLES, p[2], gl.UNSIGNED_SHORT, p[1] * 2); } }); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); }
  function setup(q, o, M, V, L) { gl.useProgram(q.p); gl.uniform4fv(q.u.B, M); gl.uniform3fv(q.u.lo, o.h.lo); gl.uniform3fv(q.u.sz, sub(o.h.hi, o.h.lo)); gl.uniformMatrix4fv(q.u.V, false, V); if (q.u.L) gl.uniformMatrix4fv(q.u.L, false, L); gl.uniform1i(q.u.C, 0); }
  function paint(g, s, cam, who, spots, ground) {
    var o = P[who]; if (!o || !gl) return false; var W = g.canvas.width, H = g.canvas.height, M = bones(s, o.h.j);
    if (cv.width < W || cv.height < H) { cv.width = Math.max(cv.width, W); cv.height = Math.max(cv.height, H); }
    var T = cam.to3, R = cam.R, U = cam.U, key = unit(add(add(add([0, 0, 0], T, .72), U, .78), R, -.55)), fill = unit(add(add([0, 0, 0], T, .5), R, .9)), kr = unit(cross(UP, key)), ku = cross(key, kr), c = lerp(s.pel, s.sho[0], .4), S = 1.15;
    var L = view(kr, ku, key, 1 / S, 1 / S, -1 / 1.6, -dot(kr, c) / S, -dot(ku, c) / S, dot(key, c) / 1.6), z2 = 2 * cam.z;
    var V = view(R, U, T, z2 / W, z2 / H, -.4, 2 * cam.ox / W - 1, 1 - 2 * cam.oy / H, 0);
    gl.bindVertexArray(o.va); gl.enable(gl.DEPTH_TEST); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, depth.f); gl.viewport(0, 0, SM, SM); gl.clear(gl.DEPTH_BUFFER_BIT); setup(flat, o, M, L, L); gl.uniform4f(flat.u.G, 0, 0, 0, 0); gl.uniform4f(flat.u.col, 1, 1, 1, 1); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 3); each(o, flat.u); gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    if (ground) { /* soft shadow on the floor: drawn very small, then enlarged */
      var k = 9, w2 = Math.ceil(W / k), h2 = Math.ceil(H / k), sd = unit([key[0] * .12, 1.5, key[2] * .12]); gl.viewport(0, 0, w2, h2); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, w2, h2); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.SCISSOR_TEST); setup(flat, o, M, V, L); gl.uniform4f(flat.u.G, sd[0], sd[1], sd[2], 1); gl.uniform4f(flat.u.col, .02, .07, .2, 1); gl.disable(gl.DEPTH_TEST); each(o, flat.u); gl.enable(gl.DEPTH_TEST); g.save(); g.globalAlpha = .4; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(cv, 0, cv.height - h2, w2, h2, 0, 0, w2 * k, h2 * k); g.restore();
    }
    gl.viewport(0, 0, W, H); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.SCISSOR_TEST);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); setup(prog, o, M, V, L); var u = prog.u; gl.uniform4f(u.G, 0, 0, 0, 0); gl.uniform3fv(u.key, key); gl.uniform3fv(u.eye, T); gl.uniform3fv(u.fill, fill); gl.uniform1i(u.NM, 1); gl.uniform1i(u.S, 2); gl.uniform1f(u.glow, .86); var hy = o.h.j.hd[1]; gl.uniform4f(u.grey, hy + .15, hy + .06, 0, 0);
    var a = new Float32Array(64), n = new Float32Array(48); spots = spots.slice(0, 16); spots.forEach(function (b, i) { a.set([b.p[0], b.p[1], b.p[2], b.r], i * 4); n.set(b.n, i * 3); }); gl.uniform1i(u.ns, spots.length); gl.uniform4fv(u.spot, a); gl.uniform3fv(u.spn, n);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, o.nm); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, depth.t); each(o, u, true); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindVertexArray(null);
    g.drawImage(cv, 0, cv.height - H, W, H, 0, 0, W, H); return true;
  }
  /* another outfit: cloth and shoe pictures by tag */
  function wear(who, tag) { return load(who).then(function (ok) { if (!ok) return; var b = BASE + 'person-' + who + '-'; return Promise.all([pic(b + 'cloth-' + tag + '.jpg'), pic(b + 'shoe-' + tag + '.jpg')]).then(function (r) { [['cloth', 0], ['shoe', 1]].forEach(function (x) { gl.deleteTexture(P[who].t[x[0]]); P[who].t[x[0]] = tex(r[x[1]]); }); }); }); }
  w.HXB = { load: load, wear: wear, paint: paint, has: function (k) { return !!P[k]; }, state: function (k) { return state[k]; }, base: function (b) { BASE = b; }, bones: bones };
})(window);
