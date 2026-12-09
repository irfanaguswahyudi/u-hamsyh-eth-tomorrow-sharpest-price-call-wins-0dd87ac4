# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/irfanaguswahyudi/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/irfanaguswahyudi/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

One-sentence ETH call for the next trading day (10 Dec 2026): long on a soft US CPI print, invalidated below $1,381.

**Entry (90 chars, 1 sentence):**

> ETH rises tomorrow on 8:30 ET US headline CPI <0.0% m/m; a trade below $1,381 invalidates.

## Why this call

- **Direction:** long — "rallies" / "the long", one direction, no hedge.
- **Catalyst:** US CPI 8:30 ET printing below 0.0% m/m headline — one specific, falsifiable event with an exact time and threshold.
- **Invalidation:** one exact price, $1,381 — "a trade below" pins the trigger to a single traded price. It sits below the ~$1,433 base, so a trade below it genuinely proves the long wrong.
- **Support:** daily RSI 29 (oversold) backs the rebound thesis; the call itself stays tight at 90 characters (gate: 1–240).

## Run

```sh
node main.ts
# writes entry.txt to $MAKEFUN_OUTPUT_DIR, or /output/entry.txt by default
```

## Test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/eth-test-1 node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/eth-test-2 node main.ts
diff /tmp/eth-test-1/entry.txt /tmp/eth-test-2/entry.txt  # byte-identical
wc -m /tmp/eth-test-1/entry.txt  # 90
```

Requires Node 22. No dependencies, no network, deterministic.
