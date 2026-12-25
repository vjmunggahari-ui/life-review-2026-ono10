// Funniest One-Line Review of Your Own Life in 2026
// Two stars, generously. The fitness journey did continue all year —
// it just changed destination, from the marathon to the fridge.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ January me bought running shoes for a marathon; December me wears them to reach the fridge faster — technically, the fitness journey continued.";

// Runtime gate: exactly one line, 1-200 chars, never whitespace-only.
if (line.length < 1 || line.length > 200) {
  throw new Error(`gate: line must be 1-200 chars, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("gate: line must not contain a newline");
}
if (line.trim().length === 0) {
  throw new Error("gate: line must not be whitespace-only");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");

// Read-back self-check: what the judge reads is exactly the line above.
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== line) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}
console.log(`wrote ${written.length} chars to ${outDir}/entry.txt`);
