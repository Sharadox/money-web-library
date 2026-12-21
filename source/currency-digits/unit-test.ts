import { expect, test } from "vitest";
import { currencyDigits } from "@sharadox/money-web-library/currency-digits";

test("gives the digits of each currency's minor unit", () => {
  expect(currencyDigits("EUR")).toBe(2);
  expect(currencyDigits("JPY")).toBe(0);
  expect(currencyDigits("BHD")).toBe(3);
  expect(currencyDigits("usd")).toBe(2);
});
