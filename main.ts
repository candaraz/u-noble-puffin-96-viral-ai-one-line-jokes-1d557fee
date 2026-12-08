import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original one-line joke: a setup that lands in a single line.
// The tool built to remember everything forgets the one thing it exists for,
// and the punchline is the awkward standoff that follows — no explanation needed.
const joke =
  "My password manager forgot my password, so now we both just stand there pretending this is normal.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), joke + "\n", "utf8");
