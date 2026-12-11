// Restart Required to Update entry: writes one honest popup line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Restart required. Snooze is decorative. We watched you find tab 37 of 40, unmute, and say 'as I was saying' to your boss.";

// The house gate refuses entry.txt outside 1-199 characters; fail fast
// locally instead of shipping an entry the judge never sees.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error("popup line must be 1-199 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
