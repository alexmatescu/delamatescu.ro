"""Raportul pentru client: rezumatul pe zone, fără anexa tehnică.

`client_report` traduce diagnosticul unei analize pentru entitatea evaluată: câte o întrebare pe
zonă, starea în cuvinte simple, recomandările cu prioritate și limitele verificării. Constatările,
ID-urile regulilor și dovezile rămân în `report.md`, care nu se trimite clientului. Textul folosește
aceleași stări ca grila și trece prin verificarea formulărilor excluse (AVL-204 §8).

Raportul e un document al cadrului comun (docs/standarde/documente, STANDARD.md): `build_model` îl
descrie în blocurile cadrului, `cadru/randeaza-html.mjs` (Node) îl randează cu antetul, subsolul
repetat și paginarea, iar Chrome headless îl tipărește. Marca (`brand`) e Ichnometria pentru client
și AI Visibility Lab pentru publicațiile laboratorului (D-03). Referințele metodologice vin din
manifestul AVL, după verificarea R-03 (`sources.method_documents`).
"""
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import urlsplit

from . import diagnose as dg
from . import sources
from .report import check_excluded
from .util import read_json, write_text_new

MONTHS = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie", "iulie", "august",
          "septembrie", "octombrie", "noiembrie", "decembrie"]
CATEGORIES = {"pagina_principala": "Pagina principală", "despre": "Despre", "contact_identitate": "Contact și identitate",
              "oferta_principala": "Serviciul principal", "referinta": "Pagină de referință",
              "publicatii_proiecte": "Proiecte și publicații", "profil_cv": "Profil profesional / CV"}
QUESTIONS = {"Z1": "Se deschide site-ul corect, la o singură adresă oficială?",
             "Z2": "Au voie motoarele de căutare și asistenții AI să citească site-ul?",
             "Z3": "Pot fi găsite paginile prin harta site-ului (sitemap)?",
             "Z4": "Se prezintă paginile corect motoarelor de căutare?",
             "Z5": "Sunt textele importante în pagina livrată de server?",
             "Z6": "Primesc crawlerele aceeași pagină ca un vizitator obișnuit?"}
LABELS = {dg.NONE: "Nicio problemă observată", dg.POSSIBLE: "Problemă posibilă", dg.CONFIRMED: "Problemă confirmată",
          dg.UNDETERMINED: "Nu a putut fi stabilit", "neevaluată": "Neevaluat"}
MEASUREMENT = {"T0": "măsurătoare de referință (T0)"}
CHROME_PATHS = ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
                "/Applications/Chromium.app/Contents/MacOS/Chromium"]


class ClientReportError(Exception):
    pass


def _date(utc):
    y, m, d = utc[:10].split("-")
    return f"{int(d)} {MONTHS[int(m) - 1]} {y}"


def _path(url):
    return urlsplit(url).path or "/"


def _pages(findings):
    return sorted({f["scope"]["url"] for f in findings if f["scope"].get("url")}, key=_path)


def _problem_text(zone_findings):
    bad = [f for f in zone_findings if f["state"] in (dg.CONFIRMED, dg.POSSIBLE)]
    und = [f for f in zone_findings if f["state"] == dg.UNDETERMINED]
    parts = []
    if bad:
        where = ", ".join(_path(u) for u in _pages(bad)) or "la nivelul întregului site"
        parts.append(f"Am găsit {len(bad)} situații care cer atenție ({where}). Ce se poate face e descris la recomandări.")
    if und:
        parts.append(f"{len(und)} verificări din această zonă nu au putut fi încheiate cu datele capturate.")
    return " ".join(parts)


def _answers(diag, obs, plan):
    """Câte un răspuns pe zonă; zonele fără probleme sunt descrise din observații."""
    by_zone = {}
    for f in diag["findings"]:
        by_zone.setdefault(f["zone"], []).append(f)
    n = len(plan["pages"])
    out = {}
    for z in QUESTIONS:
        st = diag["zones"][z]["state"]
        fs = by_zone.get(z, [])
        if st == "neevaluată":
            out[z] = f"Zona nu a fost evaluată: {diag['zones'][z].get('reason', 'lipsesc datele necesare')}."
        elif st != dg.NONE and not (z == "Z6" and all(f["rule_id"] in ("R-Z6-04", "R-Z6-05") for f in fs)):
            out[z] = _problem_text(fs)
        elif z == "Z1":
            redirects = sum(o["num_redirects"] for o in obs["TC-01"])
            out[z] = (f"Toate cele {n} pagini testate răspund normal" + (", direct, fără redirecționări" if redirects == 0 else "") + ". "
                      f"Variantele adresei (cu și fără www, http și https) duc la aceeași adresă oficială: {plan['origin']}.")
        elif z == "Z2":
            crawlers = list(dict.fromkeys(f["scope"]["crawler"] for f in fs if f["scope"].get("crawler")))
            policy = {r["crawler"]: r["policy"] for r in plan["access_policy"]}
            allowed = [c for c in crawlers if policy.get(c) == "PERMIS"]
            if len(allowed) == len(crawlers):
                out[z] = (f"Fișierul robots.txt permite accesul celor {len(crawlers)} crawlere de căutare și AI pentru care ai declarat "
                          f"acces permis ({', '.join(crawlers)}), pe toate paginile testate. Regulile corespund politicii declarate.")
            else:
                out[z] = (f"Pentru cele {len(crawlers)} crawlere de căutare și AI verificate ({', '.join(crawlers)}), regulile din robots.txt "
                          "corespund politicii de acces pe care ai declarat-o, pe toate paginile testate.")
        elif z == "Z3":
            sm = [s for s in obs["TC-04"]["sitemaps"] if s.get("final_status") == 200]
            where = f" și răspunde la {sm[0]['url']}" if sm else ""
            out[z] = f"Site-ul are o hartă a paginilor (sitemap) declarată în robots.txt{where}. Prin ea, motoarele de căutare pot afla ce pagini există."
        elif z == "Z4":
            ex = [o for o in obs["TC-05"] if o["status"] == "EXTRACTED"]
            have = [n for n, k in (("titlu", "title"), ("adresă canonică", "canonical"), ("limba declarată", "html_lang")) if all(o[k] for o in ex)]
            if have:
                listed = ", ".join(have[:-1]) + " și " + have[-1] if len(have) > 1 else have[0]
                text = f"Fiecare pagină testată are {listed}, fără directive care să o excludă din rezultatele căutării."
            else:
                text = "Paginile testate nu au directive care să le excludă din rezultatele căutării."
            blocks = [b for o in ex for b in o["json_ld"]]
            if blocks and all(b["json_syntax"] == "VALID" for b in blocks):
                text += " Datele structurate (JSON-LD) de pe pagini au sintaxă validă; ele descriu informația, dar nu garantează citarea."
            out[z] = text
        elif z == "Z5":
            texts = list(dict.fromkeys(k["text"] for p in plan["pages"] for k in p["key_texts"]))
            out[z] = (f"Textele-cheie declarate ({', '.join('„' + t + '”' for t in texts)}) apar direct în codul paginilor trimis de server. "
                      "Un crawler care nu rulează JavaScript le poate citi.")
        else:  # Z6
            uas = {a["ua_key"] for o in obs["TC-06"] for a in o["agents"]}
            text = (f"Am cerut fiecare pagină în numele a {len(uas)} crawlere de căutare, folosind identificatorul lor, și ca browser obișnuit. "
                    "Codul de răspuns, adresa finală și antetele sunt identice în toate cazurile.")
            if st == dg.UNDETERMINED:
                text += (" Conținutul nu l-am putut compara exact: o parte din codul paginii se schimbă la fiecare încărcare, chiar pentru "
                         "același vizitator. Rezultatul nu indică o problemă, dar nici nu o exclude.")
            out[z] = text
    return out


def _conclusion(diag):
    states = [diag["zones"][z]["state"] for z in QUESTIONS]
    bad = sum(1 for s in states if s in (dg.CONFIRMED, dg.POSSIBLE))
    und = [z for z in QUESTIONS if diag["zones"][z]["state"] in (dg.UNDETERMINED, "neevaluată")]
    if bad:
        text = f"Am găsit probleme în {bad} din cele 6 zone verificate. Recomandările de mai jos sunt ordonate după prioritate."
    else:
        text = ("În condițiile testate, nu am găsit blocaje tehnice de acces. Dacă site-ul are probleme de vizibilitate în căutare "
                "sau în răspunsurile AI, cauza nu apare în această verificare; ea trebuie căutată în celelalte etape ale auditului: "
                "identitatea entității, conținutul și sursele.")
    if und:
        text += f" {'O zonă nu a putut fi încheiată' if len(und) == 1 else f'{len(und)} zone nu au putut fi încheiate'} ({', '.join('zona ' + z[1] for z in und)})."
    return text


def _follow_ups(diag):
    """Verificările suplimentare (fără clasă de prioritate) sunt sarcina laboratorului, nu a clientului."""
    out = []
    for r in diag["recommendations"]:
        if r["priority"]:
            continue
        if r["rule_id"] == "R-Z6-04":
            out.append("La următoarea măsurătoare comparăm conținutul paginilor cu o metodă care ignoră partea de cod ce se schimbă "
                       "la fiecare încărcare. Nu ai nimic de făcut pentru asta.")
        else:
            out.append(f"{r['action']} Verificarea o facem noi, la o măsurătoare ulterioară.")
    return out


BRANDS = {
    # D-03 (PLAN-STANDARD-DOCUMENTE.md): Ichnometria e identitatea documentelor pentru client; AI Visibility Lab, a
    # publicațiilor laboratorului. Metoda e a laboratorului în ambele cazuri și se citează din manifest.
    "ichnometria": {"author": "Ichnometria", "header": "Verificare tehnică",
                    "made_by": "Realizat de Alex Matescu conform metodologiei AI Visibility Lab și oferit de Ichnometria.ro."},
    "avl": {"author": "AI Visibility Lab", "header": "Audit AI Visibility",
            "made_by": "Realizat de Alex Matescu, AI Visibility Lab · delamatescu.ro/lab/audit-ai-visibility. Metodologie: delamatescu.ro/lab/metodologie."},
}
CADRU_REL = ["docs/standarde/documente/cadru", "src/generated/standard-documente/cadru"]
RENDERER = "randeaza-html.mjs"


def find_cadru():
    """Cadrul comun de documente: în delamatescu.ro (sursa) sau în copia sincronizată din ichnometria.ro."""
    env = os.environ.get("AVL203_CADRU")
    if env:
        return env
    for parent in Path(__file__).resolve().parents:
        for rel in CADRU_REL:
            if (parent / rel / RENDERER).is_file():
                return str(parent / rel)
    raise ClientReportError("cadrul de documente nu a fost găsit (setează AVL203_CADRU la directorul cadru/)")


def _distribution(label, public_example):
    if label == "TEST":
        return "Intern"
    return "Public" if public_example else "Pentru client"


def _method_rows(cfg, diag, docs):
    """Versiunea folosită vine din rulare (R-02); titlul, statutul și adresa, din manifest (R-01)."""
    used = {"AVL-203": cfg["protocol"]["version"], "AVL-204": diag["grid"]["version"]}
    rows = []
    for doc_id, v in used.items():
        d = docs[doc_id]
        status = d["status"] if d["version"] == v else f"versiunea curentă e {d['version']}"
        rows.append([doc_id, d["title"], f"v{v}", status])
    return rows


ANON_ORIGIN = "https://exemplu.ro"
ANON_ENTITY = "Entitate exemplu"
# Nota exemplului public Ichnometria (E3.8), aprobată de Alex pe 2026-12-22 (D-12).
ANON_NOTE = ("Exemplu public anonimizat: numele entității, adresele paginilor și textele-cheie au fost înlocuite. "
             "Stările, recomandările și limitele sunt cele ale rulării reale. Rapoartele pentru clienți nu se publică.")


class Anonymizer:
    """Exemplul public al unui raport Ichnometria (PLAN-STANDARD-DOCUMENTE.md E3.8, V3.4).

    Înlocuiește în textele care vin din rulare numele entității, domeniul, adresele și căile paginilor și
    textele-cheie; apoi `leaks` caută orice identificator rămas. Referințele metodologice și textul mărcii
    nu trec prin anonimizare: ele nu vin din rulare.
    """

    def __init__(self, plan, cfg):
        host = urlsplit(plan["origin"]).netloc
        bare = host.removeprefix("www.")
        self.pairs = []
        pages = sorted(plan["pages"], key=lambda p: len(p["url"]), reverse=True)
        paths = {}
        n = 0
        for p in plan["pages"]:
            if _path(p["url"]) != "/" and _path(p["url"]) not in paths:
                n += 1
                paths[_path(p["url"])] = f"/pagina-{n}"
        for p in pages:
            self.pairs.append((p["url"], ANON_ORIGIN + paths.get(_path(p["url"]), "/")))
        for scheme in ("https://", "http://"):
            for h in (f"www.{bare}", bare):
                self.pairs.append((scheme + h, ANON_ORIGIN))
        self.pairs += [(f"www.{bare}", "exemplu.ro"), (bare, "exemplu.ro")]
        self.pairs += sorted(paths.items(), key=lambda kv: len(kv[0]), reverse=True)
        self.pairs.append((plan["entity"]["name"], ANON_ENTITY))
        texts = list(dict.fromkeys(k["text"] for p in plan["pages"] for k in p.get("key_texts", [])))
        self.pairs += [(t, f"text-cheie {i}") for i, t in enumerate(texts, 1)]
        label = bare.split(".")[0]
        self.secrets = [bare, label, plan["entity"]["name"], plan["entity"].get("entity_id", ""), cfg["run_id"],
                        plan.get("plan_id", ""), *paths, *texts]
        self.secrets = [x for x in self.secrets if x and len(x) >= 4 or (x and x.startswith("/"))]

    def text(self, t):
        for old, new in self.pairs:
            t = t.replace(old, new)
        return t

    def __call__(self, value):
        if isinstance(value, str):
            return self.text(value)
        if isinstance(value, list):
            return [self(v) for v in value]
        if isinstance(value, dict):
            return {k: (self(v) if k in ("text", "title", "value", "rows", "items", "label") else v) for k, v in value.items()}
        return value

    def leaks(self, value):
        blob = json.dumps(value, ensure_ascii=False).lower()
        found = []
        for x in self.secrets:
            needle = x.lower()
            if x.startswith("/"):  # o cale apare ca segment de adresă sau între paranteze, nu în cuvinte
                if any(needle + end in blob for end in (",", ")", " ", ".", "/", '"')):
                    found.append(x)
            elif needle in blob:
                found.append(x)
        return found


def build_model(run, analysis_dir, brand="ichnometria", public_example=False, reference=None, manifest=None):
    """Raportul ca document al cadrului comun (STANDARD.md §2; PLAN-STANDARD-DOCUMENTE.md E4.1–E4.4)."""
    if brand not in BRANDS:
        raise ClientReportError(f"marcă necunoscută „{brand}” (ichnometria sau avl)")
    obs = read_json(os.path.join(analysis_dir, "observations.json"))
    diag = read_json(os.path.join(analysis_dir, "diagnostic.json"))
    plan = read_json(os.path.join(run, "manifest", "plan.frozen.json"))
    cfg = read_json(os.path.join(run, "manifest", "config.json"))
    if obs["integrity"]["status"] == "INVALID":
        raise ClientReportError("integritatea rulării e INVALID; raportul pentru client nu se generează")
    label = cfg["measurement_point"]
    if brand == "ichnometria" and not public_example and label != "TEST" and not reference:
        raise ClientReportError("raportul Ichnometria pentru client cere referința documentului (--referinta), "
                                "de exemplu „ICH-C-2027-001 · T0” sau „Comanda 1a2b3c4d” (STANDARD.md §4.2)")
    try:  # R-03: instrumentul nu produce documentul dacă AVL-203 sau AVL-204 au avansat
        docs = sources.method_documents(manifest)
    except sources.SourceVersionError as e:
        raise ClientReportError(f"raportul nu se generează: {e}") from e
    B = BRANDS[brand]
    answers = _answers(diag, obs, plan)
    recs = [r for r in diag["recommendations"] if r["priority"]]
    follow = _follow_ups(diag)
    site = urlsplit(plan["origin"]).netloc
    tokens = read_json(os.path.join(find_cadru(), "..", "tokens.json"))

    blocks = []
    if obs["integrity"]["status"] != "VALID":
        blocks.append({"type": "callout", "title": "Integritate parțială",
                       "text": "Unele artefacte ale rulării nu au putut fi verificate."})
    blocks += [
        {"type": "meta", "items": [{"label": "Data măsurătorii", "value": _date(cfg["start_utc"])},
                                   {"label": "Punctul de măsurare", "value": MEASUREMENT.get(label, label)},
                                   {"label": "Pagini testate", "value": str(len(plan["pages"]))}]},
        {"type": "section", "text": "Ce am verificat"},
        {"type": "paragraph", "text": ["Această verificare răspunde la prima întrebare a auditului: ",
                                       {"text": "poate fi accesată informația de pe site?", "bold": True},
                                       " Am cerut paginile site-ului așa cum le cer motoarele de căutare și crawlerele asistenților AI "
                                       "și am verificat ce primesc: răspunsul serverului, regulile de acces, harta site-ului, "
                                       "descrierea paginilor și textul livrat."]},
        {"type": "callout", "title": "Pe scurt", "text": _conclusion(diag)},
        {"type": "section", "text": "Rezultatul pe zone"},
        {"type": "steps", "items": [{"title": QUESTIONS[z],
                                     "text": [{"text": LABELS[diag["zones"][z]["state"]], "bold": True}, ". ", answers[z]]}
                                    for z in QUESTIONS]},
        {"type": "section", "text": "Ce recomandăm"},
    ]
    if recs:
        blocks.append({"type": "steps", "items": [
            {"title": f"{r['priority']} · {r['element']}",
             "text": [{"text": LABELS[r["state"]], "bold": True}, f". {r['action']} Cum verificăm după intervenție: {r['follow_up']}."]}
            for r in recs]})
    else:
        blocks.append({"type": "paragraph", "text": "Din această verificare nu rezultă nicio intervenție tehnică necesară pe site."})
    if follow:
        blocks += [{"type": "section", "level": 2, "text": "Ce rămâne de verificat"},
                   {"type": "list", "items": [{"text": t} for t in follow]}]
    blocks += [
        {"type": "section", "text": "Paginile testate"},
        {"type": "table", "compact": True, "columns": [{"label": "Pagina", "width": "32%"}, {"label": "Adresa"}],
         "rows": [[CATEGORIES.get(p["category"], p["category"]), p["url"]] for p in plan["pages"]]},
        {"type": "paragraph", "tone": "small", "text": "Celelalte pagini ale site-ului, de exemplu articolele, nu au fost testate individual."},
        {"type": "section", "text": "Cum citești stările"},
        {"type": "table", "compact": True, "head": False, "columns": [{"label": "Starea", "width": "32%"}, {"label": "Ce înseamnă"}],
         "rows": [[LABELS[dg.NONE], "Condițiile testate nu au arătat nicio problemă. Nu e o certificare a site-ului."],
                  [LABELS[dg.POSSIBLE], "Un semnal care poate afecta accesul sau înțelegerea paginii și care merită verificat."],
                  [LABELS[dg.CONFIRMED], "O problemă vizibilă direct în datele capturate."],
                  [LABELS[dg.UNDETERMINED], "Datele capturate nu permit o concluzie, în niciun sens."]]},
        {"type": "section", "text": "Limitele verificării"},
        {"type": "list", "items": [{"text": t} for t in (
            "Verificarea arată dacă paginile pot fi accesate și citite. Nu arată dacă sunt indexate și nici dacă site-ul e menționat, "
            "citat sau recomandat în răspunsurile AI. Acestea se măsoară separat, în celelalte etape ale auditului.",
            "Cererile au fost trimise cu identificatorul fiecărui crawler, dar de pe infrastructura noastră, nu a furnizorilor. "
            "Un furnizor poate primi un răspuns diferit, de exemplu din cauza unui firewall.",
            "Am analizat codul trimis de server, nu pagina așa cum o afișează browserul după rularea JavaScript.",
            "Rezultatul descrie site-ul la data măsurătorii. O schimbare ulterioară se evaluează la o nouă măsurătoare.",
            "Instrumentul care aplică metoda e în curs de validare.")]},
    ]
    anon = Anonymizer(plan, cfg) if brand == "ichnometria" and public_example else None
    if anon:
        blocks = anon(blocks)
    blocks += [
        {"type": "section", "text": "Metoda"},
        {"type": "table", "compact": True,
         "columns": [{"label": "Document", "width": "13%"}, {"label": "Titlul"}, {"label": "Versiunea", "width": "13%"},
                     {"label": "Statutul", "width": "24%"}],
         "rows": _method_rows(cfg, diag, docs)},
        {"type": "paragraph", "tone": "small", "text": "Versiunea e cea folosită la măsurare. Documentele sunt publice: "
         + " · ".join(docs[d]["canonical"].removeprefix("https://") for d in ("AVL-203", "AVL-204")) + "."},
        {"type": "paragraph", "tone": "small", "text": f"{B['made_by']} " + (ANON_NOTE if anon else
         f"Identificatorul măsurătorii: {cfg['run_id']}. "
         + ("Exemplu public de livrabil: entitatea evaluată e site-ul propriu al laboratorului. Rapoartele pentru clienți nu se publică."
            if public_example else "Document destinat clientului; nu este publicat."))},
    ]
    title = "Verificarea tehnică a site-ului"
    eyebrow = (f"{plan['entity']['name']}   /   Rulare test, document intern, nu se trimite clientului"
               if label == "TEST" else plan["entity"]["name"])
    if anon:
        eyebrow, site = anon.text(eyebrow), "exemplu.ro"
        ref = "Exemplu anonimizat"
    else:
        ref = reference or cfg["run_id"]
    model = {"brand": brand, "headerLabel": B["header"], "eyebrow": eyebrow, "title": title,
             "lead": f"Site-ul {site}, verificat pentru accesul motoarelor de căutare și al asistenților AI.",
             "footer": {"domain": tokens["brands"][brand]["domain"], "reference": ref,
                        "distribution": _distribution(label, public_example)},
             "info": {"title": f"{ref} · {title} — {site}", "author": B["author"],
                      "subject": f"Verificarea tehnică AVL-203 a site-ului {site}"},
             "blocks": blocks}
    if anon:
        leaks = anon.leaks({k: v for k, v in model.items() if k != "blocks"} | {"blocks": blocks[:len(blocks) - 4]})
        if leaks:
            raise ClientReportError(f"exemplul anonimizat încă conține identificatori ai entității: {', '.join(leaks)}")
    check_excluded(json.dumps(model, ensure_ascii=False))
    return model


def build_html(run, analysis_dir, brand="ichnometria", public_example=False, reference=None, manifest=None):
    model = build_model(run, analysis_dir, brand, public_example, reference, manifest)
    node = os.environ.get("AVL203_NODE") or shutil.which("node")
    if not node:
        raise ClientReportError("Node.js nu a fost găsit (setează AVL203_NODE); cadrul de documente rulează în Node")
    with tempfile.TemporaryDirectory() as tmp:
        src, out = os.path.join(tmp, "dosar.json"), os.path.join(tmp, "raport.html")
        with open(src, "w", encoding="utf-8") as f:
            json.dump({"docs": [model]}, f, ensure_ascii=False)
        r = subprocess.run([node, os.path.join(find_cadru(), RENDERER), src, out], capture_output=True, text=True, timeout=60)
        if r.returncode != 0:
            raise ClientReportError(f"cadrul de documente a refuzat raportul: {r.stderr.strip()}")
        with open(out, encoding="utf-8") as f:
            return f.read()


def find_chrome():
    for c in [os.environ.get("AVL203_CHROME")] + CHROME_PATHS + [shutil.which(x) for x in ("google-chrome", "chromium", "chromium-browser")]:
        if c and os.path.exists(c):
            return c
    return None


def client_report(run, analysis_dir, pdf=True, public_example=False, brand=None, reference=None):
    brand = brand or ("avl" if public_example else "ichnometria")
    name = "client-report-exemplu-public" if public_example else "client-report"
    html_path = os.path.join(analysis_dir, name + ".html")
    pdf_path = os.path.join(analysis_dir, name + ".pdf")
    if pdf and os.path.exists(pdf_path):
        raise FileExistsError(pdf_path)
    write_text_new(html_path, build_html(run, analysis_dir, brand, public_example, reference))
    if not pdf:
        return html_path
    chrome = find_chrome()
    if not chrome:
        raise ClientReportError(f"Chrome nu a fost găsit (setează AVL203_CHROME); HTML-ul e în {html_path}")
    subprocess.run([chrome, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", f"--print-to-pdf={pdf_path}",
                    "file://" + os.path.abspath(html_path)], check=True, capture_output=True, timeout=120)
    return pdf_path
