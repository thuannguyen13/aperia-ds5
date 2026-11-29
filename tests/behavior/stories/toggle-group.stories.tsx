import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "@/components/ui/button/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group/toggle-group"

// Test-only stories for tests/behavior/toggle-group.spec.ts: states no story in components/ui/toggle-group shows.
const meta: Meta = {
  title: "Tests/Toggle Group",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

/** A group of one choice with none on, between two buttons, so Tab has somewhere to come from and to go. */
export const BetweenButtons: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button variant="outline">Before</Button>
      <ToggleGroup type="single" aria-label="View">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
        <ToggleGroupItem value="month">Month</ToggleGroupItem>
      </ToggleGroup>
      <Button variant="outline">After</Button>
    </div>
  ),
}

/** A disabled group between two buttons. */
export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button variant="outline">Before</Button>
      <ToggleGroup type="single" defaultValue="week" disabled aria-label="View">
        <ToggleGroupItem value="day">Day</ToggleGroupItem>
        <ToggleGroupItem value="week">Week</ToggleGroupItem>
      </ToggleGroup>
      <Button variant="outline">After</Button>
    </div>
  ),
}

/** A group of one choice that must keep one option on (`required`), such as a sort direction, holding its own value. */
export const MustKeepAChoice: Story = {
  render: () => (
    <ToggleGroup type="single" defaultValue="asc" required aria-label="Direction">
      <ToggleGroupItem value="asc">Ascending</ToggleGroupItem>
      <ToggleGroupItem value="desc">Descending</ToggleGroupItem>
    </ToggleGroup>
  ),
}

/**
 * A group of one choice that must keep one option on, with its value held by the app, which shows it under the group.
 * It counts each change it hears, so a test can tell that pressing the option that is on sends nothing.
 */
export const MustKeepAChoiceControlled: Story = {
  render: () => {
    const [value, setValue] = useState("board")
    const [changes, setChanges] = useState(0)
    return (
      <div className="flex flex-col gap-2">
        <ToggleGroup
          type="single"
          required
          value={value}
          onValueChange={(next) => {
            setValue(next)
            setChanges((count) => count + 1)
          }}
          aria-label="Layout"
        >
          <ToggleGroupItem value="board">Board</ToggleGroupItem>
          <ToggleGroupItem value="table">Table</ToggleGroupItem>
        </ToggleGroup>
        <p id="shown">
          {value || "none"}, {changes} changes
        </p>
      </div>
    )
  },
}

/** A group of one choice that must keep one option on, with none on at first, so the first press has to stick. */
export const MustKeepAChoiceNoneOn: Story = {
  render: () => (
    <ToggleGroup type="single" required aria-label="View">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
    </ToggleGroup>
  ),
}
