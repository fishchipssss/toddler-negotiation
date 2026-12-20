// Toddler's One-Line Negotiation — make.fun bounty entry.
// Writes one funny line a toddler says while negotiating bedtime,
// vegetables, or one more story to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: the toddler now opens with "Deal:" like a tiny lawyer,
// offers a single pea, demands bedtime be abolished entirely, and
// reveals — as a bargaining chip — that there is already a cookie
// hidden in their sock. The escalating absurdity of the terms is
// the joke, and it lands in one read.
const entry =
  "Deal: I eat one pea, you forget bedtime exists, and nobody mentions the cookie in my sock.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
