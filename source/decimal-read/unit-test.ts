import { expect, test } from "vitest";
import { readDecimal } from "@sharadox/money-web-library/decimal-read";

test("reads a number as exact units over a power of ten", () => {
  expect(readDecimal(2.5)).toEqual({ units: 25n, scale: 10n });
  expect(readDecimal(3)).toEqual({ units: 3n, scale: 1n });
  expect(readDecimal(0.1)).toEqual({ units: 1n, scale: 10n });
  expect(readDecimal(-1.25)).toEqual({ units: -125n, scale: 100n });
  expect(readDecimal("0.333")).toEqual({ units: 333n, scale: 1000n });
  expect(readDecimal(1e-7)).toEqual({ units: 1n, scale: 10_000_000n });
  expect(readDecimal(1.5e21)).toEqual({ units: 1_500_000_000_000_000_000_000n, scale: 1n });
});

test("refuses what isn't a finite decimal", () => {
  expect(() => readDecimal(Number.POSITIVE_INFINITY)).toThrow(RangeError);
  expect(() => readDecimal("1,5")).toThrow(RangeError);
  expect(() => readDecimal("")).toThrow(RangeError);
});
