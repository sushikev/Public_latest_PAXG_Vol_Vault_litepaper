# Process Illustrations

A simple, professionally designed series explaining how the PAXG Vol Income Vault
works for a depositor. Drawn from the litepaper sections noted on each figure and
styled to match the document (editorial palette, gold + green accents).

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
