# Sheet

A sheet gives users room to read or work through more than the page can hold, while the page they came from stays in view behind it.

## When to use

Use a sheet when all of these hold:
- The content belongs to the page users are on, so they return to that page when they close the sheet.
- The content needs more room than the page gives it, or would crowd the page.
- Users read it, or work through it, and then go back, rather than moving on to another page.

It fits the full list behind a card's View All, the full text of a note or an email, and a record's preview.

## When not to use

- For a form that adds or edits a record, use a [Sheet Form](sheet-form.md). It is a sheet with the form's body and footer built in. Opening a record's form in a sheet is Aperia's convention, so users find it in the same place in every app. See [Forms in Sheets](../patterns/forms-in-sheets.md).
- For a record's details or a preview in a view with several panes, use a pane beside the list. See the rule to show details in a pane on [App Shell](../foundations/app-shell.md).
- For a record with related content of its own, such as a prospect with contacts and activity, use the record's own page. See [Page Layout](../foundations/page-layout.md).
- For a task or a review that users finish before they go on, use a [Dialog](dialog.md), which holds it in the middle of the screen.
- For a question that confirms an action before it runs, such as a delete, use an [Alert Dialog](alert-dialog.md).
- For a few controls tied to one button, which open beside it and dim nothing, use a [Popover](popover.md).

## Principles

- **The title names what the sheet shows.** The record or the list, with a line under it for context, such as who wrote a note and when.

## Behavior

### Layout and sizing

- From the tablet width up, a sheet floats with a margin to every edge of the screen it faces, over a dimmed window. On a phone, a sheet from any edge fills the screen. See [Screen Sizes](../foundations/screen-sizes.md) for the widths.
- From the tablet width up, a sheet from the left or right is 576px wide and as tall as the screen less its margin, however little it holds. A sheet from the top or bottom spans the screen's width less its margin and is as tall as its content, up to 85% of the screen's height.
- When a software keyboard opens over the page, the sheet's bottom edge rises to the keyboard's top, and the field being typed in scrolls into view. A sheet from the bottom sits above the keyboard, and a sheet from the side gets shorter.
- A header with the title stays at the top and a footer with the buttons stays at the bottom. What sits between them scrolls, in a body the sheet adds, so the sheet has one scrollbar however long the content is.
- A form in a sheet, even one the app writes as its own component, takes the sheet's padding once, and its footer stays at the bottom while its fields scroll.
- An action that changes how the sheet is shown, such as Open in Split View, sits on the title's line just before the ×, and is as tall as the ×. The title ends in "…" before it.
- A title longer than its line ends in "…". The description wraps in full, even a word with no spaces. See the long-text rule on [Screen Sizes](../foundations/screen-sizes.md).
- From the tablet width up, a sheet the app widens grows up to the screen less its margins, and no further.
- From the tablet width up, a sheet from the left or right that has another sheet open over it moves 16px away from its edge and shrinks a little. It returns when that sheet closes. Each sheet under the top one is pushed back once, by the same amount. A sheet from the top or bottom stays in place, and on a phone the sheet underneath stays in place, covered by the one on top. With reduced motion, the sheet underneath stays in place.

### Interaction

- A sheet slides in from its edge when users press its trigger, or when the app opens it. The page behind it cannot be scrolled or pressed, and a screen reader skips it.
- The × at the top right of the header, Escape, and a click on the dimmed window each close the sheet. A sheet with no × still closes on Escape and on a click outside it. Close in the footer closes it too.
- Focus moves into the sheet as it opens. It goes to the first control in view, with the caret at the end of a field and its text not selected. When the body scrolls and holds no control, such as a long read-only list, focus goes to the body, so the arrow keys scroll it.
- Tab moves through the sheet's controls in order, the header's action, the body's, then the footer's buttons, then the ×, and wraps back to the start. It never reaches the page behind.
- When a sheet that was opened from its trigger button closes, focus returns to that button. A sheet that the app opens from its own state, such as from a View All link, gives focus back to the button that opened it. From a menu item, focus goes back to the menu's button.
- A screen reader hears a dialog named by the sheet's title, and described by its description when it has one.
- A sheet opened from inside a sheet slides in over it, with its own dimmed layer, and pushes the sheet underneath back. Escape and the × close only the top one, and focus returns to the control that opened it.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Open | The sheet over the dimmed window, with its header, body, and footer | Read, and close the sheet |
| Taller than the screen | The header and footer in place, and the body scrolled, with one scrollbar | Scroll the body with the wheel or the keys. Tab reaches the body when it holds no control. |
| Over another sheet | The second sheet over the first, under a second dimmed layer. From the tablet width up, the first sheet is pushed back, a little toward the middle and a little smaller | Work in the top sheet. Closing it brings the first back to its place. |

A sheet has no working or refused state of its own. A form in a sheet has them, and [Sheet Form](sheet-form.md) shows them.

## The app decides

- Which edge it opens from.
- How wide it is, when it needs more than the default.
- Whether it has a description under its title.
- Whether it has a footer, and the words of its buttons.
- Whether its header holds an action that changes how it is shown, and whether that action shows on a phone.
- Whether closing needs a check first, such as for text users typed.

## Options

### Sides

| Side | Opens from | For |
|---|---|---|
| `right` | The right edge | A record's details or a preview, such as a note's full text |
| `left` | The left edge | A panel that opens from a button at the start of the screen |
| `bottom` | The bottom edge | A panel that opens from a bar at the bottom of the screen |
| `top` | The top edge | A panel that opens from a bar at the top of the screen |

## Choosing a side

On a phone every sheet fills the screen, so the side matters from the tablet width up. The rules run in order, and the first one that fits decides.

| Rule, in order | Why |
|---|---|
| Use `right` for details, a preview, a list, and every form. | It is Aperia's convention, so users look for a record's panel at one edge in every app, and the start of the page stays in view. |
| Use `left`, `bottom`, or `top` only for a panel that opens from a button at that edge of the screen. | A panel opens from the edge its button sits on. |

## Rules

### Keep a sheet's buttons in its footer

Put every button of a sheet in its footer, with Close, an Outline button, at the end of the row. Buttons that end the content scroll out of view when the content is long. The one exception is an action that changes how the sheet is shown, such as Open in Split View, which sits in the header beside the ×.

- **Do:** Put the buttons in the sheet's footer, such as Close under a long list.
- **Don't:** End the content with a row of buttons, such as Close after a long list.

### Scroll only the sheet's middle

Put a long list or text straight between the header and the footer. A wrapper that scrolls on its own catches the mouse wheel and leaves a second scrollbar inside the sheet.

- **Do:** Put a long list straight in the sheet, such as a card's full activity.
- **Don't:** Wrap the list in a box with its own height or scroll, such as a scroll area.

## Composition

- `Sheet` holds `SheetTrigger` and `SheetContent`. `SheetContent` holds `SheetHeader` with `SheetTitle` and an optional `SheetDescription`, then the content, then an optional `SheetFooter`.
- `SheetAction` in `SheetHeader`, after the title, holds a `ghost` [`Button`](button.md) at `size="sm"` with an icon and a label, as tall as the ×. A phone shows it, and an app hides it with `className` when the action has no use there, such as a split view.
- `SheetTrigger` takes `asChild` around the button that opens the sheet, so focus returns to it. See [Accessibility](../foundations/accessibility.md).
- `SheetFooter` puts its buttons in a row at its end, under a divider like the header's, and on a phone stacks them with the action on top. Close is a [`Button`](button.md) with the Outline variant inside `SheetClose`.
- A sheet needs no wrapper around its content, and no divider under its header. Both come with it.
- A wider sheet takes `sm:max-w-*` on `SheetContent`, such as `sm:max-w-2xl`. A plain `max-w-*` loses to the default.
- A list of items in a sheet sits in a [`Card`](card.md), as Card's file sets out.
- A record's form is [`SheetForm`](sheet-form.md) under the `SheetHeader`, not a hand-built form. It checks for unsaved changes before the sheet closes.
- `onBeforeClose` on `Sheet`, or `useBeforeClose` in any part inside it, checks before a close users ask for, with how they asked. Return false to keep the sheet open. A close the app makes itself, by setting `open` to false, is not checked.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:e0ad23965fd2 -->

## Usage

```tsx
import {
  Sheet,
  SheetTrigger,
  Button,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  Card,
  CardContent,
  SheetFooter,
  SheetClose,
} from "aperia-ds5"
```

```tsx
<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">View Details</Button>
  </SheetTrigger>
  <SheetContent>
    <SheetHeader>
      <SheetTitle>Northwind Payments</SheetTitle>
      <SheetDescription>Card issuing and acquiring.</SheetDescription>
    </SheetHeader>
    <Card>
      <CardContent>
        <dl className="text-sm">
          {[
            ["Owner", "Dana Whitfield"],
            ["Stage", "Proposal"],
          ].map(([label, value]) => (
            <div
              key={label}
              className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] items-baseline gap-4 py-1"
            >
              <dt className="wrap-anywhere text-muted-foreground">{label}</dt>
              <dd className="min-w-0 wrap-anywhere">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
    <SheetFooter>
      <SheetClose asChild>
        <Button variant="outline">Close</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>
```

## Examples

### Default

Details beside the page, in a Card the title names, with a Close button in the footer.

```tsx
import {
  Sheet,
  SheetTrigger,
  Button,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  Card,
  CardContent,
  SheetFooter,
  SheetClose,
} from "aperia-ds5"

export function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">View Details</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Northwind Payments</SheetTitle>
          <SheetDescription>Card issuing and acquiring.</SheetDescription>
        </SheetHeader>
        <Card>
          <CardContent>
            <dl className="text-sm">
              {[
                ["Owner", "Dana Whitfield"],
                ["Stage", "Proposal"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] items-baseline gap-4 py-1"
                >
                  <dt className="wrap-anywhere text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="min-w-0 wrap-anywhere">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
```

### From Left

A sheet from the left edge.

```tsx
import {
  Sheet,
  SheetTrigger,
  Button,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "aperia-ds5"

export function SheetFromLeft() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Left Sheet</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
          <SheetDescription>Go to a page.</SheetDescription>
        </SheetHeader>
        <nav>
          {["Dashboard", "Prospects", "Pipeline", "Settings"].map((item) => (
            <Button key={item} variant="ghost" className="w-full justify-start">
              {item}
            </Button>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
```

### From Bottom

A sheet from the bottom edge.

```tsx
import {
  Sheet,
  SheetTrigger,
  Button,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from "aperia-ds5"

export function SheetFromBottom() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Bottom Sheet</Button>
      </SheetTrigger>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Export Data</SheetTitle>
          <SheetDescription>Choose a format.</SheetDescription>
        </SheetHeader>
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1">
            CSV
          </Button>
          <Button variant="outline" className="flex-1">
            Excel
          </Button>
          <Button variant="outline" className="flex-1">
            JSON
          </Button>
        </div>
        <SheetFooter className="p-4">
          <SheetClose asChild>
            <Button variant="outline">Cancel</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
```

## Props

### Sheet

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open` | `boolean` |  | Whether the sheet is open, for one the app opens and closes itself. |
| `defaultOpen` | `boolean` |  | Whether it starts open, for one that keeps its own state. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when it opens or closes. |
| `onBeforeClose` | `(reason: CloseReason) => boolean \| Promise<boolean>` |  | Checks before a close users ask for, by Cancel, the ×, Escape or a click outside, with how they asked. Return false to keep the sheet open. Parts inside add their own checks with `useBeforeClose`. |

### SheetContent

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"right"` | The edge the sheet slides in from. |
| `showCloseButton` | `boolean` | `true` | Whether the × at the top right shows. |
| `className` | `string` |  | To widen a left or right sheet, set `sm:max-w-*` here, such as `sm:max-w-2xl`. A plain `max-w-*` loses to the default. |
