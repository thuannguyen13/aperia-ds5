# Item

An item lets users recognize one thing, such as a task or a file, and act on it without opening it.

## When to use

Use an item when all of these hold:
- The things share no columns. Each is a name with a line of detail, not a row of values that users compare.
- Users read the things one after the other and act on one at a time.
- Each thing is a summary, and its full record opens elsewhere, in a sheet or on a page.

It fits tasks, contacts, files, and activity in a card on a record's page, and a notification in a panel. It also fits a
short list in a hover card or a popover, and one linked record that stands alone in a sheet.

## When not to use

- For records that have the same kinds of values, which users compare by scanning down a column, use a
  [Table](table.md). An item has no columns.
- For a titled box that holds a group of things, use a [Card](card.md). The items sit inside the card, and the card
  has the header, the count, and the footer.
- For choices that do something when picked, use a [Dropdown Menu](dropdown-menu.md). A menu closes once users pick, and
  an item stays on the page.
- For one record's own values, which are labels with values, use a [Card](card.md) with its values lined up in one column.

## Principles

- **An item reads in one order.** Media first, then the title and description, then its actions at the end.
- **An item that goes somewhere is a link as a whole.** Users click anywhere on it, so the whole item is the target.

## Behavior

### Layout and sizing

- An item is as wide as its container, on a phone too. Its media sits at the start and its actions at the end, and the
  title and description take the width between them.
- A title or description that is too long for its line ends in "…". It does not push the actions off the row or change
  the item's height. See the long-text rule on [Screen Sizes](../foundations/screen-sizes.md).
- A header or a footer is a row across the item's full width, above or below the media and text.
- In a group, items with no border or fill sit flush, one under the next. Items with a border or a fill have a gap between
  them. A divider can sit between flush items.

### Interaction

- An item is not a control. It takes no focus and does nothing when pressed, and its buttons are Tab stops of their own.
- An item that is a link takes a click anywhere on it and is one Tab stop, which Enter follows. The pointer over it
  fills it.
- A button inside a link item runs its own action and also follows the link.
- A screen reader hears a group as a list and each item in it as a list item. It hears a link item as a link.

## The app decides

- The words of an item's title and its description.
- Whether an item has media, which kind, and which actions.
- Whether an item is a link as a whole.
- What an empty list shows. See [Empty States](../foundations/empty-states.md).

## Options

### Variants

| Variant | Border and fill | For |
|---|---|---|
| `default` | None | An item in a list inside a card or a panel |
| `outline` | A border | An item that stands alone, such as one linked record in a sheet |
| `muted` | A quiet fill | An item set apart inside a card, such as a pinned task |

### Sizes

| Size | Picture | For |
|---|---|---|
| `default` | 40px | An item with a 40px thumbnail or no picture, such as a task in a card |
| `sm` | 32px | An item with a 32px thumbnail |
| `xs` | 24px, with smaller text and padding | An item in a hover card or a popover |

### Media

| Variant | Holds | For |
|---|---|---|
| `icon` | A 16px icon | The kind of thing, such as a file or a task |
| `image` | A square picture | A thumbnail of a thing, such as a document or a product |
| `default` | Anything | A part with its own look, such as an `Avatar` or a checkbox |

## Choosing a variant

The rules run in order, and the first one that fits decides.

| Rule | Why |
|---|---|
| Use `muted` for one item that sits apart in a card. | A fill sets it apart without a second box. |
| Use `outline` for an item alone with no card around it, such as in a sheet. | The border keeps it from fading into the page. |
| Use `default` for the items of a list. | The card around the group already gives it a border. |

## Choosing a size

The rules run in order, and the first one that fits decides.

| Rule | Why |
|---|---|
| Use `xs` in a hover card or a popover. | Its smaller text and padding fit a small panel. |
| Use `sm` for an item with a 32px thumbnail. | The thumbnail follows the item's size, so the picture and the text stay level. |
| Use `default` for every other item. | One size keeps the items of a list level. |

## Choosing a media

| Rule | Why |
|---|---|
| Use `icon` for the kind of thing the item is. | A small icon names the kind without taking room. |
| Use `image` for a thumbnail of a document or a product. | The picture is cut to a square. |
| Use `default` with an `Avatar` for a person or a company. | An avatar keeps its shape and initials. See [Avatar](avatar.md). |

## Composition

- A group of items sits in a Card, on a page, in a sheet, or in a dialog, as the card rule on [Card](card.md) sets. A hover card or a popover is already a panel, so its items sit in it with no card around them.
- A person in an item shows an avatar, not a square thumbnail, as the rule on circles and squares on [Avatar](avatar.md) sets.
- A list of things that happened, such as a record's activity, runs newest first, and each item says what happened, then when and by whom.
- `Item` holds `ItemMedia`, `ItemContent` with `ItemTitle` and `ItemDescription`, and `ItemActions`. `ItemHeader` and
  `ItemFooter` add a row above or below the text.
- `ItemGroup` holds the items as a list, and `ItemSeparator` draws a divider between them. An item in the group is a list
  item with no `role` set.
- An `ItemGroup` goes straight into a [`Card`](card.md), where it runs to the card's edges. See Card for its spacing.
- When a list of items in a card runs past one page, its [`ListPager`](list-pager.md) goes in the card's `CardFooter`, as on [Paging](../patterns/paging.md).
- An item that goes to a page is `asChild` around the app's link. An item with actions of its own takes the link on
  its title instead, because a button inside a link item also follows the link.
- A message or a note in the description is long-form text. See the long-text rule on
  [Screen Sizes](../foundations/screen-sizes.md).
- An action is an icon [`Button`](button.md) in `ItemActions`.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:036863bfcc52 -->

## Usage

```tsx
import {
  Item,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  Button,
} from "aperia-ds5"
```

```tsx
<Item variant={variant} size={size} className="w-96">
  <ItemContent>
    <ItemTitle>Statement Ready</ItemTitle>
    <ItemDescription>
      The May Statement for account 4021 is available to review.
    </ItemDescription>
  </ItemContent>
  <ItemActions>
    <Button variant="outline" size="sm">
      Review
    </Button>
  </ItemActions>
</Item>
```

## Examples

### Default

A title and a description, with an action at the end.

```tsx
import {
  Item,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  Button,
} from "aperia-ds5"

export function ItemDemo() {
  return (
    <Item variant={variant} size={size} className="w-96">
      <ItemContent>
        <ItemTitle>Statement Ready</ItemTitle>
        <ItemDescription>
          The May Statement for account 4021 is available to review.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          Review
        </Button>
      </ItemActions>
    </Item>
  )
}
```

### Variants

```tsx
import { Item, ItemContent, ItemTitle, ItemDescription } from "aperia-ds5"

export function ItemVariants() {
  return (
    <div className="flex w-96 flex-col gap-2">
      {(["default", "outline", "muted"] as const).map((variant) => (
        <Item key={variant} variant={variant}>
          <ItemContent>
            <ItemTitle>Statement Ready</ItemTitle>
            <ItemDescription>{variant}</ItemDescription>
          </ItemContent>
        </Item>
      ))}
    </div>
  )
}
```

### Sizes

```tsx
import { BadgeCheck, ChevronRight } from "lucide-react"
import {
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemActions,
} from "aperia-ds5"

export function ItemSizes() {
  return (
    <div className="flex w-96 flex-col gap-2">
      {(["default", "sm", "xs"] as const).map((size) => (
        <Item key={size} variant="outline" size={size}>
          <ItemMedia variant="icon">
            <BadgeCheck />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Profile verified ({size})</ItemTitle>
          </ItemContent>
          <ItemActions>
            <ChevronRight className="size-4" />
          </ItemActions>
        </Item>
      ))}
    </div>
  )
}
```

### With Icon

An icon beside the text.

```tsx
import { ShieldAlert } from "lucide-react"
import {
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  Button,
} from "aperia-ds5"

export function ItemWithIcon() {
  return (
    <Item variant="outline" className="w-96">
      <ItemMedia variant="icon">
        <ShieldAlert />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Security Alert</ItemTitle>
        <ItemDescription>
          New sign-in detected from an unrecognized device.
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button variant="outline" size="sm">
          Review
        </Button>
      </ItemActions>
    </Item>
  )
}
```

### With Image

A picture in place of the icon.

```tsx
import {
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  Button,
} from "aperia-ds5"

const logo =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="22" fill="#0058cc"/><path d="M20 34h24M32 22v24" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`
  )

export function ItemWithImage() {
  return (
    <Item variant="outline" className="w-96">
      <ItemMedia variant="image">
        <img src={logo} alt="" />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>Northwind Payments</ItemTitle>
        <ItemDescription>Invited you to the Billing workspace.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm">Accept</Button>
      </ItemActions>
    </Item>
  )
}
```

### As Link

The whole item is a link.

```tsx
import { FileText, ChevronRight } from "lucide-react"
import {
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
} from "aperia-ds5"

export function ItemAsLink() {
  return (
    <Item variant="outline" asChild className="w-96">
      <a href="#">
        <ItemMedia variant="icon">
          <FileText />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Billing Policy</ItemTitle>
          <ItemDescription>
            Read how late fees and grace periods are applied.
          </ItemDescription>
        </ItemContent>
        <ItemActions>
          <ChevronRight className="size-4" />
        </ItemActions>
      </a>
    </Item>
  )
}
```

### With Header And Footer

A row over the text, and a row under it.

```tsx
import {
  Item,
  ItemHeader,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemFooter,
  Button,
} from "aperia-ds5"

export function ItemWithHeaderAndFooter() {
  return (
    <Item variant="outline" className="w-96">
      <ItemHeader>
        <span className="text-xs text-muted-foreground">Invoice #1042</span>
        <span className="text-xs text-muted-foreground">Due 06/01/2026</span>
      </ItemHeader>
      <ItemContent>
        <ItemTitle>Acme Corp</ItemTitle>
        <ItemDescription>Monthly service fee for May.</ItemDescription>
      </ItemContent>
      <ItemFooter>
        <span className="font-medium">$1,250.00</span>
        <Button size="sm">Pay Now</Button>
      </ItemFooter>
    </Item>
  )
}
```

### Group

Items in a group, with a separator between them.

```tsx
import { FileText } from "lucide-react"
import {
  ItemGroup,
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemSeparator,
} from "aperia-ds5"

export function ItemGroup() {
  return (
    <ItemGroup className="w-96">
      <Item>
        <ItemMedia variant="icon">
          <FileText />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>April Statement</ItemTitle>
          <ItemDescription>Closed 04/30/2026</ItemDescription>
        </ItemContent>
      </Item>
      <ItemSeparator />
      <Item>
        <ItemMedia variant="icon">
          <FileText />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>May Statement</ItemTitle>
          <ItemDescription>Closed 05/31/2026</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  )
}
```

## Props

### Item

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "outline" \| "muted"` | `"default"` | Whether the item has no border or fill (`default`), a border (`outline`), or a fill (`muted`). |
| `size` | `"default" \| "sm" \| "xs"` | `"default"` | The item's size. |
| `asChild` | `boolean` | `false` | Renders the item as its child, such as a link, so the whole item is that element. |

### ItemMedia

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "icon" \| "image"` | `"default"` | What the media holds: an icon, or a picture. |
