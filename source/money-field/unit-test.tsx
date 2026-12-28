// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import { MoneyField } from "@sharadox/money-web-library/money-field";
import { createMoney } from "@sharadox/money-web-library/money";

afterEach(cleanup);

const hidden = (container: HTMLElement) => container.querySelector<HTMLInputElement>('input[type="hidden"]')!;

test("shows the amount the locale's way with the currency as its own section, and sends minor units", () => {
  const { container } = render(
    <MoneyField
      label="Unit Price"
      name="unitAmount"
      currency="EUR"
      locale="pt-PT"
      defaultValue={createMoney(123456, "EUR")}
      invalidError="Not an amount."
    />,
  );
  const input = screen.getByLabelText<HTMLInputElement>("Unit Price");
  expect(input.value).toBe("1234,56");
  expect(input.getAttribute("inputmode")).toBe("decimal");
  expect(screen.getByText("€")).toBeTruthy();
  expect(hidden(container).name).toBe("unitAmount");
  expect(hidden(container).value).toBe("123456");
});

test("reads what is typed, writes it neatly when left, and tells the change", () => {
  const onValueChange = vi.fn();
  const { container } = render(
    <MoneyField
      label="Amount"
      name="amount"
      currency="EUR"
      locale="en-GB"
      onValueChange={onValueChange}
      invalidError="Not an amount."
    />,
  );
  const input = screen.getByLabelText<HTMLInputElement>("Amount");
  expect(input.value).toBe("");
  fireEvent.change(input, { target: { value: "1234.5" } });
  expect(onValueChange).toHaveBeenLastCalledWith(createMoney(123450, "EUR"));
  expect(hidden(container).value).toBe("123450");
  fireEvent.blur(input);
  expect(input.value).toBe("1,234.50");
  fireEvent.change(input, { target: { value: "" } });
  expect(onValueChange).toHaveBeenLastCalledWith(null);
  fireEvent.blur(input);
  expect(screen.queryByRole("alert")).toBeNull();
});

test("says what is wrong with a value it can't read once left, and sends nothing", () => {
  const { container } = render(
    <MoneyField label="Amount" name="amount" currency="EUR" locale="en-GB" invalidError="Not an amount." />,
  );
  const input = screen.getByLabelText<HTMLInputElement>("Amount");
  fireEvent.change(input, { target: { value: "abc" } });
  expect(screen.queryByRole("alert")).toBeNull();
  fireEvent.blur(input);
  expect(screen.getByRole("alert").textContent).toBe("Not an amount.");
  expect(input.value).toBe("abc");
  expect(hidden(container).value).toBe("");
});

test("shows an error given from outside over its own", () => {
  render(
    <MoneyField
      label="Amount"
      name="amount"
      currency="EUR"
      locale="en-GB"
      invalidError="Not an amount."
      error="Too much."
    />,
  );
  expect(screen.getByRole("alert").textContent).toBe("Too much.");
});
