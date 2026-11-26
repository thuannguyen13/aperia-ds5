# Status

Status shows which state a record is in, such as Draft, Active, or Overdue. See [Color](../foundations/color.md) for the colors an app sets for it.

## Principles

- A status always names its state in a word, and its color only helps people find the state at a glance.
- A table shows a status in its own column, named after the field, such as Stage or Status, with a badge in each cell.
- A page header shows a status as a property, with its label over the badge.
- A card shows a status as a badge after the item's name, and a board shows it as a badge in each column's header.
- A status that people can change sits beside a small button that opens the change. The badge itself never acts as a button.

## The app decides

- Which states get a color, and which show as plain badges.
- Which pair each colored state takes, such as gray for Draft, blue for In Progress, green for Active, amber for Needs Review, and red for Overdue.
- Whether admins pick a color for each option of an option list, from the app's pairs.

## Choosing a form

| Form | Use when |
|---|---|
| Plain badge | A state with no color of its own, such as one stage among many |
| Colored badge | A state people must notice, such as Overdue, Active, or Closed |
| Dot and word | A condition inside a line of text or a dense cell, such as "2 failed" in an import's summary |

## Rules

### 1. Use one word and one color for each state

A state has one word, one color, and one form in the whole app, so people learn it once. A table, the record's page header, a card, and a board column show the same badge for the same state.

- **Do:** Show Overdue as the same red badge in a table and in a page header.
- **Don't:** Write "Overdue" in one place and "Late" in another, or show Active green in the table and blue on the board.

### 2. Use status color only for state

A tinted heading or icon reads as a state that is not there. Keep decoration neutral.

- **Do:** Show a state as a badge in the app's status colors that names it, such as "In Progress".
- **Don't:** Tint a heading or an icon with a status color to decorate it.

### 3. Give the status its own column or property

The record's name stays the name, and the status can be sorted and filtered.

- **Do:** Show the status in its own Status column.
- **Don't:** Write the status into the record's name or subtitle, such as "Acme Renewal (Closed)".

### 4. Put status color only on a badge, a dot beside its word, or an alert

A card, a row, a tile's number, and a switch never take a status color, because their content loses its contrast.

- **Do:** Show the state as a badge on a neutral surface.
- **Don't:** Fill a whole card in the status color, or write a state as red text or a red date.

## Composition

- The library ships no status colors. The app defines its status pairs once in its brand file, from [assets/brand.example.css](../assets/brand.example.css). Each pair is a fill and its text, such as `--color-status-green` and `--color-status-green-foreground`, with Dark values under `.dark`.
- Map each state to its word and its classes in one place in the app, and render [`Badge`](../components/badge.md) from that map on every screen. Never wrap `Badge` in a component of the app's own.

```tsx
const STAGE: Record<Stage, { label: string; className?: string }> = {
  active: { label: "Active", className: "bg-status-green text-status-green-foreground" },
  overdue: { label: "Overdue", className: "bg-status-red text-status-red-foreground" },
  proposal: { label: "Proposal" },
}

const { label, className } = STAGE[record.stage]
<Badge variant={className ? "default" : "outline"} className={className}>{label}</Badge>
```

- A plain badge is `Badge` with `variant="outline"`. A colored badge sets its fill and text through `className`, which wins over the variant's colors.
- A page header takes the badge as a `properties` value, such as `["Stage", <Badge …>]`.
- Build the dot and word in the app from a `span`. The dot takes the pair's deep color, the word stays in the body color, and the dot is hidden from screen readers because the word says the state.

```tsx
<span className="inline-flex items-center gap-1.5">
  <span aria-hidden className="size-1.5 rounded-full bg-status-red-foreground" />
  2 failed
</span>
```

- Put no `bg-status-*` class on a [`Card`](../components/card.md), a `TableRow`, or a tile.
