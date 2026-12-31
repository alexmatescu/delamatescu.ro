#!/usr/bin/env python3
"""Previzualizare locală a seriei „Infrastructurile puterii” (doar pentru lectură).

Generează câte un fișier HTML pentru fiecare episod, din draft.md, cu pandoc.
Imaginile sunt citite din dosarele episoadelor (fără copii). Nu publică nimic
și nu atinge site-ul.

Rulare: python3 docs/editorial/infrastructurile-puterii/previzualizare/genereaza.py
Apoi deschide previzualizare/index.html în browser.
"""
import html
import pathlib
import re
import subprocess

AICI = pathlib.Path(__file__).resolve().parent
SERIE = AICI.parent
EPISOADE = sorted(p for p in SERIE.glob("episod-0*") if (p / "draft.md").exists())

CSS = """
*{box-sizing:border-box}
main{overflow-wrap:break-word}
code{word-break:break-all}
pre{overflow-x:auto;white-space:pre-wrap}
body{margin:0;background:#f6f3eb;color:#253b35;font:18px/1.65 Georgia,'Times New Roman',serif}
main{max-width:760px;margin:0 auto;padding:32px 20px 80px}
header.meta{font:14px/1.5 Arial,sans-serif;color:#53625e;border-bottom:1px solid #d7dace;padding-bottom:12px;margin-bottom:24px}
header.meta a{color:#315d52}
h1{font:700 34px/1.2 Arial,sans-serif;margin:.2em 0}
.subtitle{font:20px/1.4 Arial,sans-serif;color:#53625e;margin:0 0 1em}
h2{font:700 26px/1.3 Arial,sans-serif;margin-top:2em}
h3{font:700 21px/1.3 Arial,sans-serif}
img[src$='.svg']{max-width:520px;margin-left:auto;margin-right:auto}
img{display:block;width:100%;height:auto;margin:1.4em 0 .4em;border-radius:6px}
figure{margin:0}figcaption,p>em:only-child{font-size:15px;color:#53625e}
table{border-collapse:collapse;font:15px/1.4 Arial,sans-serif;width:100%;display:block;overflow-x:auto}
th,td{border:1px solid #d7dace;padding:6px 8px;vertical-align:top}
blockquote{border-left:3px solid #94621b;margin-left:0;padding-left:16px;color:#3f4f4a}
nav.ep{font:15px Arial,sans-serif;display:flex;justify-content:space-between;margin-top:48px}
nav.ep a{color:#315d52}
.alt{font:13px Arial,sans-serif;color:#8a8a80}
section.legate{border-top:1px solid #d7dace;margin-top:48px;font:16px/1.5 Arial,sans-serif}
section.legate h2{font-size:20px}
"""


def frontmatter(text):
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return {}, text
    fm = {}
    for line in m.group(1).splitlines():
        k = re.match(r'^([a-z_]+):\s*"?(.*?)"?\s*$', line)
        if k and k.group(2):
            fm[k.group(1)] = k.group(2)
    return fm, text[m.end():]


SITE = "https://delamatescu.ro"


def articole_legate(text):
    """Lista related_articles din frontmatter: [(titlu, url), ...]."""
    m = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not m:
        return []
    bloc = re.search(r"^related_articles:\n((?:[ \t]+.*\n?)*)", m.group(1), re.M)
    if not bloc:
        return []
    return re.findall(r'title:\s*"(.*?)"\s*\n\s*url:\s*"(.*?)"', bloc.group(1))


def lista_legate(legate):
    if not legate:
        return '<p class="alt">Fără related_articles.</p>'
    return "<ul>" + "".join(f'<li><a href="{html.escape(u)}" target="_blank" rel="noopener">{html.escape(t)}</a>'
                            f'<br><span class="alt">{html.escape(u)}</span></li>' for t, u in legate) + "</ul>"


def pagina(titlu, corp):
    return (f'<!DOCTYPE html><html lang="ro"><head><meta charset="utf-8">'
            f'<meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{html.escape(titlu)}</title><style>{CSS}</style></head>'
            f'<body><main>{corp}</main></body></html>')


def main():
    intrari = []
    for i, ep in enumerate(EPISOADE):
        text = (ep / "draft.md").read_text(encoding="utf-8")
        fm, corp = frontmatter(text)
        legate = articole_legate(text)
        corp = corp.replace("](./imagini/", f"](../{ep.name}/imagini/")
        corp = re.sub(r"\]\((/(?:lab|blog)/[^)]*)\)", lambda m: f"]({SITE}{m.group(1)})", corp)
        rez = subprocess.run(["pandoc", "-f", "gfm", "-t", "html5", "--wrap=none"],
                             input=corp, capture_output=True, text=True, check=True).stdout
        nume = f"e{i+1}.html"
        prev = f'<a href="e{i}.html">← episodul anterior</a>' if i else '<a href="index.html">← cuprins</a>'
        urm = f'<a href="e{i+2}.html">episodul următor →</a>' if i + 1 < len(EPISOADE) else '<a href="index.html">cuprins →</a>'
        meta = (f'<header class="meta"><a href="index.html">Cuprins</a> · {html.escape(fm.get("subtitle", ""))} · '
                f'versiunea {html.escape(fm.get("version", "?"))} · status {html.escape(fm.get("status", "?"))} · '
                f'nepublicat · sursa: <code>{ep.name}/draft.md</code></header>')
        cap = f'<h1>{html.escape(fm.get("title", ep.name))}</h1>'
        rez = rez.replace(f'<a href="{SITE}', f'<a target="_blank" rel="noopener" href="{SITE}')
        sectiune = f'<section class="legate"><h2>Articole legate (related_articles)</h2>{lista_legate(legate)}</section>'
        (AICI / nume).write_text(pagina(fm.get("title", ep.name), meta + cap + rez + sectiune + f'<nav class="ep">{prev}{urm}</nav>'), encoding="utf-8")
        intrari.append((nume, fm.get("title", ep.name), fm.get("subtitle", ""), fm.get("version", "?"), legate))
    lista = "".join(f'<li><a href="{n}">{html.escape(t)}</a><br><span class="alt">{html.escape(s)} · v{html.escape(v)}</span>'
                    f'{lista_legate(lg)}</li>' for n, t, s, v, lg in intrari)
    corp = ('<h1>Infrastructurile puterii</h1><p class="subtitle">Previzualizare locală pentru lectură. '
            'Nu este pagina publicată și nu reproduce exact designul site-ului.</p>'
            f'<ol>{lista}</ol><p class="alt">Generat din draft.md cu pandoc. Imaginile sunt cele din dosarele imagini/ ale episoadelor.</p>')
    (AICI / "index.html").write_text(pagina("Infrastructurile puterii — previzualizare", corp), encoding="utf-8")
    print(f"{len(intrari)} episoade → {AICI / 'index.html'}")


if __name__ == "__main__":
    main()
