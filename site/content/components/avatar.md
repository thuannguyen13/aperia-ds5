# Avatar

An avatar helps users recognize a person, a company, a product, or a team at a glance, with its picture or, when it has none, its initials.

## When to use

Use an avatar when both of these hold:
- The thing is a record with an identity of its own, such as a person, a company, a product, or a team.
- Users find the record faster by its picture than by reading its name, or the name is not in view.

It fits beside a name in a table cell, a list, a picker row, or a card, such as an owner or a contact. It also fits the record in a page header, the account in the sidebar, and a stack of pictures. An empty avatar fits a record that has no one yet, such as an unassigned owner.

## When not to use

- For a symbol of an action, a file type, or a thing without an identity of its own, such as a plus or a document, use an [icon](../foundations/icons.md).
- For a status or a count shown as text, such as Active or 3, use a [Badge](badge.md). An avatar's own badge is a dot on its corner that marks one state of that person, such as online.
- For the picture of a file, such as a scanned page, use the image of an [Attachment](attachment.md). An avatar is a record's identity, not a file's preview.

## Principles

- **A group shows three avatars, then a count.** Up to three avatars, then "+N" for the avatars left out, so a group stays compact and users still see how many there are.

## Behavior

- While a picture loads, the avatar shows the initials, and the picture fades in over them once it has loaded. The initials then hide behind the picture.
- A picture that fails to load, or no picture, leaves the initials showing.
- An empty avatar shows a dashed outline in the avatar's shape and no initials.
- The initials scale with the avatar's size, and take the record's colors when the app gives them.
- Avatars in a group overlap, each over the one before it, and the count at the end takes the avatars' size.
- A badge sits on the lower right corner of the avatar as a plain dot at 24px wide and smaller. From 32px wide up, it can hold an icon.
- An avatar takes no focus and no click. Tab passes it.
- A screen reader hears an avatar with a label as an image with that name. Hovering over it shows the name in the browser's own tooltip.
- A screen reader skips an avatar with no label, because the name beside it says who it is.
- A badge is silent to a screen reader, with or without a label.
- A group of avatars with no labels reaches a screen reader as its count alone, such as "+3".

## The app decides

- Whether a record shows a picture or only its initials.
- Which colors each record's initials take, picked from the record's id. See [Color](../foundations/color.md).
- Which size fits the avatar's place.
- Whether an avatar has a badge on its corner, which state it marks, and its color.
- The words of an avatar's label.

## Options

### Sizes

| Size | Height | For |
|---|---|---|
| `2xs` | 16px | A picture inside a chip, such as a record picked in a Combobox with several picks |
| `xs` | 20px | A picker row, or a picture inside a field, such as the record picked in a Combobox |
| `sm` | 24px | A picture beside a name in a table cell, a list, or a card |
| `default` | 32px | The account in the sidebar, as tall as a field |
| `lg` | 40px | A person who leads a block, such as a note's author or a guest's profile |
| `xl` | 48px | The record in a page header |

### Shapes

| Shape | Corners | For |
|---|---|---|
| `circle` | Round | A person, such as a contact or an owner |
| `square` | Rounded corners | A company, a product, or a team |

## Choosing a size

| Rule | Why |
|---|---|
| Use `sm` beside a name in a table cell, a list, or a card. | It sits on one line of text, so a dense list keeps its height. |
| Use `xl` for the record in a page header, and `default` for the account in the sidebar. | The larger the record's place, the larger its picture. |
| Use `xs` inside a field or a picker row, and `2xs` inside a chip. | The picture never grows its container. |
| Use `lg` for a person who leads a block of their own, such as a note's author. | It stands out from the avatars that sit beside names. |

## Rules

### Label an avatar that has no name beside it

Set the label to the record's name, such as "Dana Whitfield". A hover title alone shows the name on hover, but a screen reader still skips the avatar. An avatar with a name beside it takes no label, because the name says who it is.

- **Do:** Label an avatar that stands alone, such as the account's picture when the sidebar is collapsed.
- **Don't:** Leave a lone avatar with initials only, or give it a hover title and no label.

### Take a size from the scale

When no size is exactly right, take the nearest one. A hand-set size leaves the initials, the corners, and the badge at the wrong scale for the picture.

- **Do:** Use the 24px size for an avatar beside a name.
- **Don't:** Make an avatar 28px wide and shrink its initials by hand to fit.

### Say what a badge means in words

Put the state in words, in the avatar's label or in text beside it, such as "Dana Whitfield, online". A badge is a dot, so a screen reader and a person who cannot tell its color apart get nothing from it. See the color rule on [Accessibility](../foundations/accessibility.md).

- **Do:** Write the state beside the name, such as "Online", next to the dot.
- **Don't:** Show a dot whose meaning only its color tells.

### Show a person as a circle and a company, product, or team as a square

The shape tells users the kind of record before they read its name.

- **Do:** Show a person in a circle and a company in a square, such as a contact and the company they work for.
- **Don't:** Put a company in a circle, or a person in a square.

### Show a picture without a frame

A ring, a border, or a shadow on one picture makes it differ from the same picture elsewhere.

- **Don't:** Add a ring, border, or shadow, such as a ring to mark the signed-in user.

### Use one picture for a record everywhere

Give a record the same picture, initials, and colors on every page and in every picker.

- **Do:** Pick the colors from the record's id, so a person's initials have one color on every page.
- **Don't:** Pick the colors by position in a list or by the page, which gives one person two colors.

## Composition

- An `Avatar` holds an `AvatarImage` when the record has a picture, and always an `AvatarFallback`, which shows while the picture loads and when it fails. The fallback holds the initials, written with `getInitials(name)` from `aperia-ds5/format`.
- A lone avatar takes `label`. A `title` is not a label.
- The app's fill and text colors for initials go in `colors`, picked from the record's id.
- A square takes `shape="square"`. No one is `empty`, with the role named in words beside it, such as "No assignee".
- A group is `AvatarGroup`, with `AvatarGroupCount` for the avatars left out.
- A dot on the corner is `AvatarBadge`.
- In a list of records, an avatar sits in an `ItemMedia`. See [Item](item.md).

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:cbf097ddbbad -->

## Usage

```tsx
import { Avatar, AvatarImage, AvatarFallback } from "aperia-ds5"
```

```tsx
<Avatar size="default" shape="circle" label="Dana Whitfield">
  <AvatarImage src="https://github.com/shadcn.png" />
  <AvatarFallback>DW</AvatarFallback>
</Avatar>
```

## Examples

### Default

A picture, with the person's initials under it until it loads.

```tsx
import { Avatar, AvatarImage, AvatarFallback } from "aperia-ds5"

export function AvatarDemo() {
  return (
    <Avatar size="default" shape="circle" label="Dana Whitfield">
      <AvatarImage src="https://github.com/shadcn.png" />
      <AvatarFallback>DW</AvatarFallback>
    </Avatar>
  )
}
```

### Fallback

A record with no picture shows its initials.

```tsx
import { Avatar, AvatarFallback } from "aperia-ds5"

export function AvatarFallback() {
  return (
    <Avatar size="default" shape="circle">
      <AvatarFallback>JD</AvatarFallback>
    </Avatar>
  )
}
```

### Sizes

Six sizes, in a circle and in a square.

```tsx
import { Avatar, AvatarFallback } from "aperia-ds5"

const SIZES = ["2xs", "xs", "sm", "default", "lg", "xl"] as const

export function AvatarSizes() {
  return (
    <div className="flex flex-col gap-3">
      {(["circle", "square"] as const).map((shape) => (
        <div key={shape} className="flex items-center gap-3">
          {SIZES.map((size) => (
            <Avatar key={size} size={size} shape={shape}>
              <AvatarFallback>NP</AvatarFallback>
            </Avatar>
          ))}
        </div>
      ))}
    </div>
  )
}
```

### Colors And Empty

Initials in the app's own colors, and an empty avatar for no one, such as an unassigned owner.

```tsx
import { Avatar, AvatarFallback } from "aperia-ds5"

const TEAL = { fill: "oklch(0.93 0.05 190)", text: "oklch(0.42 0.08 190)" }

export function AvatarColorsAndEmpty() {
  return (
    <div className="flex items-center gap-3">
      <Avatar colors={TEAL}>
        <AvatarFallback>DW</AvatarFallback>
      </Avatar>
      <Avatar empty />
    </div>
  )
}
```

### Broken Image

A picture that fails to load keeps its initials.

```tsx
import { Avatar, AvatarImage, AvatarFallback } from "aperia-ds5"

export function AvatarBrokenImage() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src="/missing-photo.png" />
        <AvatarFallback>DW</AvatarFallback>
      </Avatar>
      <Avatar shape="square">
        <AvatarImage
          src="/missing-logo.png"
          className="bg-white object-contain"
        />
        <AvatarFallback>NP</AvatarFallback>
      </Avatar>
    </div>
  )
}
```

### With Badge

A badge on the avatar's corner, such as an online dot.

```tsx
import { Avatar, AvatarFallback, AvatarBadge } from "aperia-ds5"

export function AvatarWithBadge() {
  return (
    <Avatar size="lg">
      <AvatarFallback>AB</AvatarFallback>
      <AvatarBadge />
    </Avatar>
  )
}
```

### Group

Avatars that overlap, with a count for the rest.

```tsx
import {
  AvatarGroup,
  Avatar,
  AvatarFallback,
  AvatarGroupCount,
} from "aperia-ds5"

export function AvatarGroup() {
  return (
    <AvatarGroup>
      <Avatar>
        <AvatarFallback>AA</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>BB</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>CC</AvatarFallback>
      </Avatar>
      <AvatarGroupCount>+3</AvatarGroupCount>
    </AvatarGroup>
  )
}
```

## Props

### Avatar

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"2xs" \| "xs" \| "sm" \| "default" \| "lg" \| "xl"` | `"default"` | How big the avatar is. `2xs` (16px) is for a picture inside a chip; a picture inside a field is `xs`. |
| `shape` | `"circle" \| "square"` | `"circle"` | A circle for a person, a square for a company, product, or team. |
| `colors` | `{ fill: string; text: string }` |  | The fallback's fill and text, as CSS colors the app picks, such as a pair fixed by the record's id. |
| `empty` | `boolean` | `false` | No one, such as an unassigned owner: a dashed outline in the avatar's shape. |
| `label` | `string` |  | Names an avatar with no name beside it: read aloud and shown on hover. Without it the avatar is hidden from screen readers, as the name next to it says who it is. |
