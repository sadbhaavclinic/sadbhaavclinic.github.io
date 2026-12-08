python3 /home/claude/tools/build_sims.py >/dev/null && cd /home/claude/test-sim && python3 - <<'PY'
p='surgsim.js';t=open(p).read()
i=t.index("  window.addEventListener('mouseup',up);window.addEventListener('touchend',up);\n  reset(0)};")
t=t[:i]+"window.__rh=function(){var m=0;st.path.forEach(function(q){m=Math.max(m,len(q))});return {phase:st.phase,T:st.T?[st.T.x,st.T.y]:null,maxr:m}};"+t[i:];open(p,'w').write(t)
PY
