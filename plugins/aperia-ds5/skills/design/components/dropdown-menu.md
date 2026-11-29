# Dropdown Menu

A dropdown menu lists actions or options under a button.

## When to use

- A record's or a row's actions behind More Actions, such as Edit, Reassign, and Delete.
- The account's actions, such as Settings and Log Out.
- A setting or a view picked from a button, such as the columns a table shows.

## When not to use

- For a value in a form, use a [Select](select.md).
- For actions that open on right-click, use a [Context Menu](context-menu.md).
- For menus that stay in a row on screen, use a [Menubar](menubar.md).
- For a panel with fields or filters, use a [Popover](popover.md).
- For a single action, use a [Button](button.md).

## Principles

- A menu opens under its button and lists its items, one line each.
- A menu is as wide as its widest item, up to a maximum. A longer label ends in "…".
- A menu stays on the screen. On a phone it moves to keep both edges in view.
- Selecting an item closes the menu and runs the action.
- A divider separates groups of related items.

## The app decides

- Which items a menu holds, and their order.
- Whether items show an icon before the label.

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
| Use `DropdownMenuCheckboxItem` for a setting people turn on or off. | A table's Show Columns | Its check shows the state. An item that flips between Show and Hide does not. |
| Use `DropdownMenuRadioItem` for one choice among a short set. | Table or Board | Its check marks the one that is on. |
| Use `DropdownMenuItem` for every other action. | Edit, Reassign, Delete | It runs at once and closes the menu. |

## Choosing a variant

| Rule | Example | Why |
|---|---|---|
| Use `destructive` for an item that loses saved data or work for good, as [Confirmations and Delete](../patterns/confirmations-and-delete.md) 2 defines. | Delete Prospect, Remove Member | Red kept for real losses still stops people. |
| Use `default` for every other item. | Log Out, Archive with Undo | Red on a safe item teaches people to ignore it. |

## Choosing an alignment

| Rule | Why |
|---|---|
| Use `end` for a button at the right end of a row, a header, or a card. | The menu stays inside the right edge it opens from. |
| Use `start` for a button at the left of its area, such as a filter menu at the start of a toolbar. | The menu stays inside the left edge it opens from. |

## Rules

### 1. End the menu with its destructive item, after a divider

A destructive item among the others sits next to actions people press often. See [Tables](../patterns/tables.md) 3 for a row's menu.

- **Do:** End a record's menu with Delete, after a divider.
- **Don't:** Put Delete between Edit and Reassign.

### 2. Show one action as a button, not as a menu of one item

A menu around a single action costs a click and hides the action.

- **Do:** Show an Export button when Export is the only action.
- **Don't:** Hide Export alone behind More Actions.

### 3. Keep submenus to one level

A submenu inside a submenu is hard to hit with a pointer and hard to follow on a touch screen. Group a long menu with labels and dividers instead.

- **Do:** Put Export As in the menu, with CSV and Excel in its submenu.
- **Don't:** Open a third menu from inside the submenu.

## Composition

- `DropdownMenu` holds `DropdownMenuTrigger` and `DropdownMenuContent`. The content holds `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, and `DropdownMenuGroup`.
- The trigger takes `asChild` around a `Button`. An icon-only trigger is an icon `Button` in a [`Tooltip`](tooltip.md) named More Actions. See [Button](button.md) 1.
- Set no width on `DropdownMenuContent`. It fits its items.
- A row's menu is the More Actions menu of [Tables](../patterns/tables.md) 3. A record page's menu is [`RecordActions`](app-shell.md). The account's menu is `AppAccount`.
- An action blocked on this record stays in the menu as a `BlockedMenuItem`, which gives its reason. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md).
- A menu has no limit on its items. A long one groups them with `DropdownMenuLabel` and `DropdownMenuSeparator`.
- A destructive item asks first. See [Confirmations and Delete](../patterns/confirmations-and-delete.md).

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:92cf8e17ed12 -->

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
    <Button variant="outline">Open menu</Button>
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
        <Button variant="outline">Open menu</Button>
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
        <Button variant="outline">View options</Button>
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
        <Button variant="outline">Select theme</Button>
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
        <Button variant="outline">More options</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>New file</DropdownMenuItem>
        <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <ChevronRight />
            Share
          </DropdownMenuSubTrigger>
          <DropdownMenuSubContent>
            <DropdownMenuItem>Copy link</DropdownMenuItem>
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

### DropdownMenuItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `inset` | `boolean` |  | Indents the item to line up with items that have an icon or a check. |
| `variant` | `"default" \| "destructive"` | `"default"` | `destructive` marks an item that deletes or removes something. |
