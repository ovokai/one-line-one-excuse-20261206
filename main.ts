// One Line, One Excuse — make.fun entry.
// Writes a single funny sentence excusing a game studio's latest delay
// to entry.txt. Node standard library only; deterministic, no network,
// no clock, no randomness.

import { existsSync, mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "We delayed the game again because the final boss unionized — he's demanding shorter hours, better loot, and a therapist before anyone is allowed to fight him.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return fromEnv;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "out");
}

function main(): void {
  // The gate requires 1 to 200 characters of UTF-8 text.
  const chars = [...EXCUSE].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`excuse is ${chars} characters, outside the 1-200 gate`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("excuse is blank");
  }

  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EXCUSE + "\n", "utf8");
  chmodSync(outPath, 0o644);

  // Read back and confirm the file is exactly what we intended.
  const written = readFileSync(outPath, "utf8");
  if (written !== EXCUSE + "\n") {
    throw new Error("entry.txt read-back mismatch");
  }
}

main();
