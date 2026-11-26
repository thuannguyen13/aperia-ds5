import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
  CommandShortcut,
} from "./command"
import {
  CalendarIcon,
  FileIcon,
  LayoutDashboardIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react"

const meta: Meta<typeof Command> = {
  title: "Components/Navigation/Command",
  component: Command,
  tags: ["autodocs"],
  // Their props get a table each on the component's page.
  parameters: {
    docs: { subcomponents: { CommandDialog, CommandInput, CommandItem } },
  },
  // cmdk's props, described here because the root's type comes from cmdk.
  argTypes: {
    shouldFilter: {
      control: false,
      description:
        "Set to `false` when the app filters the list itself, such as with results from a server.",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Command>

/** Groups of items with icons and shortcuts, and a line for when nothing matches. */
export const Default: Story = {
  render: () => (
    <Command className="w-[min(24rem,85vw)] rounded-lg shadow-md ring-[0.5px] ring-border">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <CalendarIcon />
            <span>Calendar</span>
          </CommandItem>
          <CommandItem>
            <LayoutDashboardIcon />
            <span>Dashboard</span>
          </CommandItem>
          <CommandItem>
            <SearchIcon />
            <span>Search</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <UsersIcon />
            <span>Team</span>
            <CommandShortcut>⌘T</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <SettingsIcon />
            <span>Settings</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}

/** A list of files. */
export const WithFiles: Story = {
  render: () => (
    <Command className="w-[min(24rem,85vw)] rounded-lg shadow-md ring-[0.5px] ring-border">
      <CommandInput placeholder="Search files..." />
      <CommandList>
        <CommandEmpty>No files found.</CommandEmpty>
        <CommandGroup heading="Recent files">
          <CommandItem>
            <FileIcon />
            <span>report-q4.pdf</span>
          </CommandItem>
          <CommandItem>
            <FileIcon />
            <span>budget-2026.xlsx</span>
          </CommandItem>
          <CommandItem>
            <FileIcon />
            <span>roadmap.docx</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
}
