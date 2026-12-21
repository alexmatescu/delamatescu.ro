import { describe, expect, it } from "vitest";
import {
  loadAvlDocuments,
  parseFrontmatter,
  syncManifests,
} from "./avl-documents.mjs";
import { avlMeta, dataRo, statutVersiune } from "../../src/data/avl-documents";

describe("metadatele documentelor AVL (STANDARD.md §5–§6)", () => {
  it("manifestele sunt la zi cu frontmatter-ul", () => {
    expect(syncManifests({ check: true })).toEqual([]);
  });

  it("fiecare document are versiune și statut", () => {
    const docs = loadAvlDocuments();
    expect(docs.length).toBeGreaterThanOrEqual(17);
    for (const d of docs) {
      expect(d.version).toMatch(/^\d+\.\d+\.\d+$/);
      expect(d.status).toBeTruthy();
    }
  });

  it("paginile primesc valorile din frontmatter", () => {
    const d = loadAvlDocuments().find((x) => x.document_id === "AVL-205");
    expect(avlMeta("AVL-205").version).toBe(d.version);
    expect(statutVersiune("AVL-205")).toBe(`${d.status}, v${d.version}`);
  });

  it("datele se afișează în română", () => {
    expect(dataRo("2026-10-02T16:29:00+03:00")).toBe("2 octombrie 2026");
    expect(dataRo("2026-07")).toBe("iulie 2026");
    expect(dataRo(null)).toBe("");
  });

  it("parserul refuză formele YAML neacceptate", () => {
    expect(() =>
      parseFrontmatter("---\na: 1\n  - b: {x}\n   ?? \n---\n", "t"),
    ).toThrow();
    expect(parseFrontmatter("fără frontmatter", "t")).toBeNull();
  });
});
