import { expect, test } from "vitest";
import * as fc from "fast-check";
import { allocatePayment } from "@sharadox/money-web-library/payment-allocate";
import { createMoney } from "@sharadox/money-web-library/money";

const euros = (amount: number) => createMoney(amount, "EUR");
const amounts = (result: ReturnType<typeof allocatePayment>) => [
  result.allocations.map((allocation) => allocation.amount),
  result.unallocated.amount,
];

test("pays what is owed in order by default, keeping what is left over", () => {
  expect(amounts(allocatePayment(euros(10000), [euros(6000), euros(3000), euros(5000)]))).toEqual([
    [6000, 3000, 1000],
    0,
  ]);
  expect(amounts(allocatePayment(euros(20000), [euros(6000), euros(3000)]))).toEqual([[6000, 3000], 11000]);
  expect(amounts(allocatePayment(euros(500), []))).toEqual([[], 500]);
});

test("pays every line in proportion to what it owes", () => {
  expect(amounts(allocatePayment(euros(4500), [euros(6000), euros(3000)], { strategy: "proportional" }))).toEqual([
    [3000, 1500],
    0,
  ]);
  expect(amounts(allocatePayment(euros(10000), [euros(6000), euros(3000)], { strategy: "proportional" }))).toEqual([
    [6000, 3000],
    1000,
  ]);
  expect(amounts(allocatePayment(euros(100), [euros(0), euros(0)], { strategy: "proportional" }))).toEqual([
    [0, 0],
    100,
  ]);
});

test("refuses negative payments or debts, and other currencies", () => {
  expect(() => allocatePayment(euros(-1), [euros(1)])).toThrow(RangeError);
  expect(() => allocatePayment(euros(1), [euros(-1)])).toThrow(RangeError);
  expect(() => allocatePayment(euros(1), [createMoney(1, "USD")])).toThrow(TypeError);
});

test("always accounts for the whole payment, never paying a line more than it owes", () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 0, max: 100_000_000 }),
      fc.array(fc.integer({ min: 0, max: 10_000_000 }), { maxLength: 12 }),
      fc.constantFrom("in-order" as const, "proportional" as const),
      (payment, owed, strategy) => {
        const result = allocatePayment(euros(payment), owed.map(euros), { strategy });
        expect(
          result.allocations.reduce((sum, allocation) => sum + allocation.amount, 0) + result.unallocated.amount,
        ).toBe(payment);
        result.allocations.forEach((allocation, index) => {
          expect(allocation.amount).toBeGreaterThanOrEqual(0);
          expect(allocation.amount).toBeLessThanOrEqual(owed[index]!);
        });
        expect(result.unallocated.amount).toBeGreaterThanOrEqual(0);
      },
    ),
  );
});
