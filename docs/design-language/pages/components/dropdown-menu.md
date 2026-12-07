# Dropdown Menu

A dropdown menu keeps related actions or options out of the way until users need them, so a screen stays uncluttered and each action stays one click away.

## When to use

Use a dropdown menu when all of these hold:
- Users choose among two or more actions or options, which would crowd the screen as buttons.
- Each choice has a short label and does or sets something as soon as users pick it.
- Users open it on purpose from a button, choose, and carry on.

It fits the actions of a record or a row behind More Actions, such as Edit, Reassign, and Delete. A row with more than two actions fits it, as the row-actions rule on [Data Table](data-table.md) says. It also fits the account's actions, such as Settings and Log Out, and a setting or a view picked from a button, such as the columns a table shows.

## When not to use

- For one action alone, use a [Button](button.md). A menu around one item costs a click and hides the action.
- For a value in a form, which the field shows once picked, use a [Select](select.md).
- For a panel with fields, filters, or text that users read and edit, rather than items that run when picked, use a [Popover](popover.md).

## Principles

- **More Actions sits at the end.** A record's or a row's menu opens from a More Actions button at the end of its row or header, so users find it in the same place everywhere.
- **Related items stay together.** A divider separates each group of related items, so users scan the menu by group.

## Behavior

### Layout and sizing

- A menu opens under its button, lined up with the button's start edge unless the app aligns it to the center or the end.
- A menu is as wide as its widest item, at least as wide as its button and 128px wide, and at most 320px wide, at every width. A longer item ends in "…". See the long-text rule on [Screen Sizes](../foundations/screen-sizes.md).
- On a phone, a menu moves sideways to stay inside the screen.
- A menu taller than the room under its button scrolls inside the screen.
- A menu shows at most 10 items, and scrolls to the others.
- A submenu opens beside its item.
- On a touch screen, each item is at least 36px tall. With a mouse, it is 32px.

### Interaction

- A click, or Enter, Space, or the down arrow while the button has focus, opens the menu. The up arrow does not.
- Focus moves to the first item when the keyboard opens the menu. A click puts focus on the menu itself, and the down arrow then moves it to the first item.
- The arrow keys move between items, and Home and End move to the first and the last. The arrows stop at either end. Typing letters jumps to the item that starts with them.
- Tab does nothing while the menu is open, so focus stays inside it.
- Enter, Space, or a click on an item runs its action and closes the menu. A checkbox or radio item closes it too.
- Escape or a click outside closes the menu with no action, and focus returns to the button.
- While the menu is open, the page behind it does not scroll and takes no clicks.
- The right arrow, or hovering the item, opens a submenu. The left arrow closes it and returns to its item. Escape closes the submenu and the menu with it.
- A blocked item stays in its place and takes focus. Its reason opens beside it on hover or focus, and Enter does nothing, so the menu stays open. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- A screen reader hears the button as opening a menu, open or closed. It hears each item as a menu item, and a checkbox item as checked or not.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Closed | The button | Open the menu |
| Open | The menu under the button, with the page behind it unreachable | Move between items, type to jump, choose one, or close the menu |
| Item with a check | A check at the item's end, for a setting that is on or the one view that is chosen | Choose it again, or another, which closes the menu |
| Item that cannot be chosen | The item dimmed | Nothing |
| Blocked item | The item dimmed, with its reason beside it on hover or focus | Read the reason. The menu stays open. |

## The app decides

- Which button opens the menu, a text button or the More Actions icon button.
- Whether items show an icon before the label.
- Whether a menu of settings stays open while users turn on several.
- Whether related items sit in groups under labels.

## Options

### Items

| Item | What it does | For |
|---|---|---|
| `DropdownMenuItem` | Runs an action and closes the menu | An action, such as Edit or Export |
| `DropdownMenuCheckboxItem` | Turns a setting on or off, shown by a check | A setting, such as a column a table shows |
| `DropdownMenuRadioItem` | Picks one of a set, shown by a check | A view, such as Table or Board |
| `DropdownMenuSub` | Opens a second menu beside its item | A group of related actions, such as Export As |

### Item variants

| Variant | Look | For |
|---|---|---|
| `default` | Plain text | An action that loses nothing for good, such as Edit or Log Out |
| `destructive` | Red text | An action that loses saved data or work for good, such as Delete Prospect |

### Alignments

| Align | The menu's edge | For |
|---|---|---|
| `start` | Lines up with the button's left edge | A button at the left of its area, such as a filter menu at the start of a toolbar |
| `center` | Centers on the button | A button alone in the middle of its box |
| `end` | Lines up with the button's right edge | A button at the right end of a row, a header, or a card, such as More Actions |

## Choosing an item

The first rule that fits decides.

| Rule, in order | Example | Why |
|---|---|---|
| Use `DropdownMenuSub` for a group of related actions that would make the menu long. | Export As, with CSV and Excel | A second menu keeps the first one short. |
| Use `DropdownMenuCheckboxItem` for a setting users turn on or off. | A table's Show Columns | Its check shows the state. An item that flips between Show and Hide does not. |
| Use `DropdownMenuRadioItem` for one choice among a short set. | Table or Board | Its check marks the one that is on. |
| Use `DropdownMenuItem` for every other action. | Edit, Reassign, Delete | It runs at once and closes the menu. |

## Choosing a variant

| Rule | Example | Why |
|---|---|---|
| Use `destructive` for an item that loses saved data or work for good, as the destructive-color rule on [Confirmations and Delete](../patterns/confirmations-and-delete.md) defines. | Delete Prospect, Remove Member | Red kept for real losses still stops users. |
| Use `default` for every other item. | Log Out, Archive with Undo | Red on a safe item teaches users to ignore it. |

## Choosing an alignment

| Rule | Why |
|---|---|
| Use `end` for a button at the right end of a row, a header, or a card. | The menu stays inside the right edge it opens from. |
| Use `start` for a button at the left of its area, such as a filter menu at the start of a toolbar. | The menu stays inside the left edge it opens from. |

## Rules

### End the menu with its destructive item, after a divider

A destructive item among the others sits next to actions users press often. See the row-actions rule on [Data Table](data-table.md) for a row's menu.

- **Do:** End a menu with its destructive item, after a divider, such as Delete after Edit and Reassign.
- **Don't:** Put a destructive item among the others, such as Delete between Edit and Reassign.

### Leave a menu's width to its items

A menu fits its widest item, up to its maximum. A width set on it cuts a label that fits, or leaves a gap beside a short one.

- **Do:** Leave the width alone, so the menu is as wide as its longest label, such as Reassign to Another Owner.
- **Don't:** Set a width on the menu, such as a width narrower than Reassign to Another Owner.

### Label every group or none

When a menu labels one group, label every group. A group with no label under a labeled one reads as part of it.

- **Do:** Label both groups of a sort menu, such as Sort By over the columns and Direction over Ascending and Descending.
- **Don't:** Label the columns Sort By and leave Ascending and Descending with no label under them.

### Keep submenus to one level

A submenu inside a submenu is hard to hit with a pointer and hard to follow on a touch screen. Group a long menu with labels and dividers instead.

- **Do:** Put a group of related actions in one submenu, such as Export As with CSV and Excel.
- **Don't:** Open a third menu from inside a submenu.

## Composition

- `DropdownMenu` holds `DropdownMenuTrigger` and `DropdownMenuContent`. The content holds `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, and `DropdownMenuGroup`.
- The trigger takes `asChild` around a `Button`. An icon-only trigger is an icon `Button` in a [`Tooltip`](tooltip.md) named More Actions. See the icon-button tooltip rule on [Button](button.md).
- Set no width on `DropdownMenuContent`. It fits its items, so a width class from an older version, such as `w-auto` or `w-56`, is removed.
- A row's menu is the More Actions menu that [Data Table](data-table.md) sets. A record page's menu is [`RecordActions`](app-shell.md). The account's menu is one the app builds, as [Sidebar](sidebar.md) shows.
- An action blocked on this record stays in the menu as a `BlockedMenuItem`, which gives its reason. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- To keep a menu of checkbox items open while users turn on several, call `event.preventDefault()` in each item's `onSelect`, as the Columns menu of [`DataTable`](data-table.md) does.
- A menu has no limit on its items. A long one groups them with `DropdownMenuLabel` and `DropdownMenuSeparator`.
- A destructive item asks first. See [Confirmations and Delete](../patterns/confirmations-and-delete.md).

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:2b1e70950af8 -->

## Usage

```tsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  Button,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuShortcut,
} from "aperia-ds5"
```

```tsx
<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Open Menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuGroup>
      <DropdownMenuItem>
        <User />
        Profile
        <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <CreditCard />
        Billing
        <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
      </DropdownMenuItem>
      <DropdownMenuItem>
        <Settings />
        Settings
        <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
      </DropdownMenuItem>
    </DropdownMenuGroup>
    <DropdownMenuSeparator />
    <DropdownMenuItem>
      <LogOut />
      Log out
      <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

## Examples

### Default

A menu of actions under a button, with a label, shortcuts, and a destructive item last.

```tsx
import { User, CreditCard, Settings, LogOut } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  Button,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuShortcut,
} from "aperia-ds5"

export function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User />
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCard />
            Billing
            <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings />
            Settings
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOut />
          Log out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

### With Checkbox Items

Items that switch an option on or off.

```tsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  Button,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from "aperia-ds5"

export function DropdownMenuWithCheckboxItems() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">View Options</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked>
          Show toolbar
        </DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem>Show sidebar</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem checked>
          Show status bar
        </DropdownMenuCheckboxItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

### With Radio Items

Items of which one is chosen.

```tsx
import {
  DropdownMenu,
  DropdownMenuTrigger,
  Button,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "aperia-ds5"

export function DropdownMenuWithRadioItems() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Select Theme</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Theme</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value="system">
          <DropdownMenuRadioItem value="light">Light</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="dark">Dark</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="system">System</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

### With Submenu

An item that opens a second menu.

```tsx
import { ChevronRight } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  Button,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuSeparator,
} from "aperia-ds5"

export function DropdownMenuWithSubmenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">More Options</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>New File</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <ChevronRight />
            Share
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Copy Link</DropdownMenuItem>
            <DropdownMenuItem>Email</DropdownMenuItem>
            <DropdownMenuItem>Slack</DropdownMenuItem>
          </DropdownMenuSubContent>
        </DropdownMenuSub>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
```

## Props

### DropdownMenu

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Whether the menu is open. Set it with `onOpenChange` to control the menu. |
| `defaultOpen` | `boolean` |  | Whether the menu starts open, when it holds its own state. |
| `onOpenChange` | `(open: boolean) => void` |  | Called with the new state when the menu opens or closes. |

### DropdownMenuContent

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"start" \| "center" \| "end"` | `"start"` | Which edge of the trigger the menu lines up with. |
| `sideOffset` | `number` | `4` | The gap between the trigger and the menu, in pixels. |
| `collisionPadding` |  | `8` |  |

### DropdownMenuItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inset` | `boolean` |  | Indents the item to line up with items that have an icon or a check. |
| `variant` | `"default" \| "destructive"` | `"default"` | `destructive` marks an item that deletes or removes something. |
