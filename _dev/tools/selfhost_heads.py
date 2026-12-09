#!/usr/bin/env python3
"""Self-host fonts and share links on every page (added 9 Dec 2026).

Run from the repo root AFTER any build script, because templates may still carry old heads:
    python3 -I _dev/tools/selfhost_heads.py .            (all pages)
    python3 -I _dev/tools/selfhost_heads.py . a.html b.html   (some pages)
Safe to run any number of times.

What it does on each page:
  1. Removes the Google Fonts <link>s and preconnects (fonts.googleapis.com / fonts.gstatic.com)
     and puts <link rel="stylesheet" href="fonts/fonts.css?v=FONTS_V"> in their place.
  2. Removes the ShareThis script (platform-api.sharethis.com) and its comments.
  3. Replaces each ShareThis button box with plain share links (.share-links) built from the
     page's canonical URL, and loads js/share-links.js (copy link + phone share sheet).
     Clinic pages get a WhatsApp share link; blog pages (theme-blog) do not, because blog pages
     carry no WhatsApp (see CLAUDE.md); on phones their "Share" button opens the share sheet,
     which includes WhatsApp.
  4. Sets section-themes.css to ?v=THEME_V.
Google Analytics / Tag Manager and Google Maps are not touched.
"""
import sys, os, re, html
from urllib.parse import quote

SITE = 'https://www.sadbhaavclinic.com/'
FONTS_V = '20261209'
THEME_V = '20261209'
SHARE_V = '20261209'

FONT_LINK = f'<link rel="stylesheet" href="fonts/fonts.css?v={FONTS_V}">'
RE_GF = re.compile(r'[ \t]*<link\b[^>]*fonts\.(?:googleapis|gstatic)\.com[^>]*>[ \t]*\n?', re.I)
RE_ST_SCRIPT = re.compile(r'[ \t]*(?:<!--\s*ShareThis\s*-->\s*)?<script\b[^>]*sharethis\.com[^>]*>\s*</script>[ \t]*\n?', re.I)
RE_ST_BOX = re.compile(r'(?:<!--\s*ShareThis BEGIN\s*-->\s*)?<div class="sharethis-inline-share-buttons"></div>(?:\s*<!--\s*ShareThis END\s*-->)?', re.I)
RE_ST_LEFT = re.compile(r'[ \t]*<!--\s*ShareThis(?: BEGIN| END)?\s*-->[ \t]*\n?', re.I)


def share_block(url, title, blog):
    u, t = quote(url, safe=''), quote(title, safe='')
    parts = [f'<div class="share-links" data-url="{html.escape(url)}" data-title="{html.escape(title)}">',
             '<span class="share-label">Share:</span>']
    if not blog:
        parts.append(f'<a class="sh-wa" href="https://wa.me/?text={t}%20{u}" target="_blank" rel="noopener"><span class="fa-brands fa-whatsapp" aria-hidden="true"></span>WhatsApp</a>')
    parts += [
        f'<a class="sh-fb" href="https://www.facebook.com/sharer/sharer.php?u={u}" target="_blank" rel="noopener"><span class="fa-brands fa-facebook-f" aria-hidden="true"></span>Facebook</a>',
        f'<a class="sh-x" href="https://twitter.com/intent/tweet?url={u}&amp;text={t}" target="_blank" rel="noopener"><span class="fa-brands fa-x-twitter" aria-hidden="true"></span>X</a>',
        f'<a class="sh-li" href="https://www.linkedin.com/sharing/share-offsite/?url={u}" target="_blank" rel="noopener"><span class="fa-brands fa-linkedin-in" aria-hidden="true"></span>LinkedIn</a>',
        '<button type="button" class="sh-copy"><span class="fa-solid fa-link" aria-hidden="true"></span>Copy link</button>',
        '<button type="button" class="sh-native" hidden><span class="fa-solid fa-share-nodes" aria-hidden="true"></span>Share</button>',
        '</div>']
    return ''.join(parts)


def page_url(name, t):
    m = re.search(r'<link\s+rel="canonical"\s+href="([^"]+)"', t)
    if m:
        return m.group(1)
    return SITE if name == 'index.html' else SITE + name


def page_title(t):
    m = re.search(r'<title>(.*?)</title>', t, re.S | re.I)
    return html.unescape(re.sub(r'\s+', ' ', m.group(1)).strip()) if m else 'Sadbhaav'


def fix(path):
    name = os.path.basename(path)
    t0 = t = open(path, encoding='utf-8').read()
    # 1. fonts
    if RE_GF.search(t):
        first = RE_GF.search(t)
        indent = re.match(r'[ \t]*', t[first.start():]).group(0)
        t = t[:first.start()] + '\x00FONTS\x00' + t[first.start():]
        t = RE_GF.sub('', t)
        if 'fonts/fonts.css' in t:
            t = t.replace('\x00FONTS\x00', '')
        else:
            t = t.replace('\x00FONTS\x00', indent + FONT_LINK + '\n')
    # 2. ShareThis script
    t = RE_ST_SCRIPT.sub('', t)
    # 3. ShareThis boxes
    if RE_ST_BOX.search(t):
        blog = bool(re.search(r'<body[^>]*class="[^"]*theme-blog', t))
        block = share_block(page_url(name, t), page_title(t), blog)
        t = RE_ST_BOX.sub(lambda m: block, t)
    t = RE_ST_LEFT.sub('', t)
    if 'class="share-links"' in t and 'js/share-links.js' not in t:
        tag = f'<script src="js/share-links.js?v={SHARE_V}" defer></script>\n'
        i = t.lower().rfind('</body>')
        t = t[:i] + tag + t[i:] if i >= 0 else t + tag
    # 4. theme css version
    t = re.sub(r'(css/section-themes\.css)\?v=\w+', r'\1?v=' + THEME_V, t)
    if t != t0:
        open(path, 'w', encoding='utf-8').write(t)
        return True
    return False


def main():
    root = sys.argv[1] if len(sys.argv) > 1 else '.'
    files = sys.argv[2:] or sorted(f for f in os.listdir(root) if f.endswith('.html'))
    n = sum(fix(os.path.join(root, f)) for f in files)
    print(f'changed {n} of {len(files)} pages')


if __name__ == '__main__':
    main()
