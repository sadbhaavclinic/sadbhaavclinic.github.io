"""Writes the page for images/yoga-pranayam.jpg (1200 x 630, no words): python3 -I make_card.py > card.html, then take a screenshot of it."""
import importlib.util, os
s = importlib.util.spec_from_file_location("f", os.path.join(os.path.dirname(os.path.abspath(__file__)), "figures.py")); F = importlib.util.module_from_spec(s); s.loader.exec_module(F)
print('<body style="margin:0;background:#24276B;width:1200px;height:630px;overflow:hidden;--sk:#B5734A;--sf:#8F5836;--tp:#FFC56B;--tf:#E09F3E;--lg:#F3F1FF;--lf:#C9C6EC;--hr:#0B0C2A;--pr:#8F84C4;--mat:transparent"><style>.sun{fill:#F0654A}svg{position:absolute;left:60px;bottom:110px;width:1080px}</style>'
      + F.row(["sn2", "sn4", "bhujangasana", "vrikshasana"], "adult", 34, "c", .5) + '<div style="position:absolute;left:0;right:0;bottom:92px;height:18px;background:#F0654A"></div><div style="position:absolute;left:0;right:0;bottom:0;height:92px;background:#fff"></div>')
