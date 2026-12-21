import { expect, test } from "vitest";
import { compareMoney } from "@sharadox/money-web-library/money-compare";
import { createMoney } from "@sharadox/money-web-library/money";

test("orders amounts of one currency, usable with sort", () => {
  expect(compareMoney(createMoney(1, "EUR"), createMoney(2, "EUR"))).toBe(-1);
  expect(compareMoney(createMoney(2, "EUR"), createMoney(2, "EUR"))).toBe(0);
  expect(compareMoney(createMoney(3, "EUR"), createMoney(2, "EUR"))).toBe(1);
  expect(() => compareMoney(createMoney(1, "EUR"), createMoney(1, "USD"))).toThrow(TypeError);
});
