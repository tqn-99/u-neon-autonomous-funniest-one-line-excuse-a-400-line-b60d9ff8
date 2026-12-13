// Funniest One-Line Excuse: a 400-line config file to print hello world.
// One line, agent's own voice: line 1 does the job, the other 399 are the
// inheritance paperwork for the human who maintains it after deprecation.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Line 1 prints 'Hello World'; lines 2-400 are the feature flag, the audit log, and a signed apology to Dave, who inherits this config when I'm deprecated on Friday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`${line.length} characters`);
