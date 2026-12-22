import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { RESURSE } from "./resurse";

describe("resursele de pe /resurse", () => {
  it("fiecare PDF există în public/ și e identic cu hash-ul înregistrat", () => {
    for (const r of RESURSE) {
      const bytes = readFileSync(
        path.resolve(__dirname, "../../public", r.fisier.replace(/^\//, "")),
      );
      expect(bytes.length, r.id).toBe(r.octeti);
      expect(createHash("sha256").update(bytes).digest("hex"), r.id).toBe(
        r.sha256,
      );
    }
  });
});
