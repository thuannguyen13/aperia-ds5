# Badge

A badge gives a record's state, or a short fact about it, in a word or two that users can pick out at a glance.

## When to use

Use a badge when all of these hold:
- The label is a word or two that names the state of one thing, or one fact about it.
- The thing it describes is already on screen, and the badge sits beside it.
- Users read the label. Nothing happens when they press it, except on a badge that is a link.

It fits a record's state in a table or a page header, a person's role beside their name, and a count. It also fits a
reference that opens when pressed, such as a ticket number, as a link badge.

## When not to use

- For something users press to do, such as Retry or Change Status, use a [Button](button.md). A badge shows
  information and does nothing when pressed. A status that users can change has a small button beside its badge.
- For a message that explains or asks for something, such as why a record is closed, use an [Alert](alert.md). A badge
  holds a word or two.
- For a count on a sidebar entry, such as unread items, use the `SidebarMenuBadge` of the [Sidebar](sidebar.md).
- For a dot on an avatar's corner, such as online, use the `AvatarBadge` of an [Avatar](avatar.md).
- For a condition inside a line of text or a dense cell, such as "2 failed", use a dot and a word. See
  [Status](../patterns/status.md).

## Principles

- **A badge sits beside what it describes.** Such as a record's name or a table cell, so users read it as part of that thing.

## Behavior

- A badge is one line. Its text never wraps.
- Beside text in a row, a badge keeps its whole label and the text beside it is cut first. Alone in a container
  narrower than its label, the label ends in "…", and nothing else shows the full text.
- A screen reader reads a badge as plain text, so its word carries the state. A plain badge cannot be focused and does
  nothing when pressed or hovered.
- A badge that is a link takes Tab like any link and opens on Enter. A badge in the link color underlines on hover,
  and a badge with no fill or border takes a fill.

## The app decides

- Which states get a color, which pair each takes, and which stay plain. See [Status](../patterns/status.md).
- Whether a badge has an icon before its word.
- The words of each badge. See [Copy](../foundations/copy.md).

## Options

### Variants

| Variant | Emphasis | For |
|---|---|---|
| `default` | Filled | A state users must notice that is not red, such as Active, with the state's color pair |
| `secondary` | Filled, quiet | A neutral fact beside a name, such as a role or a count |
| `destructive` | Tinted red | A red state, such as Overdue or Failed |
| `outline` | Border | A state with no color of its own, such as Inactive |
| `ghost` | No fill or border | A label that reads as part of its line, such as a record's name that opens the record |
| `link` | Link color | A reference that opens when pressed, such as a ticket number |

## Choosing a variant

The rules run in order, and the first one that fits decides.

| Rule, in order | Example | Why |
|---|---|---|
| Use `link` for a reference to another item. | A ticket number | The link color, and the underline on hover, tell users it opens. |
| Use `ghost` for a name in a line of text that opens its record. | A person's name in a note | It keeps the text's color, and only a link around it reacts to the pointer. |
| Use `destructive` for every red state. | Overdue, Failed, Rejected | One red badge for every red state means the app needs no red pair. |
| Use `default` only with the state's color pair, never bare, for a state users must notice that is not red. | Active, Closed | Bare, `default` is the primary blue, which marks action and selection, so the badge reads as a button. |
| Use `outline` for a state with no color of its own. | Inactive, Draft | Its border shows on a white card and on the gray page. |
| Use `secondary` for a fact about a record that is not its state. | A role, a count | Its fill is quiet, so it never competes with a state. |

## Rules

### Keep a badge to a word or two

A badge never wraps, so a longer label is cut to "…" and its meaning is lost. Put a longer message in text or an
[Alert](alert.md).

- **Do:** Name the state in a word or two, such as Needs Review.
- **Don't:** Write a sentence in a badge, such as the reason a proposal is waiting.

## Composition

- A red state is `destructive`, with no color class. Any other colored badge is `Badge` with the app's pair through
  `className`, never a raw palette color such as `bg-amber-100`, rendered from one map of states. See
  [Status](../patterns/status.md).
- The link of a badge that opens something goes inside it through `asChild`, which keeps the link's own menu and new-tab
  behavior. The badge's own hover is the only hover it needs.
- An icon comes first and takes `data-icon="inline-start"`. See [Icons](../foundations/icons.md).
- A badge with only an icon takes `role="img"` and an `aria-label` with the state's word.
- A badge takes no `truncate`, `w-fit`, or width class, because it already ends in "…" and cuts to its container.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:615905e1c83f -->

Guidance: [Status](../patterns/status.md)

## Usage

```tsx
import { Badge } from "aperia-ds5"
```

```tsx
<Badge>Badge</Badge>
```

## Examples

### Default

A short label beside other content. Use the controls to try the types.

```tsx
import { Badge } from "aperia-ds5"

export function BadgeDemo() {
  return <Badge>Badge</Badge>
}
```

### Variants

The six types.

```tsx
import { Badge } from "aperia-ds5"

export function BadgeAllVariants() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Renders the child, such as a link, in place of a `span`, and gives it the badge's look. |
| `variant` | `"default" \| "secondary" \| "destructive" \| "outline" \| "ghost" \| "link"` | `"default"` | The type of badge. Apps color a badge with `className` when it shows a status. |
