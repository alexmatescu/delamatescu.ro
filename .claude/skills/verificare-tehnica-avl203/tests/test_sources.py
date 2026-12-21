"""R-03 (STANDARD.md §5): o măsurătoare nouă pornește numai cu instrumentul la zi cu documentele sursă."""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest

from helpers import SKILL_DIR

sys.path.insert(0, os.path.join(SKILL_DIR, "scripts"))
from avl203 import GRID_VERSION, PROTOCOL_VERSION, sources  # noqa: E402

CLI = [sys.executable, os.path.join(SKILL_DIR, "scripts", "avl203_cli.py")]


def manifest(tmp, protocol=PROTOCOL_VERSION, grid=GRID_VERSION):
    p = os.path.join(tmp, "documente.json")
    with open(p, "w", encoding="utf-8") as f:
        json.dump({"documents": [{"document_id": "AVL-203", "version": protocol},
                                 {"document_id": "AVL-204", "version": grid}]}, f)
    return p


class SourceVersionsTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        self.addCleanup(shutil.rmtree, self.tmp)

    def test_la_zi(self):
        self.assertEqual(sources.check_source_versions(manifest(self.tmp)),
                         {"AVL-203": PROTOCOL_VERSION, "AVL-204": GRID_VERSION})

    def test_document_avansat(self):
        with self.assertRaises(sources.SourceVersionError) as c:
            sources.check_source_versions(manifest(self.tmp, grid="99.0.0"))
        self.assertIn("AVL-204: documentul e la 99.0.0", str(c.exception))

    def test_manifest_lipsa(self):
        with self.assertRaises(sources.SourceVersionError):
            sources.check_source_versions(os.path.join(self.tmp, "nu-exista.json"))

    def test_manifestul_din_repo_e_la_zi(self):
        # În repo-ul delamatescu.ro manifestul public e generat din frontmatter.
        src = sources.find_manifest()
        if src.startswith("https://"):
            self.skipTest("în afara repo-ului delamatescu.ro")
        sources.check_source_versions(src)

    def test_captura_refuzata_cand_documentul_a_avansat(self):
        env = dict(os.environ, AVL_MANIFEST=manifest(self.tmp, protocol="99.0.0"))
        r = subprocess.run(CLI + ["capture", "--plan", os.path.join(self.tmp, "x.frozen.json")],
                           capture_output=True, text=True, env=env)
        self.assertEqual(r.returncode, 5)
        self.assertIn("Captura NU a pornit", r.stderr)
        r = subprocess.run(CLI + ["plan", "freeze", os.path.join(self.tmp, "x.json")],
                           capture_output=True, text=True, env=env)
        self.assertEqual(r.returncode, 5)
        self.assertIn("Planul NU a fost înghețat", r.stderr)


if __name__ == "__main__":
    unittest.main()
