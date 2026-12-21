import { expect, test } from "vitest";
import * as fc from "fast-check";
import { divideInteger } from "@sharadox/money-web-library/integer-divide";
import type { RoundingMode } from "@sharadox/money-web-library/integer-divide/type";

const cases: [bigint, bigint, Record<RoundingMode, bigint>][] = [
  [5n, 2n, { "half-up": 3n, "half-down": 2n, "half-even": 2n, up: 3n, down: 2n, ceiling: 3n, floor: 2n }],
  [7n, 2n, { "half-up": 4n, "half-down": 3n, "half-even": 4n, up: 4n, down: 3n, ceiling: 4n, floor: 3n }],
  [-5n, 2n, { "half-up": -3n, "half-down": -2n, "half-even": -2n, up: -3n, down: -2n, ceiling: -2n, floor: -3n }],
  [5n, -2n, { "half-up": -3n, "half-down": -2n, "half-even": -2n, up: -3n, down: -2n, ceiling: -2n, floor: -3n }],
  [7n, 3n, { "half-up": 2n, "half-down": 2n, "half-even": 2n, up: 3n, down: 2n, ceiling: 3n, floor: 2n }],
  [8n, 3n, { "half-up": 3n, "half-down": 3n, "half-even": 3n, up: 3n, down: 2n, ceiling: 3n, floor: 2n }],
  [-8n, 3n, { "half-up": -3n, "half-down": -3n, "half-even": -3n, up: -3n, down: -2n, ceiling: -2n, floor: -3n }],
  [6n, 3n, { "half-up": 2n, "half-down": 2n, "half-even": 2n, up: 2n, down: 2n, ceiling: 2n, floor: 2n }],
  [0n, 7n, { "half-up": 0n, "half-down": 0n, "half-even": 0n, up: 0n, down: 0n, ceiling: 0n, floor: 0n }],
];

test("rounds a division by every mode, ties and negatives included", () => {
  for (const [numerator, denominator, expected] of cases)
    for (const [mode, result] of Object.entries(expected))
      expect([numerator, denominator, mode, divideInteger(numerator, denominator, mode as RoundingMode)]).toEqual([
        numerator,
        denominator,
        mode,
        result,
      ]);
});

test("rounds half up by default", () => {
  expect(divideInteger(1n, 2n)).toBe(1n);
});

test("refuses a division by zero", () => {
  expect(() => divideInteger(1n, 0n)).toThrow(RangeError);
});

test("is never more than half a unit away from the exact quotient, and exact when it divides", () => {
  fc.assert(
    fc.property(fc.bigInt(-(10n ** 15n), 10n ** 15n), fc.bigInt(1n, 10n ** 6n), (numerator, denominator) => {
      const rounded = divideInteger(numerator, denominator);
      const error = rounded * denominator - numerator;
      expect(2n * (error < 0n ? -error : error) <= denominator).toBe(true);
      expect(divideInteger(numerator * denominator, denominator, "half-even")).toBe(numerator);
    }),
  );
});
