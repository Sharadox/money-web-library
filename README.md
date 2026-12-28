# @sharadox/money-web-library

Money for web applications, exact to the cent:

- **Amounts are whole minor units** (`Money`: `{ amount: 1050, currency: "EUR" }` is €10.50), so sums never drift the way decimal fractions do. Every operation computes exactly (BigInt inside) and rounds once, by a named rounding mode.
- **Rates are basis points:** 23% is 2300, a 10% discount is 1000.
- **Shares always add up:** splitting a total (a 50% deposit and 50% on delivery), sharing a discount over lines, or a payment over what is owed never loses or invents a cent.
- **Tax both ways:** prices that include VAT (what the client pays) or not; rounded per line, as Portuguese invoices do, or once per rate.
- **Discounts** on a line or the whole, as a percentage or an amount, never below zero.
- **Formatting and reading per locale:** "1234,56 €" in Portugal, "€1,234.56" in Britain, and a `MoneyField` that sends whole minor units.

## Install

```sh
pnpm add @sharadox/money-web-library
```

`MoneyField` needs React 19 and `@sharadox/interface-web-library`'s styles (it is a `TextField`); everything else is plain TypeScript for the server or the browser.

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

## API

Every import is `@sharadox/money-web-library/<path>`; types are in `<path>/type`.

| Import              | Export                                                                                                                                                                                                                                                                                        |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `money`             | `createMoney(amount, currency)` → `Money`; refuses fractions of a minor unit, unsafe integers and malformed codes; `Money` in `money/type`                                                                                                                                                    |
| `integer-divide`    | `divideInteger(numerator, denominator, rounding = "half-up")` on BigInts; `RoundingMode` in `integer-divide/type`: `half-up` (ties away from zero), `half-down`, `half-even`, `up`, `down`, `ceiling`, `floor`                                                                                |
| `decimal-read`      | `readDecimal(number \| string)` → `{ units, scale }`, exact                                                                                                                                                                                                                                   |
| `decimal-write`     | `writeDecimal(money)` → `"-12.34"`, exact, in the major unit                                                                                                                                                                                                                                  |
| `currency-digits`   | `currencyDigits(currency)`: 2 for EUR, 0 for JPY, 3 for BHD                                                                                                                                                                                                                                   |
| `currency-match`    | `matchCurrency(amounts)` → the shared code; throws `TypeError` on a mix                                                                                                                                                                                                                       |
| `basis-point-check` | `checkBasisPoints(basisPoints, maximum?)`: throws `RangeError` unless whole and from 0 to `maximum`                                                                                                                                                                                           |
| `money-add`         | `addMoney(first, ...rest)`                                                                                                                                                                                                                                                                    |
| `money-sum`         | `sumMoney(amounts, currency)`, zero for an empty list                                                                                                                                                                                                                                         |
| `money-subtract`    | `subtractMoney(from, amount)`                                                                                                                                                                                                                                                                 |
| `money-negate`      | `negateMoney(money)`                                                                                                                                                                                                                                                                          |
| `money-compare`     | `compareMoney(one, other)` → -1, 0 or 1                                                                                                                                                                                                                                                       |
| `money-multiply`    | `multiplyMoney(money, factor, rounding?)`: exact by any decimal quantity, rounded once                                                                                                                                                                                                        |
| `percentage-of`     | `percentageOf(money, basisPoints, rounding?)`                                                                                                                                                                                                                                                 |
| `money-allocate`    | `allocateMoney(total, weights)`: in proportion to whole weights, largest remainders get the leftover units (earliest first on a tie); adds up exactly, never a share of the other sign                                                                                                        |
| `money-split`       | `splitMoney(total, basisPoints)`: by percentages adding up to 100%                                                                                                                                                                                                                            |
| `tax-from-gross`    | `taxFromGross(gross, basisPoints, rounding?)`: the tax inside an amount that includes it                                                                                                                                                                                                      |
| `tax-from-net`      | `taxFromNet(net, basisPoints, rounding?)`: the tax on top of an amount                                                                                                                                                                                                                        |
| `vat-rate`          | `PORTUGAL_VAT_RATES`; `TaxRate` (`identifier`, `basisPoints`) in `vat-rate/type`                                                                                                                                                                                                              |
| `discount-apply`    | `applyDiscounts(amount, discounts, rounding?)` → `{ amount, discount, discounts }`: percentages of what is left in order, then fixed amounts, never below zero; `Discount` (`{ type: "percentage", basisPoints }` up to 10,000, or `{ type: "amount", amount }`) and `DiscountResult` in type |
| `total-calculate`   | `calculateTotals({ currency, lines, discounts?, pricesIncludeTax, taxRounding?: "line" \| "rate", rounding? })` → `Totals`: per line `amount`, `lineDiscount`, `wholeDiscount`, `net`, `tax`, `gross`; the same summed; `taxes` per rate, highest first                                       |
| `payment-allocate`  | `allocatePayment(payment, owed, { strategy?: "in-order" \| "proportional" })` → `{ allocations, unallocated }`: never more than a line owes, the rest left over                                                                                                                               |
| `money-format`      | `formatMoney(money, locale, options?)`: `Intl.NumberFormat` with the currency, exact                                                                                                                                                                                                          |
| `money-parse`       | `parseMoney(text, currency, locale)` → `Money` or `undefined`: the locale's decimal sign, groups of three (spaces, and dots where the decimal sign is a comma), with or without the currency                                                                                                  |
| `money-field`       | `<MoneyField label name currency locale defaultValue? onValueChange? invalidError error? hint? … />` ("use client"): the currency symbol as the field's suffix, neat on leaving, sends whole minor units in a hidden input                                                                    |

### How `calculateTotals` works

1. Each line's amount is quantity × unit amount, rounded once.
2. The line's own discounts: percentages of what is left, in order, then fixed amounts, never below zero.
3. The whole discounts apply to the sum of the lines, and are shared over them in proportion to their amounts (`allocateMoney`).
4. The tax is taken out of each line (`taxFromGross`) when prices include it, else added (`taxFromNet`). `taxRounding: "line"` (the default) rounds each line's tax; `"rate"` rounds once per rate and shares it over that rate's lines.
5. Every total is the sum of its lines: lines always add up, and net plus tax is always gross.

Example: three lines of €33.33 net at 23% are €7.67 of tax each, €23.01 in all, rounded per line; €23.00 rounded per rate.

## Develop

`pnpm verify` runs formatting, lint, type-check, tests with 100% coverage (property tests with fast-check for every function that shares money) and the build. Branches follow `<feature>.development` → `development` → `index`, and releases are `v<version>` tags on `index`.

## License

Licença de Código Aberto Sharadox (Sharadox Open Source License), versão 0.3.0. See [LICENSE.md](LICENSE.md): the [Portuguese text](source/license/portuguese.md) is the binding one, the [English translation](source/license/english.md) is for convenience.
