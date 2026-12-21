// Santa's Late Delivery Excuse — make.fun one-line entry.
// Writes the chosen excuse to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I'm late, but your smart lock kept demanding a two-factor code and my only backup is a candy cane.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function validate(line: string): void {
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const count = [...line].length;
  if (count < MIN_CHARS || count > MAX_CHARS) {
    throw new Error(`entry is ${count} characters, gate is ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  console.log(`${LINE} (${[...LINE].length} chars -> ${target})`);
}

main();
