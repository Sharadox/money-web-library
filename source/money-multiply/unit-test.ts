import { expect, test } from "vitest";
import { multiplyMoney } from "@sharadox/money-web-library/money-multiply";
import { createMoney } from "@sharadox/money-web-library/money";

test("multiplies by a quantity exactly, rounding the result once to the minor unit", () => {
  expect(multiplyMoney(createMoney(3333, "EUR"), 3)).toEqual(createMoney(9999, "EUR"));
  expect(multiplyMoney(createMoney(1999, "EUR"), 2.5)).toEqual(createMoney(4998, "EUR"));
  expect(multiplyMoney(createMoney(1999, "EUR"), "2.5", "down")).toEqual(createMoney(4997, "EUR"));
  expect(multiplyMoney(createMoney(10, "EUR"), 0.1)).toEqual(createMoney(1, "EUR"));
  expect(multiplyMoney(createMoney(5, "EUR"), 0.1)).toEqual(createMoney(1, "EUR"));
  expect(multiplyMoney(createMoney(-5, "EUR"), 0.1)).toEqual(createMoney(-1, "EUR"));
});
