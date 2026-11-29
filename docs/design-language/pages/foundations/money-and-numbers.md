# Money and Numbers

Amounts, counts, and percentages are written one way on every screen, so people read and compare figures the same way wherever they appear.

## Principles

- A money field shows a $ before the number and commas inside it.
- A percentage is a whole number followed by %, with no space, such as 42%. With nothing to divide by, it shows a missing value, not 0%.
- A count is a number and its noun, such as "1 prospect" and "3 prospects".

## Options

### Money fields

| Part | What it adds | For |
|---|---|---|
| `MoneyField` | A label, a description, an error, and the reason an amount is hidden | An amount in a form, such as Reserve Cap |
| `MoneyInput` | Only the field | An amount in a table cell or a line item's row, such as Rate |

## Choosing a money field

| Rule | Example | Why |
|---|---|---|
| Use `MoneyField` for an amount in a form. | Reserve Cap, Setup Fee | The label, the error, and the hidden reason are wired once. |
| Use `MoneyInput` where a column heading or a row names the amount. | A line item's Rate | A cell has no room for a label above it. |

## Rules

### Write amounts in full

Write every amount with commas. A whole amount has no cents, an amount with cents has two decimals, and an amount under a dollar keeps its zero, as in $0.64.

- **Do:** Write a whole amount without cents and an amount with cents to two decimals, such as $1,840,000 and $12.50.
- **Don't:** Shorten an amount or drop a zero, such as $1.8M, $1,840K, $12.5, or "1840000 dollars". A shortened amount hides digits, and a missing zero reads as a different amount.

### Use the money field for money

A number field shows no $ or commas, and a field that saves "$1,234" stores text. The money field saves the plain number.

- **Do:** Use the money field for an amount, such as Monthly Volume, so people see $1,250,000 and the app saves 1250000.
- **Don't:** Use a number field for an amount, such as Monthly Volume.

### Hide an amount with its shape

An amount the viewer may not see reads $XX,XXX, so a column keeps its width and the cell never looks empty. In a sentence or a summary, where nothing lines up with the amount, leave it out instead.

- **Do:** Show $XX,XXX in muted text in the cell for an amount this viewer may not see.
- **Don't:** Use a blank cell, "Hidden", or asterisks. They change the column's width or read as a missing value.

### Line numbers up

Right-align a number in a table and use tabular figures in tables and tiles, so digits of the same place sit in one line.

- **Do:** Right-align amounts, so $48,500 sits over $1,840,000 digit for digit.
- **Don't:** Left-align a column of numbers or set it in proportional digits. The digits shift from row to row.

### Write a negative amount in parentheses

Write a negative amount in parentheses and in the destructive color. The parentheses carry the meaning, so the amount reads as negative without the color and without a minus sign.

- **Do:** Write ($125.50) in the destructive color.
- **Don't:** Write -$125.50, or show the destructive color on an amount with no parentheses.

## Composition

- The money fields are [`MoneyInput` and `MoneyField`](../components/money-input.md). A hidden amount is `MoneyField` with `reason`.
- Format with `aperia-ds5/format`.
- `money(value)` shows cents only when the amount has them. Pass `{ cents: true }` or `{ cents: false }` to force one form.
- `percent(part, whole)` is null when there is nothing to divide by, and `plural(count, one, many)` writes a count's noun.
- Build the money value in the app from a span, `money`, and `cn`. Put the cell that holds it in a right-aligned column of a [`Table`](../components/table.md).

```tsx
{value === null || value === undefined ? (
  <span className="text-muted-foreground">—</span>
) : (
  <span className={cn("tabular-nums", value < 0 && "text-destructive")}>
    {money(value)}
  </span>
)}
```

- Build the hidden value from a span and `HIDDEN_MONEY`. The `role="img"` and its label make a screen reader say that the amount is hidden, not read the letters.

```tsx
<span role="img" aria-label="Amount hidden" className="text-muted-foreground">
  {HIDDEN_MONEY}
</span>
```
