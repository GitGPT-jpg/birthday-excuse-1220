import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest One-Line Excuse for Forgetting a Birthday
// One line, at most 200 characters, written to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The excuse is built in two beats: OPENER sets up the familiar
// "after this one thing" lie we tell a calendar reminder, and
// PUNCH (added below) reveals what that one thing metastasized into.

const MAX_CHARS = 200;

const OPENER =
  "I didn't forget — I saw the reminder, whispered 'after this one thing,' " +
  "and that one thing became ";

const PUNCH = "three weeks, a haircut, and a sourdough starter named Greg.";

const line = OPENER + PUNCH;

// Self-check: the entry must be a single non-empty line within the cap,
// with no stray leading/trailing whitespace to waste characters.
function validate(text: string): string[] {
  const problems: string[] = [];
  if (text.length === 0) problems.push("line is empty");
  if (text.length > MAX_CHARS)
    problems.push(`line is ${text.length} chars, cap is ${MAX_CHARS}`);
  if (/[\r\n]/.test(text)) problems.push("line contains a newline");
  if (text !== text.trim()) problems.push("line has leading/trailing whitespace");
  if (/\s{2,}/.test(text)) problems.push("line contains a double space");
  return problems;
}

function main(): void {
  const problems = validate(line);
  if (problems.length > 0) {
    console.error("invalid entry:", problems.join("; "));
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
  console.log(`wrote ${line.length}-char line to ${join(outDir, "entry.txt")}`);
}

main();
