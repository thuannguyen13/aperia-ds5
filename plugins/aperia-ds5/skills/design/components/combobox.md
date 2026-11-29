# Combobox

A combobox picks one or several options from a list that people narrow by typing.

## When to use

- A record, such as a prospect or a person.
- More than 10 options.

## When not to use

- For up to 10 options that are not records, use a [Select](select.md).
- For a yes or no, use a [Checkbox](checkbox.md) or a [Switch](switch.md).
- For searching actions or records across the app, use a [Command](command.md).

## Principles

- A record's option shows its picture and a line of detail, so people tell similar names apart. See [People and Pictures](../patterns/people-and-pictures.md) for the picture of each kind of record.
- A picked record shows its picture at the start of the field.
- A chip shows its record's picture.
- The list opens under the field and narrows as people type. Enter picks the first match.

## The app decides

- Which options the list holds, and which detail each shows.
- Whether options sit in groups under labels.
- Whether people can clear the pick.
- Whether people can add a record from the list.

## Options

### Kinds

| Kind | What it holds | For |
|---|---|---|
| `ComboboxInput` | One pick, typed in the field | A record in a form, such as a prospect |
| `ComboboxChips` | Several picks, each a chip in the field | Several records, such as a deal's team |
| `ComboboxTrigger` | One pick, shown on a button, with the search inside the list | A pick among buttons, such as an owner beside a toolbar's actions |

## Choosing a kind

| Rule | Example | Why |
|---|---|---|
| Use `ComboboxChips` when a field takes several records. | Team, Stakeholders | Chips show every pick, and each has its own remove button. |
| Use `ComboboxTrigger` for a pick that sits among buttons. | Owner in a page's actions | It reads as a button in the row, and the search stays inside the list. |
| Use `ComboboxInput` for every other pick. | Prospect, Assignee | People type the name where the pick shows. |

## Rules

### 1. Search without case, accents, or punctuation

Pass `filter` the library's `matches`, so a picker searches as list search does. It ignores case, accents, and punctuation but not spaces.

- **Do:** Let "oneil" find "O'Neil Foods".
- **Don't:** Write a filter that compares exact characters, such as `name.includes(query)`.

### 2. Word the empty list

Write the empty list's text:

- Before anything is typed: "None yet."
- When the typed text matches nothing: "Nothing matches."

A list with an Add row keeps only that row, which holds the typed text. See [Empty States](../foundations/empty-states.md) for what an empty state never says.

- **Do:** Show "None yet." in a lost-reason picker that has no options.
- **Don't:** Leave an empty list with no words.

### 3. Offer "All …" as its own choice

A picker that can mean every record has an "All …" option, and an empty field means nothing is picked. No one then gets every record by accident.

- **Do:** Offer "All owners" in the owner picker of a report.
- **Don't:** Let an empty owner picker mean all owners.

### 4. Say why something cannot be used

A picker that waits on another pick is disabled, keeps its placeholder, and says why in the line under it. An option that cannot be picked stays in the list. A chip that cannot be removed has no remove button. Each shows its reason in a tooltip, so people do not think the app is broken. See [Disabled With a Reason](../foundations/disabled-with-a-reason.md) for reasons in general.

- **Do:** Show "Away until 12/01/2026. Pick someone else." on an option, and "This item is in use and cannot be removed." on a chip.
- **Don't:** Take the option out of the list, or leave a disabled picker with nothing under it.

### 5. End the list with an Add row when people may add a record

The Add row stays in the list whatever is typed. It opens the record's own form in a sheet over the form that holds the picker, with the typed text as the name. Saving closes the sheet and picks the new record, so people never leave the task. A picker inside a form that an Add row opened has no Add row, so sheets stack two deep at most. See [Forms in Sheets](../patterns/forms-in-sheets.md) for the form.

- **Do:** Open the same Add Prospect form that the Prospects page uses.
- **Don't:** Put a smaller add form in the picker, or send people to another page to add the record.

## Composition

- A record picker is a `Combobox` in a [`Field`](field.md), with `FieldLabel` and `FieldError`. Each option is a `ComboboxItem` with the record's [`Avatar`](avatar.md), name, and detail, and a [`Badge`](badge.md) when it has a status. Several records use `ComboboxChips`.
- A pick among buttons is a `ComboboxTrigger` rendered as an outline [`Button`](button.md), with the search as a `ComboboxInput` in `ComboboxContent` and `showTrigger={false}`.
- Set `autoHighlight`, so Enter picks the first match, and `items` with `filter`, so the list narrows.
- An option that cannot be picked is `disabled`, with its reason in a `ReasonTooltip` around its text. A chip that cannot be removed has `showRemove={false}` and a `ReasonTooltip`.
- The reason of a disabled picker is a `FieldDescription` whose `id` is in the picker's `aria-describedby`.
- The Add row is one more `ComboboxItem` that `filter` always keeps. Picking it calls `details.cancel()` and opens the form in a `FormSheet` through `useSheet`, with the typed text. The form's save closes the sheet and sets the new record as the value.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:00b2bc4bfdba -->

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

One option from a list, narrowed as people type.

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
  matches,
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
          matches(product.name, query.trim())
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
| `filter` | `(item, query) => boolean` |  | Decides which items match what was typed. Use `matches` from the library for case, accents, and punctuation. |
| `itemToStringLabel` | `(item) => string` |  | The text of an item, for items that are objects. |
| `autoHighlight` | `boolean` |  | Highlights the first match as people type, so Enter picks it. |
| `disabled` | `boolean` |  | Stops people from using the field. |

### ComboboxInput

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled` | `boolean` | `false` | Stops people from using the field. |
| `showTrigger` | `boolean` | `true` | Shows the chevron button that opens the list. |
| `showClear` | `boolean` | `false` | Shows a clear button while an option is picked. |

### ComboboxChip

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showRemove` | `boolean` | `true` | Shows the remove button. Leave it off for a chip people cannot remove, and give its reason in a `ReasonTooltip`. |
