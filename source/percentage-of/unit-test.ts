import { expect, test } from "vitest";
import { percentageOf } from "@sharadox/money-web-library/percentage-of";
import { createMoney } from "@sharadox/money-web-library/money";

test("takes a percentage in basis points, rounding half up to the minor unit", () => {
  expect(percentageOf(createMoney(10001, "EUR"), 5000)).toEqual(createMoney(5001, "EUR"));
  expect(percentageOf(createMoney(9999, "EUR"), 2300)).toEqual(createMoney(2300, "EUR"));
  expect(percentageOf(createMoney(-10001, "EUR"), 5000)).toEqual(createMoney(-5001, "EUR"));
  expect(percentageOf(createMoney(10001, "EUR"), 5000, "half-even")).toEqual(createMoney(5000, "EUR"));
  expect(percentageOf(createMoney(10000, "EUR"), 12_500)).toEqual(createMoney(12500, "EUR"));
});

test("refuses basis points that are negative or fractional", () => {
  expect(() => percentageOf(createMoney(1, "EUR"), -1)).toThrow(RangeError);
  expect(() => percentageOf(createMoney(1, "EUR"), 0.5)).toThrow(RangeError);
});
