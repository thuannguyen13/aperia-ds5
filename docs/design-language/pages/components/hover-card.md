# Hover Card

A hover card shows a read-only summary of what users point at, such as a person's link or a count, so they learn more
without leaving the page.

## When to use

Use a hover card when all of these hold:
- Users point at one link or value, and the summary describes that one thing.
- Everything in the summary is also on the record's page or elsewhere on the screen, so users who never see the card
  lose only a convenience.
- The summary is read-only and fits in a few lines or rows.

It fits a person or a company in a table cell, everyone behind a stack of pictures, and the latest notes behind a
count of notes.

## When not to use

- For a name or one short detail about a control, use a [Tooltip](tooltip.md). A hover card is a summary of several
  lines or rows about a record.
- For a button, a link, or a field that users need to finish a task, use a [Popover](popover.md). A popover opens when
  users press its button, so a touch screen shows it and the keyboard reaches what is in it.
- For a record's own content, use the record's page, which the link opens.

## Behavior

### Layout and sizing

- A hover card opens on the side and alignment in Options, under the link and lined up with its start by default. A
  card with no room on its side opens on the opposite one.
- A card is 288 wide, and never wider than the screen, keeping 8 from its edges. It is as tall as its summary up to the
  room on the screen, and the summary scrolls inside past it.

### Interaction

- A card opens after users point at its trigger for 700 milliseconds, and after the keyboard has stayed on the trigger
  for the same time. The app can set a shorter wait.
- A card closes shortly after the pointer leaves, and the pointer can move from the trigger onto the card without
  closing it. Pressing the trigger, pressing Escape, and pressing Tab each close the card.
- Focus stays on the trigger while the card is open and never moves into it, so the keyboard reaches nothing in the
  card.
- A touch screen has no pointing to open a card. In Chrome, a tap on a link or a button focuses it, and the card then opens
  after its wait and stays until users tap elsewhere. Other touch browsers can differ, so users cannot count on the
  card.
- A screen reader is not told that the trigger has a card. The card has no role, and the trigger names it nowhere.

## The app decides

- How long users point before the card opens, such as 300 milliseconds in a table.
- How wide the card is, when its summary needs a different width.
- Which side and alignment it takes, when the default does not fit the link's place.

## Options

### Alignments

| Alignment | Lines up with | For |
|---|---|---|
| `start` | The start of the link | A link in a line of text or a table cell |
| `center` | The middle of the link | A link alone in the middle of a row |
| `end` | The end of the link | A link at the right edge of the screen |

### Sides

| Side | Opens | For |
|---|---|---|
| `bottom` | Under the link | A link in a table or a line of text |
| `top` | Above the link | A link at the bottom of the screen |
| `right` | Beside the link, toward the end | A value with free space beside it, such as a count on a card |
| `left` | Beside the link, toward the start | A link at the right edge of the screen |

## Choosing an alignment

The rules run in order.

| Rule, in order | Why |
|---|---|
| Use `end` for a link at the right edge of the screen or a card. | A card aligned to its start would shift left to stay on the screen and no longer line up with the link. |
| Keep the default, `start`, for every other link. | The card's edge lines up with the link's start, so users see whose summary it is. |

## Choosing a side

| Rule | Why |
|---|---|
| Use `bottom` for a link in a table or a line of text. | The card opens under what users are reading, not over it. |
| Use `right` for a value with free space beside it, such as a count on a card. | The card opens into the free space and covers neither the line below nor the text. |
| Use `top` for a link at the bottom of the screen. | The card opens on the side with room, so it does not jump to the other side as it opens. |
| Use `left` for a link at the right edge of the screen. | The card opens into the free space beside the link. |

## Rules

### Put a hover card on a link or a button

Users on a keyboard open a card by focusing its trigger. Tab skips a value that is plain text, so its card never opens
for them.

- **Do:** Put the card on a link or a button, such as a person's name that opens their page.
- **Don't:** Put the card on plain text that Tab skips, such as a count of notes.

### Keep a hover card read-only

The pointer can move onto the card, but focus never enters it, so the keyboard cannot reach a link or a button inside.

- **Do:** Show facts that users read, such as a person's name, role, and company.
- **Don't:** Put something to press in the card, such as an Email button.

### Put nothing in a hover card that only it shows

Everything in a hover card is also on the record's page or elsewhere on the screen. A screen reader is not told the
card exists, and a touch screen cannot be counted on to open it.

- **Do:** Show a person's name, role, and company, which the person's page also shows.
- **Don't:** Show a direct line that the person's page leaves out.

## Composition

- `HoverCard` holds `HoverCardTrigger` and `HoverCardContent`. `HoverCardTrigger` takes `asChild` around the record's
  link.
- The link is the app's own link, so users can still open it in a new tab.
- A trigger that is neither a link nor a button, such as a count in a `span`, takes `tabIndex={0}`.
- In a table cell, the trigger is a `RecordLink`, so it is in the Link color like everything else users can click in a
  cell. See [Table](table.md).
- A list in the card is [`Item`](item.md) rows in an `ItemGroup`.
- A card that the app opens itself, such as on a tap, takes `open` and `onOpenChange`.
- A shorter wait before the card opens is `openDelay` on `HoverCard`, in milliseconds.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:cae6b042b373 -->

## Usage

```tsx
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  Avatar,
  AvatarFallback,
} from "aperia-ds5"
```

```tsx
<HoverCard>
  <HoverCardTrigger asChild>
    <a
      href="#"
      className="text-sm font-medium underline underline-offset-4 hover:text-foreground"
    >
      @aperia
    </a>
  </HoverCardTrigger>
  <HoverCardContent>
    <div className="flex gap-3">
      <Avatar>
        <AvatarFallback>AP</AvatarFallback>
      </Avatar>
      <div className="space-y-1">
        <h4 className="text-sm font-semibold">@aperia</h4>
        <p className="text-xs text-muted-foreground">
          Building the future of risk management — since 2019.
        </p>
        <p className="text-xs text-muted-foreground">San Francisco, CA</p>
      </div>
    </div>
  </HoverCardContent>
</HoverCard>
```

## Examples

### Default

A preview of a linked record, opened by pointing at the link.

```tsx
import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
  Avatar,
  AvatarFallback,
} from "aperia-ds5"

export function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a
          href="#"
          className="text-sm font-medium underline underline-offset-4 hover:text-foreground"
        >
          @aperia
        </a>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="flex gap-3">
          <Avatar>
            <AvatarFallback>AP</AvatarFallback>
          </Avatar>
          <div className="space-y-1">
            <h4 className="text-sm font-semibold">@aperia</h4>
            <p className="text-xs text-muted-foreground">
              Building the future of risk management — since 2019.
            </p>
            <p className="text-xs text-muted-foreground">San Francisco, CA</p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
```

### With Details

A preview with a title, a summary, and facts, opened sooner and above its trigger.

```tsx
import { HoverCard, HoverCardTrigger, HoverCardContent } from "aperia-ds5"

export function HoverCardWithDetails() {
  return (
    <HoverCard openDelay={200}>
      <HoverCardTrigger asChild>
        <button className="text-sm font-medium text-link underline underline-offset-4">
          Issue #1042
        </button>
      </HoverCardTrigger>
      <HoverCardContent side="top">
        <div className="space-y-2">
          <h4 className="text-sm font-semibold">
            Authentication bug in login flow
          </h4>
          <p className="text-xs text-muted-foreground">
            Users are being redirected to a 404 page after OAuth callback.
            Affects production.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="rounded-full bg-destructive/20 px-2 py-0.5 text-destructive">
              High
            </span>
            <span>Opened 2 days ago</span>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `closeDelay` | `number` | `100` | How long after users move away before the card closes, in milliseconds. |
| `openDelay` | `number` | `700` | How long users point at the trigger before the card opens, in milliseconds. |
