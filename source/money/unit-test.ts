import { expect, test } from "vitest";
import { createMoney } from "@sharadox/money-web-library/money";

test("holds whole minor units with their currency, in upper case", () => {
  expect(createMoney(1050, "eur")).toEqual({ amount: 1050, currency: "EUR" });
  expect(createMoney(-5, "USD")).toEqual({ amount: -5, currency: "USD" });
  expect(createMoney(-0, "EUR").amount).toBe(0);
  expect(Object.is(createMoney(-0, "EUR").amount, 0)).toBe(true);
});

test("refuses fractions of a minor unit, unsafe integers and malformed currencies", () => {
  expect(() => createMoney(10.5, "EUR")).toThrow(RangeError);
  expect(() => createMoney(Number.MAX_SAFE_INTEGER + 1, "EUR")).toThrow(RangeError);
  expect(() => createMoney(Number.NaN, "EUR")).toThrow(RangeError);
  expect(() => createMoney(1, "EURO")).toThrow(RangeError);
  expect(() => createMoney(1, "E1R")).toThrow(RangeError);
});
