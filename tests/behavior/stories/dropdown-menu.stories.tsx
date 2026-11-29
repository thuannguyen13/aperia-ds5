import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu/dropdown-menu"

// Test-only stories for tests/behavior/dropdown-menu.spec.ts: states no story in components/ui/dropdown-menu shows.
const meta: Meta = {
  title: "Tests/Dropdown Menu",
  tags: ["!dev", "!autodocs", "behavior-test"],
  // The page's full width, so a button can sit at either edge of the screen.
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

/**
 * A menu button at the left edge of the screen whose menu lines up with its end, and one at the right edge whose menu
 * lines up with its start, so each menu is pushed toward the edge it would cross.
 */
export const AtTheEdges: Story = {
  render: () => (
    <div className="flex justify-between p-1">
      {(["end", "start"] as const).map((align) => (
        <DropdownMenu key={align}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">{align === "end" ? "Left Menu" : "Right Menu"}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align={align}>
            <DropdownMenuItem>Reassign to Another Owner</DropdownMenuItem>
            <DropdownMenuItem>Export the Prospect's Activity</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ))}
    </div>
  ),
}
