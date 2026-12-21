import { expect, test } from "vitest";
import * as fc from "fast-check";
import { calculateTotals } from "@sharadox/money-web-library/total-calculate";
import { createMoney } from "@sharadox/money-web-library/money";

const euros = (amount: number) => createMoney(amount, "EUR");

test("rounds the tax per line, as Portuguese invoices do: 3 × €33.33 + 23% VAT", () => {
  const totals = calculateTotals({
    currency: "EUR",
    pricesIncludeTax: false,
    lines: [1, 2, 3].map(() => ({ quantity: 1, unitAmount: euros(3333), taxBasisPoints: 2300 })),
  });
  expect(totals.net).toEqual(euros(9999));
  expect(totals.tax).toEqual(euros(2301));
  expect(totals.gross).toEqual(euros(12300));
  expect(totals.lines.map((line) => line.tax.amount)).toEqual([767, 767, 767]);
  expect(totals.taxes).toEqual([{ basisPoints: 2300, net: euros(9999), tax: euros(2301), gross: euros(12300) }]);
});

test("rounds the tax once per rate when told to, sharing it over the lines so they still add up", () => {
  const totals = calculateTotals({
    currency: "EUR",
    pricesIncludeTax: false,
    taxRounding: "rate",
    lines: [1, 2, 3].map(() => ({ quantity: 1, unitAmount: euros(3333), taxBasisPoints: 2300 })),
  });
  expect(totals.tax).toEqual(euros(2300));
  expect(totals.gross).toEqual(euros(12299));
  expect(totals.lines.map((line) => line.tax.amount)).toEqual([767, 767, 766]);
  expect(totals.lines.map((line) => line.gross.amount)).toEqual([4100, 4100, 4099]);
});

test("prices that include tax: line discounts, then the whole discount shared by gross, then the tax taken out", () => {
  const totals = calculateTotals({
    currency: "EUR",
    pricesIncludeTax: true,
    discounts: [{ type: "percentage", basisPoints: 500 }],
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
  expect(
    totals.lines.map((line) => [
      line.amount.amount,
      line.lineDiscount.amount,
      line.wholeDiscount.amount,
      line.gross.amount,
      line.tax.amount,
      line.net.amount,
    ]),
  ).toEqual([
    [85000, 0, 4250, 80750, 15100, 65650],
    [9100, 910, 410, 7780, 1455, 6325],
  ]);
  expect(totals.amount).toEqual(euros(94100));
  expect(totals.lineDiscount).toEqual(euros(910));
  expect(totals.wholeDiscount).toEqual(euros(4660));
  expect(totals.gross).toEqual(euros(88530));
  expect(totals.tax).toEqual(euros(16555));
  expect(totals.net).toEqual(euros(71975));
});

test("rounds the tax once per rate on prices that include it", () => {
  const totals = calculateTotals({
    currency: "EUR",
    pricesIncludeTax: true,
    taxRounding: "rate",
    lines: [
      { quantity: 1, unitAmount: euros(1000), taxBasisPoints: 2300 },
      { quantity: 1, unitAmount: euros(1000), taxBasisPoints: 2300 },
    ],
  });
  expect(totals.tax).toEqual(euros(374));
  expect(totals.lines.map((line) => line.tax.amount)).toEqual([187, 187]);
  expect(totals.gross).toEqual(euros(2000));
});

test("lists the taxes per rate, highest rate first, and multiplies fractional quantities", () => {
  const totals = calculateTotals({
    currency: "EUR",
    pricesIncludeTax: false,
    lines: [
      { quantity: 2.5, unitAmount: euros(1999), taxBasisPoints: 600 },
      { quantity: "1", unitAmount: euros(10000), taxBasisPoints: 2300 },
      { quantity: 1, unitAmount: euros(100), taxBasisPoints: 600 },
    ],
  });
  expect(totals.lines[0]!.amount).toEqual(euros(4998));
  expect(totals.taxes).toEqual([
    { basisPoints: 2300, net: euros(10000), tax: euros(2300), gross: euros(12300) },
    { basisPoints: 600, net: euros(5098), tax: euros(306), gross: euros(5404) },
  ]);
});

test("gives zeros without lines, and with lines worth nothing", () => {
  const empty = calculateTotals({
    currency: "EUR",
    pricesIncludeTax: true,
    lines: [],
    discounts: [{ type: "amount", amount: euros(100) }],
  });
  expect([empty.gross, empty.tax, empty.net, empty.wholeDiscount]).toEqual([euros(0), euros(0), euros(0), euros(0)]);
  expect(empty.taxes).toEqual([]);
  const free = calculateTotals({
    currency: "EUR",
    pricesIncludeTax: true,
    lines: [{ quantity: 1, unitAmount: euros(0), taxBasisPoints: 2300 }],
    discounts: [{ type: "amount", amount: euros(100) }],
  });
  expect(free.gross).toEqual(euros(0));
  expect(free.lines[0]!.wholeDiscount).toEqual(euros(0));
});

test("refuses lines in another currency", () => {
  expect(() =>
    calculateTotals({
      currency: "EUR",
      pricesIncludeTax: true,
      lines: [{ quantity: 1, unitAmount: createMoney(1, "USD"), taxBasisPoints: 0 }],
    }),
  ).toThrow(TypeError);
});

test("the lines always add up to the totals, and net plus tax is gross", () => {
  const line = fc.record({
    quantity: fc.integer({ min: 0, max: 20 }),
    unitAmount: fc.integer({ min: 0, max: 1_000_000 }).map(euros),
    taxBasisPoints: fc.constantFrom(0, 600, 1300, 2300),
    discounts: fc.array(
      fc.oneof(
        fc.integer({ min: 0, max: 10_000 }).map((basisPoints) => ({ type: "percentage" as const, basisPoints })),
        fc.integer({ min: 0, max: 100_000 }).map((amount) => ({ type: "amount" as const, amount: euros(amount) })),
      ),
      { maxLength: 3 },
    ),
  });
  fc.assert(
    fc.property(
      fc.array(line, { maxLength: 8 }),
      fc.boolean(),
      fc.constantFrom("line" as const, "rate" as const),
      fc.integer({ min: 0, max: 10_000 }),
      (lines, pricesIncludeTax, taxRounding, wholeBasisPoints) => {
        const totals = calculateTotals({
          currency: "EUR",
          lines,
          pricesIncludeTax,
          taxRounding,
          discounts: [{ type: "percentage", basisPoints: wholeBasisPoints }],
        });
        const sum = (pick: (line: (typeof totals.lines)[number]) => { amount: number }) =>
          totals.lines.reduce((total, line) => total + pick(line).amount, 0);
        expect(sum((line) => line.gross)).toBe(totals.gross.amount);
        expect(sum((line) => line.tax)).toBe(totals.tax.amount);
        expect(sum((line) => line.net)).toBe(totals.net.amount);
        expect(sum((line) => line.wholeDiscount)).toBe(totals.wholeDiscount.amount);
        expect(totals.net.amount + totals.tax.amount).toBe(totals.gross.amount);
        expect(totals.taxes.reduce((total, rate) => total + rate.tax.amount, 0)).toBe(totals.tax.amount);
        for (const each of totals.lines) {
          expect(each.net.amount + each.tax.amount).toBe(each.gross.amount);
          expect(each.gross.amount).toBeGreaterThanOrEqual(0);
          expect(each.tax.amount).toBeGreaterThanOrEqual(0);
        }
      },
    ),
  );
});
