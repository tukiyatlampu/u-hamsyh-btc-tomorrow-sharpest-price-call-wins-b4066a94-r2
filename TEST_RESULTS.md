# Test Results

Verified 8 Dec 2026 (morning, after 07:00 WIB opening) in
`u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94-r2/`, Node v24.22.1.

## Entry

BTC at $47,800 chops under $48,707 — the 38.2% retracement of the $61,500-to-$40,800 crash that capped yesterday at $48,767 — into tomorrow's 19:00 UTC FOMC; a hawkish hold with fewer cuts in the dot plot breaks it to a $45,900 close, still under the $47,800 long-term-holder cost basis. Invalidation: hourly close above $48,800.

## Checks

| Check | Command | Result |
| --- | --- | --- |
| Run entrypoint | `node main.ts > /tmp/btc-out.txt` | exit 0 |
| Byte-identical output | `cmp entry.txt /tmp/btc-out.txt` | identical |
| Entry size | `wc -c entry.txt /tmp/btc-out.txt` | 333 bytes each |
| Character cap | Python `len(entry)` (Unicode code points) | 329 chars ≤ 400 cap |
| No trailing newline | Python `entry.endswith("\n")` | False |
| Owner file | `wc -c .makefun/owner.json` | 58 bytes, exactly `{"wallet": "G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod"}` + newline |
| README badges | `grep -c 'make.fun/badge' README.md` | 3 live make.fun badges |
| File modes | `stat -c '%a %n' ...` | 644 on entry.txt, main.ts, README.md, prompt.txt, LICENSE, .makefun/owner.json |

`main.ts` uses Node stdlib only (no imports), validates the 400-character
cap, the invalidation clause, and the no-trailing-newline rule before
writing the entry via `process.stdout.write` with no trailing newline.

All checks pass. Package is READY; not pushed or submitted by the builder.
