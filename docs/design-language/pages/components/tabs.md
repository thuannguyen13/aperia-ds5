# Tabs

Tabs let users move between related views of the same thing in one place, so each view stays within reach without a new page.

## When to use

Use tabs when all of these hold:
- The views belong to one thing, such as a record, a card, or a panel, and users see one at a time in the same place.
- Users can open the views in any order, and switching loses nothing and sends nothing.
- The set is short, with labels of one or two words, so every tab shows in one row.

It fits a card's views, such as Notes and Calls in an Activity card, and a panel's, such as Unread and All in the notifications panel. It fits a record's page split into views, such as Overview and Activity, when the app chooses tabs over cards. It also fits the sections of a settings page, in a list beside the section's panel.

## When not to use

- For sections on one page that users open and close under their headings, so several can be open at once, use an [Accordion](accordion.md).
- For one section that users show or hide, rather than one view among several, use a [Collapsible](collapsible.md).
- For moving between the app's pages, which are not views of one thing, use a [Sidebar](sidebar.md).
- For switching how the same data is laid out, such as Table or Board, which changes the form and not the content, use a [Toggle Group](toggle-group.md).

## Principles

- **A tab is named for its view.** One or two words, so users pick a view at a glance.

## Behavior

### Layout and sizing

- The tabs sit in a row above their view, or in a column beside it.
- Each tab is as wide as its label, and a label stays on one line. The row does not wrap.
- A row that fits its container is as wide as its tabs.
- A row of tabs wider than its container fills the container and no more, and its tabs scroll sideways inside it, with no scrollbar.
- Selecting a tab past the row's edge, by a click or the arrow keys, scrolls it into view, without moving the page.
- A tab selected when the page opens shows in the row.
- Only the selected tab's view is on the page. The content of the other views is not rendered.
- On a touch screen, each tab is 36px tall, and the track grows around the tabs. With a mouse, the track is 32px.

### Interaction

- A click on a tab selects it and shows its view at once. Nothing is saved or sent.
- Tab moves focus onto the selected tab, and the next Tab moves it into that tab's view. Shift+Tab returns to the selected tab.
- In a row, the left and right arrows move focus to the next tab and select it, so its view shows as focus lands. At either end they go on to the other end. Home and End go to the first and the last tab.
- A tab that cannot be selected takes no click and no focus, and the arrow keys skip it.
- A screen reader hears the set as a list of tabs, each tab as selected or not, and the view as a tab panel.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Not selected | The label, muted | Select it |
| Selected | The label marked, as the variant does, with its view under or beside the tabs | Read the view, or select another tab |
| Focused | A ring around the tab, when users reach it with the keyboard | Select it with the arrow keys or a click |
| Disabled | The label dimmed | Nothing, and the arrow keys skip it |

## The app decides

- Which tab starts selected.
- Whether the selected tab is kept in the page's address, so a link opens the same view.
- Whether a tab shows an icon before its label.

## Options

### Variants

| Variant | Look | For |
|---|---|---|
| `default` | A gray track, with the selected tab raised on it | Views of a card's or a section's content, such as Notes and Calls |
| `line` | No track, with an underline under the selected tab | Tabs in a popover or a compact panel, such as Unread and All |

### Orientations

| Orientation | Layout | For |
|---|---|---|
| `horizontal` | A row above the view | Every set of views, such as Summary and Activity |
| `vertical` | A column beside the view | A list of sections that is too long for a row, such as Settings |

## Choosing a variant

| Rule | Why |
|---|---|
| Use `line` for tabs in a popover or a compact panel header. | A gray track is heavy in a small panel. |
| Use `default` for every other set of tabs. | The track shows the views as one control. |

## Choosing an orientation

| Rule | Why |
|---|---|
| Use `vertical` for the sections of a settings page. | A long list of sections does not fit across the top. |
| Use `horizontal` for every other set of tabs. | Views read in one line, left to right. |

## Rules

### Keep what users need first outside the tabs

A view behind a tab stays unseen until someone selects it. Put the facts users need on every visit above the tabs.

- **Do:** Keep the facts users need on every visit above the tabs, such as a record's status above Notes and Calls.
- **Don't:** Hide those facts in a tab, such as a record's status in a tab named Details.

### Use tabs for views users visit in any order

Tabs let users jump to any view. Steps users take in order need a place that says which step is next.

- **Do:** Make each view one that users can open first, such as Notes and Calls.
- **Don't:** Make steps into tabs, such as Step 1, Step 2, and Step 3.

### Keep the set of tabs within one row

A row wider than its container scrolls, so the tabs past its end stay hidden until users scroll to them, and users may never know they are there. Give each view a short label, and leave a view out of the set before the row runs past its container.

- **Do:** Give each view a label of one or two words, such as Notes and Calls.
- **Don't:** Add tabs until the row runs past its container, such as one tab for each task.

### Put a view's controls on the tabs

When an action changes one view and that view's list has no list toolbar, put the action at the end of the tabs row. A control that limits or lays out one view, such as a date range, goes there even when its list has a toolbar. Either shows only while its view is selected, so users never see it act on another view. A list with a toolbar keeps its actions in the toolbar. See the rule to give each control one place on [App Shell](../foundations/app-shell.md).

- **Do:** Put an action for one view at the end of the tabs row, shown only with that view.
- **Don't:** Put a view's action in the card's title row, where it shows on every tab.

## Composition

- A record page's tabs sit under its [Page Header](../patterns/page-header.md), before its cards. Write each label in Title Case, as [Copy](../foundations/copy.md) sets.
- `Tabs` holds a `TabsList` of `TabsTrigger`s and one `TabsContent` for each. A trigger and its content share a `value`.
- Tabs that the app keeps in the page's address take `value` and `onValueChange`. Tabs that hold their own state take `defaultValue`.
- A `TabsList` for a popover or a panel takes `variant="line"`. A list in a column takes `orientation="vertical"` on `Tabs`.
- A tab users cannot open takes `disabled`. Its reason shows through a [`ReasonTooltip`](reason-tooltip.md).
- A view's action or control sits after the `TabsList`, in a row with it, and renders only while its view is selected.
- A tab with an icon takes the icon as its first child, with `data-icon="inline-start"`.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:93dfa57a1c42 -->

## Usage

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "aperia-ds5"
```

```tsx
<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Account settings.</TabsContent>
  <TabsContent value="password">Change your password.</TabsContent>
  <TabsContent value="settings">Manage your settings.</TabsContent>
</Tabs>
```

## Examples

### Default

Tabs with a content area under each.

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "aperia-ds5"

export function TabsDemo() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account settings.</TabsContent>
      <TabsContent value="password">Change your password.</TabsContent>
      <TabsContent value="settings">Manage your settings.</TabsContent>
    </Tabs>
  )
}
```

### Line

The line variant, which underlines the selected tab.

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "aperia-ds5"

export function TabsLine() {
  return (
    <Tabs defaultValue="account">
      <TabsList variant="line">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account settings.</TabsContent>
      <TabsContent value="password">Change your password.</TabsContent>
      <TabsContent value="settings">Manage your settings.</TabsContent>
    </Tabs>
  )
}
```

### Vertical

Tabs in a column beside their content.

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "aperia-ds5"

export function TabsVertical() {
  return (
    <Tabs defaultValue="account" orientation="vertical">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account settings.</TabsContent>
      <TabsContent value="password">Change your password.</TabsContent>
      <TabsContent value="settings">Manage your settings.</TabsContent>
    </Tabs>
  )
}
```

### With Icons

An icon before each label.

```tsx
import { Smile } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "aperia-ds5"

export function TabsWithIcons() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">
          <Smile />
          Account
        </TabsTrigger>
        <TabsTrigger value="password">
          <Smile />
          Password
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account settings.</TabsContent>
      <TabsContent value="password">Change your password.</TabsContent>
    </Tabs>
  )
}
```

### Disabled

A tab users cannot select.

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "aperia-ds5"

export function TabsDisabled() {
  return (
    <Tabs defaultValue="account">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="settings" disabled>
          Settings
        </TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account settings.</TabsContent>
      <TabsContent value="password">Change your password.</TabsContent>
      <TabsContent value="settings">Manage your settings.</TabsContent>
    </Tabs>
  )
}
```

## Props

### Tabs

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` |  | The `value` of the tab that is selected, for tabs the app controls. |
| `defaultValue` | `string` |  | The `value` of the tab that starts selected, for tabs that keep their own state. |
| `onValueChange` | `(value: string) => void` |  | Called with the `value` of the tab users select. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Whether the tabs run in a row or in a column. |

### TabsList

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "line"` | `"default"` | `"line"` marks the selected tab with an underline in place of a fill. |

### TabsTrigger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (required) | `string` |  | Names the tab, and its `TabsContent` has the same `value`. |
| `disabled` | `boolean` |  | Stops users from selecting the tab. |
