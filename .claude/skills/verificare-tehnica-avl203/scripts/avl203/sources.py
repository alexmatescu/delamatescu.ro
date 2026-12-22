"""Verificarea R-03 (STANDARD.md §5): versiunile implementate față de documentele sursă.

Instrumentul declară ce versiuni ale AVL-203 și AVL-204 implementează (`PROTOCOL_VERSION`,
`GRID_VERSION`). Versiunile curente ale documentelor se citesc din manifestul AVL, generat din
frontmatter. Dacă un document a avansat, o măsurătoare nouă (`plan freeze`, `capture`) nu
pornește până când instrumentul nu e adus la zi. Rulările existente rămân citibile: ele au
versiunile înghețate în plan (R-02).

Manifestul se caută, în ordine:
  1. variabila de mediu `AVL_MANIFEST` (cale locală sau URL https);
  2. `public/lab/metodologie/documente.json` dintr-un director părinte (repo-ul delamatescu.ro) sau copia
     sincronizată `src/generated/standard-documente/avl-documente.json` (repo-ul ichnometria.ro);
  3. https://delamatescu.ro/lab/metodologie/documente.json
"""

import json
import os
import urllib.request
from pathlib import Path

from . import GRID_VERSION, PROTOCOL_VERSION

MANIFEST_URL = "https://delamatescu.ro/lab/metodologie/documente.json"
MANIFEST_REL = [Path("public/lab/metodologie/documente.json"), Path("src/generated/standard-documente/avl-documente.json")]
IMPLEMENTED = {"AVL-203": PROTOCOL_VERSION, "AVL-204": GRID_VERSION}


class SourceVersionError(RuntimeError):
    """Documentul sursă a avansat față de versiunea implementată sau nu poate fi citit."""


def _load(src):
    if src.startswith("https://"):
        with urllib.request.urlopen(src, timeout=15) as r:  # noqa: S310 (URL fix, https)
            return json.load(r), src
    return json.loads(Path(src).read_text(encoding="utf-8")), src


def find_manifest():
    env = os.environ.get("AVL_MANIFEST")
    if env:
        return env
    for parent in Path(__file__).resolve().parents:
        for rel in MANIFEST_REL:
            if (parent / rel).is_file():
                return str(parent / rel)
    return MANIFEST_URL


def check_source_versions(src=None):
    """Întoarce versiunile citite din sursă; ridică SourceVersionError la orice diferență."""
    return {doc_id: d["version"] for doc_id, d in method_documents(src).items()}


def method_documents(src=None):
    """Intrările din manifest (titlu, versiune, statut, adresă) ale documentelor implementate, după verificarea R-03.

    Raportul pentru client le folosește în blocul de referințe metodologice (PLAN-STANDARD-DOCUMENTE.md E4.3):
    cu instrumentul la zi, versiunea curentă e și versiunea înghețată în rulare, deci statutul citit e al ei.
    """
    src = src or find_manifest()
    try:
        data, where = _load(src)
    except Exception as e:  # rețea, fișier lipsă, JSON invalid
        raise SourceVersionError(
            f"manifestul AVL nu poate fi citit ({src}): {e}. Setează AVL_MANIFEST la o copie locală."
        ) from e
    entries = {d["document_id"]: d for d in data.get("documents", [])}
    diffs = []
    for doc_id, impl in IMPLEMENTED.items():
        cur = entries.get(doc_id, {}).get("version")
        if cur is None:
            diffs.append(f"{doc_id} lipsește din manifest")
        elif cur != impl:
            diffs.append(f"{doc_id}: documentul e la {cur}, instrumentul implementează {impl}")
    if diffs:
        raise SourceVersionError(
            "instrumentul nu e la zi cu documentele sursă (" + "; ".join(diffs) + f"; sursa: {where}). "
            "Adu implementarea la zi înainte de o măsurătoare nouă."
        )
    return {doc_id: entries[doc_id] for doc_id in IMPLEMENTED}
