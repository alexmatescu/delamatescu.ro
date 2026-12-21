#!/usr/bin/env node
/**
 * Generează manifestele documentelor AVL din frontmatter (STANDARD.md §6):
 *
 *   src/data/avl-documents.json           citit de paginile site-ului
 *   public/lab/metodologie/documente.json manifestul public, citit de
 *                                         Ichnometria și de instrumentul AVL-203
 *
 * Fișierele generate se comit, dar nu se editează de mână: o versiune, un
 * statut sau o dată se schimbă numai în frontmatter-ul documentului. Pluginul
 * din `vite.config.ts` rulează același cod la fiecare build și în dev.
 *
 * Utilizare:
 *   node scripts/build-avl-manifest.mjs           scrie manifestele, dacă diferă
 *   node scripts/build-avl-manifest.mjs --check   exit 1 dacă au rămas în urmă
 */
import { loadAvlDocuments, syncManifests } from "./lib/avl-documents.mjs";

const check = process.argv.includes("--check");
try {
  const docs = loadAvlDocuments();
  const inUrma = syncManifests({ check });
  if (check && inUrma.length) {
    console.error(
      `Manifestele AVL au rămas în urmă față de frontmatter: ${inUrma.join(", ")}.\n` +
        "Rulează: node scripts/build-avl-manifest.mjs",
    );
    process.exit(1);
  }
  console.log(
    `${docs.length} documente AVL; ${
      inUrma.length
        ? `${check ? "de actualizat" : "actualizate"}: ${inUrma.join(", ")}`
        : "manifestele sunt la zi"
    }.`,
  );
} catch (e) {
  console.error(`Eroare: ${e.message}`);
  process.exit(1);
}
