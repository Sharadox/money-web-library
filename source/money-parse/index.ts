import { currencyDigits } from "@sharadox/money-web-library/currency-digits";
import { createMoney } from "@sharadox/money-web-library/money";
import type { Money } from "@sharadox/money-web-library/money/type";

/**
 * Reads an amount typed the way a locale writes it ("1 234,56 €", "1.234,56" or "1234,56" in Portugal; "€1,234.56"
 * in Britain), with or without the currency, its symbol or code, and groups of three digits. Gives `undefined` for
 * anything else, and for more decimals than the currency has.
 *
 * @example
 * parseMoney("1234,56", "EUR", "pt-PT"); // { amount: 123456, currency: "EUR" }
 */
export function parseMoney(text: string, currency: string, locale: string): Money | undefined {
  const parts = new Intl.NumberFormat(locale).formatToParts(1234567.8);
  const decimal = parts.find(({ type }) => type === "decimal")!.value;
  const groups = new Set([" ", "\u00a0", "\u202f", parts.find(({ type }) => type === "group")!.value]);
  if (decimal === ",") groups.add(".");
  const escape = (character: string) => character.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const group = `[${[...groups].map(escape).join("")}]`;
  const cleaned = text
    .replace(/[\p{L}\p{Sc}]/gu, "")
    .replace(/\u2212/g, "-")
    .trim();
  const match = new RegExp(`^(-?)(\\d{1,3}(?:${group}\\d{3})+|\\d+)(?:${escape(decimal)}(\\d+))?$`).exec(cleaned);
  if (!match) return undefined;
  const [, sign, whole, fraction = ""] = match;
  const digits = currencyDigits(currency);
  if (fraction.length > digits) return undefined;
  const amount = Number(`${sign}${whole!.replace(/\D/g, "")}${fraction.padEnd(digits, "0")}`);
  return Number.isSafeInteger(amount) ? createMoney(amount, currency) : undefined;
}
