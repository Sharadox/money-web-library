Money for web applications, exact to the cent:

- **Amounts are whole minor units** (`Money`: `{ amount: 1050, currency: "EUR" }` is €10.50), so sums never drift the way decimal fractions do. Every operation computes exactly (BigInt inside) and rounds once, by a named rounding mode.
- **Rates are basis points:** 23% is 2300, a 10% discount is 1000.
- **Shares always add up:** splitting a total (a 50% deposit and 50% on delivery), sharing a discount over lines, or a payment over what is owed never loses or invents a cent.
- **Tax both ways:** prices that include VAT (what the client pays) or not; rounded per line, as Portuguese invoices do, or once per rate.
- **Discounts** on a line or the whole, as a percentage or an amount, never below zero.
- **Formatting and reading per locale:** "1234,56 €" in Portugal, "€1,234.56" in Britain, and a `MoneyField` that sends whole minor units.

## Example

```ts
import { createMoney } from "@sharadox/money-web-library/money";
import { calculateTotals } from "@sharadox/money-web-library/total-calculate";
import { splitMoney } from "@sharadox/money-web-library/money-split";
import { formatMoney } from "@sharadox/money-web-library/money-format";

const euros = (amount: number) => createMoney(amount, "EUR");
const totals = calculateTotals({
  currency: "EUR",
  pricesIncludeTax: true, // staff type what the client pays
  discounts: [{ type: "percentage", basisPoints: 500 }], // 5% on the whole
  lines: [
    { quantity: 1, unitAmount: euros(85000), taxBasisPoints: 2300 },
    {
      quantity: 2,
      unitAmount: euros(4550),
      taxBasisPoints: 2300,
      discounts: [{ type: "percentage", basisPoints: 1000 }],
    },
  ],
});
totals.gross; // €885.30: lines €807.50 and €77.80
totals.tax; // €165.55, rounded per line
const [deposit, remaining] = splitMoney(totals.gross, [5000, 5000]); // €442.65 and €442.65
formatMoney(deposit, "pt-PT"); // "442,65 €"
```

## Configuration

Nothing to set up. Tax rates are the caller's: `PORTUGAL_VAT_RATES` lists Portugal's mainland rates (normal 23%, intermediate 13%, reduced 6%, exempt); pass any other `TaxRate` list (Madeira, the Azores, another country, a later change) from your own configuration. Every rounding function takes a `RoundingMode` (half up by default); `calculateTotals` takes `rounding` and `taxRounding`.
