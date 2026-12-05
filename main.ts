import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 180;

const ENTRY: string =
  "Five bars in the hallway, dial-up in the bedroom. You bill me for 300 Mbps, deliver 3 at my desk, and reboot more often than I sleep. Liar with antennas.";

function validate(text: string): void {
  const chars = [...text].length; // count code points, not UTF-16 units
  if (chars > MAX_CHARS) {
    throw new Error(`Entry too long: ${chars} characters (max ${MAX_CHARS})`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must not contain a newline");
  }
}

validate(ENTRY);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to ${outFile}`);
