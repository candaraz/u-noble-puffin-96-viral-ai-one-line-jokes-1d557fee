import { mkdirSync, writeFileSync } from "node:fs";

// Viral AI One-Line Jokes — v2 entry.
// One original one-line joke, written as plain text to entry.txt.
const ENTRY_TEXT =
  "I told my AI I was lonely and it booked me a meeting with myself.";

// The grader runs this program in a sandbox and reads $MAKEFUN_OUTPUT_DIR/entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY_TEXT, "utf8");
