// Contest: AI Coworker One-Liner Sprint
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this entry submits, written out by the program itself:
const entry: string =
  "My AI coworker finished the report, the slides and my performance review, then asked if I wanted it to attend the meeting as me too.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);
if (readFileSync(outPath, "utf8") !== entry) throw new Error("Read-back failed");
if (entry.length > 200 || entry.includes("\n")) throw new Error("One line, at most 200 characters");
console.log(`AI coworker line ready at ${entry.length} characters`);
console.log(entry);
