import type { Discount } from "@sharadox/money-web-library/discount-apply/type";
import type { RoundingMode } from "@sharadox/money-web-library/integer-divide/type";
import type { Money } from "@sharadox/money-web-library/money/type";

/** One line of a quotation or invoice. */
export interface TotalLine {
  /** How many, whole or decimal (2.5 m of fabric), as a number or a decimal string. */
  quantity: number | string;
  /** The price of one, with tax when `pricesIncludeTax`, without it otherwise. */
  unitAmount: Money;
  /** The line's tax rate in basis points (23% is 2300). */
  taxBasisPoints: number;
  /** The line's own discounts (see `applyDiscounts`). */
  discounts?: readonly Discount[];
}

/** What `calculateTotals` adds up. */
export interface TotalInput {
  currency: string;
  lines: readonly TotalLine[];
  /** Discounts on the whole, shared over the lines in proportion to their amounts after their own discounts. */
  discounts?: readonly Discount[];
  /** Whether prices include tax (what the client pays, typed by staff) or not (tax added on top). */
  pricesIncludeTax: boolean;
  /** Round the tax on each line (`line`, the default, as Portuguese invoices do) or once per rate (`rate`). */
  taxRounding?: "line" | "rate";
  /** How every amount is rounded to the minor unit; half up by default. */
  rounding?: RoundingMode;
}

/** One line's amounts. */
export interface LineTotal {
  /** Quantity × unit amount, before any discount. */
  amount: Money;
  /** What the line's own discounts took off. */
  lineDiscount: Money;
  /** The line's share of the whole discounts. */
  wholeDiscount: Money;
  /** Without tax, after every discount. */
  net: Money;
  tax: Money;
  /** With tax, after every discount: what the client pays for the line. */
  gross: Money;
}

/** The amounts at one tax rate. */
export interface RateTotal {
  basisPoints: number;
  net: Money;
  tax: Money;
  gross: Money;
}

/** Every amount of a quotation or invoice; the lines always add up to the totals. */
export interface Totals extends LineTotal {
  lines: LineTotal[];
  /** The amounts per tax rate, highest rate first. */
  taxes: RateTotal[];
}
