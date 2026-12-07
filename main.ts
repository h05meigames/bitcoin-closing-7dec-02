// Bitcoin Closing Price on 7 December
// make.fun bounty: u-shino-bitcoin-closing-price-on-7-december-ce99d0a2
// Target: Binance BTC/USDT daily close on 7 December 2026.
//
// The call is fixed and deterministic: this program writes the same text on
// every run. No network, no clock, no randomness — the price below is the
// entry's own judgement, made at build time from the market as it stood on
// 7 Dec 2026 ~08:20 WIB (BTC spot ~$46,050, +6.6% in 24h; buyers reclaimed
// $45,000 after the $3.79B flush to the $42,055 low and pushed through
// $46,000; 48h range $41,334-$46,747).
//
// Fresh call: $46,240 — the $45,000 reclaim has now held, so $45,000 acts
// as support and the close settles just above $46,000 on cooling momentum.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin closes at $46,240 on 7 December. " +
  "After the $3.79B flush to the $42,055 low, buyers reclaimed $45,000 " +
  "and pushed through $46,000 on 6.6% 24-hour momentum, so $45,000 now " +
  "acts as support and the close holds just above $46,000.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 240) {
  throw new Error(`entry is ${chars} characters, outside the 1-240 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
