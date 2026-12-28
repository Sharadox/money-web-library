import { expect, test } from "vitest";
import * as fc from "fast-check";
import { allocateMoney } from "@sharadox/money-web-library/money-allocate";
import { createMoney } from "@sharadox/money-web-library/money";

test("shares an amount in proportion to weights, the leftover units going to the largest remainders", () => {
  const shares = (amount: number, weights: number[]) =>
    allocateMoney(createMoney(amount, "EUR"), weights).map((share) => share.amount);
  expect(shares(100, [1, 1, 1])).toEqual([34, 33, 33]);
  expect(shares(-100, [1, 1, 1])).toEqual([-34, -33, -33]);
  expect(shares(10001, [1, 1])).toEqual([5001, 5000]);
  expect(shares(1, [1, 1, 0])).toEqual([1, 0, 0]);
  expect(shares(500, [2999, 0, 7001])).toEqual([150, 0, 350]);
  expect(shares(7, [1, 3])).toEqual([2, 5]);
  expect(shares(0, [1, 2])).toEqual([0, 0]);
});

test("refuses no weights, negative or fractional weights, and weights adding up to zero", () => {
  const one = createMoney(1, "EUR");
  expect(() => allocateMoney(one, [])).toThrow(RangeError);
  expect(() => allocateMoney(one, [1, -1])).toThrow(RangeError);
  expect(() => allocateMoney(one, [0.5])).toThrow(RangeError);
  expect(() => allocateMoney(one, [0, 0])).toThrow(RangeError);
});

test("always adds up to the amount exactly, every share within one unit of its exact part and of the amount's sign", () => {
  fc.assert(
    fc.property(
      fc.integer({ min: -1_000_000_000, max: 1_000_000_000 }),
      fc
        .array(fc.integer({ min: 0, max: 1_000_000 }), { minLength: 1, maxLength: 30 })
        .filter((weights) => weights.some((weight) => weight > 0)),
      (amount, weights) => {
        const shares = allocateMoney(createMoney(amount, "EUR"), weights);
        const total = weights.reduce((sum, weight) => sum + weight, 0);
        expect(shares.reduce((sum, share) => sum + share.amount, 0)).toBe(amount);
        shares.forEach((share, index) => {
          expect(Math.abs(share.amount - (amount * weights[index]!) / total)).toBeLessThan(1);
          expect(share.amount * Math.sign(amount)).toBeGreaterThanOrEqual(0);
          expect(share.currency).toBe("EUR");
        });
      },
    ),
  );
});
