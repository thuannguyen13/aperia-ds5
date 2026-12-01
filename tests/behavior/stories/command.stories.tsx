import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { BuildingIcon } from "lucide-react"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command/command"
import { TopBarSearch } from "@/components/ui/top-bar/top-bar"
import { Input } from "@/components/ui/input/input"

// Test-only stories for tests/behavior/command.spec.ts: states no story in components/ui/command shows.
const meta: Meta = {
  title: "Tests/Command",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

const PROSPECTS = ["Harbor Coffee", "Northwind Payments", "Parkway Auto"]

/**
 * The app's search as a top bar opens it: Search opens a `CommandDialog` from the app's state, on a click and on ⌘K.
 * Picking a prospect closes the dialog and writes what it opened on the page. A field before Search gives focus
 * somewhere else to be when ⌘K opens the dialog.
 */
export const SearchDialog: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    const [opened, setOpened] = useState("Nothing opened")
    return (
      <div className="flex w-96 flex-col gap-2">
        <Input aria-label="Note" />
        <TopBarSearch onOpen={() => setOpen(true)} />
        <p>{opened}</p>
        <CommandDialog open={open} onOpenChange={setOpen} title="Search" description="Find a prospect.">
          <Command>
            <CommandInput placeholder="Search" />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Prospects">
                {PROSPECTS.map((name) => (
                  <CommandItem
                    key={name}
                    onSelect={() => {
                      setOpened(`Opened ${name}`)
                      setOpen(false)
                    }}
                  >
                    {name}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </div>
    )
  },
}

/** A narrow menu whose items are longer than it is wide: one plain text, one with an icon and a shortcut. */
export const LongItems: Story = {
  render: () => (
    <Command className="w-60 rounded-lg shadow-md ring-[0.5px] ring-border">
      <CommandInput placeholder="Search" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Prospects">
          <CommandItem>Northwind Payments and Card Issuing Services of the Midwest</CommandItem>
          <CommandItem>
            <BuildingIcon />
            Harbor Lane Bistro and Coffee Roasters Holding Company
            <CommandShortcut>⌘H</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}
