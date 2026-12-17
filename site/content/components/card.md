# Card

A card sets a group of related items apart from what surrounds it, so users can scan it or act on it as one unit.

## When to use

Use a card when both of these hold:
- The items belong together, such as the rows of a table, a list of records, or a group of values.
- Users scan the group or act on it as a unit, rather than reading a single item or filling in a form's fields one by one.

A group keeps its card wherever it shows, on a page, in a sheet, or in a dialog. A record's Activity is a card on the record's page, and the same card in its View All sheet.

## When not to use

- For a part set apart inside a card, use a [divider](separator.md), space, or the muted fill. A card never sits inside another card, and a menu or a popover holds no card either.
- For the fields that users fill in, use a [Field](field.md) with no card. How fields are grouped is the app's decision. Rows in a form that users add to and remove still take a card, as Choosing a separation on [Surfaces and Elevation](../foundations/surfaces-and-elevation.md) sets.
- For one thing in a list, such as a contact, use an [Item](item.md).
- For one number that users check at a glance, use a tile.
- For a message that users must notice, such as a warning, use an [Alert](alert.md). A tinted card does not read as an alert.

## Principles

- **A footer speaks for the whole card.** It holds a line about the whole card, such as when it was last updated, so users never read it as part of the last item.

## Behavior

- A card is as wide as its container and as tall as its content. In a column with a set height it keeps its content's height, so the page or the sheet scrolls and the card does not.
- With an action, the description runs the header's whole width, under the action too.
- A title too long for its line ends in "…". A description wraps in full, even a word with no spaces. See the long-text rule on [Screen Sizes](../foundations/screen-sizes.md).
- A table or a list of items placed straight in the card runs to the card's edges, and a list's text keeps the title's line. A card that holds only one of them has no space above or below it.
- A footer sits flush with the card's bottom edge, under a divider.
- A card is not a control. It takes no focus and does nothing when pressed.

## The app decides

- Which groups of items get a card, on a page, in a sheet, or in a dialog.
- Whether a card has a header, an action, a footer, or a chevron that collapses it.
- How fields and text are grouped, such as under headings or in sections.

## Options

### Sizes

| Size | Padding and title | For |
|---|---|---|
| `default` | 16px, with a 16px title | A card on a page, in a sheet, or in a dialog |
| `sm` | 12px, with a 14px title | A card in a narrow space, such as a board column or a side column |

## Choosing a size

| Rule | Why |
|---|---|
| Use `default` for every card of a page, a sheet, or a dialog. | Cards side by side keep their first lines level. |
| Use `sm` for a card in a narrow space, such as a board column or a side column. | Less padding leaves the content its width. |

## Rules

### Head every card the same way

Put the title and the action on the header's one row, so cards side by side have their first lines level. When the card's list has no toolbar, put Add in that row too, never under the list. The title has no count beside it.

- **Do:** Put the title and the action on one row, such as Tasks and Add.
- **Don't:** Build a header by hand, such as a title as large as the page title with a count beside it and a button under it.

### Hide content with the title, not text buttons

Make the title the button, and put a chevron at the header's right edge, after the count and any action. Show and Hide buttons take room in the header and differ from card to card.

- **Do:** Let users select the title to hide a card's content, such as a table, with the chevron at the right edge.
- **Don't:** Add Show and Hide buttons to the header.

### Put tabs inside the card

Put the tabs under the header. Tabs above the card look as if they switch the page.

- **Do:** Put tabs under the card's title, such as Notes and Calls in an Activity card.
- **Don't:** Float tabs above the card they switch, such as Notes and Calls above Activity.

### Give a card a header only when its group needs a name

When a page, a sheet, or a dialog holds several groups, such as a record's Details, Tasks, and Contacts, give each card a header with its title. Leave the header out when the page header or the sheet's or dialog's title already names the group, so the name shows once.

- **Do:** Leave the header out when the page header names the group, such as a Prospects page's table.
- **Don't:** Title the card with the name the page header already shows, such as Prospects under a page titled Prospects.

### Line labeled values up in one column

When a card holds labeled values, such as a record's owner and stage, give every label the same width, so the values start at one edge.

- **Do:** Start the values at one edge, such as Proposal and 11/18/2026 beside Stage and Last Contacted.
- **Don't:** Write a value as "Label: value" text, so each value starts where its label ends.

### Label what a tile's number counts

Say what the number counts in the tile's label. A number takes no status color. See the rule on status color, on [Status](../patterns/status.md).

- **Do:** Name what the number counts, such as Overdue Tasks above a 3.
- **Don't:** Show a number with no label, such as a 3 alone.

### Shrink a figure to fit its tile

When a figure is wider than its tile, make the figure smaller, never cut or broken. A figure cut with "…" or split across lines reads as another amount. See the long-text rule on [Screen Sizes](../foundations/screen-sizes.md).

- **Do:** Shrink a figure until the whole amount shows, such as $1,234,567,890 in a narrow tile.
- **Don't:** End a figure in "…" or break it in the middle, such as $1,234,… in a narrow tile.

## Composition

- Build every card's header the same way, as the titled card recipe does. `CardHeader` holds the title and `CardAction`. A card's title has no count beside it. The card takes no gap or vertical padding of its own, so hiding a part takes that part's space with it.
- A title sits 16px from the card's top, sides and whatever comes under it (12px in a small card), and an action centered on its line adds no height.
- In a collapsible header, the title button's `after:absolute after:inset-0` covers the header. The chevron is the header's last item, and an action sits above the button with `relative z-10`.
- A card with no header holds only its table or its `CardContent`.
- A list that shares the page with other sections takes a title in its card, with no divider under it. See [Data Table](data-table.md).
- A [`Table`](table.md) goes straight inside the card, with no `CardContent`. Other content goes in `CardContent`.
- [`DataTable`](data-table.md) draws the box around its table itself, so a list page's table takes no `Card` around it.
- When a card holds a list that runs past one page, put its pager in the card's footer, as Data Table does. That footer keeps the card's `card` fill rather than the muted one, and is as tall as a row, so it reads as the end of the list. Any other card uses its footer only for a line about the card.
- A switch between layouts of the card's content, such as Chart and Grid, goes in `CardAction`, as the rule to give each control one place on [App Shell](../foundations/app-shell.md) sets.
- [`Tabs`](tabs.md) go in `CardContent`.
- An [`ItemGroup`](item.md) goes straight in the card, with no negative margins.
- Set a part apart inside a card with `bg-muted/50`. The fill runs from edge to edge, and the part's text keeps the title's line with `px-4`.
- An empty card holds an empty state. See [Empty States](../foundations/empty-states.md).
- Give the card an `id` when a link elsewhere opens the page at it.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:a8fbc8b99c4d -->

## Usage

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "aperia-ds5"
```

```tsx
<Card size="default" className="w-80">
  <CardHeader>
    <CardTitle>Details</CardTitle>
    <CardDescription>The prospect's main facts.</CardDescription>
  </CardHeader>
  <CardContent>
    <p className="text-muted-foreground">Owner: Dana Whitfield</p>
  </CardContent>
</Card>
```

## Examples

### Default

A title and a description over the content.

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "aperia-ds5"

export function CardDemo() {
  return (
    <Card size="default" className="w-80">
      <CardHeader>
        <CardTitle>Details</CardTitle>
        <CardDescription>The prospect's main facts.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Owner: Dana Whitfield</p>
      </CardContent>
    </Card>
  )
}
```

### Titled

The card every Aperia page uses: a title and an action on one row, and a table that runs to the edges.

```tsx
import { PlusIcon } from "lucide-react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  Button,
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  RecordLink,
} from "aperia-ds5"

const TASKS = [
  { name: "Send the pricing proposal", due: "11/24/2026" },
  { name: "Review the signed agreement", due: "11/27/2026" },
]

export function CardTitled() {
  return (
    <Card className="w-[28rem] max-w-full gap-0 py-0">
      <CardHeader className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 py-4">
        <div className="flex flex-wrap content-center items-baseline gap-x-3">
          <CardTitle role="heading" aria-level={2}>
            Tasks
          </CardTitle>
        </div>
        <CardAction className="ml-auto flex items-center gap-2 self-center">
          <Button variant="outline">
            <PlusIcon />
            Add Task
          </Button>
        </CardAction>
      </CardHeader>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Task</TableHead>
            <TableHead>Due</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {TASKS.map((task) => (
            <TableRow key={task.name}>
              <TableCell>
                <RecordLink
                  href="#"
                  onClick={(event) => event.preventDefault()}
                >
                  {task.name}
                </RecordLink>
              </TableCell>
              <TableCell>{task.due}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}
```

### Collapsible

The title is the button, its click area is the whole header, and the chevron sits at the right edge after the count and any action.

```tsx
import * as React from "react"
import { ChevronDownIcon } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "aperia-ds5"

export function CardCollapsible() {
  const [open, setOpen] = React.useState(true)
  const contentId = React.useId()
  return (
    <Card className="w-[28rem] max-w-full gap-0 py-0">
      <CardHeader className="relative flex items-center gap-x-2 py-4">
        <CardTitle role="heading" aria-level={2}>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={contentId}
            onClick={() => setOpen(!open)}
            className="flex cursor-pointer items-center rounded-sm outline-none after:absolute after:inset-0 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Notes
          </button>
        </CardTitle>
        {/* Last on the row. The title button covers it, so it takes no click. */}
        <ChevronDownIcon
          aria-hidden
          className={`pointer-events-none ml-auto size-4 text-muted-foreground transition-transform ${open ? "" : "-rotate-90"}`}
        />
      </CardHeader>
      {/* `contents` only while open, as it would override `hidden`. */}
      <div
        id={contentId}
        hidden={!open}
        className={open ? "contents" : undefined}
      >
        <CardContent className="pb-4 text-muted-foreground">
          Send the pricing proposal by Friday.
        </CardContent>
      </div>
    </Card>
  )
}
```

### With Footer

A footer under the content, with a line about the whole card.

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "aperia-ds5"

export function CardWithFooter() {
  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Tasks</CardTitle>
        <CardDescription>Open tasks for this account.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">
          Send the pricing proposal by Friday.
        </p>
      </CardContent>
      <CardFooter>
        <p className="text-muted-foreground">Updated 11/24/2026</p>
      </CardFooter>
    </Card>
  )
}
```

### Small

The small size, for a card in a narrow space.

```tsx
import { Card, CardHeader, CardTitle, CardContent } from "aperia-ds5"

export function CardSmall() {
  return (
    <Card size="sm" className="w-72">
      <CardHeader>
        <CardTitle>Small Card</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">Updated 11/24/2026</p>
      </CardContent>
    </Card>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "sm"` | `"default"` | `"sm"` is for a card in a narrow space. |
