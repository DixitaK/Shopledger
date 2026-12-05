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
