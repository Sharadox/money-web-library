import type { Money } from "@sharadox/money-web-library/money/type";

/** How a payment is shared over what is owed: the first lines first (`in-order`), or all in proportion. */
export interface PaymentAllocateOptions {
  strategy?: "in-order" | "proportional";
}

/** A payment shared over what is owed. */
export interface PaymentAllocation {
  /** What goes to each line, in the order given, never more than it owes. */
  allocations: Money[];
  /** What is left over (an overpayment, kept as credit or refunded). */
  unallocated: Money;
}
