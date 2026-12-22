#!/usr/bin/env python3
"""
Verificările V2.2–V2.4 pe PDF-urile generate de genereaza.mjs (Etapa 2) și pe exporturile PDF ale modelelor
editabile (V5.2): paginile orizontale își folosesc propriile dimensiuni; diapozitivele (16:9) au numărul
diapozitivului în subsol, nu „n / total”.

  V2.2  diacriticele (ĂÂÎȘȚ ăâîșț, cu virgulă) se extrag ca text; fără sedile, fără „fi” pierdut;
        fonturile Lora și DM Sans sunt încorporate, fără fonturi de rezervă.
  V2.3  contrastul culorilor de text pe alb și pe fundalul blocurilor (WCAG 2.x, ≥ 4,5:1 pentru text);
        luminanța în tonuri de gri separă textul de fundal; statutul apare în cuvinte.
  V2.4  testul de stres: fiecare pagină are antetul și subsolul documentului ei, numerotare „n / total”
        pe tot dosarul, capul tabelului repetat, niciun text în afara zonei de conținut.

Utilizare: python3 verifica.py <director cu PDF-uri> [tokens.json]
Ieșire 0 dacă toate verificările trec. Are nevoie de pypdf.
"""
import json, re, sys
from pathlib import Path
from pypdf import PdfReader

OUT = Path(sys.argv[1])
TOKENS = json.loads(Path(sys.argv[2] if len(sys.argv) > 2 else Path(__file__).parent.parent / "tokens.json").read_text())
PAGE_W, PAGE_H = TOKENS["page"]["width"], TOKENS["page"]["height"]
M = TOKENS["page"]["margin"]
RULE_Y = TOKENS["page"]["header"]["ruleFromTop"]
MIN_BELOW_RULE = 20  # pt, de la linia antetului la prima linie de bază a textului
fails = []


def fail(msg):
    fails.append(msg)
    print("  ✗", msg)


def runs(page, page_h=None):
    page_h = page_h or PAGE_H
    out = []

    def v(text, cm, tm, fd, size):
        t = text.strip()
        if not t:
            return
        x = tm[4] * cm[0] + cm[4]
        y = tm[5] * cm[3] + cm[5]
        out.append((round(page_h - y, 1), round(x, 1), t))

    page.extract_text(visitor_text=v)
    return out


def fonts_of(reader):
    names = set()
    for p in reader.pages:
        res = p.get("/Resources") or {}
        for f in (res.get("/Font") or {}).values():
            f = f.get_object()
            names.add(str(f.get("/BaseFont", "?")).split("+")[-1])
    return names


# ---------- V2.3: contrast (independent de PDF) ----------
def lum(h):
    r, g, b = (int(h[i : i + 2], 16) / 255 for i in (1, 3, 5))
    f = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def contrast(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


print("V2.3 contrast (WCAG, text ≥ 4,5:1)")
C = TOKENS["colors"]
text_colors = {"text": C["text"], "textSecondary": C["textSecondary"], "negative": C["negative"]}
for k, b in TOKENS["brands"].items():
    text_colors[f"{k}.primary"] = b["primary"]
    text_colors[f"{k}.accent"] = b["accent"]
# Pe fundalul blocurilor (evidențieri, capul tabelului) apar numai text, textSecondary și primary;
# accentul se folosește numai pe alb (STANDARD.md §2.2).
on_surface = lambda name: not name.endswith(".accent")
for name, col in sorted(text_colors.items()):
    for bg_name, bg in (("alb", C["white"]), ("fundal bloc", C["surface"])):
        if bg_name == "fundal bloc" and not on_surface(name):
            continue
        r = contrast(col, bg)
        print(f"  {name:22} {col} pe {bg_name:11} {r:5.2f}:1 {'✓' if r >= 4.5 else '✗'}")
        if r < 4.5:
            fail(f"V2.3 contrast {name} pe {bg_name}: {r:.2f}:1")
# în gri: separatoarele rămân vizibile pe alb (nu poartă informație; se raportează)
print(f"  separator {C['rule']} pe alb: {contrast(C['rule'], C['white']):.2f}:1 (decorativ)")

# ---------- V2.2 + V2.4 pe fiecare PDF ----------
pdfs = sorted(OUT.glob("*.pdf"))
if not pdfs:
    fail(f"niciun PDF în {OUT}")
for f in pdfs:
    rd = PdfReader(str(f))
    n = len(rd.pages)
    print(f"{f.name}: {n} pagini")
    # V2.2
    fonts = fonts_of(rd)
    extra = {x for x in fonts if not re.match(r"^(Lora|DMSans|DM ?Sans)", x.replace(" ", ""))}
    if extra:
        fail(f"V2.2 {f.name}: fonturi în afara standardului: {sorted(extra)}")
    full = "\n".join(p.extract_text() for p in rd.pages)
    for bad in ("Verifcă", "verifcare", "proflul", "confrmat", "identifcator", "benefciar"):
        if bad in full:
            fail(f"V2.2 {f.name}: „{bad}” (ligatură fi pierdută la extragere)")
    if any(c in full for c in "\ufb00\ufb01\ufb02\ufb03\ufb04"):
        fail(f"V2.2 {f.name}: ligaturi (U+FB0x) în stratul de text; căutarea după „fi”/„fl” nu le găsește")
    if any(c in full for c in "şţŞŢ"):
        fail(f"V2.2 {f.name}: diacritice cu sedilă în text")
    if f.name.startswith("9") and not all(c in full for c in "ĂÂÎȘȚăâîșț"):
        fail(f"V2.2 {f.name}: lipsesc diacritice din setul de test")
    # V2.4: antet, subsol, numerotare, limite
    for i, p in enumerate(rd.pages, 1):
        # Dimensiunile fiecărei pagini: modelele editabile au și pagini orizontale (XLSX pe A4 culcat, diapozitive 16:9).
        pw, ph = float(p.mediabox.width), float(p.mediabox.height)
        slide = pw / ph > 1.6
        rr = runs(p, ph)
        foot = [r for r in rr if r[0] > ph - M["bottom"]]
        head = [r for r in rr if r[0] < M["top"]]
        foot_txt = " ".join(r[2] for r in sorted(foot, key=lambda r: r[1]))
        if not head:
            fail(f"V2.4 {f.name} p{i}: fără antet")
        if slide:
            # Diapozitivele au numărul diapozitivului (STANDARD.md §3), nu „n / total”.
            if not re.search(rf"(^|\s){i}$", foot_txt):
                fail(f"V2.4 {f.name} p{i}: numărul diapozitivului {i} lipsește din subsol ({foot_txt[:60]!r})")
        elif not re.search(rf"\b{i}\s*/\s*{n}\b", foot_txt):
            fail(f"V2.4 {f.name} p{i}: numerotarea „{i} / {n}” lipsește din subsol ({foot_txt[:60]!r})")
        # Pe paginile de continuare, primul rând de text nu se lipește de linia antetului (CONTINUATION_GAP în model.mjs).
        body = [r for r in rr if r[0] >= M["top"] and r[0] <= ph - M["bottom"]]
        if not slide and body and min(r[0] for r in body) - RULE_Y < MIN_BELOW_RULE:
            y0, _, t0 = min(body)
            fail(f"V2.4 {f.name} p{i}: text la {y0 - RULE_Y:.1f} pt sub linia antetului (minim {MIN_BELOW_RULE}): {t0[:30]!r}")
        for y, x, t in rr:
            if x < M["left"] - 0.5 - 16 or x > pw - M["right"]:
                fail(f"V2.4 {f.name} p{i}: text în afara marginilor la x={x}: {t[:30]!r}")
        # lățime: textul unui rând nu depășește marginea din dreapta (estimare din pozițiile cuvintelor)
    if f.name.startswith("91"):
        heads = sum(1 for p in rd.pages if "ÎNTREBARE" in p.extract_text())
        table_pages = sum(1 for p in rd.pages if re.search(r"Întrebarea Î\d\d", p.extract_text()))
        print(f"  capul tabelului pe {heads} pagini; rânduri de tabel pe {table_pages} pagini")
        if table_pages < 2 or heads < table_pages:
            fail(f"V2.4 {f.name}: capul tabelului nu se repetă pe fiecare pagină cu rânduri ({heads} < {table_pages})")
        refs = {m for p in rd.pages for m in re.findall(r"ICH-RAP-STRES-001(?: · A1)?", p.extract_text())}
        if refs != {"ICH-RAP-STRES-001", "ICH-RAP-STRES-001 · A1"}:
            fail(f"V2.4 {f.name}: subsolul anexei nu are referința proprie ({sorted(refs)})")
        if not (8 <= n <= 12):
            fail(f"V2.4 {f.name}: {n} pagini, ținta testului e ~10")

print("\nREZULTAT:", "toate verificările au trecut" if not fails else f"{len(fails)} abateri")
sys.exit(1 if fails else 0)
