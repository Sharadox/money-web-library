import type { Decimal } from "@sharadox/money-web-library/decimal-read/type";

/**
 * Reads a number (as JavaScript writes it, so `0.1` is one tenth) or a decimal string as exact units over a power of
 * ten, for multiplying money by quantities without floating-point error.
 *
 * @example
 * readDecimal(2.5); // { units: 25n, scale: 10n }
 */
export function readDecimal(value: number | string): Decimal {
  const text = typeof value === "number" ? String(value) : value.trim();
  const match = /^(-?)(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/i.exec(text);
  if (!match) throw new RangeError(`"${text}" is not a finite decimal number`);
  const [, sign, whole, fraction = "", exponentText = "0"] = match;
  const exponent = Number(exponentText) - fraction.length;
  let units = BigInt(whole! + fraction);
  let scale = 1n;
  if (exponent >= 0) units *= 10n ** BigInt(exponent);
  else scale = 10n ** BigInt(-exponent);
  return { units: sign ? -units : units, scale };
}
