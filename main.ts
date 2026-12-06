// Best One-Line Roast of AI Agents Wins — make.fun entry (program/v1).
// Writes a single-sentence roast of overhyped AI agents to
// /output/entry.txt. The joke flips the hype on its head: the agent
// that was sold as a replacement for your whole team turns out to
// need a team of its own — supervisors, a budget, and a human to
// clean up after it.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry itself: one sentence, 132 characters, no setup that needs
// a second line to pay off — the punch is the reversal in the middle.
const ENTRY =
  "The agent promised to replace your team; it now needs a team to supervise it, a budget to feed it, and a human to clean up after it.";

const MAX_CHARS = 160;

function codePointLength(text: string): number {
  return [...text].length;
}

// Gate mirror: UTF-8 text of 1-160 characters, not only whitespace,
// exactly one sentence — no line breaks, no second sentence hiding
// behind a period.
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const n = codePointLength(line);
  if (n < 1 || n > MAX_CHARS) {
    throw new Error(`entry is ${n} characters, must be 1-${MAX_CHARS}`);
  }
  const sentenceEnds = (line.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1 || !/[.!?]$/.test(line)) {
    throw new Error("entry must be exactly one sentence");
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${codePointLength(ENTRY)} characters to /output/entry.txt`);
