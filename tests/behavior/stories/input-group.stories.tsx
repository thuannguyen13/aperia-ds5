import type { Meta, StoryObj } from "@storybook/react-vite"
import { CopyIcon, SearchIcon } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group/input-group"

// Test-only stories for tests/behavior/input-group.spec.ts: the disabled states no story in components/ui/input-group
// shows.
const meta: Meta = {
  title: "Tests/Input Group",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

/**
 * Three groups: one whose input is disabled, with a $ before it and an icon after it (`#off`); one whose input can be
 * used while its Copy button is disabled (`#button-off`); and one with nothing disabled, for comparison (`#on`).
 */
export const Disabled: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <InputGroup id="off-group">
        <InputGroupAddon>
          <InputGroupText id="off-prefix">$</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput id="off" aria-label="Disabled" defaultValue="1,200" disabled />
        <InputGroupAddon align="inline-end" id="off-icon">
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
      <InputGroup id="button-off-group">
        <InputGroupInput id="button-off" aria-label="With a disabled button" defaultValue="1,200" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copy" disabled>
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup id="on-group">
        <InputGroupAddon>
          <InputGroupText id="on-prefix">$</InputGroupText>
        </InputGroupAddon>
        <InputGroupInput id="on" aria-label="Enabled" defaultValue="1,200" />
        <InputGroupAddon align="inline-end" id="on-icon">
          <SearchIcon />
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}
