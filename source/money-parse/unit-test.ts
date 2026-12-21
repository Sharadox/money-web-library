import { expect, test } from "vitest";
import { parseMoney } from "@sharadox/money-web-library/money-parse";
import { createMoney } from "@sharadox/money-web-library/money";

test("reads amounts typed the locale's way, with or without the currency and groups", () => {
  expect(parseMoney("1234,56", "EUR", "pt-PT")).toEqual(createMoney(123456, "EUR"));
  expect(parseMoney(" 1 234,56 € ", "EUR", "pt-PT")).toEqual(createMoney(123456, "EUR"));
  expect(parseMoney("1.234,5", "EUR", "pt-PT")).toEqual(createMoney(123450, "EUR"));
  expect(parseMoney("12", "EUR", "pt-PT")).toEqual(createMoney(1200, "EUR"));
  expect(parseMoney("-5", "EUR", "pt-PT")).toEqual(createMoney(-500, "EUR"));
  expect(parseMoney("\u22125,5", "EUR", "pt-PT")).toEqual(createMoney(-550, "EUR"));
  expect(parseMoney("€1,234.56", "EUR", "en-GB")).toEqual(createMoney(123456, "EUR"));
  expect(parseMoney("EUR 0.5", "EUR", "en-GB")).toEqual(createMoney(50, "EUR"));
  expect(parseMoney("1,234", "JPY", "en-US")).toEqual(createMoney(1234, "JPY"));
});

test("refuses what isn't an amount of the currency", () => {
  for (const text of ["", "abc", "12,345", "1,2,3", "1 2", "1..2", "--5", "5-"])
    expect([text, parseMoney(text, "EUR", "pt-PT")]).toEqual([text, undefined]);
  expect(parseMoney("12.5", "JPY", "en-US")).toBeUndefined();
  expect(parseMoney("99999999999999999999", "EUR", "en-GB")).toBeUndefined();
});
