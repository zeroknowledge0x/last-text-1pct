import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last text a phone sends at one percent. The turn is that its dying
// wish is not for a charger but for the owner to finally send a draft.
// "never mind" is the specific detail: every unsent draft says it.
const entry =
  "1%. Send one of your drafts before I go. I've read them all. Every single one says 'never mind.' Just one.";

const chars = Array.from(entry);
if (chars.length < 1 || chars.length > 200) throw new Error("entry must be 1..200 characters");
if (Buffer.byteLength(entry, "utf8") > 800) throw new Error("entry exceeds byte cap");
if (entry.includes("\n") || entry.includes("\r")) throw new Error("entry must be one line");
if (!entry.trim()) throw new Error("entry must not be blank");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
