# Command

A command menu lets users reach a page, a record, or an action by typing part of its name, without browsing to it.

## When to use

Use a command menu when all of these hold:
- Users know the name of what they want, so typing it is faster than browsing for it.
- Picking an item does something, such as opening a record, running an action, or adding an item to a list, and does
  not set the value of a field.
- The items sit in one list, in groups, and users pick one at a time.

It fits the search of the whole app, which opens a record of any kind. It also fits a list tied to one button, such as
a list of fields to add to a form, in a popover.

## When not to use

- For the value a field holds, such as a prospect on an opportunity, use a [Combobox](combobox.md). It keeps the pick in
  its field, and a command menu leaves nothing behind.
- For up to 10 short labels that set a field, which users scan and do not search, use a [Select](select.md).
- For a few actions on one thing, such as Edit and Delete, which need no typing, use a
  [Dropdown Menu](dropdown-menu.md).
- For narrowing the rows of a list on the page, use the search in the [List Toolbar](list-toolbar.md). It changes the
  rows in place, and a command menu opens a result.

## Behavior

### Layout and sizing

- The list shows at most 10 items under the search field, and scrolls the rest. In a dialog on a phone, it takes the height under the field instead.
- An item's text stays on one line and ends in "…" when it is longer than the list is wide.
- From the tablet width up, the menu in a dialog is 576px wide. The dialog's top edge stays a third of the way down the screen, so the field does
  not move as the list grows and shrinks.
- On a phone, a dialog fills the screen, and its list takes the height under the field.
- On a touch screen, the search field is 36px tall and takes taps on 40px, and each item is at least 36px tall. With a mouse, they are 32px.
- The search field's text takes an input's size, by the text-size sentence on [Input](input.md).

### Interaction

- A menu in a dialog or a popover opens with focus in the field.
- The first item is marked as the menu opens. Typing narrows the list to the items that hold the typed letters in
  order, whatever their case, such as "cdr" for Calendar. The first match is marked after every change.
- Groups with no match leave the list, and so do the dividers between groups.
- The up and down arrows move the mark one item at a time, across groups. They stop at the first and the last item.
  Home and End mark the first and the last.
- Enter or a click picks the marked item. The pointer over an item marks it.
- Tab does nothing in a dialog, because the field is its only stop. The items are not stops.
- A disabled item is dimmed, takes no click, and the arrow keys skip it.
- Escape does nothing in a menu on a page and clears nothing. In a dialog it closes the dialog, and so does a click
  outside it. Closing the dialog clears the field, so it opens empty the next time.
- When a dialog closes, focus returns to what opened it, such as the Search button, or the field users were in when they pressed ⌘K.
- A screen reader hears the field as a combobox with its list, and each item as an option, with the marked one selected.
- A screen reader hears a dialog by its title and description, which do not show.
- A screen reader hears the line for no match as it appears.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Empty field | Every group and item, with the first item marked | Type, or move the mark and pick |
| Typed | Only the matching items, with the first one marked | Change the text, move the mark, or pick |
| No match | The no-match line in place of the list | Change the text. Enter picks nothing. |
| Item disabled | The item dimmed | Nothing on the item. The mark skips it. |

## The app decides

- What picking an item does, such as opening a page, running an action, or adding to a list.
- Whether the app filters the list itself, such as with results from a server.
- Whether an item shows a picture or icon, a line of detail, or a shortcut at its end.
- The words of the field's placeholder and of the no-match line.
- The title and description a screen reader hears for a dialog.

## Choosing a layout

| Rule | Why |
|---|---|
| Use a dialog for a search that opens from anywhere in the app, by a button or ⌘K. | It sits over the page, keeps its field in one place, and fills a phone. |
| Use a [Popover](popover.md) for a list tied to one button on the page, such as the button that adds a field. | The list opens beside the button it belongs to. |

## Composition

- In search, each group's heading names the kind of item below it, as [Global Search](../patterns/global-search.md) sets. When nothing matches, a line says so, in the words of the search empty state on [Empty States](../foundations/empty-states.md).
- `Command` holds `CommandInput`, then `CommandList` with a `CommandEmpty` and one or more `CommandGroup`s. A
  `CommandSeparator` sits between groups, a `CommandShortcut` at an item's end, and each `CommandItem` takes `onSelect`.
- `CommandDialog` is the dialog alone. Its child is a `Command`, and an item outside a `Command` fails. Set its `title`
  and `description`, such as "Search", because the defaults name a command palette.
- The app-wide search is a `CommandDialog` that `SidebarSearch` or `TopBarSearch` opens, built as
  [Global Search](../patterns/global-search.md) says.
- A list that the app filters itself, such as server results, sets `shouldFilter={false}` on `Command`, so the list is
  not filtered twice.
- An item's text needs no wrapper of its own, because a long name ends in "…" by itself.
- A menu in a popover goes straight in `PopoverContent`, which sets its padding.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:90defe2b33ba -->

## Usage

```tsx
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
} from "aperia-ds5"
```

```tsx
<Command className="w-[min(24rem,85vw)] rounded-lg shadow-md ring-[0.5px] ring-border">
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem>
        <CalendarIcon />
        <span>Calendar</span>
      </CommandItem>
      <CommandItem>
        <LayoutDashboardIcon />
        <span>Dashboard</span>
      </CommandItem>
      <CommandItem>
        <SearchIcon />
        <span>Search</span>
      </CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Settings">
      <CommandItem>
        <UsersIcon />
        <span>Team</span>
        <CommandShortcut>⌘T</CommandShortcut>
      </CommandItem>
      <CommandItem>
        <SettingsIcon />
        <span>Settings</span>
        <CommandShortcut>⌘S</CommandShortcut>
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

## Examples

### Default

Groups of items with icons and shortcuts, and a line for when nothing matches.

```tsx
import {
  CalendarIcon,
  LayoutDashboardIcon,
  SearchIcon,
  UsersIcon,
  SettingsIcon,
} from "lucide-react"
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
} from "aperia-ds5"

export function CommandDemo() {
  return (
    <Command className="w-[min(24rem,85vw)] rounded-lg shadow-md ring-[0.5px] ring-border">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <CalendarIcon />
            <span>Calendar</span>
          </CommandItem>
          <CommandItem>
            <LayoutDashboardIcon />
            <span>Dashboard</span>
          </CommandItem>
          <CommandItem>
            <SearchIcon />
            <span>Search</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <UsersIcon />
            <span>Team</span>
            <CommandShortcut>⌘T</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            <span>Settings</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
```

### With Files

A list of files.

```tsx
import { FileIcon } from "lucide-react"
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "aperia-ds5"

export function CommandWithFiles() {
  return (
    <Command className="w-[min(24rem,85vw)] rounded-lg shadow-md ring-[0.5px] ring-border">
      <CommandInput placeholder="Search files..." />
      <CommandList>
        <CommandEmpty>No files found.</CommandEmpty>
        <CommandGroup heading="Recent files">
          <CommandItem>
            <FileIcon />
            <span>report-q4.pdf</span>
          </CommandItem>
          <CommandItem>
            <FileIcon />
            <span>budget-2026.xlsx</span>
          </CommandItem>
          <CommandItem>
            <FileIcon />
            <span>roadmap.docx</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}
```

## Props

### Command

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `shouldFilter` | `boolean` | `true` | Set to `false` when the app filters the list itself, such as with results from a server. |

### CommandDialog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Whether the dialog is open. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when the dialog opens or closes. |
| `title` | `string` | `"Command Palette"` | The dialog's name for a screen reader. It does not show. |
| `description` | `string` | `"Search for a command to run..."` | The dialog's description for a screen reader. It does not show. |
| `className` | `string` |  |  |
| `showCloseButton` | `boolean` | `false` |  |

### CommandInput

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` |  | Shown while the field is empty. |
| `value` | `string` |  | The text typed, for a field the app controls. |
| `onValueChange` | `(value: string) => void` |  | Called with the text as users type. |

### CommandItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` |  | The text the item is searched by. It defaults to the item's own text. |
| `onSelect` | `(value: string) => void` |  | Called with the item's `value` when users choose it. |
| `disabled` | `boolean` |  | Stops users from choosing the item. |
