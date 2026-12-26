import type { ComponentProps } from "react"
import { Source } from "@storybook/addon-docs/blocks"
import {
  Avatar,
  AvatarFallback,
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
  FieldError,
  InputGroupAddon,
  matchesSearch,
  useComboboxAnchor,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { Captioned, DoDont, Example, LiveOptions } from "../blocks"
import { StateTable } from "../states"
import { OpenFrame } from "./combobox-open"
import { AddFromThePicker, AddInASheet } from "./combobox"
import code from "./combobox.tsx?raw"

const STATES = ["Arizona", "California", "Colorado", "Florida", "Texas"]
const OWNERS = ["All owners", "Dana Whitfield", "Marcus Lee", "Priya Raman"]
const PEOPLE = OWNERS.slice(1)

const PARTS = [
  <AnatomyPart name="Field">
    The box users type in. It shows the picked record's name, or the prompt
    while nothing is picked.
  </AnatomyPart>,
  <AnatomyPart name="Picture" optional>
    The picked record's picture, at the start of the field.
  </AnatomyPart>,
  <AnatomyPart name="Clear button" optional>
    The button that empties the pick. It takes the chevron's place while
    something is picked.
  </AnatomyPart>,
  <AnatomyPart name="List">
    The panel under the field that narrows as users type.
  </AnatomyPart>,
  <AnatomyPart name="Option">
    One choice: the record's picture, its name, a line of detail, and a badge
    when it has a status.
  </AnatomyPart>,
  <AnatomyPart name="Check">The mark on the picked option.</AnatomyPart>,
  <AnatomyPart name="Add row" optional>
    The last row, after a divider, that opens the record's own form.
  </AnatomyPart>,
]

// One list of strings, as a field needs it. `filter` is the library's `matchesSearch`.
function Picker({
  items,
  empty = "Nothing matches.",
  className = "w-52",
  ...props
}: {
  items: string[]
  empty?: string
  className?: string
} & Omit<ComponentProps<typeof ComboboxInput>, "className">) {
  return (
    <Combobox
      items={items}
      filter={(item: string, query: string) => matchesSearch(item, query)}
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
              <ComboboxChipsInput placeholder="Pick states" />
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
    <Combobox items={PEOPLE} defaultValue="Dana Whitfield">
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

const Dana = () => (
  <Avatar size="xs">
    <AvatarFallback>DW</AvatarFallback>
  </Avatar>
)

// A field for the States and feedback row: the real component in each state.
function StateField({
  state,
}: {
  state: "Empty" | "Picked" | "Invalid" | "Disabled"
}) {
  return (
    <Field className="w-44 text-left" data-invalid={state === "Invalid"}>
      <Combobox
        items={PEOPLE}
        defaultValue={state === "Picked" ? "Dana Whitfield" : null}
        disabled={state === "Disabled"}
      >
        <ComboboxInput
          aria-label="Owner"
          className="w-full"
          placeholder="Pick an owner"
          aria-invalid={state === "Invalid"}
          aria-describedby={state === "Disabled" ? "state-reason" : undefined}
          disabled={state === "Disabled"}
        >
          {state === "Picked" && (
            <InputGroupAddon align="inline-start">
              <Dana />
            </InputGroupAddon>
          )}
        </ComboboxInput>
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
      {state === "Invalid" && <FieldError>Pick an owner.</FieldError>}
      {state === "Disabled" && (
        <FieldDescription id="state-reason">
          Pick a team first.
        </FieldDescription>
      )}
    </Field>
  )
}

const ID = "design-language-examples-anatomy-combobox--"
// The Combobox page's live examples. The Add flow shows under Composition: a prospect field whose Add row opens the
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
  Anatomy: (
    <Anatomy
      story="design-language-examples-anatomy-combobox--open"
      title="A prospect field, open"
      width={480}
      height={240}
      legend={PARTS}
      targets={{
        1: {
          selector: "[data-slot=input-group]",
          side: "top",
          align: "center",
        },
        2: {
          selector: "[data-slot=input-group-addon][data-align=inline-start]",
          side: "top",
          align: "start",
        },
        3: { selector: "[data-slot=combobox-clear]", side: "right" },
        4: {
          selector: "[data-slot=combobox-content]",
          side: "bottom",
          align: "center",
        },
        5: {
          selector: "[data-slot=combobox-item]:nth-child(1)",
          side: "left",
        },
        6: {
          selector:
            "[data-slot=combobox-item][data-selected] > span:last-child",
          side: "right",
        },
        7: { selector: "[data-slot=combobox-item]:last-of-type", side: "left" },
      }}
    />
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Empty", "Picked", "Invalid", "Disabled"]}
      rows={[
        {
          cells: [
            <StateField state="Empty" />,
            <StateField state="Picked" />,
            <StateField state="Invalid" />,
            <StateField state="Disabled" />,
          ],
        },
      ]}
    />
  ),
  "Word the empty list": (
    <DoDont
      good={
        <OpenFrame
          id={`${ID}none-yet`}
          title="A prospect field with no prospects, its list saying none yet"
          height={120}
        />
      }
      goodNote="the open list says there is nothing to pick yet"
      bad={
        <OpenFrame
          id={`${ID}empty-box`}
          title="A prospect field with no prospects, its list an empty box"
          height={120}
        />
      }
      badNote="the open list is an empty box"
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
      goodNote="all owners is a choice users see"
      bad={<Picker items={PEOPLE} placeholder="Owner" aria-label="Owner" />}
      badNote="an empty field means every owner"
    />
  ),
  "Leave the Add row out of a form that an Add row opened": (
    <DoDont
      good={
        <OpenFrame
          id={`${ID}no-add-row`}
          title="A field in the Add Prospect form, listing only its options"
          height={260}
        />
      }
      goodNote="a field in the Add Prospect form lists only its options"
      bad={
        <OpenFrame
          id={`${ID}with-add-row`}
          title="A field in the Add Prospect form, with an Add row"
          height={260}
        />
      }
      badNote="a field in the Add Prospect form offers a third form"
    />
  ),
  Composition: (
    <>
      <Captioned caption="Type a name that is not listed, then pick its Add row. A save closes the sheet and picks the new prospect.">
        <Example className="min-h-48">
          <AddFromThePicker />
        </Example>
      </Captioned>
      <Captioned caption="The same field in an Add Opportunity sheet, where Add Prospect opens a second sheet over the first.">
        <Example className="min-h-32">
          <AddInASheet />
        </Example>
      </Captioned>
      <details className="my-4">
        <summary className="cursor-pointer text-sm font-medium">
          Show the code of both examples
        </summary>
        <Source code={code} language="tsx" />
      </details>
    </>
  ),
}
