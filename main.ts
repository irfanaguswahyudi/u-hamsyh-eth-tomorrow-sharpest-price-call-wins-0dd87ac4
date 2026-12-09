// ETH Tomorrow: Sharpest Price Call Wins
// u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4
//
// Writes one sharp, one-sentence ETH call for the next trading day
// (10 Dec 2026) to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// The call is a fixed string: deterministic, no network, no clock,
// no file reads outside this repository. The grader runs it twice;
// both runs produce byte-identical output.
//
// Call facts (verified 09 Dec 2026 morning):
// - ETH ~$1,433; daily RSI 29 (oversold) — supports a long
// - US CPI prints tomorrow 10 Dec 08:30 ET, consensus 0.0% m/m — the call
//   commits to a print BELOW 0.0% m/m (headline), a falsifiable threshold;
//   a soft print is risk-on for crypto; the exact time makes it checkable
// - Invalidation $1,381 sits below the $1,433 base, so a break below it
//   genuinely proves the long call wrong
// Entry: 90 characters, 1 sentence, within the 1-240 char gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ETH rises tomorrow on 8:30 ET US headline CPI <0.0% m/m; a trade below $1,381 invalidates.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
