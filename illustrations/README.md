# Process Illustrations

A simple, professionally designed series explaining how the PAXG Vol Income Vault
works for a depositor. Drawn from the litepaper sections noted on each figure and
styled to match the document (editorial palette, warm + green accents).

## 5-step end-to-end journey (primary)

The depositor journey from end to end, merged into five sequential steps. Use the
slides as a carousel/deck, or the poster as a single one-pager.

| File | Step | Source |
|------|------|--------|
| `step-1-deposit.png` | 1 — Deposit your PAXG (queues; starts at next epoch) | §4.2, §4.7 |
| `step-2-premium.png` | 2 — The vault earns you a premium (covered call → auction → USDT upfront) | §4.2 |
| `step-3-mode.png` | 3 — Choose how you're paid (compounding vs. income) | §4.3 |
| `step-4-settle.png` | 4 — Settle, then roll into the next epoch (full PAXG exposure, capped upside) | §4.2, §4.5 |
| `step-5-withdraw.png` | 5 — Withdraw whenever you like (claimable after the current epoch) | §4.7 |
| `journey-5-steps.png` | All five steps in one combined poster | §4.2–4.7 |

## Topic illustrations

| File | Explains | Source |
|------|----------|--------|
| `1-how-it-works.png` | The biweekly income loop: deposit → covered call → maker auction → premium upfront → roll | §4.2 |
| `2-at-expiry.png` | The two expiry outcomes (below vs. above strike); capped upside, never a capital loss | §4.2 |
| `3-income-modes.png` | Compounding (default) vs. Income (optional) premium delivery | §4.3 |
| `4-user-journey.png` | The full flow end to end — one deposit, two modes, reconciled each epoch | §4.5 |

## Regenerating

Each PNG is rendered from the matching `.svg` source at 2× for crisp output:

```bash
node render.js
```

Requires a Chromium-capable Playwright install. Edit the `.svg` files to change
content or styling, then re-run `render.js`.
