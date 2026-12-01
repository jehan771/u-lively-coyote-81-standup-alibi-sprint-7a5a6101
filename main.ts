// Standup Alibi Sprint — entry program.
//
// Writes one fixed, hand-crafted one-line excuse for missing the morning
// standup meeting to /output/entry.txt.
//
// Deterministic by design: the text is a constant. No randomness, no clock,
// no network, no environment input, no file reads — every run writes the
// exact same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence, one breath, payoff inside the sentence.
// Final candidate (DEV 24/25 — see BUILDER-REPORT.md for the iteration log).
// Winner of 6 local iteration rounds; beats its closest rival (C37, also
// 24/25) on the ranking tie-break: 109 chars vs 120.
const ENTRY =
  "My phone autocorrected 'joining standup' to 'joining a cult' and HR has had me in a meeting about it since 9.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 180;

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// Self-check gate, mirroring the sealed scorer in the kit:
// UTF-8 text, 1-180 characters, not only whitespace, a single sentence
// on a single line (the gate counts every character in the file).
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > MAX_CHARS) {
  fail(`entry is ${chars.length} characters, must be 1-${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  fail("entry must be a single line");
}
if (!ENTRY.endsWith(".")) {
  fail("entry must be a single sentence ending in a full stop");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
// No trailing newline: the gate counts every character, and the ranking
// tie-break favours the smaller text, so the file holds exactly the line.
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`wrote ${chars.length} chars to ${OUTPUT_PATH}`);
