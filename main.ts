// Your Session Has Expired: The One-Line Version That Hurts
// Node 22 program: validates the notice, then writes
// it to the grader's entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pain escalates in threes: log in again, re-enter
// the 2FA code sent to the phone already in your other
// hand, and retype everything you wrote since Tuesday.
const NOTICE =
  "Your session has expired: please log in again, re-enter the " +
  "2FA code we just sent to the phone in your other hand, and " +
  "retype everything you wrote since Tuesday.";

const LIMIT = 199;

function validate(text: string): void {
  if (!text.trim()) throw new Error("notice must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`notice is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("notice must be one line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(NOTICE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), NOTICE, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", NOTICE, "utf8");
  } catch {
    // Primary directory already holds the entry.
  }
}
console.log(NOTICE);
console.log(`entry.txt holds the notice (${NOTICE.length}/${LIMIT} chars)`);
