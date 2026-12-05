# ShopLedger

Node.js and Express billing, inventory, invoice, and customer ledger app.

## Run and verify

```sh
npm install
node --test
PORT=3000 npm start
```

To check a second copy at the same time, open another terminal and run:

```sh
PORT=3001 npm start
```

The app uses a local `data/db.json` file. Keep shop data private; it is intentionally excluded from this repository.

## Ticket fixes

1. **Invoice GST and total:** Reuse checkout pricing for HSN GST, capped coupon discounts, and totals.
2. **Order history and Khata:** Compare normalized calendar dates and add settlement amounts numerically.
3. **Sellable stock and cancellation:** Allow checkout to sell the last available unit and return cancelled order quantities to stock.

Each fix was handled test first: add a focused regression test, confirm the current behavior fails it, apply the scoped fix, then run `node --test`.

## Before and after

Screenshots use sample customer data. Each pair is displayed at a medium width for quick comparison.

### Ticket 1 · Invoice GST and total

| Before | After |
| --- | --- |
| <img src="docs/screenshots/ticket-1-invoice-before.png" alt="Invoice before the GST and coupon calculation fix" width="480"> | <img src="docs/screenshots/ticket-1-invoice-after.png" alt="Invoice after the GST and coupon calculation fix" width="480"> |

### Ticket 2 · Order history and Khata

| Before | After |
| --- | --- |
| <img src="docs/screenshots/ticket-2-history-before.png" alt="Order history before sorting fix" width="480"> | <img src="docs/screenshots/ticket-2-history-after.png" alt="Order history after sorting fix" width="480"> |

### Ticket 3 · Sellable stock and cancellation

| Before | After |
| --- | --- |
| <img src="docs/screenshots/ticket-3-stock-before.png" alt="Inventory dashboard before the sellable stock fix" width="480"> | <img src="docs/screenshots/ticket-3-stock-after.png" alt="Inventory dashboard after the sellable stock fix" width="480"> |

The Ticket 3 images show the stock dashboard state. The regression tests cover selling the final sellable unit and restoring stock when a pending order is cancelled.
