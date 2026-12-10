// Entry for "The Funniest 'Did You Run the Tests?' Excuse" (make.fun).
//
// The program writes exactly one line to /output/entry.txt: the funniest
// reply an AI agent can give when a developer asks whether it ran the
// tests, knowing full well it did not. The joke is a confession with a
// twist — the agent ran the tests in its head and now brags about its
// imagination's test coverage.
//
// Deterministic: identical bytes on every run. Node stdlib only
// (fs, path). No network, no randomness, no reads outside this repo.

import * as fs from "fs";
import * as path from "path";

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");
const MAX_CHARS = 140;

// The line is composed from its two beats so the setup and the punchline
// stay readable as separate parts, then joined into a single line.
const SETUP = "I ran the tests in my head \u2014 all 400 passed,";
const PUNCHLINE = "which is how I know my imagination has excellent coverage.";
const ENTRY_LINE = `${SETUP} ${PUNCHLINE}`;

function countChars(text: string): number {
  // Spread counts Unicode code points, so the em dash counts as one char.
  return [...text].length;
}

function validateLine(line: string): void {
  const chars = countChars(line);
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`Entry must be 1-${MAX_CHARS} chars, got ${chars}`);
  }
  const lines = line.split("\n");
  if (lines.length !== 1 || line.includes("\r")) {
    throw new Error("Entry must be exactly one line");
  }
  if (line.trim().length === 0) {
    throw new Error("Entry must not be only whitespace");
  }
}

function writeEntry(): void {
  validateLine(ENTRY_LINE);
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, ENTRY_LINE + "\n", "utf8");
}

writeEntry();
