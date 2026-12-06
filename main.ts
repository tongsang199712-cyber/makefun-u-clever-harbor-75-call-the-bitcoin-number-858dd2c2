import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Call the Bitcoin number
// One definite Bitcoin price number for 00:00 UTC on 8 December 2026 plus one sentence of reason
// Note: the entry text below is the exact submission, written verbatim by this program to /output/entry.txt.
const LINE: string = "$44,250 at 00:00 UTC on 8 December 2026: steady spot-ETF inflows plus thin weekend liquidity carry BTC roughly 1% higher from $43,746 into the new week.";
const MAX_CHARS = 280;
const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
    throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("Entry must not be only white space");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf8" });
  const written: string = readFileSync(OUTPUT_PATH, { encoding: "utf8" });
  if (written !== LINE) {
    throw new Error("Verification failed: file content does not match entry");
  }
  console.log(`Entry: ${written}`);
  console.log(`Character count: ${written.length}`);
}

main();
