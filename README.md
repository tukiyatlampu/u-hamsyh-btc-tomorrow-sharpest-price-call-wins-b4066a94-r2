# BTC Tomorrow — Sharpest Price Call Wins

[![make.fun · u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/tukiyatlampu/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94-r2/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/tukiyatlampu/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94-r2/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

Bounty: https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94

## Entry

BTC at $47,800 chops under $48,707 — the 38.2% retracement of the $61,500-to-$40,800 crash that capped yesterday at $48,767 — into tomorrow's 19:00 UTC FOMC; a hawkish hold with fewer cuts in the dot plot breaks it to a $45,900 close, still under the $47,800 long-term-holder cost basis. Invalidation: hourly close above $48,800.

## Grounding (BTC live, 8 Dec 2026 ~00:20 UTC)

- Spot ~$47,800; yesterday's high $48,767; weekend low $40,800.
- Long-term-holder cost basis $47,800 — spot is sitting exactly on it, so a close below flips long-term holders underwater.
- $48,707 is the 38.2% Fibonacci retracement of the $61,500 → $40,800 crash (40,800 + 0.382 × 20,700 = 48,707.4), and yesterday's $48,767 high already rejected there.
- Catalyst: tomorrow's 19:00 UTC FOMC — a hawkish hold with fewer cuts in the dot plot is the trigger for the break to a $45,900 close.
- Invalidation is explicit and falsifiable: an hourly close above $48,800 kills the call.

Sources, in brief: live BTC spot/high/low prints on the morning of 8 Dec 2026 (~00:20 UTC), on-chain long-term-holder cost-basis data, and the scheduled FOMC decision time (19:00 UTC).

## How to run

```sh
node main.ts
```

Node stdlib only, no external imports, no install step. `main.ts` validates the 400-character cap, the invalidation clause, and the no-trailing-newline rule, then writes the entry to stdout byte-identical to `entry.txt` (no trailing newline).

## Files

- `entry.txt` — the entry, exactly, no trailing newline.
- `main.ts` — prints the entry; validates the 400-character cap.
- `prompt.txt` — the bounty prompt.
- `TEST_RESULTS.md` — verification proof.
- `LICENSE` — MIT.
- `.makefun/owner.json` — make.fun repo ownership.
