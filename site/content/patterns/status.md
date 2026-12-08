# Status

Status shows which state a record is in, such as Draft, Active, or Overdue.

## Principles

- **A status is a word first.** It always names its state, and its color only helps users find it at a glance.
- **A status shows a state; it never acts.** A status users can change sits beside a small button that opens the change, so the badge is never mistaken for a button.

## The app decides

- Which states get a color, and which show as plain badges.
- Which pair each non-red colored state takes, such as gray for Draft, blue for In Progress, green for Active, and amber for Needs Review. A red state, such as Overdue, is the `destructive` badge, so the app has no red pair for badges.
- Whether admins pick a color for each option of an option list, from the app's pairs.

## Choosing a form

| Form | Use when |
|---|---|
| Plain badge | A state with no color of its own, such as one stage among many |
| Colored badge | A state users must notice, such as Overdue, Active, or Closed |
| Dot and word | A condition inside a line of text or a dense cell, such as "2 failed" in an import's summary |

## Rules

### Use one word and one color for each state

A table, the record's page header, a card, and a board column show the same badge for the same state, so users learn each state once.

- **Do:** Show Overdue as the same red badge in a table and in a page header.
- **Don't:** Write "Overdue" in one place and "Late" in another, or show Active green in the table and blue on the board.

### Give the status its own column or property

The record's name stays the name, and the status can be sorted and filtered.

- **Do:** Show the status in its own Status column.
- **Don't:** Write the status into the record's name or subtitle, such as "Acme Renewal (Closed)".

### Put status color only on a badge, a dot beside its word, or an alert

A card, a row, a tile's number, and a switch never take a status color, because their content loses its contrast. A tinted heading or icon reads as a state that is not there.

- **Do:** Show the state as a badge on a neutral fill.
- **Don't:** Fill a whole card in the status color, tint a heading or an icon, or write a state as red text or a red date.

## Composition

- The library ships no status colors. The app defines its status pairs once, in its own CSS imported after `aperia-ds5/base.css`. Each pair is a fill and its text, such as `--color-status-green` and `--color-status-green-foreground`, with Dark values under `.dark`, and Tailwind turns each into classes such as `bg-status-green`. Use a pale fill with deep text, and give the same name to the same state in every pair.

```css
@theme {
  --color-status-green: #dcf3e4;
  --color-status-green-foreground: #14663a;
}

.dark {
  --color-status-green: #12331f;
  --color-status-green-foreground: #86dca8;
}
```

- Map each state to its word and its classes in one place in the app, and render [`Badge`](../components/badge.md) from that map on every screen. Never wrap `Badge` in a component of the app's own.

```tsx
const STAGE: Record<Stage, { label: string; variant: "default" | "destructive" | "outline"; className?: string }> = {
  active: { label: "Active", variant: "default", className: "bg-status-green text-status-green-foreground" },
  overdue: { label: "Overdue", variant: "destructive" },
  proposal: { label: "Proposal", variant: "outline" },
}

const { label, variant, className } = STAGE[record.stage]
<Badge variant={variant} className={className}>{label}</Badge>
```

- A plain badge is `Badge` with `variant="outline"`. A red state is `variant="destructive"`. Any other colored badge is `default` with its fill and text through `className`, which wins over the variant's colors.
- A page header takes the badge as a `properties` value, such as `["Stage", <Badge …>]`.
- Build the dot and word in the app from a `span`. The dot takes the pair's deep color, the word stays in the body color, and the dot is hidden from screen readers because the word says the state.

```tsx
<span className="inline-flex items-center gap-1.5">
  <span aria-hidden className="size-1.5 rounded-full bg-status-red-foreground" />
  2 failed
</span>
```
- A card shows a status as a badge after the item's name, and a board shows it as a badge in each column's header.
