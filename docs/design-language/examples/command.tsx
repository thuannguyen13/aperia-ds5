import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateCards } from "../states"

// The Command page's live examples.

const PARTS = [
  <AnatomyPart name="Search field">
    The field people type in. The list narrows as they type.
  </AnatomyPart>,
  <AnatomyPart name="Group heading">
    Names the kind of item in the group below it.
  </AnatomyPart>,
  <AnatomyPart name="Marked item">
    The item that Enter picks. It starts on the first item.
  </AnatomyPart>,
  <AnatomyPart name="Item">One thing people can pick.</AnatomyPart>,
  <AnatomyPart name="Shortcut" optional>
    The keys that run an action without opening the list.
  </AnatomyPart>,
]

/** A short list in a frame, with the search text it shows, for a state card. */
function Sample({
  search = "",
  disabled,
}: {
  search?: string
  disabled?: boolean
}) {
  return (
    <Command className="w-full ring-[0.5px] ring-border">
      <CommandInput
        value={search}
        onValueChange={() => {}}
        placeholder="Search prospects"
      />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Prospects">
          <CommandItem>Northwind Payments</CommandItem>
          <CommandItem>Harbor View Hotel</CommandItem>
          <CommandItem disabled={disabled}>Summit Outfitters</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

export const commandExamples = {
  Anatomy: (
    <Anatomy
      zoom={1}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=command-input-wrapper]", side: "top" },
        2: { selector: "[cmdk-group-heading]", side: "left" },
      }}
    >
      <Command className="w-72 ring-[0.5px] ring-border">
        <CommandInput placeholder="Search prospects" />
        <CommandList>
          <CommandGroup heading="Prospects">
            <CommandItem data-anatomy="3" data-anatomy-side="right">
              Northwind Payments
            </CommandItem>
            <CommandItem data-anatomy="4" data-anatomy-side="right">
              Harbor View Hotel
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem>
              New Prospect
              <CommandShortcut data-anatomy="5" data-anatomy-side="bottom">
                ⌘N
              </CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </Anatomy>
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateCards
      className="md:grid-cols-2"
      items={[
        {
          label: "Empty field: every item, the first one marked",
          node: <Sample />,
        },
        {
          label: "Typed: only the matching items, the first one marked",
          node: <Sample search="harb" />,
        },
        {
          label: "No match: the no-match line in place of the list",
          node: <Sample search="zzz" />,
        },
        {
          label: "Item disabled: dimmed, and the arrow keys skip it",
          node: <Sample disabled />,
        },
      ]}
    />
  ),
}
