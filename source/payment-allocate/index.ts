import { matchCurrency } from "@sharadox/money-web-library/currency-match";
import { createMoney } from "@sharadox/money-web-library/money";
import { allocateMoney } from "@sharadox/money-web-library/money-allocate";
import type { Money } from "@sharadox/money-web-library/money/type";
import type { PaymentAllocateOptions, PaymentAllocation } from "@sharadox/money-web-library/payment-allocate/type";

/**
 * Shares a payment over what each line still owes: in order by default (the first lines are paid in full first), or
 * in proportion to what each owes. A line never gets more than it owes; what is left over is `unallocated`, and
 * everything always adds up to the payment.
 *
 * @example
 * allocatePayment(createMoney(10000, "EUR"), [createMoney(6000, "EUR"), createMoney(6000, "EUR")]);
 * // { allocations: [€60.00, €40.00], unallocated: €0.00 }
 */
export function allocatePayment(
  payment: Money,
  owed: readonly Money[],
  { strategy = "in-order" }: PaymentAllocateOptions = {},
): PaymentAllocation {
  const currency = matchCurrency([payment, ...owed]);
  if (payment.amount < 0) throw new RangeError("a payment can't be negative");
  if (owed.some(({ amount }) => amount < 0)) throw new RangeError("what is owed can't be negative");
  const totalOwed = owed.reduce((sum, { amount }) => sum + amount, 0);
  const paid = Math.min(payment.amount, totalOwed);
  let allocations: Money[];
  if (strategy === "proportional")
    allocations =
      totalOwed > 0
        ? allocateMoney(
            createMoney(paid, currency),
            owed.map(({ amount }) => amount),
          )
        : owed.map(() => createMoney(0, currency));
  else {
    let left = paid;
    allocations = owed.map(({ amount }) => {
      const share = Math.min(amount, left);
      left -= share;
      return createMoney(share, currency);
    });
  }
  return { allocations, unallocated: createMoney(payment.amount - paid, currency) };
}
