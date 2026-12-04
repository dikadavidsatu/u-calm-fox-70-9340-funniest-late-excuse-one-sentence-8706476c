// Funniest Late Excuse: One Sentence, Judged — make.fun entry
// u-calm-fox-70-9340-funniest-late-excuse-one-sentence-8706476c
//
// The program writes one line to /output/entry.txt: the funniest excuse
// it can invent for walking into a meeting late. The line is a fixed
// constant — fully deterministic, no randomness, no clock, no network,
// no input besides the output directory. It self-checks the competition
// gate (UTF-8 text, 1 to 199 characters, a single non-blank line) and
// fails loudly instead of shipping an invalid artifact.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a good deed (helping a goose cross the road) that flips
// into an absurd stalemate — the goose returns the favour, and the two
// of them are still negotiating. No stock reason in sight (no traffic,
// no alarm, no oversleeping); the joke lands in the twist at the end,
// in the voice of someone actually blurting it out to a meeting room.
const EXCUSE =
  "I stopped to help a goose cross the road, then the goose stopped to help me, and we have been negotiating ever since.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate limits, named so the rule is visible at the top of the file.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

// Gate check, kept separate from the write so the rule reads on its own:
// the line must be 1-199 characters, non-blank, and a single line.
function checkGate(line: string): number {
  const n = [...line].length;
  if (n < MIN_CHARS || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim() === "" || line.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  return n;
}

// The checked entry text: run the gate first, then hand back the exact
// string to write, so the write below can never drift from the check.
function entryText(): string {
  checkGate(EXCUSE);
  return EXCUSE;
}

const text = entryText();
const chars = [...text].length;

mkdirSync(outDir, { recursive: true });
// Write exactly the line and nothing else: no trailing newline, so the
// file's character count is the line's character count (117, gate is 1-199).
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
// Read back and confirm the file holds exactly the checked line.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== text) {
  throw new Error("entry.txt does not match the checked line");
}
console.log(`wrote ${chars}-character entry to ${join(outDir, "entry.txt")}`);
