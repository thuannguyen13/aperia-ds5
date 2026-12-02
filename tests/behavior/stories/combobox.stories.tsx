import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox/combobox"
import { Avatar, AvatarFallback } from "@/components/ui/avatar/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog/dialog"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field/field"
import { ReasonTooltip } from "@/components/ui/reason-tooltip/reason-tooltip"
import { Input } from "@/components/ui/input/input"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet/sheet"

// Test-only stories for tests/behavior/combobox.spec.ts: states no story in components/ui/combobox shows.
const meta: Meta = {
  title: "Tests/Combobox",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

const STATES = ["Alaska", "Arizona", "California", "Colorado", "Texas"]

function StateField({ defaultValue }: { defaultValue?: string }) {
  return (
    <Combobox items={STATES} defaultValue={defaultValue}>
      <ComboboxInput id="state" placeholder="Select a state" className="w-full" />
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

/** A combobox with Texas picked, then another field, so Tab has somewhere to go. */
export const BeforeAnotherField: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="state">State</FieldLabel>
        <StateField defaultValue="Texas" />
      </Field>
      <Field>
        <FieldLabel htmlFor="city">City</FieldLabel>
        <Input id="city" />
      </Field>
    </div>
  ),
}

/** A dialog with unsaved input, open on load, holding a combobox with Alaska picked. */
export const InADialogWithUnsavedInput: Story = {
  render: () => {
    const [open, setOpen] = useState(true)
    return (
      <Dialog open={open} onOpenChange={setOpen} dirty>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Address</DialogTitle>
          </DialogHeader>
          <Field>
            <FieldLabel htmlFor="state">State</FieldLabel>
            <StateField defaultValue="Alaska" />
          </Field>
        </DialogContent>
      </Dialog>
    )
  },
}

/**
 * A sheet open on load, holding a combobox whose pick (Alaska) the app keeps outside the sheet and shows under the page,
 * so a test can read the pick after the sheet closes.
 */
export const InASheetKeepingThePick: Story = {
  render: () => {
    const [open, setOpen] = useState(true)
    const [state, setState] = useState<string | null>("Alaska")
    return (
      <>
        <p id="picked">{state ?? "none"}</p>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Edit Address</SheetTitle>
            </SheetHeader>
            <Field>
              <FieldLabel htmlFor="state">State</FieldLabel>
              <Combobox items={STATES} value={state} onValueChange={setState}>
                <ComboboxInput id="state" placeholder="Select a state" className="w-full" />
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
          </SheetContent>
        </Sheet>
      </>
    )
  },
}

type Record = { name: string; letters: string; unavailable?: string }
const LONG_RECORDS: Record[] = [
  { name: "Alaska", letters: "AK" },
  { name: "The Commonwealth of Massachusetts Regional Merchant Services Cooperative", letters: "MA" },
  {
    name: "The Northern Mariana Islands Payment Processing Partnership of the Pacific",
    letters: "NM",
    unavailable: "Not offered in this region.",
  },
]

/**
 * A combobox 256 wide whose options are longer than the list: a name with its picture, and a name that cannot be
 * picked, with its reason in a ReasonTooltip.
 */
export const LongOptions: Story = {
  render: () => (
    <Field className="w-64">
      <FieldLabel htmlFor="record">Record</FieldLabel>
      <Combobox items={LONG_RECORDS} itemToStringLabel={(r: Record) => r.name}>
        <ComboboxInput id="record" placeholder="Pick a record" className="w-full" />
        <ComboboxContent>
          <ComboboxList>
            {(record: Record) => (
              <ComboboxItem key={record.name} value={record} disabled={Boolean(record.unavailable)}>
                <ReasonTooltip reason={record.unavailable}>
                  <Avatar size="xs" shape="square">
                    <AvatarFallback>{record.letters}</AvatarFallback>
                  </Avatar>
                  {record.name}
                </ReasonTooltip>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
}

/** A disabled combobox with Texas picked and its reason under it, between two fields, so Tab has a way in and out. */
export const DisabledBetweenFields: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <Field>
        <FieldLabel htmlFor="before">Before</FieldLabel>
        <Input id="before" />
      </Field>
      <Field>
        <FieldLabel htmlFor="state">State</FieldLabel>
        <Combobox items={STATES} defaultValue="Texas" disabled>
          <ComboboxInput id="state" className="w-full" showClear />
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
        <FieldDescription>Pick a country first.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="after">After</FieldLabel>
        <Input id="after" />
      </Field>
    </div>
  ),
}

/** A disabled chips combobox with two picks and its reason under it, between two fields, as in a read-only form. */
export const DisabledChipsBetweenFields: Story = {
  render: function Render() {
    const anchor = useComboboxAnchor()
    return (
      <div className="flex w-80 flex-col gap-4">
        <Field>
          <FieldLabel htmlFor="before">Before</FieldLabel>
          <Input id="before" />
        </Field>
        <Field>
          <FieldLabel htmlFor="issues">Issues</FieldLabel>
          <Combobox multiple items={STATES} defaultValue={["Alaska", "Texas"]} disabled>
            <ComboboxChips ref={anchor}>
              <ComboboxValue>
                {(values: string[]) => (
                  <>
                    {values.map((value) => (
                      <ComboboxChip key={value} showRemove={false}>
                        {value}
                      </ComboboxChip>
                    ))}
                    <ComboboxChipsInput id="issues" />
                  </>
                )}
              </ComboboxValue>
            </ComboboxChips>
            <ComboboxContent anchor={anchor}>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <FieldDescription>Closed cases cannot change.</FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="after">After</FieldLabel>
          <Input id="after" />
        </Field>
      </div>
    )
  },
}
