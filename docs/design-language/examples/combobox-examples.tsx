import type { ComponentProps } from "react"
import { Source } from "@storybook/addon-docs/blocks"
import {
  Button,
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
  Field,
  FieldDescription,
  matches,
  useComboboxAnchor,
} from "aperia-ds5"
import { DoDont, Example, LiveOptions } from "../blocks"
import { AddFromThePicker, AddInASheet } from "./combobox"
import code from "./combobox.tsx?raw"

const STATES = ["Arizona", "California", "Colorado", "Florida", "Texas"]
const OWNERS = ["All owners", "Dana Whitfield", "Marcus Lee", "Priya Raman"]

// One list of strings, as the pages' pickers need it. `filter` defaults to the library's `matches`.
function Picker({
  items,
  filter = (item: string, query: string) => matches(item, query),
  empty = "Nothing matches.",
  className = "w-52",
  defaultInputValue,
  ...props
}: {
  items: string[]
  filter?: (item: string, query: string) => boolean
  empty?: string
  className?: string
  defaultInputValue?: string
} & Omit<ComponentProps<typeof ComboboxInput>, "className">) {
  return (
    <Combobox
      items={items}
      filter={filter}
      defaultInputValue={defaultInputValue}
      autoHighlight
    >
      <ComboboxInput className={className} {...props} />
      <ComboboxContent>
        <ComboboxEmpty>{empty}</ComboboxEmpty>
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

function ChipsPicker() {
  const anchor = useComboboxAnchor()
  return (
    <Combobox multiple items={STATES} defaultValue={["California", "Texas"]}>
      <ComboboxChips ref={anchor} className="w-64">
        <ComboboxValue>
          {(values: string[]) => (
            <>
              {values.map((value) => (
                <ComboboxChip key={value}>{value}</ComboboxChip>
              ))}
              <ComboboxChipsInput placeholder="Add state" />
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
  )
}

function TriggerPicker() {
  return (
    <Combobox items={OWNERS.slice(1)} defaultValue="Dana Whitfield">
      <ComboboxTrigger
        render={
          <Button
            variant="outline"
            className="w-52 justify-between font-normal"
          />
        }
      >
        <ComboboxValue />
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput placeholder="Search owners" showTrigger={false} />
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

// A picker that waits on another pick: with its reason under it, and without.
function WaitingPicker({ reason }: { reason?: string }) {
  return (
    <Field className="w-52">
      <Combobox items={[]} disabled>
        <ComboboxInput
          placeholder="Pick a prospect"
          aria-label="Opportunity"
          aria-describedby={reason ? "waiting-reason" : undefined}
          disabled
        />
      </Combobox>
      {reason && (
        <FieldDescription id="waiting-reason">{reason}</FieldDescription>
      )}
    </Field>
  )
}

// The Combobox page's live examples. The Add rule shows the whole flow: a prospect picker whose Add row opens the
// prospect form in a sheet, then the same field in a sheet of its own. Their code is `combobox.tsx`, written as an app
// writes it, and the page prints it under the examples.

export const comboboxExamples = {
  Kinds: (
    <LiveOptions
      items={{
        ComboboxInput: (
          <Picker
            items={STATES}
            placeholder="Pick a state"
            aria-label="State"
          />
        ),
        ComboboxChips: <ChipsPicker />,
        ComboboxTrigger: <TriggerPicker />,
      }}
    />
  ),
  "Search without case, accents, or punctuation": (
    <DoDont
      good={
        <Picker
          items={["O'Neil Foods", "Harbor Freight", "Summit Merchants"]}
          placeholder="Pick a prospect"
          aria-label="Prospect"
          defaultInputValue="oneil"
        />
      }
      goodNote="type oneil: it finds O'Neil Foods"
      bad={
        <Picker
          items={["O'Neil Foods", "Harbor Freight", "Summit Merchants"]}
          filter={(item, query) => item.includes(query)}
          placeholder="Pick a prospect"
          aria-label="Prospect"
          defaultInputValue="oneil"
        />
      }
      badNote="type oneil: nothing matches"
    />
  ),
  "Word the empty list": (
    <DoDont
      good={
        <Picker
          items={[]}
          empty="None yet."
          placeholder="Pick a reason"
          aria-label="Lost reason"
        />
      }
      goodNote="open it: the list says what to do"
      bad={
        <Picker
          items={[]}
          empty=""
          placeholder="Pick a reason"
          aria-label="Lost reason"
        />
      }
      badNote="open it: an empty box"
    />
  ),
  'Offer "All …" as its own choice': (
    <DoDont
      good={
        <Combobox items={OWNERS} defaultValue="All owners" autoHighlight>
          <ComboboxInput className="w-52" aria-label="Owner" />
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
      }
      goodNote="all owners is a choice people see"
      bad={
        <Picker
          items={OWNERS.slice(1)}
          placeholder="Owner"
          aria-label="Owner"
        />
      }
      badNote="empty means every owner"
    />
  ),
  "Say why something cannot be used": (
    <DoDont
      good={<WaitingPicker reason="Pick a prospect first." />}
      goodNote="the line under it says why"
      bad={<WaitingPicker />}
      badNote="disabled with no reason"
    />
  ),
  "End the list with an Add row when people may add a record": (
    <>
      <Example
        className="min-h-48"
        caption="Type a name that is not listed, then pick its Add row. A save closes the sheet and picks the new prospect."
      >
        <AddFromThePicker />
      </Example>
      <Example
        className="min-h-32"
        caption="The same field in an Add Opportunity sheet, where Add Prospect opens a second sheet over the first."
      >
        <AddInASheet />
      </Example>
      <details className="my-4">
        <summary className="cursor-pointer text-sm font-medium">
          Show the code of both examples
        </summary>
        <Source code={code} language="tsx" />
      </details>
    </>
  ),
}
