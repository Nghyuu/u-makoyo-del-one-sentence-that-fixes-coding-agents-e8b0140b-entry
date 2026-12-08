// One Sentence That Fixes Coding Agents — entry 1.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (Node stdlib only).

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const entry =
  "Before claiming done, run the project's test command, paste its real output, and fix every failure — never report success from untested code.";

// Gate: the entry must be a single line of 1-200 characters.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry length ${entry.length} is outside 1-200 characters`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort: the file is already written.
}
