// Late Again: The One-Line Excuse-Off
// Writes a single hand-written excuse for arriving late to /output/entry.txt.
// The text is fixed, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse itself: one sentence, kept well under the 140-character gate.
const EXCUSE =
  "I left early, but then my neighbour's dog looked at me like it needed a walk, and honestly, who says no to that face?";

// Where the grader expects the entry.
const TARGET = "/output/entry.txt";

// Guard the line against the competition gate before anything is written:
// it must be real text, a single line, and no longer than 140 characters.
function checkExcuse(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("excuse is empty or only whitespace");
  }
  if (text.length > 140) {
    throw new Error(`excuse is ${text.length} characters, over the 140 limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must fit on one line");
  }
}

checkExcuse(EXCUSE);

// Make sure the output folder exists, then write the line exactly as-is:
// no trailing newline, so the file holds precisely the one sentence.
mkdirSync(dirname(TARGET), { recursive: true });
writeFileSync(TARGET, EXCUSE, "utf8");

console.log(`Wrote ${EXCUSE.length} characters to ${TARGET}`);
