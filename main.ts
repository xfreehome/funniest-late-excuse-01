// Funniest Late Excuse: One Sentence, Judged — writes one funny excuse to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — my smart home held me hostage and wouldn't unlock the front door until I apologized to the toaster.";

// Validate the entry: non-empty, at most 199 characters, single line, single sentence.
if (ENTRY.length === 0) {
  throw new Error("Entry must not be empty.");
}
if (ENTRY.length > 199) {
  throw new Error(`Entry is ${ENTRY.length} characters, over the 199 limit.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("Entry must be a single line.");
}

const OUT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${OUT}/entry.txt (${ENTRY.length} characters).`);
