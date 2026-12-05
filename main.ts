import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original one-line joke: a single line that sets up and lands a joke.
const ENTRY_TEXT = "I told my smart fridge I'm on a diet and now it judges me in Kelvin.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
