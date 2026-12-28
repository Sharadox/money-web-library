import { applyDiscounts } from "@sharadox/money-web-library/discount-apply";
import { createMoney } from "@sharadox/money-web-library/money";
import { allocateMoney } from "@sharadox/money-web-library/money-allocate";
import { multiplyMoney } from "@sharadox/money-web-library/money-multiply";
import { matchCurrency } from "@sharadox/money-web-library/currency-match";
import { taxFromGross } from "@sharadox/money-web-library/tax-from-gross";
import { taxFromNet } from "@sharadox/money-web-library/tax-from-net";
import type { LineTotal, RateTotal, TotalInput, Totals } from "@sharadox/money-web-library/total-calculate/type";

/**
 * Every amount of a quotation or invoice, in this order:
 * 1. each line's amount, quantity × unit amount, rounded once;
 * 2. the line's own discounts (`applyDiscounts`: percentages, then fixed amounts, never below zero);
 * 3. the whole discounts on the sum of the lines, shared over them in proportion to their amounts (`allocateMoney`);
 * 4. the tax: taken out of each line (`taxFromGross`) when prices include it, else added (`taxFromNet`); rounded per
 *    line, or once per rate and shared over that rate's lines;
 * 5. the totals: the sums of the lines, and the amounts per rate.
 *
 * @example
 * calculateTotals({
 *   currency: "EUR",
 *   pricesIncludeTax: true,
 *   discounts: [{ type: "percentage", basisPoints: 500 }],
 *   lines: [{ quantity: 1, unitAmount: createMoney(85000, "EUR"), taxBasisPoints: 2300 }],
 * }).gross; // €807.50
 */
export function calculateTotals({
  currency,
  lines,
  discounts = [],
  pricesIncludeTax,
  taxRounding = "line",
  rounding = "half-up",
}: TotalInput): Totals {
  const money = (amount: number) => createMoney(amount, currency);
  const priced = lines.map((line) => {
    matchCurrency([money(0), line.unitAmount]);
    const amount = multiplyMoney(line.unitAmount, line.quantity, rounding);
    return { line, amount, own: applyDiscounts(amount, line.discounts ?? [], rounding) };
  });
  const subtotal = money(priced.reduce((sum, { own }) => sum + own.amount.amount, 0));
  const whole = applyDiscounts(subtotal, discounts, rounding).discount;
  const shares =
    subtotal.amount > 0
      ? allocateMoney(
          whole,
          priced.map(({ own }) => own.amount.amount),
        )
      : priced.map(() => money(0));
  const bases = priced.map(({ own }, index) => own.amount.amount - shares[index]!.amount);
  const taxOf = (base: number, basisPoints: number) =>
    (pricesIncludeTax ? taxFromGross : taxFromNet)(money(base), basisPoints, rounding).amount;
  const taxes = bases.map((base, index) => taxOf(base, priced[index]!.line.taxBasisPoints));
  const rates = [...new Set(priced.map(({ line }) => line.taxBasisPoints))].sort((one, other) => other - one);
  if (taxRounding === "rate")
    for (const rate of rates) {
      const indexes = priced.flatMap(({ line }, index) => (line.taxBasisPoints === rate ? [index] : []));
      const rateBase = indexes.reduce((sum, index) => sum + bases[index]!, 0);
      if (rateBase === 0) continue;
      allocateMoney(
        money(taxOf(rateBase, rate)),
        indexes.map((index) => bases[index]!),
      ).forEach((share, position) => {
        taxes[indexes[position]!] = share.amount;
      });
    }
  const totalLines: LineTotal[] = priced.map(({ amount, own }, index) => {
    const tax = taxes[index]!;
    const base = bases[index]!;
    return {
      amount,
      lineDiscount: own.discount,
      wholeDiscount: shares[index]!,
      net: money(pricesIncludeTax ? base - tax : base),
      tax: money(tax),
      gross: money(pricesIncludeTax ? base : base + tax),
    };
  });
  const sum = (pick: (line: LineTotal) => number, of: readonly LineTotal[] = totalLines) =>
    money(of.reduce((total, line) => total + pick(line), 0));
  return {
    lines: totalLines,
    amount: sum((line) => line.amount.amount),
    lineDiscount: sum((line) => line.lineDiscount.amount),
    wholeDiscount: sum((line) => line.wholeDiscount.amount),
    net: sum((line) => line.net.amount),
    tax: sum((line) => line.tax.amount),
    gross: sum((line) => line.gross.amount),
    taxes: rates.map((basisPoints): RateTotal => {
      const of = totalLines.filter((_, index) => priced[index]!.line.taxBasisPoints === basisPoints);
      return {
        basisPoints,
        net: sum((line) => line.net.amount, of),
        tax: sum((line) => line.tax.amount, of),
        gross: sum((line) => line.gross.amount, of),
      };
    }),
  };
}
