#!/usr/bin/env node
// mkt-evidence-package / scripts/ocr_local.mjs
//
// STEP 8b (opțional) — OCR LOCAL. Transcrie textul fiecărei capturi sigilate cu
// un model OCR local (Ollama, implicit `glm-ocr:q8_0`), ca Claude să citească la
// STEP 9 text în loc de imagini și să deschidă imaginea doar la nepotriviri.
// Transcrierea e un ajutor de lucru, NU o dovadă: nu intră în pachet, nu
// înlocuiește verificarea vizuală a valorilor verbatim din registru.
//
// Pentru fiecare captură: OCR pe captura întreagă + OCR separat pe panoul din
// dreapta (tăietură de la `--panel-from`, implicit 58% din lățime), pentru că
// modelul sare peste coloana de surse (testul pe PILOT-5, 2026-12-12).
//
// Rulări lungi:
//  - pornește `caffeinate -i -m -s -w <pid>` (fără sleep cât rulează scriptul;
//    `-s` are efect doar pe alimentare; închiderea capacului oprește oricum);
//  - pe baterie: avertizează și se oprește curat sub `--min-battery` (implicit 25%);
//  - reluabil: o captură cu .txt existent pentru același SHA-256 și același
//    model se sare; o eroare pe o captură se loghează și rularea continuă.
//
// Usage:
//   node ocr_local.mjs <config.yaml> [--only E002,E005] [--limit N]
//        [--model glm-ocr:q8_0] [--panel-from 0.58] [--no-panel]
//        [--out <dir>] [--min-battery 25]
//
// Output: <workDir>/ocr/<Evidence ID>.txt + <workDir>/ocr/ocr-summary.json;
// o intrare în processing-log.jsonl. Cod de ieșire: 0 ok, 1 erori pe capturi,
// 2 precondiții (Ollama/model/manifest), 3 oprit pentru baterie.

import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { run, sha256File, pathExists, readJson, writeJson, appendLog } from "./lib/common.mjs";
import { loadConfig, instancePaths, sealedFolderPath } from "./lib/mkt.mjs";

const OLLAMA = process.env.OLLAMA_HOST?.replace(/\/$/, "") || "http://localhost:11434";

function parseArgs(argv) {
  const a = { config: null, only: null, limit: Infinity, model: "glm-ocr:q8_0", panelFrom: 0.58, panel: true, out: null, minBattery: 25 };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const v = () => argv[++i];
    if (k === "--only") a.only = new Set(v().split(",").map((s) => s.trim().toUpperCase()));
    else if (k === "--limit") a.limit = Number(v());
    else if (k === "--model") a.model = v();
    else if (k === "--panel-from") a.panelFrom = Number(v());
    else if (k === "--no-panel") a.panel = false;
    else if (k === "--out") a.out = path.resolve(v());
    else if (k === "--min-battery") a.minBattery = Number(v());
    else if (!a.config) a.config = k;
    else throw new Error(`argument necunoscut: ${k}`);
  }
  if (!a.config) throw new Error("lipsește config-ul: node ocr_local.mjs <config.yaml>");
  return a;
}

async function battery() {
  const { stdout } = await run("pmset", ["-g", "batt"]);
  const onAC = /AC Power/.test(stdout);
  const m = stdout.match(/(\d+)%/);
  return { onAC, percent: m ? Number(m[1]) : null };
}

async function ollamaModels() {
  const r = await fetch(`${OLLAMA}/api/tags`);
  if (!r.ok) throw new Error(`Ollama /api/tags ${r.status}`);
  return (await r.json()).models.map((m) => m.name);
}

async function ocrImage(model, file) {
  const img = (await fs.readFile(file)).toString("base64");
  let lastErr;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetch(`${OLLAMA}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          prompt: "Text Recognition:",
          images: [img],
          stream: false,
          keep_alive: "5m",
          options: { num_ctx: 8192, temperature: 0 },
        }),
        signal: AbortSignal.timeout(600_000),
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}: ${(await r.text()).slice(0, 200)}`);
      return (await r.json()).response ?? "";
    } catch (e) {
      lastErr = e;
      await new Promise((res) => setTimeout(res, 5000 * attempt));
    }
  }
  throw lastErr;
}

async function imageSize(file) {
  const { stdout } = await run("sips", ["-g", "pixelWidth", "-g", "pixelHeight", file]);
  return { w: Number(stdout.match(/pixelWidth: (\d+)/)[1]), h: Number(stdout.match(/pixelHeight: (\d+)/)[1]) };
}

// Erori OCR sistematice observate în test. Se corectează și se numără în antet;
// valorile verbatim din registru se verifică oricum pe imagine.
function normalize(text) {
  const counts = { cedilla: 0, Al_to_AI: 0 };
  let t = text.replace(/[şţŞŢ]/g, (c) => {
    counts.cedilla++;
    return { ş: "ș", ţ: "ț", Ş: "Ș", Ţ: "Ț" }[c];
  });
  t = t.replace(/(?<![\p{L}\d.])Al(?![\p{L}\d.])/gu, () => {
    counts.Al_to_AI++;
    return "AI";
  });
  return { text: t, counts };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const config = await loadConfig(args.config);
  const p = instancePaths(config);
  const srcDir = (await pathExists(p.extractedDir)) ? p.extractedDir : sealedFolderPath(config);
  const outDir = args.out ?? path.join(p.workDir, "ocr");
  await fs.mkdir(outDir, { recursive: true });

  if (!(await pathExists(p.manifestPath))) {
    console.error("Lipsește capture-manifest.json: OCR-ul rulează după SEAL (STEP 2).");
    process.exit(2);
  }
  let models;
  try {
    models = await ollamaModels();
  } catch (e) {
    console.error(`Ollama nu răspunde la ${OLLAMA} (${e.message}). Pornește-l: ollama serve`);
    process.exit(2);
  }
  if (!models.includes(args.model)) {
    console.error(`Modelul ${args.model} nu e instalat. ollama pull ${args.model}`);
    process.exit(2);
  }

  // Fără sleep cât rulează procesul ăsta.
  const caff = spawn("caffeinate", ["-i", "-m", "-s", "-w", String(process.pid)], { stdio: "ignore", detached: true });
  caff.unref();

  const manifest = await readJson(p.manifestPath);
  let files = manifest.files.filter((f) => f.evidence_id);
  if (args.only) files = files.filter((f) => args.only.has(f.evidence_id.split("-").pop()));
  files = files.slice(0, args.limit);

  const b0 = await battery();
  if (!b0.onAC) console.warn(`ATENȚIE: pe baterie (${b0.percent}%). Sleep-ul e blocat doar parțial; oprire la ${args.minBattery}%.`);
  console.log(`OCR local: ${files.length} capturi, model ${args.model}, panou ${args.panel ? `de la ${Math.round(args.panelFrom * 100)}%` : "dezactivat"}, ieșire ${outDir}`);

  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "mkt-ocr-"));
  const summary = { model: args.model, panel_from: args.panel ? args.panelFrom : null, started_at: new Date().toISOString(), done: 0, skipped: 0, failed: [], seconds: 0, normalized: { cedilla: 0, Al_to_AI: 0 }, stopped_for_battery: false };
  const t0 = Date.now();

  for (const [i, f] of files.entries()) {
    const short = f.evidence_id.split("-").pop();
    const outFile = path.join(outDir, `${f.evidence_id}.txt`);
    if (await pathExists(outFile)) {
      const head = (await fs.readFile(outFile, "utf8")).split("\n", 6).join("\n");
      if (head.includes(`sha256: ${f.sha256}`) && head.includes(`model: ${args.model}`)) {
        summary.skipped++;
        continue;
      }
    }
    if (i % 10 === 0) {
      const b = await battery();
      if (!b.onAC && b.percent !== null && b.percent < args.minBattery) {
        console.warn(`Oprit la ${short}: baterie ${b.percent}%. Conectează încărcătorul și rulează din nou (se reia de aici).`);
        summary.stopped_for_battery = true;
        break;
      }
    }
    const src = path.join(srcDir, f.original_relative_path);
    try {
      const sha = await sha256File(src);
      if (sha !== f.sha256) throw new Error(`SHA-256 diferit de manifest (${sha.slice(0, 12)}…)`);
      const ts = Date.now();
      let raw = `=== CAPTURĂ ÎNTREAGĂ ===\n${await ocrImage(args.model, src)}\n`;
      if (args.panel) {
        const { w, h } = await imageSize(src);
        const x = Math.round(w * args.panelFrom);
        const crop = path.join(tmp, `${short}-panel.webp`);
        const r = await run("cwebp", ["-quiet", "-q", "90", "-crop", String(x), "0", String(w - x), String(h), src, "-o", crop]);
        if (r.code !== 0) throw new Error(`cwebp crop: ${r.stderr}`);
        raw += `\n=== PANOU DREAPTA (de la ${Math.round(args.panelFrom * 100)}% din lățime) ===\n${await ocrImage(args.model, crop)}\n`;
        await fs.rm(crop, { force: true });
      }
      const { text, counts } = normalize(raw);
      summary.normalized.cedilla += counts.cedilla;
      summary.normalized.Al_to_AI += counts.Al_to_AI;
      const secs = Math.round((Date.now() - ts) / 100) / 10;
      const header = [
        `evidence_id: ${f.evidence_id}`,
        `path: ${f.original_relative_path}`,
        `sha256: ${f.sha256}`,
        `model: ${args.model}`,
        `generated_at: ${new Date().toISOString()} (${secs} s)`,
        `normalizat: ş/ţ→ș/ț ×${counts.cedilla}, „Al”→„AI” ×${counts.Al_to_AI}. Transcriere OCR automată, ajutor de lucru, nu dovadă; valorile verbatim se verifică pe imagine.`,
        "",
      ].join("\n");
      await fs.writeFile(outFile, header + text, "utf8");
      summary.done++;
      console.log(`[${i + 1}/${files.length}] ${short} ${f.mapped_surface} ${secs}s`);
    } catch (e) {
      summary.failed.push({ evidence_id: f.evidence_id, error: String(e.message ?? e) });
      console.error(`[${i + 1}/${files.length}] ${short} EROARE: ${e.message}`);
    }
  }

  await fs.rm(tmp, { recursive: true, force: true });
  summary.seconds = Math.round((Date.now() - t0) / 1000);
  summary.finished_at = new Date().toISOString();
  await writeJson(path.join(outDir, "ocr-summary.json"), summary);
  await appendLog(p.logPath, {
    operation: "ocr_local",
    input: srcDir,
    output: outDir,
    status: summary.failed.length ? "PARTIAL" : summary.stopped_for_battery ? "STOPPED_BATTERY" : "OK",
    warnings: summary.failed.map((x) => `${x.evidence_id}: ${x.error}`),
    model: args.model,
    done: summary.done,
    skipped: summary.skipped,
    seconds: summary.seconds,
  });
  console.log(`Gata: ${summary.done} transcrise, ${summary.skipped} sărite (existente), ${summary.failed.length} erori, ${summary.seconds}s.`);
  process.exit(summary.stopped_for_battery ? 3 : summary.failed.length ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(2);
});
