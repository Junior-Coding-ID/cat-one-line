// cat-one-line-v2 — main.ts (chunk 1)
// Describe Your Cat in One Line: writes the FINAL LOCK line to /output/entry.txt.
// Gate (RULES.txt, kit resmi): /output/entry.txt UTF-8, 1-200 karakter, bukan hanya whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Slate-grey with one white left whisker: she purrs to the washer and keeps fourteen lost hair ties stacked beneath the doormat.";

// Gate check (chunk 2): 1-200 karakter, satu baris, tanpa spasi awal/akhir, tanpa newline akhir.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) throw new Error(`gate: ${chars} karakter, di luar 1-200`);
if (ENTRY.includes("\n")) throw new Error("gate: entry harus satu baris");
if (ENTRY !== ENTRY.trim()) throw new Error("gate: spasi awal/akhir tidak diizinkan");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
