import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { matches } from "@/lib/search"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Button } from "../button/button"
import { Field, FieldDescription, FieldLabel } from "../field/field"
import { InputGroupAddon } from "../input-group/input-group"
import { ReasonTooltip } from "../reason-tooltip/reason-tooltip"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog/dialog"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../sheet/sheet"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxAnchor,
} from "./combobox"

const meta: Meta<typeof Combobox> = {
  title: "Components/Selection/Combobox",
  component: Combobox,
  parameters: { docs: { subcomponents: { ComboboxInput, ComboboxChip } } },
  // Base UI's props, which docgen cannot read: the ones apps set.
  argTypes: {
    items: {
      control: false,
      table: { type: { summary: "Item[] | Group[]" } },
      description:
        "The options, or groups of options. Items can be strings or objects.",
    },
    value: {
      control: false,
      table: { type: { summary: "Item | Item[] | null" } },
      description:
        "The picked item, or an array of items with `multiple`. Pass it with `onValueChange` for a field the app controls.",
    },
    defaultValue: {
      control: false,
      table: { type: { summary: "Item | Item[] | null" } },
      description:
        "The item picked at the start, for a field that keeps its own state.",
    },
    onValueChange: {
      control: false,
      table: { type: { summary: "(value, details) => void" } },
      description:
        "Called with the new pick. `details.cancel()` stops the pick, as an Add row does.",
    },
    multiple: {
      control: false,
      table: { type: { summary: "boolean" } },
      description: "Picks several items, which show as chips.",
    },
    filter: {
      control: false,
      table: { type: { summary: "(item, query) => boolean" } },
      description:
        "Decides which items match what was typed. Use `matches` from the library for case, accents, and punctuation.",
    },
    itemToStringLabel: {
      control: false,
      table: { type: { summary: "(item) => string" } },
      description: "The text of an item, for items that are objects.",
    },
    autoHighlight: {
      control: false,
      table: { type: { summary: "boolean" } },
      description:
        "Highlights the first match as people type, so Enter picks it.",
    },
    disabled: {
      control: false,
      table: { type: { summary: "boolean" } },
      description: "Stops people from using the field.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Combobox>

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

const timezones = [
  {
    value: "Americas",
    items: ["Eastern (EST)", "Central (CST)", "Pacific (PST)"],
  },
  { value: "Europe", items: ["London (GMT)", "Berlin (CET)"] },
]

/** One option from a list, narrowed as people type. */
export const Default: Story = {
  render: () => (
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
  ),
}

/** A clear button shows while an option is picked. */
export const WithClear: Story = {
  render: () => (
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
  ),
}

/** Options under labels. */
export const WithGroups: Story = {
  render: () => (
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
  ),
}

// An app's own colors for the initials, by the record's id; plain values here.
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

/** A picture at the start of each option, and the picked one at the start of the field. */
export const WithMedia: Story = {
  render: () => {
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
  },
}

/** Several options, each a chip in the field. */
export const Multiple: Story = {
  render: () => {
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
  },
}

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

/** Records as chips. A chip that cannot be removed, and an option that cannot be picked, say why on hover. */
export const SeveralRecords: Story = {
  render: () => {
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
                    placeholder={
                      chips.length === 0 ? "Pick products" : undefined
                    }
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
  },
}

/** A button opens the list, with its search inside. */
export const WithTrigger: Story = {
  render: () => (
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
  ),
}

/** A picker that waits on another pick says why in the line under it. */
export const Disabled: Story = {
  render: () => {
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
        <FieldDescription id={reasonId}>
          Pick a prospect first.
        </FieldDescription>
      </Field>
    )
  },
}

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

/** The list scrolls inside a sheet. */
export const InASheet: Story = {
  name: "In a Sheet",
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Edit Address</Button>
      </SheetTrigger>
      <SheetContent aria-describedby={undefined}>
        <SheetHeader>
          <SheetTitle>Edit Address</SheetTitle>
        </SheetHeader>
        <Field>
          <FieldLabel htmlFor="state">State</FieldLabel>
          <StateField />
        </Field>
      </SheetContent>
    </Sheet>
  ),
}

/** The list scrolls inside a dialog. */
export const InADialog: Story = {
  name: "In a Dialog",
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Edit Address</Button>
      </DialogTrigger>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>Edit Address</DialogTitle>
        </DialogHeader>
        <Field>
          <FieldLabel htmlFor="state">State</FieldLabel>
          <StateField />
        </Field>
      </DialogContent>
    </Dialog>
  ),
}
