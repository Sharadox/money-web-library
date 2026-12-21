import type { Money } from "@sharadox/money-web-library/money/type";

export interface MoneyFieldProperties {
  label: string;
  /** The form field's name: it sends the amount in whole minor units ("123456" for €1,234.56), empty when none. */
  name?: string;
  /** The ISO 4217 code ("EUR"); its symbol is the field's suffix. */
  currency: string;
  /** How the amount is written and read ("pt-PT"). */
  locale: string;
  defaultValue?: Money;
  /** Every change: the amount, or null while the field is empty or unreadable. */
  onValueChange?: (value: Money | null) => void;
  /** Said once the field is left with something that isn't an amount ("Type an Amount, Like 12,50."). */
  invalidError: string;
  /** What's wrong with the value, from outside (the server); shown over the field's own error. */
  error?: string | null;
  hint?: string;
  id?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
}
