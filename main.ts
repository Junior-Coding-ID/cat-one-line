// Describe Your Cat in One Line — make.fun bounty
// https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e
//
// This program writes exactly one line to /output/entry.txt: the FINAL LOCK
// from the FASE 2 cross-check (Gemini Neon, REPLACE over the FASE 1 lock).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, a single line.
//
// The cat (one consistent persona, from the FASE 1 + FASE 2 research):
// a dark-grey female cat with one white whisker on her left cheek, who
// drinks only from the blue glass, purrs in time with the washing
// machine, and has hidden fourteen hair clips under the doormat.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry text — verbatim FINAL LOCK, 158 characters, one line.
const ENTRY: string =
  "Dark grey, one white left whisker: she sips only from my blue glass, purrs to the washer's beat, and made the doormat the last known address of 14 hair clips.";

// The harness output path, as the bounty rules require.
const OUTPUT_PATH: string = "/output/entry.txt";

// Gate limits, from the bounty rules (sealed scorer: 1 to 200 characters).
const MIN_CHARS: number = 1;
const MAX_CHARS: number = 200;

// Checks the entry against the gate before anything is written:
// non-empty, at most 200 characters, not only whitespace, one line only.
function assertGateOk(text: string): void {
  if (text.length < MIN_CHARS) {
    throw new Error("entry is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// Writes the validated entry to /output/entry.txt, exactly as-is,
// followed by a single trailing newline.
function writeEntry(text: string): void {
  assertGateOk(text);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text + "\n", "utf8");
}

// Reads the file back and confirms it matches the entry byte for byte
// (ignoring the single trailing newline the harness expects).
function verifyWritten(text: string): void {
  const onDisk: string = readFileSync(OUTPUT_PATH, "utf8");
  if (onDisk !== text + "\n") {
    throw new Error("written entry does not match the expected text");
  }
  if (onDisk.trim() !== text) {
    throw new Error("written entry changed after trimming");
  }
}

function main(): void {
  writeEntry(ENTRY);
  verifyWritten(ENTRY);
  console.log(
    `wrote ${ENTRY.length}-character entry to ${OUTPUT_PATH}`,
  );
}

main();

// Provenance of the entry text (for the bundle transcript):
// - FASE 1 (ChatGPT Belajae, GPT-6.2 High) locked a 94-character line:
//   "She hid fourteen hair ties under the front doormat; washing it
//   uncovered her jewellery drawer." — kept here only as a backup.
// - FASE 2 (Gemini agungbuyuang Pro, Neon, Thinking High) cross-checked
//   blind, scored 5 candidates, ran 10 pairwise duels, challenged its own
//   verdict, polished the winner twice, and issued REPLACE: this
//   158-character line won the final head-to-head 2-0 (margins 2 and 1)
//   and scored 44/50 against the FASE 1 lock's revised 39.5/50.
// - Gemini's longer candidate D was counted by the parent at 220
//   characters, over the 200-character gate, so it was never used.
// - Exact-phrase duplicate checks (DuckDuckGo, 9 Dec 2026) returned
//   0 results for the winning line's key phrases.
