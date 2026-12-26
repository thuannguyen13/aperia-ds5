# Combobox

A combobox helps users find one or several records or values in a long list by typing part of a name.

## When to use

Use a combobox when any of these holds:
- The list has more than 10 options, so typing finds one faster than scanning does.
- The options are records that users know by name, not labels they recognize at a glance.
- Users add to the list as they pick, because the record they want may not exist yet.

It fits a prospect on an opportunity, a person on a sales team, and a template for a new task. With several picks, which show as chips in the field, it fits the products of an opportunity.

## When not to use

- For up to 10 short labels, such as a stage or a risk tier, which users scan rather than search, use a [Select](select.md).
- For a value users type freely, such as a name or an amount, use an [Input](input.md). A combobox accepts only an option from its list.
- For a few options that users compare side by side, which stay in view instead of in a list, use a [Radio Group](radio-group.md).
- For finding a page, a record, or an action anywhere in the app, which opens it or runs it instead of setting a field's value, use a [Command](command.md).

## Principles

- **Similar records stay apart.** An option shows the record's picture, name, a detail line, and a status badge when it has one, so users tell similar names apart.

## Behavior

### Layout and sizing

- The list opens just under the field and is as wide as the field. When there is no room below, it opens above the field.
- A list shows at most 10 options and scrolls to the others, and is never taller than the room on the screen. Inside a sheet or a dialog, it scrolls on its own and leaves the panel where it is.
- An option longer than the list ends in "…" on one line.
- A field of chips grows taller as chips wrap onto new lines, and its list is as wide as the whole field.
- On a phone, the list opens on the page under the field, at the field's width, as it does on a wide screen.
- On a touch screen, the field and each option are at least 36px tall, and a chip's remove button takes taps on an area 40px wide and tall. With a mouse, the field and each option are 32px.

### Interaction

- Typing finds a name whatever its case, accents, or punctuation, so "oneil" finds "O'Neil Foods". The first match is highlighted as users type, so Enter picks it.
- An empty field shows "Pick a" and the thing to pick, in the words of the prompt rule on [Select](select.md).
- A click on the field or its chevron opens the list, and so does the Down arrow. Focus stays in the field, so typing narrows the list at once. The chevron is not a Tab stop.
- Focus selects the picked name as the field takes it, so typing replaces the pick.
- The arrow keys move through the options. Enter, or a click, picks the highlighted option and closes the list, and focus stays in the field. With no option highlighted, Enter closes the list and drops the typed text.
- Escape, a click outside, or Tab closes the list, drops text that was not picked, and puts back the picked name. Tab then moves on to the next control.
- Escape with the list already closed keeps the pick, and every chip. On a page it does nothing, and in a sheet or a dialog it closes the panel.
- The arrow keys reach an option that cannot be picked. Enter and a click leave it unpicked, and the list stays open. Its reason shows on hover, and while the keyboard is on it, and a screen reader hears it with the option.
- With several picks, Enter or a click on an option adds a chip, and on a picked option removes it. The list stays open after a pick made without typing, and closes after a pick made from typed text, which clears.
- With several picks, Backspace in the empty field removes the last chip that can be removed, and skips a chip with no remove button. The Left arrow moves focus to the chips, and Backspace on a focused chip removes it.
- A clear button, when the field has one, empties the pick, and focus stays in the field. The clear button takes the chevron's place while something is picked.
- A combobox shown as a button opens its list with a search field inside, and focus moves into the search. Picking, or Escape, closes the list, and focus returns to the button.
- A screen reader hears the field as a combobox, expanded or collapsed, and hears each option, with a disabled option as unavailable.
- Tab still reaches a disabled combobox, and a screen reader hears it as unavailable, with its reason. It does not open, and its pick does not change.

### States and feedback

| State | What users see | What users can do |
|---|---|---|
| Empty | The prompt, in muted text | Type, or open the list and pick |
| Searching | The list narrowed to the matches, the first one highlighted | Pick one, or change the text |
| No match | "Nothing matches." in place of the options, in the app's words | Change the text |
| Nothing to pick yet | "None yet." in place of the options, in the app's words | Add a record, when the list has an Add row |
| Picked | The record's name with its picture, or a chip for each pick | Change the pick, or clear it when the field has a clear button |
| Invalid | A red border, with the error under the field | Pick an option |
| Disabled | The field dimmed, with its reason under it | Read the reason. |
| An option that cannot be picked | The option dimmed, with its reason on hover or with the keyboard on it | Pick any other option |
| A chip that cannot be removed | A chip with no remove button, and its reason on hover | Remove the other chips |

## The app decides

- Whether the field takes one record or several.
- Whether users can clear an optional pick.
- Which line of detail and which badge each option shows beside its name.
- Whether options sit in groups under labels.
- Which options cannot be picked, which chips cannot be removed, and their reasons.
- Whether the list has an Add row, for the roles that may add the record.
- The words of the prompt.
- Whether the field must be filled before the form saves, and the words of its error.
- How wide a combobox is, outside a form.

## Options

### Kinds

| Kind | What it holds | For |
|---|---|---|
| `ComboboxInput` | One pick, typed in the field | A record in a form, such as a prospect on an opportunity |
| `ComboboxChips` | Several picks, each a chip in the field | The products of an opportunity |
| `ComboboxTrigger` | One pick, shown on a button, with the search inside the list | A pick that sits among buttons, such as an owner beside a toolbar's actions |

## Choosing a kind

The rules run in order, and the first one that fits decides.

| Rule, in order | Why |
|---|---|
| Use `ComboboxChips` when a field takes several records. | Chips show every pick, and each has its own remove button. |
| Use `ComboboxTrigger` for a pick that sits among buttons. | It reads as a button in the row, and the search stays inside the list. |
| Use `ComboboxInput` for every other pick. | Users type the name where the pick shows. |

## Rules

### Word the empty list

Write both texts of a list with nothing to show:
- "None yet." when the list has no options.
- "Nothing matches." when the typed text finds no option.

A list with an Add row keeps that row, so it needs neither. See [Empty States](../foundations/empty-states.md) for what an empty state never says.

- **Do:** Show "None yet." in a prospect field that has no prospects.
- **Don't:** Leave the open list as an empty box.

### Offer "All …" as its own choice

A field that filters records and can mean every record has an "All …" option, and an empty field means nothing is picked. No one then gets every record by accident.

- **Do:** Offer "All owners" in the owner field of a report.
- **Don't:** Let an empty owner field mean all owners.

### Leave the Add row out of a form that an Add row opened

A field inside the form that an Add row opened lists only its options, so sheets stack two deep at most. A third sheet leaves users three forms away from the task they began.

- **Do:** List only a field's options in a form that an Add row opened, such as Add Prospect.
- **Don't:** Put an Add row in a field inside the form that an Add row opened.

## Composition

- When users may add a record, the list ends with an Add row that opens the record's form in a sheet and picks the new record on save. Aperia does this in every app, so users meet one form for each record.
- The picked record shows its picture at the start of the field, and a chip shows its record's picture. See [Avatar](avatar.md).
- An option that cannot be picked stays in the list, dimmed, with its reason, as [Disabled With a Reason](../foundations/disabled-with-a-reason.md) sets. A combobox that waits on another pick is disabled, with its reason under it.
- A combobox in a form is as wide as the controls above and below it, so their borders line up. The Add row's form follows [Forms in Sheets](../patterns/forms-in-sheets.md).
- A record field is a `Combobox` in a [`Field`](field.md), with a `FieldLabel` and a `FieldError`. Each option is a `ComboboxItem` with the record's [`Avatar`](avatar.md), its name, its detail, and a [`Badge`](badge.md) when it has a status. A field with several picks is `ComboboxChips`, with `multiple`.
- In a form, the input takes `w-full`, so it fills the field.
- Set `items` and `filter` so the list narrows. Pass `filter` the library's `matchesSearch`, which ignores case, accents, and punctuation but not spaces. A filter that compares exact characters, such as `name.includes(query)`, makes "oneil" miss "O'Neil Foods".
- Set `autoHighlight`, so Enter picks the first match.
- A pick among buttons is a `ComboboxTrigger` rendered as an outline [`Button`](button.md), with the search as a `ComboboxInput` in `ComboboxContent` and `showTrigger={false}`.
- A chip field passes `useComboboxAnchor` to `ComboboxContent`, so the list is as wide as the whole field.
- The clear button is `showClear` on `ComboboxInput`.
- An option that cannot be picked takes `disabled`, with its text in a [`ReasonTooltip`](reason-tooltip.md). A chip that cannot be removed has `showRemove={false}` and a `ReasonTooltip`. The reason of a disabled field is a `FieldDescription` whose `id` is in the field's `aria-describedby`.
- A combobox with no label in view, such as on a table row, takes an `aria-label` on its input. See [Accessibility](../foundations/accessibility.md).
- The empty list's text is a `ComboboxEmpty`.
- The Add row is one more `ComboboxItem` that `filter` always keeps. Picking it calls `details.cancel()` and opens the form in a `Sheet` through `useSheet`, with the typed text. The form's save closes the sheet and sets the new record as the value. A role that can never add leaves the row out.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:f355753a2429 -->

## Usage

```tsx
import {
  Field,
  FieldLabel,
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from "aperia-ds5"
```

```tsx
<Field className="w-64">
  <FieldLabel htmlFor="state">State</FieldLabel>
  <Combobox items={states}>
    <ComboboxInput id="state" placeholder="Select a state" />
    <ComboboxContent>
      <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
      <ComboboxList>
        {(item: string) => (
          <ComboboxItem key={item} value={item}>
            {item}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  </Combobox>
</Field>
```

## Examples

The examples share this code.

```tsx
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from "aperia-ds5"

const states = [
  "Arizona",
  "California",
  "Colorado",
  "Florida",
  "Georgia",
  "New York",
  "Texas",
  "Washington",
]

const allStates = [
  "Alabama",
  "Alaska",
  "Arizona",
  "Arkansas",
  "California",
  "Colorado",
  "Connecticut",
  "Delaware",
  "Florida",
  "Georgia",
  "Hawaii",
  "Idaho",
  "Illinois",
  "Indiana",
  "Iowa",
  "Kansas",
  "Kentucky",
  "Louisiana",
  "Maine",
  "Maryland",
]

function StateField() {
  return (
    <Combobox items={allStates}>
      <ComboboxInput
        id="state"
        placeholder="Select a state"
        className="w-full"
      />
      <ComboboxContent>
        <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

### Default

One option from a list, narrowed as users type.

```tsx
import {
  Field,
  FieldLabel,
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from "aperia-ds5"

export function ComboboxDemo() {
  return (
    <Field className="w-64">
      <FieldLabel htmlFor="state">State</FieldLabel>
      <Combobox items={states}>
        <ComboboxInput id="state" placeholder="Select a state" />
        <ComboboxContent>
          <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}
```

### With Clear

A clear button shows while an option is picked.

```tsx
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from "aperia-ds5"

export function ComboboxWithClear() {
  return (
    <Combobox items={states} defaultValue="Texas">
      <ComboboxInput placeholder="Select a state" showClear className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

### With Groups

Options under labels.

```tsx
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxCollection,
  ComboboxItem,
  ComboboxSeparator,
} from "aperia-ds5"

const timezones = [
  {
    value: "Americas",
    items: ["Eastern (EST)", "Central (CST)", "Pacific (PST)"],
  },
  { value: "Europe", items: ["London (GMT)", "Berlin (CET)"] },
]

export function ComboboxWithGroups() {
  return (
    <Combobox items={timezones}>
      <ComboboxInput placeholder="Select timezone" className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof timezones)[number], index: number) => (
            <ComboboxGroup key={group.value} items={group.items}>
              <ComboboxLabel>{group.value}</ComboboxLabel>
              <ComboboxCollection>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
              {index < timezones.length - 1 && <ComboboxSeparator />}
            </ComboboxGroup>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

### With Media

A picture at the start of each option, and the picked one at the start of the field.

```tsx
import * as React from "react"
import {
  useComboboxAnchor,
  Combobox,
  ComboboxInput,
  InputGroupAddon,
  Avatar,
  AvatarFallback,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from "aperia-ds5"

const people = [
  {
    id: 0,
    name: "Dana Whitfield",
    role: "Sales",
    initials: "DW",
    colors: { fill: "oklch(0.93 0.05 190)", text: "oklch(0.42 0.08 190)" },
  },
  {
    id: 1,
    name: "Marcus Lee",
    role: "Underwriting",
    initials: "ML",
    colors: { fill: "oklch(0.93 0.05 250)", text: "oklch(0.45 0.12 250)" },
  },
  {
    id: 2,
    name: "Priya Raman",
    role: "Support",
    initials: "PR",
    colors: { fill: "oklch(0.94 0.05 80)", text: "oklch(0.48 0.1 70)" },
  },
  {
    id: 3,
    name: "Tomas Alvarez",
    role: "Risk",
    initials: "TA",
    colors: { fill: "oklch(0.93 0.04 320)", text: "oklch(0.45 0.1 320)" },
  },
]

type Person = (typeof people)[number]

export function ComboboxWithMedia() {
  const anchor = useComboboxAnchor()
  const [picked, setPicked] = React.useState<Person | null>(null)
  return (
    <Combobox
      items={people}
      value={picked}
      onValueChange={setPicked}
      itemToStringLabel={(person: Person) => person.name}
    >
      <div ref={anchor} className="w-72">
        <ComboboxInput placeholder="Select a person" className="w-full">
          {picked && (
            <InputGroupAddon align="inline-start">
              <Avatar size="xs" colors={picked.colors}>
                <AvatarFallback>{picked.initials}</AvatarFallback>
              </Avatar>
            </InputGroupAddon>
          )}
        </ComboboxInput>
      </div>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
        <ComboboxList>
          {(person: Person) => (
            <ComboboxItem key={person.id} value={person}>
              <Avatar size="xs" colors={person.colors}>
                <AvatarFallback>{person.initials}</AvatarFallback>
              </Avatar>
              <span className="truncate">{person.name}</span>
              <span className="truncate text-muted-foreground">
                {person.role}
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

### Multiple

Several options, each a chip in the field.

```tsx
import * as React from "react"
import {
  useComboboxAnchor,
  Combobox,
  ComboboxChips,
  ComboboxValue,
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from "aperia-ds5"

export function ComboboxMultiple() {
  const anchor = useComboboxAnchor()
  return (
    <Combobox multiple items={states} defaultValue={["California", "Texas"]}>
      <ComboboxChips ref={anchor} className="w-80">
        <ComboboxValue>
          {(values: string[]) => (
            <React.Fragment>
              {values.map((value) => (
                <ComboboxChip key={value}>{value}</ComboboxChip>
              ))}
              <ComboboxChipsInput placeholder="Add state" />
            </React.Fragment>
          )}
        </ComboboxValue>
      </ComboboxChips>
      <ComboboxContent anchor={anchor}>
        <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

### Several Records

Records as chips. A chip that cannot be removed, and an option that cannot be picked, say why on hover.

```tsx
import * as React from "react"
import {
  useComboboxAnchor,
  Field,
  FieldLabel,
  Combobox,
  matchesSearch,
  ComboboxChips,
  ComboboxValue,
  ComboboxChip,
  ReasonTooltip,
  Avatar,
  AvatarFallback,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from "aperia-ds5"

type Product = {
  id: number
  name: string
  letters: string
  kept?: string
  unavailable?: string
}

const products: Product[] = [
  {
    id: 21,
    name: "Ask Nanci",
    letters: "AN",
    kept: "This item is in use and cannot be removed.",
  },
  { id: 22, name: "Merchant Portal", letters: "MP" },
  { id: 23, name: "Chargeback Shield", letters: "CS" },
  {
    id: 24,
    name: "Payout Insights",
    letters: "PI",
    unavailable: "Not offered in this region. Pick another product.",
  },
  { id: 25, name: "Risk Monitor", letters: "RM" },
]

export function ComboboxSeveralRecords() {
  const [value, setValue] = React.useState<Product[]>([
    products[0],
    products[2],
  ])
  const anchor = useComboboxAnchor()
  return (
    <Field className="w-96 max-w-full">
      <FieldLabel htmlFor="products">Products</FieldLabel>
      <Combobox
        multiple
        items={products}
        value={value}
        // A kept product stays, whichever way the field tried to take it off.
        onValueChange={(next: Product[]) =>
          setValue([
            ...next,
            ...value.filter((each) => each.kept && !next.includes(each)),
          ])
        }
        itemToStringLabel={(product: Product) => product.name}
        filter={(product: Product, query) =>
          matchesSearch(product.name, query.trim())
        }
        autoHighlight
      >
        <ComboboxChips ref={anchor} className="w-full">
          <ComboboxValue>
            {(chips: Product[]) => (
              <React.Fragment>
                {chips.map((product) => (
                  <ComboboxChip
                    key={product.id}
                    className="pl-0.5"
                    showRemove={!product.kept}
                  >
                    <ReasonTooltip reason={product.kept}>
                      <Avatar size="2xs" shape="square">
                        <AvatarFallback>{product.letters}</AvatarFallback>
                      </Avatar>
                      {product.name}
                    </ReasonTooltip>
                  </ComboboxChip>
                ))}
                <ComboboxChipsInput
                  id="products"
                  placeholder={chips.length === 0 ? "Pick products" : undefined}
                />
              </React.Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
          <ComboboxList>
            {(product: Product) => (
              <ComboboxItem
                key={product.id}
                value={product}
                disabled={Boolean(product.unavailable)}
              >
                <ReasonTooltip reason={product.unavailable}>
                  <Avatar size="xs" shape="square">
                    <AvatarFallback>{product.letters}</AvatarFallback>
                  </Avatar>
                  {product.name}
                  {/* The input keeps focus, so a keyboard user hears the reason as the option's own text. */}
                  {product.unavailable && (
                    <span className="sr-only">{product.unavailable}</span>
                  )}
                </ReasonTooltip>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  )
}
```

### With Trigger

A button opens the list, with its search inside.

```tsx
import {
  Combobox,
  ComboboxTrigger,
  Button,
  ComboboxValue,
  ComboboxContent,
  ComboboxInput,
  ComboboxEmpty,
  ComboboxList,
  ComboboxItem,
} from "aperia-ds5"

export function ComboboxWithTrigger() {
  return (
    <Combobox items={states} defaultValue="Florida">
      <ComboboxTrigger
        render={
          <Button
            variant="outline"
            className="w-64 justify-between font-normal"
          />
        }
      >
        <ComboboxValue />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput placeholder="Search states" showTrigger={false} />
        <ComboboxEmpty>Nothing matches.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
```

### Disabled

A picker that waits on another pick says why in the line under it.

```tsx
import * as React from "react"
import {
  Field,
  FieldLabel,
  Combobox,
  ComboboxInput,
  FieldDescription,
} from "aperia-ds5"

export function ComboboxDisabled() {
  const reasonId = React.useId()
  return (
    <Field className="w-72">
      <FieldLabel htmlFor="contact">Contact</FieldLabel>
      <Combobox items={[]} disabled>
        <ComboboxInput
          id="contact"
          placeholder="Pick a contact"
          disabled
          aria-describedby={reasonId}
        />
      </Combobox>
      <FieldDescription id={reasonId}>Pick a prospect first.</FieldDescription>
    </Field>
  )
}
```

### In a Sheet

The list scrolls inside a sheet.

```tsx
import {
  Sheet,
  SheetTrigger,
  Button,
  SheetContent,
  SheetHeader,
  SheetTitle,
  Field,
  FieldLabel,
} from "aperia-ds5"

export function ComboboxInASheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Edit Address</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit Address</SheetTitle>
        </SheetHeader>
        <Field>
          <FieldLabel htmlFor="state">State</FieldLabel>
          <StateField />
        </Field>
      </SheetContent>
    </Sheet>
  )
}
```

### In a Dialog

The list scrolls inside a dialog.

```tsx
import {
  Dialog,
  DialogTrigger,
  Button,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Field,
  FieldLabel,
} from "aperia-ds5"

export function ComboboxInADialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit Address</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Address</DialogTitle>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="state">State</FieldLabel>
          <StateField />
        </Field>
      </DialogContent>
    </Dialog>
  )
}
```

## Props

### Combobox

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `Item[] \| Group[]` |  | The options, or groups of options. Items can be strings or objects. |
| `value` | `Item \| Item[] \| null` |  | The picked item, or an array of items with `multiple`. Pass it with `onValueChange` for a field the app controls. |
| `defaultValue` | `Item \| Item[] \| null` |  | The item picked at the start, for a field that keeps its own state. |
| `onValueChange` | `(value, details) => void` |  | Called with the new pick. `details.cancel()` stops the pick, as an Add row does. |
| `multiple` | `boolean` |  | Picks several items, which show as chips. |
| `filter` | `(item, query) => boolean` |  | Decides which items match what was typed. Use `matchesSearch` from the library for case, accents, and punctuation. |
| `itemToStringLabel` | `(item) => string` |  | The text of an item, for items that are objects. |
| `autoHighlight` | `boolean` |  | Highlights the first match as users type, so Enter picks it. |
| `disabled` | `boolean` |  | Stops users from using the field. |

### ComboboxInput

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Stops users from opening the list or changing the pick. The field still takes the keyboard focus, so give its reason in a `FieldDescription` under it. |
| `showTrigger` | `boolean` | `true` | Shows the chevron button that opens the list. |
| `showClear` | `boolean` | `false` | Shows a clear button while an option is picked. |

### ComboboxChip

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showRemove` | `boolean` | `true` | Shows the remove button. Leave it off for a chip users cannot remove, and give its reason in a `ReasonTooltip`. |
