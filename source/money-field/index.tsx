"use client";
import { useState } from "react";
import { TextField } from "@sharadox/interface-web-library/text-field";
import { currencyDigits } from "@sharadox/money-web-library/currency-digits";
import { writeDecimal } from "@sharadox/money-web-library/decimal-write";
import { parseMoney } from "@sharadox/money-web-library/money-parse";
import type { Money } from "@sharadox/money-web-library/money/type";
import type { MoneyFieldProperties } from "@sharadox/money-web-library/money-field/type";

/**
 * A money field: typed the locale's way, the currency symbol as its own section after the typing, written neatly when
 * left, and sent in whole minor units through a hidden input, so the server never parses a locale's decimals.
 *
 * @example
 * <MoneyField label="Unit Price" name="unitAmount" currency="EUR" locale="pt-PT" invalidError="Type an Amount, Like 12,50." />
 */
export function MoneyField({
  name,
  currency,
  locale,
  defaultValue,
  onValueChange,
  invalidError,
  error,
  ...field
}: MoneyFieldProperties) {
  const write = (money: Money) => {
    const digits = currencyDigits(currency);
    return new Intl.NumberFormat(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(
      writeDecimal(money),
    );
  };
  const [text, setText] = useState(() => (defaultValue ? write(defaultValue) : ""));
  const [left, setLeft] = useState(false);
  const value = parseMoney(text, currency, locale) ?? null;
  const symbol = new Intl.NumberFormat(locale, { style: "currency", currency })
    .formatToParts(0)
    .find(({ type }) => type === "currency")!.value;
  return (
    <>
      <TextField
        {...field}
        inputMode="decimal"
        autoComplete="off"
        value={text}
        suffix={symbol}
        error={error ?? (left && text.trim() && !value ? invalidError : null)}
        onChange={(event) => {
          setText(event.target.value);
          setLeft(false);
          onValueChange?.(parseMoney(event.target.value, currency, locale) ?? null);
        }}
        onBlur={() => {
          setLeft(true);
          if (value) setText(write(value));
        }}
      />
      {name && <input type="hidden" name={name} value={value ? String(value.amount) : ""} />}
    </>
  );
}
