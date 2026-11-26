import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Button } from "../button/button"
import { InputGroupAddon } from "../input-group/input-group"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../dialog/dialog"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../sheet/sheet"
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
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "[View in Figma](https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=21180-33376)",
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Combobox>

const states = ["Arizona", "California", "Colorado", "Florida", "Georgia", "New York", "Texas", "Washington"]

const timezones = [
  { value: "Americas", items: ["Eastern (EST)", "Central (CST)", "Pacific (PST)"] },
  { value: "Europe", items: ["London (GMT)", "Berlin (CET)"] },
]

export const Default: Story = {
  render: () => (
    <Combobox items={states}>
      <ComboboxInput placeholder="Select a state" className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>No states found.</ComboboxEmpty>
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

export const WithClear: Story = {
  render: () => (
    <Combobox items={states} defaultValue="Texas">
      <ComboboxInput placeholder="Select a state" showClear className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>No states found.</ComboboxEmpty>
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

export const WithGroups: Story = {
  render: () => (
    <Combobox items={timezones}>
      <ComboboxInput placeholder="Select timezone" className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>No timezones found.</ComboboxEmpty>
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
  { id: 0, name: "Dana Whitfield", role: "Sales", initials: "DW", colors: { fill: "oklch(0.93 0.05 190)", text: "oklch(0.42 0.08 190)" } },
  { id: 1, name: "Marcus Lee", role: "Underwriting", initials: "ML", colors: { fill: "oklch(0.93 0.05 250)", text: "oklch(0.45 0.12 250)" } },
  { id: 2, name: "Priya Raman", role: "Support", initials: "PR", colors: { fill: "oklch(0.94 0.05 80)", text: "oklch(0.48 0.1 70)" } },
  { id: 3, name: "Tomas Alvarez", role: "Risk", initials: "TA", colors: { fill: "oklch(0.93 0.04 320)", text: "oklch(0.45 0.1 320)" } },
]
type Person = (typeof people)[number]

// A picture at the start of each option; the picked one shows at the start of the field.
export const WithMedia: Story = {
  render: () => {
    const anchor = useComboboxAnchor()
    const [picked, setPicked] = React.useState<Person | null>(null)
    return (
      <Combobox items={people} value={picked} onValueChange={setPicked} itemToStringLabel={(person: Person) => person.name}>
        <div ref={anchor} className="w-72">
          <ComboboxInput placeholder="Select a person" className="w-full">
            {picked && (
              <InputGroupAddon align="inline-start">
                <Avatar size="xs" colors={picked.colors} className="size-4">
                  <AvatarFallback className="text-[8px]!">{picked.initials}</AvatarFallback>
                </Avatar>
              </InputGroupAddon>
            )}
          </ComboboxInput>
        </div>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No people found.</ComboboxEmpty>
          <ComboboxList>
            {(person: Person) => (
              <ComboboxItem key={person.id} value={person}>
                <Avatar size="xs" colors={person.colors}>
                  <AvatarFallback>{person.initials}</AvatarFallback>
                </Avatar>
                <span className="truncate">{person.name}</span>
                <span className="truncate text-muted-foreground">{person.role}</span>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    )
  },
}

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
          <ComboboxEmpty>No states found.</ComboboxEmpty>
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

export const WithTrigger: Story = {
  render: () => (
    <Combobox items={states} defaultValue="Florida">
      <ComboboxTrigger render={<Button variant="outline" className="w-64 justify-between font-normal" />}>
        <ComboboxValue />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput placeholder="Search states" showTrigger={false} />
        <ComboboxEmpty>No states found.</ComboboxEmpty>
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

export const Disabled: Story = {
  render: () => (
    <Combobox items={states}>
      <ComboboxInput placeholder="Select a state" disabled className="w-64" />
      <ComboboxContent>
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

const allStates = ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"]

function StateField() {
  return (
    <Combobox items={allStates}>
      <ComboboxInput id="state" placeholder="Select a state" className="w-full" />
      <ComboboxContent>
        <ComboboxEmpty>No states found.</ComboboxEmpty>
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

/** In a sheet, the list scrolls, and Escape closes the list before the sheet. */
export const InASheet: Story = {
  name: "In a Sheet",
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Edit Address</Button>
      </SheetTrigger>
      <SheetContent aria-describedby={undefined}>
        <SheetHeader className="border-b">
          <SheetTitle>Edit Address</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-2 p-4">
          <label htmlFor="state" className="text-sm font-medium">State</label>
          <StateField />
        </div>
      </SheetContent>
    </Sheet>
  ),
}

/** In a dialog, the list scrolls, and Escape closes the list before the dialog. */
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
        <div className="flex flex-col gap-2">
          <label htmlFor="state" className="text-sm font-medium">State</label>
          <StateField />
        </div>
      </DialogContent>
    </Dialog>
  ),
}
