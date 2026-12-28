import { expect, test } from "vitest";
import { subtractMoney } from "@sharadox/money-web-library/money-subtract";
import { createMoney } from "@sharadox/money-web-library/money";

test("subtracts one amount from another of the same currency", () => {
  expect(subtractMoney(createMoney(1000, "EUR"), createMoney(1250, "EUR"))).toEqual(createMoney(-250, "EUR"));
  expect(() => subtractMoney(createMoney(1, "EUR"), createMoney(1, "USD"))).toThrow(TypeError);
});
