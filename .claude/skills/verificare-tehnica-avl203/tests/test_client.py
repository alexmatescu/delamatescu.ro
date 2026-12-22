"""Raportul pentru client pe cadrul comun (PLAN-STANDARD-DOCUMENTE.md E4.1–E4.4, V4.2)."""
import json
import os
import shutil
import sys
import tempfile
import unittest

from helpers import SKILL_DIR

sys.path.insert(0, os.path.join(SKILL_DIR, "scripts"))
from avl203 import GRID_VERSION, PROTOCOL_VERSION, client, sources  # noqa: E402
from avl203 import diagnose as dg  # noqa: E402

ZONES = ("Z1", "Z2", "Z3", "Z4", "Z5", "Z6")


def write(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False)


def fake_run(tmp, label="T0"):
    """O rulare minimă, cu toate zonele „neevaluate”: suficientă pentru forma raportului, fără captură."""
    run, an = os.path.join(tmp, "run"), os.path.join(tmp, "run", "derived", "analysis")
    write(os.path.join(run, "manifest", "plan.frozen.json"), {
        "origin": "https://exemplu.ro", "entity": {"name": "Atelier Exemplu"},
        "pages": [{"category": "pagina_principala", "url": "https://exemplu.ro/", "key_texts": []}]})
    write(os.path.join(run, "manifest", "config.json"), {
        "run_id": f"AVL203-exemplu-{label}-20261222T000000Z", "measurement_point": label,
        "start_utc": "2026-12-22T00:00:00Z", "protocol": {"id": "AVL-203", "version": PROTOCOL_VERSION}})
    write(os.path.join(an, "observations.json"), {"integrity": {"status": "VALID"}})
    write(os.path.join(an, "diagnostic.json"), {
        "grid": {"id": "AVL-204", "version": GRID_VERSION}, "findings": [], "recommendations": [],
        "zones": {z: {"state": "neevaluată", "reason": "date de test"} for z in ZONES}})
    return run, an


def manifest(tmp, protocol=PROTOCOL_VERSION):
    p = os.path.join(tmp, "documente.json")
    docs = [{"document_id": d, "version": v, "title": f"Titlul {d}", "status": "Draft pentru revizuire",
             "canonical": f"https://delamatescu.ro/lab/metodologie/{d.lower()}"}
            for d, v in (("AVL-203", protocol), ("AVL-204", GRID_VERSION))]
    write(p, {"documents": docs})
    return p


class ClientModelTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.addCleanup(shutil.rmtree, self.tmp)

    def test_ichnometria_cere_referinta(self):
        run, an = fake_run(self.tmp)
        with self.assertRaises(client.ClientReportError) as c:
            client.build_model(run, an, manifest=manifest(self.tmp))
        self.assertIn("--referinta", str(c.exception))

    def test_ichnometria_pentru_client(self):
        run, an = fake_run(self.tmp)
        m = client.build_model(run, an, reference="ICH-C-2027-001 · T0", manifest=manifest(self.tmp))
        self.assertEqual(m["brand"], "ichnometria")
        self.assertEqual(m["footer"], {"domain": "ichnometria.ro", "reference": "ICH-C-2027-001 · T0",
                                       "distribution": "Pentru client"})
        self.assertEqual(m["info"]["author"], "Ichnometria")
        method = next(b for b in m["blocks"] if b["type"] == "table" and b["columns"][0]["label"] == "Document")
        self.assertEqual(method["rows"], [["AVL-203", "Titlul AVL-203", f"v{PROTOCOL_VERSION}", "Draft pentru revizuire"],
                                          ["AVL-204", "Titlul AVL-204", f"v{GRID_VERSION}", "Draft pentru revizuire"]])

    def test_avl_pentru_publicatiile_laboratorului(self):
        run, an = fake_run(self.tmp)
        m = client.build_model(run, an, brand="avl", public_example=True, manifest=manifest(self.tmp))
        self.assertEqual(m["footer"]["domain"], "delamatescu.ro/lab")
        self.assertEqual(m["footer"]["distribution"], "Public")
        self.assertEqual(m["footer"]["reference"], "AVL203-exemplu-T0-20261222T000000Z")

    def test_rulare_test_e_interna(self):
        run, an = fake_run(self.tmp, label="TEST")
        m = client.build_model(run, an, manifest=manifest(self.tmp))
        self.assertEqual(m["footer"]["distribution"], "Intern")
        self.assertIn("Rulare test", m["eyebrow"])

    def test_document_sursa_avansat_opreste_raportul(self):
        # V4.2: cu AVL-203 simulat mai nou în manifest, raportul nu se generează și mesajul spune de ce.
        run, an = fake_run(self.tmp)
        with self.assertRaises(client.ClientReportError) as c:
            client.build_model(run, an, reference="ICH-C-2027-001 · T0", manifest=manifest(self.tmp, protocol="9.9.9"))
        self.assertIn("AVL-203: documentul e la 9.9.9", str(c.exception))

    def test_stari_in_cuvinte(self):
        run, an = fake_run(self.tmp)
        m = client.build_model(run, an, reference="R", manifest=manifest(self.tmp))
        legend = next(b for b in m["blocks"] if b["type"] == "table" and b.get("head") is False)
        self.assertEqual([r[0] for r in legend["rows"]],
                         [client.LABELS[s] for s in (dg.NONE, dg.POSSIBLE, dg.CONFIRMED, dg.UNDETERMINED)])

    def test_exemplu_public_ichnometria_anonimizat(self):
        # E3.8, V3.4: numele, domeniul, căile și identificatorul rulării nu ajung în exportul public.
        run, an = fake_run(self.tmp)
        plan_path = os.path.join(run, "manifest", "plan.frozen.json")
        with open(plan_path, encoding="utf-8") as f:
            plan = json.load(f)
        plan["pages"].append({"category": "despre", "url": "https://exemplu-secret.ro/despre-noi", "key_texts": [{"text": "Ion Popescu"}]})
        plan["origin"], plan["entity"] = "https://exemplu-secret.ro", {"name": "Atelier Secret", "entity_id": "atelier-secret"}
        plan["pages"][0]["url"] = "https://exemplu-secret.ro/"
        write(plan_path, plan)
        m = client.build_model(run, an, brand="ichnometria", public_example=True, manifest=manifest(self.tmp))
        blob = json.dumps(m, ensure_ascii=False)
        for secret in ("exemplu-secret", "Atelier Secret", "/despre-noi", "Ion Popescu", "AVL203-exemplu-T0"):
            self.assertNotIn(secret, blob)
        self.assertEqual(m["footer"]["reference"], "Exemplu anonimizat")
        self.assertEqual(m["footer"]["distribution"], "Public")
        self.assertIn("https://exemplu.ro/pagina-1", blob)
        self.assertIn(client.ANON_NOTE, blob)

    def test_scurgerea_opreste_exportul(self):
        run, an = fake_run(self.tmp)
        orig = client.Anonymizer.text
        self.addCleanup(setattr, client.Anonymizer, "text", orig)
        client.Anonymizer.text = lambda self, t: t  # anonimizare stricată: identificatorii rămân
        with self.assertRaises(client.ClientReportError) as c:
            client.build_model(run, an, brand="ichnometria", public_example=True, manifest=manifest(self.tmp))
        self.assertIn("identificatori", str(c.exception))

    def test_html_pe_cadru(self):
        run, an = fake_run(self.tmp)
        page = client.build_html(run, an, reference="ICH-C-2027-001 · T0", manifest=manifest(self.tmp))
        self.assertIn("@page d0", page)
        self.assertIn("ICH-C-2027-001 · T0", page)
        self.assertIn("data:font/ttf;base64,", page)


if __name__ == "__main__":
    unittest.main()
