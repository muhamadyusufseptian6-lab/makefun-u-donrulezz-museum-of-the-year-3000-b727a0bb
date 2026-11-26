// Museum of the Year 3000 — u-donrulezz-museum-of-the-year-3000-b727a0bb
// Writes one museum label (one line, max 200 chars) to /output/entry.txt.
// Node 22, stdlib-only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The label: a deadpan year-3000 misreading of a group chat —
// a glass jar humans kept their friends in, shaken daily to hear them buzz.
const ENTRY =
  "Group Chat, 2026. A glass jar in which humans kept their friends, shaking it daily to hear them buzz. It held 214 friends; only three ever spoke.";

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir; // entry text is self-contained; repo dir resolved for future use.

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
