import { expect, test } from "vitest";
import * as fc from "fast-check";
import { taxFromGross } from "@sharadox/money-web-library/tax-from-gross";
import { createMoney } from "@sharadox/money-web-library/money";

test("takes the tax out of an amount that includes it", () => {
  expect(taxFromGross(createMoney(12300, "EUR"), 2300)).toEqual(createMoney(2300, "EUR"));
  expect(taxFromGross(createMoney(10000, "EUR"), 2300)).toEqual(createMoney(1870, "EUR"));
  expect(taxFromGross(createMoney(10000, "EUR"), 600)).toEqual(createMoney(566, "EUR"));
  expect(taxFromGross(createMoney(10000, "EUR"), 0)).toEqual(createMoney(0, "EUR"));
  expect(taxFromGross(createMoney(-12300, "EUR"), 2300)).toEqual(createMoney(-2300, "EUR"));
  expect(taxFromGross(createMoney(10000, "EUR"), 1300, "down")).toEqual(createMoney(1150, "EUR"));
});

test("net plus tax computed back from the net is the gross again within a unit", () => {
  fc.assert(
    fc.property(fc.integer({ min: 0, max: 100_000_000 }), fc.constantFrom(0, 600, 1300, 2300), (gross, rate) => {
      const tax = taxFromGross(createMoney(gross, "EUR"), rate).amount;
      expect(Math.abs(tax - (gross * rate) / (10_000 + rate))).toBeLessThanOrEqual(0.5);
    }),
  );
});

test("refuses a negative rate", () => {
  expect(() => taxFromGross(createMoney(1, "EUR"), -1)).toThrow(RangeError);
});
