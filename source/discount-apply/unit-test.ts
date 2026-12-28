import { expect, test } from "vitest";
import { applyDiscounts } from "@sharadox/money-web-library/discount-apply";
import { createMoney } from "@sharadox/money-web-library/money";

const euros = (amount: number) => createMoney(amount, "EUR");

test("applies percentages of the current amount in order, then fixed amounts", () => {
  const result = applyDiscounts(euros(10000), [
    { type: "amount", amount: euros(500) },
    { type: "percentage", basisPoints: 1000 },
    { type: "percentage", basisPoints: 1000 },
  ]);
  expect(result.amount).toEqual(euros(7600));
  expect(result.discounts).toEqual([euros(500), euros(1000), euros(900)]);
  expect(result.discount).toEqual(euros(2400));
});

test("never goes below zero: a discount takes at most what is left", () => {
  const result = applyDiscounts(euros(1000), [
    { type: "amount", amount: euros(800) },
    { type: "amount", amount: euros(800) },
    { type: "percentage", basisPoints: 5000 },
  ]);
  expect(result.amount).toEqual(euros(0));
  expect(result.discounts).toEqual([euros(500), euros(0), euros(500)]);
});

test("rounds percentages half up unless told otherwise, and leaves an amount without discounts alone", () => {
  expect(applyDiscounts(euros(1005), [{ type: "percentage", basisPoints: 5000 }]).amount).toEqual(euros(502));
  expect(applyDiscounts(euros(1005), [{ type: "percentage", basisPoints: 5000 }], "half-even").amount).toEqual(
    euros(503),
  );
  expect(applyDiscounts(euros(1005), [{ type: "percentage", basisPoints: 5000 }], "down").amount).toEqual(euros(503));
  expect(applyDiscounts(euros(1005), [])).toEqual({ amount: euros(1005), discount: euros(0), discounts: [] });
});

test("refuses negative discounts, percentages over 100% and discounts in another currency", () => {
  expect(() => applyDiscounts(euros(100), [{ type: "amount", amount: euros(-1) }])).toThrow(RangeError);
  expect(() => applyDiscounts(euros(100), [{ type: "percentage", basisPoints: 10_001 }])).toThrow(RangeError);
  expect(() => applyDiscounts(euros(100), [{ type: "amount", amount: createMoney(1, "USD") }])).toThrow(TypeError);
});

test("takes nothing off an amount below zero (a credit)", () => {
  expect(applyDiscounts(euros(-100), [{ type: "percentage", basisPoints: 1000 }])).toEqual({
    amount: euros(-100),
    discount: euros(0),
    discounts: [euros(0)],
  });
});
