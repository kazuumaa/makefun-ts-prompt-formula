// One-Shot TypeScript Prompt Formula
// Writes the reusable prompt formula to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The formula must be 1-1000 UTF-8 characters, not only whitespace (the sealed gate).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "ROLE: Senior TypeScript engineer. Ship [APP] for [USER] in ONE pass. No questions \u2014 decide, build, verify.",
  "NON-NEGOTIABLE: strict TS (noImplicitAny on); no `any`, `as unknown`, @ts-ignore, @ts-expect-error, or `!`; every function typed incl. returns; every failure handled via Result<T,E> or typed try/catch \u2014 never a silent catch; no TODOs, stubs, or fake data.",
  "STACK: [STACK]. FEATURES: [FEATURES]. Files <300 lines, one concern each; pure functions first; deps only from [DEPS].",
  "VERIFY IN ORDER: 1) `tsc --noEmit` clean. 2) `eslint` + `prettier --check` clean. 3) Unit tests for every branch + one end-to-end happy-path test, all green. 4) Run the app; exercise every feature once.",
  "PROOF: before saying 'shipped', paste exact commands + outputs for all four gates, list files changed, and claim 'zero known bugs' only if all passed. Any gate fails \u2192 fix, re-run ALL four, never ship a failing gate.",
  "VARIANTS: greenfield adds `--strict`; tiny tools may drop E2E.",
].join("\n");

function main(): void {
  const text = FORMULA;
  const chars = [...text].length;
  if (chars < 1 || chars > 1000) {
    throw new Error(`formula is ${chars} characters; gate requires 1-1000`);
  }
  if (text.trim().length === 0) {
    throw new Error("formula is only whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  // Self-verify: read the file back and confirm it holds exactly the
  // intended formula, byte for byte.
  const written = readFileSync(outPath, "utf8");
  if (written !== text) {
    throw new Error("entry.txt does not match the intended formula");
  }
  console.log(`wrote ${chars} characters to ${outPath}`);
}

main();
