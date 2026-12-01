import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button/button"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox/combobox"
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command/command"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select/select"

// Test-only stories for the 10-row cap on lists (dropdown-menu, select, combobox and command specs): a list of 24 and a
// list of 5 of each, at the top of the screen where there is room for more than 10 rows, and a menu of 24 at the
// bottom, where the room on the screen is less than 10 rows.
const meta: Meta = {
  title: "Tests/Long Lists",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

const names = (count: number) => Array.from({ length: count }, (_, index) => `Merchant ${index + 1}`)

function Menu({ count, label }: { count: number; label: string }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">{label}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {names(count).map((name) => (
          <DropdownMenuItem key={name}>{name}</DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function Options({ count, label }: { count: number; label: string }) {
  return (
    <Select>
      <SelectTrigger aria-label={label} className="w-48">
        <SelectValue placeholder={label} />
      </SelectTrigger>
      <SelectContent>
        {names(count).map((name) => (
          <SelectItem key={name} value={name}>
            {name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

function Picker({ count, label }: { count: number; label: string }) {
  return (
    <div className="w-48">
      <Combobox items={names(count)}>
        <ComboboxInput aria-label={label} placeholder={label} className="w-full" />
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
    </div>
  )
}

/** A menu, a select and a combobox of 24, and of 5, at the top of the screen. */
export const LongAndShort: Story = {
  render: () => (
    <div className="flex flex-wrap items-start gap-2 p-4">
      <Menu count={24} label="Long Menu" />
      <Menu count={5} label="Short Menu" />
      <Options count={24} label="Long Select" />
      <Options count={5} label="Short Select" />
      <Picker count={24} label="Long Combobox" />
      <Picker count={5} label="Short Combobox" />
    </div>
  ),
}

/** A menu of 24 in the middle of the screen: in a short window, the room above and below is less than 10 rows. */
export const LittleRoom: Story = {
  render: () => (
    <div className="flex h-dvh items-center justify-center">
      <Menu count={24} label="Long Menu" />
    </div>
  ),
}

/** A command (Global Search's list) with 24 results, and one with 5. */
export const Commands: Story = {
  render: () => (
    <div className="flex items-start gap-4 p-4">
      {[24, 5].map((count) => (
        <Command key={count} className="w-72 rounded-lg ring-[0.5px] ring-border" data-count={count}>
          <CommandInput placeholder={`Search ${count}`} />
          <CommandList>
            <CommandGroup>
              {names(count).map((name) => (
                <CommandItem key={name}>{name}</CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      ))}
    </div>
  ),
}
