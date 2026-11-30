"""Build the page used to publish Million Dollar Mat as a claude.ai Artifact.

The Artifact publisher wraps the page in its own <!doctype>/<html>/<head>/<body> skeleton,
so this writes index.html without those wrapper tags (everything else is unchanged), and
prints the list of supporting files to publish alongside it.

Usage: python3 tools/build_artifact.py OUT_DIR
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main(out_dir):
    html = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    html = re.sub(r'<!doctype html>\s*', '', html, flags=re.I)
    html = re.sub(r'</?html[^>]*>\s*', '', html, flags=re.I)
    html = re.sub(r'</?head>\s*', '', html, flags=re.I)
    html = re.sub(r'<meta charset[^>]*>\s*', '', html, flags=re.I)
    html = re.sub(r'<meta name="viewport"[^>]*>\s*', '', html, flags=re.I)
    # The private re-skin file never exists in the published copy.
    html = re.sub(r'<script src="js/config/roster\.local\.js"[^>]*></script>\s*', '', html)
    # <body class="..."> → keep the class by applying it at startup.
    m = re.search(r'<body([^>]*)>', html, flags=re.I)
    body_class = ''
    if m:
        cm = re.search(r'class="([^"]*)"', m.group(1))
        body_class = cm.group(1) if cm else ''
        html = html.replace(m.group(0), '')
    html = re.sub(r'</body>\s*', '', html, flags=re.I)
    if body_class:
        html = html.replace('<link rel="stylesheet" href="css/styles.css">',
                            '<link rel="stylesheet" href="css/styles.css">\n'
                            f'<script>document.addEventListener("DOMContentLoaded",function(){{document.body.classList.add({json.dumps(body_class)})}});</script>')
    os.makedirs(out_dir, exist_ok=True)
    open(os.path.join(out_dir, 'index.html'), 'w', encoding='utf-8').write(html)

    files = {}
    for src in re.findall(r'(?:src|href)="((?:css|js)/[^"]+)"', html):
        files[src] = os.path.join(ROOT, src)
    json.dump(files, sys.stdout, indent=1)


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'dist-artifact'))
