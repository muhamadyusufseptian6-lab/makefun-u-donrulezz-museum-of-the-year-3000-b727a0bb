// TDD-lite checks for the Museum of the Year 3000 entry (one per kit requirement).
// Run: node test.mjs  (from this directory; it runs main.ts into a temp dir)
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = new URL(".", import.meta.url).pathname;

function runMain(outDir) {
  execFileSync("node", [join(dir, "main.ts")], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: outDir },
    stdio: "pipe",
  });
  return readFileSync(join(outDir, "entry.txt"), "utf8");
}

let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures++;
}

// 1. Gate: 1–200 characters, not only whitespace.
const out1 = mkdtempSync(join(tmpdir(), "museum-test-"));
const text = runMain(out1);
check("entry is 1–200 chars", text.length >= 1 && text.length <= 200, `${text.length} chars`);
check("entry is not only whitespace", text.trim().length > 0);
check("entry is a single line", !text.trim().includes("\n"));

// 2. Determinism: same input → same output.
const out2 = mkdtempSync(join(tmpdir(), "museum-test-"));
const text2 = runMain(out2);
check("deterministic output", text === text2);

// 3. Stdlib-only: main.ts imports nothing outside node: builtins.
const src = readFileSync(join(dir, "main.ts"), "utf8");
const imports = [...src.matchAll(/from\s+["']([^"']+)["']/g)].map((m) => m[1]);
const nonStd = imports.filter((i) => !i.startsWith("node:"));
check("stdlib-only imports", nonStd.length === 0, nonStd.join(", ") || "all node:");

// 4. Output is valid UTF-8 text (no BOM, no NUL).
check("no BOM/NUL bytes", !text.startsWith("\uFEFF") && !text.includes("\u0000"));

rmSync(out1, { recursive: true, force: true });
rmSync(out2, { recursive: true, force: true });

if (failures > 0) {
  console.error(`${failures} check(s) failed`);
  process.exit(1);
}
console.log("All checks passed.");
