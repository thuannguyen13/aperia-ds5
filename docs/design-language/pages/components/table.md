# Table

A table lines records up in rows under shared columns, so users can scan down a column and compare the records.

## When to use

Use a table when both of these hold:
- Every record has the same kinds of values, so each column holds one kind, such as a stage or a volume.
- Users compare records by scanning down a column, not by reading one record at a time.

It fits the records that belong to another record, such as an opportunity's line items. It fits a short list that the
app shows whole, such as a settings lookup or an audit log. It also fits a grid of switches, one row per event and
one column per channel.

## When not to use

- For a page's list of records that users search, filter, sort, and page through, use a [Data Table](data-table.md).
  A table shows every row it is given, with no search, filters, Sort, or pages, which a Data Table builds from these
  parts and adds. Build a table from the parts when the list has none of those, as in a card on a record's page.
- For one record's own values, which have no columns to compare, use a [Card](card.md) with its values lined up in one column.
- For tasks or notes that share no columns, which users read one after the other, use an [Item](item.md) list in a
  card.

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

- A table does nothing by itself. Only the links and controls the app puts in its cells take focus or respond to a
  click.
- A record opens from its name, which links to the record's page, so users can also open it in a new tab.
- A name that opens its record in a sheet is a button that looks the same as a link.
- A click elsewhere on the row does nothing.
- Each name is one Tab stop, and Enter on it opens the record.
- A row shows a light fill under the pointer, which helps users follow it across the columns. The pointer stays an
  arrow over the row and turns to a hand only over a link or a button.
- A menu that a row's button opens returns focus to that button when it closes.
- A screen reader hears a table with its caption as the table's name and each heading as a column heading. It reads
  each link and button in a cell by its own text.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Resting | The values on one line, with a divider under the row, and the record's name in the Link color | Read, open the record from its name, or use a control in a cell |
| Under the pointer | A light fill across the row, which keeps the arrow pointer | Follow the row across the columns |
| Name focused | A focus ring around the name, which is underlined | Press Enter to open the record, or Tab to the next link or control |
| Selected | A stronger fill across the row, set by the app | Whatever the app does with selected rows, such as acting on them together |

## The app decides

- Which columns the table has, in which order, and how wide each is.
- Which cells hold text that wraps in full, such as a record's own details.
- Whether the table has a footer with totals, and a caption that names it.
- Whether a record opens on its own page or in a sheet. See [Tables](../patterns/tables.md) for which.
- Which rows are selected, and what selecting them does.

## Rules

### Link the record's name

When a table lists records that open, the record's name is the link that opens it, so users see what opens the record
and can open it in a new tab. The rest of the row stays plain text. See [Tables](../patterns/tables.md) for which
records open on their own page and which in a sheet, and for the actions a row has.

- **Do:** Show each task's name as a link in the Link color that opens the task.
- **Don't:** Put an Open or View button on each row, or make a click anywhere on the row open the record.

### Keep table rows plain

Give rows no stripe or fill of their own. A fill that alternates reads as if it meant something, and the fill under the
pointer already helps users follow a row. A group row, which heads a group of rows, has a fill of its own. See
[Tables](../patterns/tables.md).

- **Do:** Show a table's rows on one fill, divided by lines, such as a Tasks table.
- **Don't:** Shade every other row.

### Show contact details as plain text

When a table lists records that open, show phone numbers, emails, and websites as plain text, so the record's name is
the one link in its row that users scan for. They link only on a record's page. See [Copy](../foundations/copy.md) for
how they link there.

- **Do:** Show "(214) 555-0142" and "dana@northwind.com" as plain text in a Contacts table.
- **Don't:** Underline a column of contact details in the link color.

### Name a control in a cell by its row and its column

Name a switch, checkbox, or select in a cell "row, column", with the group in front when rows come in groups, such as
"Sales Rep, Prospects, Delete". A screen reader otherwise hears only "Email, switch".

- **Do:** Give the switch in the Email cell of "Deal changed stage" the name "Deal changed stage, Email".
- **Don't:** Leave the control with no name, or name it "Email" in every row.

## Composition

- A record's ID shows alone in its column, such as "659". Its own page shows the full name, such as "Opportunity #659".
- A selectable table starts each row with a checkbox. Select all sits in the column headings and shows a dash while only some rows are selected.
- Build a table from `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, and `TableCell`. `TableFooter` and
  `TableCaption` are the optional parts.
- The record's name is a `RecordLink` in its cell. It takes `href` for the record's page, `asChild` around the app's
  router link, or `onClick` for a sheet. Its text stays on one line and ends in "…" past 320 wide, as a cell's plain
  text does.
- Anything else users can click in a cell is a `RecordLink` too, so it has the same look. That covers a link to another
  record's page, a button that opens a dialog, and a trigger such as "+2" for a preview.
- A selected row takes `data-state="selected"` on its `TableRow`.
- A column of numbers takes `text-right` on its `TableHead` and its `TableCell`s, and `tabular-nums` on the cells, so the
  digits line up, as the rule to line up the digits of numbers on [Money and Numbers](../foundations/money-and-numbers.md) sets.
- A cell that holds a record's own details, an error, or help text takes `whitespace-normal`, so it wraps in full. A
  column that holds longer plain text takes `*:max-w-*` on its cells. A column with a set width takes `w-*` on its
  `TableHead`.
- A cell with several names shows the first and a count, such as "Dana Whitfield +2". The count is a `RecordLink` in a
  `HoverCardTrigger` with `asChild`, and opens a [`HoverCard`](hover-card.md), which lists everyone as
  [`Item`](item.md)s, the same list a stack of avatars shows. A cell never holds the avatar stack.
- A group row and a table that scrolls sideways under the keyboard are recipes on [Tables](../patterns/tables.md), built
  from these parts.
- A table with no records is an empty state in the place of the table, never a row with a message. See the empty-list
  rule on [Empty States](../foundations/empty-states.md).
- In a card, put the table straight inside. See [Card](card.md) for when a table goes in one.
- For a list page, use `DataTable` from `aperia-ds5/data-table`, which is built from these parts. See
  [Data Table](data-table.md).

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:2ddef9f78f7b -->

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

### Opens From Its Name

Each invoice opens from its number, a link to the invoice's page in the Link color. The rest of the row is plain text, and a click on it does nothing.

```tsx
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  RecordLink,
} from "aperia-ds5"
import { money } from "aperia-ds5/format"

export function TableOpensFromItsName() {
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
            <TableCell>
              <RecordLink href={`#invoice-${inv.id}`}>{inv.id}</RecordLink>
            </TableCell>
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

### Opens In A Sheet

Each invoice opens in a sheet from its number, a button with the same look as a link.

```tsx
import { useState } from "react"
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  RecordLink,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "aperia-ds5"
import { money } from "aperia-ds5/format"

function OpensInSheetTable() {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <>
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
              <TableCell>
                <RecordLink onClick={() => setOpen(inv.id)}>
                  {inv.id}
                </RecordLink>
              </TableCell>
              <TableCell>{inv.status}</TableCell>
              <TableCell className="text-right tabular-nums">
                {money(inv.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Sheet
        open={open !== null}
        onOpenChange={(next) => !next && setOpen(null)}
      >
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Invoice {open}</SheetTitle>
            <SheetDescription>
              The invoice's details open beside the list.
            </SheetDescription>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </>
  )
}

export function TableOpensInASheet() {
  return <OpensInSheetTable />
}
```

### Clickable Cells

Everything users can click in a cell is in the Link color: the deal's name opens the deal, the owner's name opens the person's page, and "+2" shows the rest of the team. The stage and the rest of the row are plain text.

```tsx
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  RecordLink,
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  ItemGroup,
  Item,
  ItemContent,
  ItemTitle,
} from "aperia-ds5"

const deals = [
  {
    id: "659",
    name: "Northwind Payments",
    owner: "Dana Whitfield",
    team: ["Marcus Lee", "Priya Raman"],
    stage: "Proposal",
  },
  {
    id: "660",
    name: "Blue Harbor Bank",
    owner: "Marcus Lee",
    team: [],
    stage: "Discovery",
  },
  {
    id: "661",
    name: "Cedar Credit Union",
    owner: "Priya Raman",
    team: ["Dana Whitfield"],
    stage: "Negotiation",
  },
]

export function TableClickableCells() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Prospect</TableHead>
          <TableHead>Team</TableHead>
          <TableHead>Stage</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {deals.map((deal) => (
          <TableRow key={deal.id}>
            <TableCell>
              <RecordLink href={`#deal-${deal.id}`}>{deal.name}</RecordLink>
            </TableCell>
            <TableCell>
              <RecordLink href={`#person-${deal.owner}`}>
                {deal.owner}
              </RecordLink>
              {deal.team.length > 0 && (
                <>
                  {" "}
                  <HoverCard openDelay={300}>
                    <HoverCardTrigger asChild>
                      <RecordLink
                        aria-label={`${deal.team.length} more on the team`}
                      >
                        +{deal.team.length}
                      </RecordLink>
                    </HoverCardTrigger>
                    <HoverCardContent align="start">
                      <ItemGroup>
                        {deal.team.map((person) => (
                          <Item key={person} size="xs">
                            <ItemContent>
                              <ItemTitle>{person}</ItemTitle>
                            </ItemContent>
                          </Item>
                        ))}
                      </ItemGroup>
                    </HoverCardContent>
                  </HoverCard>
                </>
              )}
            </TableCell>
            <TableCell>{deal.stage}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```
