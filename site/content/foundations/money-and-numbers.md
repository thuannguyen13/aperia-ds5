# Money and Numbers

Amounts, counts, and percentages follow Aperia's UI Style Guide, so users read and compare figures the same way across the interface.

## Principles

- **Numbers are written to be compared.** Users scan figures down a column and across screens, so every amount keeps one format, one precision, and one alignment.
- **A number never stands alone.** A count carries its noun, and a percentage needs something to divide by, so users always know what a figure measures.

## Behavior

### Interaction

- A money field keeps its $ in front, and commas appear in the number as users type or paste.
- A space, a letter, or a minus sign is dropped as it is typed or pasted, so the field takes no negative amount. A typed comma is dropped too, and the commas fall back in their places.
- The field passes the plain number to the app, without the $ and the commas.
- A field for a hidden amount is disabled and empty, shows XX,XXX after the $, tells a screen reader that the amount is hidden, and gives the reason under it.

## The app decides

- Whether a negative figure is also in the destructive color, such as a loss on a summary tile. The parentheses or the minus mark it as negative either way.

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

Write every amount with its commas, with no cents on a whole amount, two decimals on an amount with cents, and a zero before the point under a dollar, as in $0.64. A shortened amount hides digits, and a dropped zero reads as a different amount.

- **Do:** Write $1,840,000 and $12.50.
- **Don't:** Write $1.8M, $1,840K, $12.5, or "1840000 dollars".

### Use the money field for money

Use the money field for every amount users type. It shows the $ and the commas, and saves the plain number. A number field shows neither, and a text field that holds "$1,234" saves text the app cannot add up.

- **Do:** Use the money field for Monthly Volume, so users see $1,250,000 and the app saves 1250000.
- **Don't:** Use a number or a text field for an amount.

### Hide an amount with its shape

An amount the viewer may not see reads $XX,XXX, so a column keeps its width and the cell never looks empty. In a sentence or a summary, where nothing lines up with the amount, leave it out instead.

- **Do:** Show $XX,XXX in muted text in the cell for an amount this viewer may not see.
- **Don't:** Use a blank cell, "Hidden", or asterisks. They change the column's width or read as a missing value.

### Line up the digits of numbers

Right-align numbers in a table, and set numbers in a table or a tile in tabular figures, so the digits of each place sit in one column. Proportional digits shift from row to row.

- **Do:** Right-align amounts, so $48,500 sits over $1,840,000 digit for digit.
- **Don't:** Left-align a column of numbers, or set it in proportional digits.

### Write a negative amount in parentheses

The parentheses mark the amount as negative on their own, so it reads that way in any color, and it needs no minus sign.

- **Do:** Write ($125.50).
- **Don't:** Write -$125.50.

## Reference

### Formats

Each kind of figure has one format.

| Format | How it reads |
|---|---|
| Money field | A $ before the number, with commas in it |
| Money as text | The amount in full, with no cents on a whole amount and two decimals on an amount with cents |
| Hidden amount | The shape of a figure, for an amount the viewer may not see |
| Percentage | A whole number and %, with no space, such as 42%, or a missing value, never 0%, when there is nothing to divide by |
| Count | A number and its noun, singular for one |
| Another negative number | With a minus, such as -12. A negative amount of money is in parentheses instead, as the rule above says. |

## Composition

- The money fields are [`MoneyInput` and `MoneyField`](../components/money-input.md). A hidden amount is `MoneyField` with `reason`.
- Format with `aperia-ds5/format`.
- `formatCurrency(value)` writes US dollars, and shows cents only when the amount has them. Pass `{ cents: true }` or `{ cents: false }` to force one form.
- `formatPercent(part, whole)` is null when there is nothing to divide by, and `formatCount(count, one, many)` writes a count's noun.
- Build the money value in the app from a span and `formatCurrency`. Put the cell that holds it in a right-aligned column of a [`Table`](../components/table.md). An app that marks negatives in red adds `text-destructive` to the span when the value is below zero.

```tsx
{value === null || value === undefined ? (
  <span className="text-muted-foreground">—</span>
) : (
  <span className="tabular-nums">
    {formatCurrency(value)}
  </span>
)}
```

- Build the hidden value from a span and `HIDDEN_MONEY`. The `role="img"` and its label make a screen reader say that the amount is hidden, not read the letters.

```tsx
<span role="img" aria-label="Amount Hidden" className="text-muted-foreground">
  {HIDDEN_MONEY}
</span>
```
- A missing amount shows the missing-value mark, never $0, as [Empty States](empty-states.md) sets.
