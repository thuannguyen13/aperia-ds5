import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { SortControl } from "@/components/ui/sort-control/sort-control"
import type { SortOption, SortState } from "@/components/ui/sort-control/sort"

// Test-only stories for tests/behavior/sort-control.spec.ts: states no story in components/ui/sort-control shows.
const meta: Meta = {
  title: "Tests/SortControl",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

const FIELDS: SortOption[] = Array.from({ length: 24 }, (_, index) => ({
  value: `column-${index + 1}`,
  label: `Column ${index + 1}`,
}))

/** A list with 24 columns to sort by, its Sort halfway down a page taller than the screen. */
export const ManyColumns: Story = {
  render: function Render() {
    const [value, setValue] = useState<SortState>({ by: "", direction: "asc" })
    return (
      <div className="flex flex-col gap-4 p-4">
        <div className="h-[60vh] rounded-xl bg-muted" />
        <div className="flex justify-end">
          <SortControl fields={FIELDS} value={value} onChange={setValue} />
        </div>
        <div className="h-[150vh] rounded-xl bg-muted" />
      </div>
    )
  },
}
