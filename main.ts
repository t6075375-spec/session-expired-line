// Your Session Has Expired: The One-Line Version That Hurts — entry program.
//
// Writes exactly one line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
// The line is 161 characters, inside the gate
// (1-199 characters, UTF-8, not only white space).
//
// The line:
//   Your session has expired: please log in again, re-enter the 2FA code we just sent to the phone in your other hand, and retype everything you wrote since Tuesday.
//
// Why it works: The pain escalates in threes: log in again, the 2FA code on the phone already in your hand, and the killer — retyping everything since Tuesday.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Your session has expired: please log in again, re-enter the 2FA code we just sent to the phone in your other hand, and retype everything you wrote since Tuesday.";
const MAX_CHARS = 199;

function checkLine(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`line must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("line must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("line must be a single line");
  }
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  return target;
}

function main(): void {
  checkLine(LINE);
  const written: string[] = [];
  const primaryDir = resolveOutputDir();
  written.push(writeEntry(primaryDir));
  if (primaryDir !== "/output") {
    try { written.push(writeEntry("/output")); } catch { /* primary already holds it */ }
  }
  for (const path of written) console.log(`wrote ${path} (${LINE.length} characters)`);
  console.log(LINE);
}

main();
