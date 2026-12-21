import { expect, test } from "vitest";
import { PORTUGAL_VAT_RATES } from "@sharadox/money-web-library/vat-rate";

test("names Portugal's mainland VAT rates in basis points", () => {
  expect(PORTUGAL_VAT_RATES.map(({ identifier, basisPoints }) => [identifier, basisPoints])).toEqual([
    ["normal", 2300],
    ["intermediate", 1300],
    ["reduced", 600],
    ["exempt", 0],
  ]);
});
