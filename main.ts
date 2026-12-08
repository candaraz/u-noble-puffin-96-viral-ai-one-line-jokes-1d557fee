import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The helper turns the tables: the assistant files a complaint,
// and the human is the difficult one. Role reversal, one line.
const joke =
  "My AI assistant filed a complaint about me — apparently I'm the difficult one in this relationship.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");