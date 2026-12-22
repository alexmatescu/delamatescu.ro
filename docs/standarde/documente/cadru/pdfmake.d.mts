/** Tipurile cadrului pdfmake (pdfmake.mjs), pentru proiectele în TypeScript. */
import type { FrameDocument, Tokens } from "./model.mjs";

/** Harta fonturilor pentru pdfmake: familia → fișierele din tokens (în VFS sau pe disc). */
export function fontMap(tokens: Tokens): Record<string, { normal: string; bold: string; italics: string; bolditalics: string }>;

/** Definiția pdfmake a unui dosar: câte o secțiune pe document, paginare continuă. */
export function pdfDefinition(tokens: Tokens, docs: FrameDocument[], assets?: { monogram?: string }): Record<string, unknown>;
