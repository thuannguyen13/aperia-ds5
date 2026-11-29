# Table

A table lines records up in rows under shared columns, so people can scan down a column and compare the records.

## When to use

Use a table when both of these hold:
- Every record has the same kinds of values, so each column holds one kind, such as a stage or a volume.
- People compare records by scanning down a column, not by reading one record at a time.

It fits the records that belong to another record, such as an opportunity's line items. It fits a short list that the
app shows whole, such as a settings lookup or an audit log. It also fits a grid of switches, one row per event and
one column per channel.

## When not to use

- For a page's list of records that people search, filter, sort, and page through, use a [Data Table](data-table.md).
  A table shows every row it is given, with no search, filters, Sort, or pages, which a Data Table builds from these
  parts and adds. Build a table from the parts when the list has none of those, as in a card on a record's page.
- For one record's own values, which have no columns to compare, use a [Card](card.md) with its values lined up in one column.
- For tasks or notes that share no columns, which people read one after the other, use an [Item](item.md) list in a
  card.

## Principles

- A column of numbers lines up on its right edge, heading included. See
  [Money and Numbers](../foundations/money-and-numbers.md).
- A cell with several people shows the first name and a count, such as "Dana Whitfield +2". Selecting the count lists
  everyone.
- A record with a number shows the bare number in the table, such as "659". Its own page shows the full name, such as
  "Opportunity #659".
- A table whose rows people select starts each row with a checkbox. Select all, in the column headings, shows a dash
  while only some rows are selected.

## Behavior

### Layout and sizing

- The table spans the full width of its box, and its columns share that width by what they hold.
- When a table is wider than its box, the box scrolls sideways, on a phone too. Every column stays, and the page does
  not scroll sideways.
- A cell's text stays on one line. Plain text past 320 wide ends in "…", so one long name cannot push the other columns
  out. A badge, a button, or any other element in a cell stays whole. See the long-text rule on
  [Screen Sizes](../foundations/screen-sizes.md).
- A cell that spans columns, such as a footer's total line, keeps its text whole instead of cutting it.
- A column heading or cell that holds only a checkbox, a button, or a menu button takes the width of that control, and
  so does an empty heading. A width the app sets on the heading takes over.
- The headings are not pinned, so they scroll away with the rows. The footer sits under the last row, and the caption
  under the footer.

### Interaction

- A table does nothing by itself. No row or cell takes focus or reacts to a click until the app makes a row open its
  record or puts a control in a cell.
- A row that opens its record takes a click anywhere on it, and is one Tab stop that Enter or Space opens. The
  controls inside the row are Tab stops of their own after it.
- A click on a control in the row, such as a link, a checkbox, or a menu button, belongs to that control and does not
  open the record. A drag that selects text does not open it either. A menu that a row's button opens returns focus to
  that button when it closes.
- A screen reader hears a table with its caption as the table's name and each heading as a column heading. A row that
  opens its record is read by the label the app gives it, in place of its cells. A row with no controls in it is read as a
  button.

### States and feedback

| State | What people see | What people can do |
|---|---|---|
| Resting | The values on one line, with a divider under the row | Read, or use a control in a cell |
| Under the pointer | A light fill across the row | Select the row, when it opens a record |
| Focused | An outline inside the row's edge, on a row that opens a record | Press Enter or Space to open the record, or Tab to a control in the row |
| Selected | A stronger fill across the row, set by the app | Whatever the app does with selected rows, such as acting on them together |

## The app decides

- Which columns the table has, in which order, and how wide each is.
- Which cells hold text that wraps in full, such as a record's own details.
- Whether the table has a footer with totals, and a caption that names it.
- Whether a row opens its record, and the label that names the row.
- Which rows are selected, and what selecting them does.

## Rules

### Make the whole row open its record

When a table lists records that open, the row is the target, so people do not have to aim at a name. See
[Tables](../patterns/tables.md) for which records open on their own page and which in a sheet, and for the actions a
row has.

- **Do:** Open a record on a click anywhere on its row, with the record's name in plain text, such as a task.
- **Don't:** Put an Open or View button on each row, or a link on the name alone.

### Keep table rows plain

Give rows no stripe or fill of their own. A fill that alternates reads as if it meant something. A group row, which
heads a group of rows, has a fill of its own. See [Tables](../patterns/tables.md).

- **Do:** Show a table's rows on one fill, divided by lines, such as a Tasks table.
- **Don't:** Shade every other row.

### Show contact details as plain text

When a table lists records that open, show phone numbers, emails, and websites as plain text, so a click on the row
still opens its record. They link only on a record's page. See [Copy](../foundations/copy.md) for how they link there.

- **Do:** Show "(214) 555-0142" and "dana@northwind.com" as plain text in a Contacts table.
- **Don't:** Underline a column of contact details in the link color.

### Name a control in a cell by its row and its column

Name a switch, checkbox, or select in a cell "row, column", with the group in front when rows come in groups, such as
"Sales Rep, Prospects, Delete". A screen reader otherwise hears only "Email, switch".

- **Do:** Give the switch in the Email cell of "Deal changed stage" the name "Deal changed stage, Email".
- **Don't:** Leave the control with no name, or name it "Email" in every row.

## Composition

- Build a table from `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, and `TableCell`. `TableFooter` and
  `TableCaption` are the optional parts.
- A row that opens its record takes `opensOnClick(label, open)`, spread on its `TableRow`. A row with no controls in it
  takes `openable(label, open)` instead. The label names what identifies the record, such as "Open Northwind Payments".
- A selected row takes `data-state="selected"` on its `TableRow`.
- A column of numbers takes `text-right` on its `TableHead` and its `TableCell`s, and `tabular-nums` on the cells, so the
  digits line up.
- A cell that holds a record's own details, an error, or help text takes `whitespace-normal`, so it wraps in full. A
  column that holds longer plain text takes `*:max-w-*` on its cells. A column with a set width takes `w-*` on its
  `TableHead`.
- A cell with several people shows the first name and a count that opens a [`HoverCard`](hover-card.md), which lists
  everyone as [`Item`](item.md)s, the same list the people stack shows. A cell never holds the avatar stack.
- A group row and a table that scrolls sideways under the keyboard are recipes on [Tables](../patterns/tables.md), built
  from these parts.
- A table with no records is an empty state in the place of the table, never a row with a message. See the empty-list
  rule on [Empty States](../foundations/empty-states.md).
- In a card, put the table straight inside. See [Card](card.md) for when a table goes in one.
- For a list page, use `DataTable` from `aperia-ds5/data-table`, which is built from these parts. See
  [Data Table](data-table.md).

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:f205c890855f -->

Guidance: [Tables](../patterns/tables.md)

## Usage

```tsx
import {
  Table,
  TableCaption,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "aperia-ds5"
import { money } from "aperia-ds5/format"
```

```tsx
<Table>
  <TableCaption>Recent invoices</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {invoices.map((inv) => (
      <TableRow key={inv.id}>
        <TableCell className="font-medium">{inv.id}</TableCell>
        <TableCell>{inv.status}</TableCell>
        <TableCell>{inv.method}</TableCell>
        <TableCell className="text-right tabular-nums">
          {money(inv.amount)}
        </TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>
```

## Examples

The examples share this code.

```tsx
const invoices = [
  { id: "1001", status: "Paid", method: "Card", amount: 250 },
  { id: "1002", status: "Pending", method: "PayPal", amount: 150 },
  { id: "1003", status: "Unpaid", method: "Bank", amount: 350 },
  { id: "1004", status: "Paid", method: "Card", amount: 450 },
]
```

### Default

Four columns, with a caption under the table and the amounts right-aligned.

```tsx
import {
  Table,
  TableCaption,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "aperia-ds5"
import { money } from "aperia-ds5/format"

export function TableDemo() {
  return (
    <Table>
      <TableCaption>Recent invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Method</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow key={inv.id}>
            <TableCell className="font-medium">{inv.id}</TableCell>
            <TableCell>{inv.status}</TableCell>
            <TableCell>{inv.method}</TableCell>
            <TableCell className="text-right tabular-nums">
              {money(inv.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```

### With Footer

A footer row with a total, and a badge for each status.

```tsx
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  Badge,
  TableFooter,
} from "aperia-ds5"
import { money } from "aperia-ds5/format"

export function TableWithFooter() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow key={inv.id}>
            <TableCell className="font-medium">{inv.id}</TableCell>
            <TableCell>
              <Badge
                variant={
                  inv.status === "Paid"
                    ? "default"
                    : inv.status === "Pending"
                      ? "secondary"
                      : "destructive"
                }
              >
                {inv.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {money(inv.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell className="text-right tabular-nums">
            {money(invoices.reduce((sum, inv) => sum + inv.amount, 0))}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
```

### Opens Record

A row that opens its record when people select it, press Enter, or press Space.

```tsx
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  opensOnClick,
  TableCell,
} from "aperia-ds5"
import { money } from "aperia-ds5/format"

export function TableOpensRecord() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((inv) => (
          <TableRow
            key={inv.id}
            {...opensOnClick(inv.id, () => alert(`Open ${inv.id}`))}
          >
            <TableCell className="font-medium">{inv.id}</TableCell>
            <TableCell>{inv.status}</TableCell>
            <TableCell className="text-right tabular-nums">
              {money(inv.amount)}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```
