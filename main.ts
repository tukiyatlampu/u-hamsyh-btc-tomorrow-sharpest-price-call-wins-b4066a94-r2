// BTC tomorrow — sharpest price call (final)
// Grounding, 8 Dec 2026 ~00:20 UTC: spot ~$47,800, yesterday's high
// $48,767, weekend low $40,800, long-term-holder cost basis $47,800.
// $48,707 is the 38.2% retracement of the $61,500 -> $40,800 crash:
// 40,800 + 0.382 * (61,500 - 40,800) = 48,707.4.
// Node stdlib only, no external imports; run with: node main.ts
// Output must be byte-identical to entry.txt, with no trailing newline.

const CAP = 400;

const entry: string =
  "BTC at $47,800 chops under $48,707 \u2014 the 38.2% retracement of the $61,500-to-$40,800 crash that capped yesterday at $48,767 \u2014 into tomorrow's 19:00 UTC FOMC; a hawkish hold with fewer cuts in the dot plot breaks it to a $45,900 close, still under the $47,800 long-term-holder cost basis. Invalidation: hourly close above $48,800.";

function validate(text: string): void {
  // Count Unicode code points, matching the 400-character bounty cap.
  const length = [...text].length;
  if (length === 0) {
    throw new Error("entry is empty");
  }
  if (length > CAP) {
    throw new Error(`entry is ${length} characters, over the ${CAP}-character cap`);
  }
  if (text.endsWith("\n") || text.endsWith("\r")) {
    throw new Error("entry must not end with a newline");
  }
  if (!text.includes("Invalidation:")) {
    throw new Error("entry must state an invalidation");
  }
}

validate(entry);
process.stdout.write(entry);
