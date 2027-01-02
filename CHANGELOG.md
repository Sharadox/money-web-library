# Changelog

What changed in each version of `@sharadox/money-web-library`, newest first.

## 0.1.13

Documentation from its JSDoc: documentation.json, llms.txt and a short README, written by documentation-generate; a shorter agent guide.

## 0.1.12

interface-web-library 0.5.13: on a phone a card's buttons share the row even when drawn wide.

## 0.1.11

interface-web-library 0.5.12: a card's actions on one row, open lists never painted over.

## 0.1.10

One copy of each library: interface 0.5.11-development.80.

## 0.1.9

Interface 0.5.10-development.75 (one copy across the sites).

## 0.1.8

interface-web-library 0.5.9: notifications above dialogs.

## 0.1.7

Built with interface-web-library 0.5.8-development.69.

## 0.1.6

Uses interface-web-library 0.5.7-development.66 (NumberField sends pasted and filled-in numbers at once; Select never wider than its box), so every library of the platform installs one copy of it.

## 0.1.5

Uses the newest development builds (web-library 0.12.1-development.75, interface-web-library 0.5.5-development.59 and the libraries below them), so the Luis Pires Decor sites install one copy of each.

## 0.1.4

Uses interface-web-library 0.5.4-development.56, so the platform installs one copy of it.

## 0.1.3

interface-web-library 0.5.3: one copy.

## 0.1.2

Moves to interface-web-library 0.5.2-development.50 (Card and EditablePanel wrap their actions on narrow screens; FilterBar wraps), the one interface build every site shares.

## 0.1.1

interface-web-library 0.5.0's and web-library 0.12.1's development builds, the ones account-web-library and the Luis Pires Decor sites use, so a site holds one copy of each.

## 0.1.0

- Money in whole minor units: create, add, sum, subtract, negate, compare, multiply by decimal quantities, percentages, exact division with seven rounding modes.
- Shares that always add up: `allocateMoney`, `splitMoney`, `allocatePayment` (in order or in proportion).
- Tax from gross and from net, Portugal's mainland VAT rates, discounts (percentage or amount, per line and on the whole), and `calculateTotals` with tax rounded per line or per rate.
- Formatting and reading per locale, and `MoneyField`.
