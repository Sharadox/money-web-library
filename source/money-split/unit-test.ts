import { expect, test } from "vitest";
import * as fc from "fast-check";
import { splitMoney } from "@sharadox/money-web-library/money-split";
import { createMoney } from "@sharadox/money-web-library/money";

test("splits a total by percentages in basis points, which add up to 100%", () => {
  expect(splitMoney(createMoney(10001, "EUR"), [5000, 5000]).map((share) => share.amount)).toEqual([5001, 5000]);
  expect(splitMoney(createMoney(100, "EUR"), [3000, 7000]).map((share) => share.amount)).toEqual([30, 70]);
  expect(splitMoney(createMoney(1, "EUR"), [5000, 5000, 0]).map((share) => share.amount)).toEqual([1, 0, 0]);
});

test("refuses percentages that don't add up to 100%", () => {
  expect(() => splitMoney(createMoney(100, "EUR"), [5000, 4000])).toThrow(RangeError);
});

test("the shares always add up to the total", () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 0, max: 10_000_000 }),
      fc.array(fc.integer({ min: 0, max: 10_000 }), { minLength: 1, maxLength: 10 }),
      (amount, parts) => {
        const total = parts.reduce((sum, part) => sum + part, 0);
        fc.pre(total > 0);
        const basisPoints = parts.map((part) => Math.floor((part * 10_000) / total));
        basisPoints[basisPoints.length - 1]! += 10_000 - basisPoints.reduce((sum, part) => sum + part, 0);
        const shares = splitMoney(createMoney(amount, "EUR"), basisPoints);
        expect(shares.reduce((sum, share) => sum + share.amount, 0)).toBe(amount);
      },
    ),
  );
});
