import { expect, test } from "vitest";
import { matchCurrency } from "@sharadox/money-web-library/currency-match";
import { createMoney } from "@sharadox/money-web-library/money";

test("gives the one currency several amounts share", () => {
  expect(matchCurrency([createMoney(1, "EUR"), createMoney(2, "EUR")])).toBe("EUR");
});

test("refuses amounts in different currencies, and no amount at all", () => {
  expect(() => matchCurrency([createMoney(1, "EUR"), createMoney(2, "USD")])).toThrow(TypeError);
  expect(() => matchCurrency([])).toThrow(TypeError);
});
