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

// Column 2 has a long name, so picking it widens the Sort button a lot.
const FIELDS: SortOption[] = Array.from({ length: 24 }, (_, index) => ({
  value: `column-${index + 1}`,
  label: index === 1 ? "Column 2 With a Much Longer Name" : `Column ${index + 1}`,
}))

function ManyColumnsAt({ justify }: { justify: "justify-start" | "justify-end" }) {
  const [value, setValue] = useState<SortState>({ by: "", direction: "asc" })
  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="h-[60vh] rounded-xl bg-muted" />
      <div className={`flex ${justify}`}>
        <SortControl fields={FIELDS} value={value} onChange={setValue} />
      </div>
      <div className="h-[150vh] rounded-xl bg-muted" />
    </div>
  )
}

/** A list with 24 columns to sort by, its Sort at the right end of its row, halfway down a page taller than the screen. */
export const ManyColumns: Story = { render: () => <ManyColumnsAt justify="justify-end" /> }

/** The same list with its Sort at the left of its row, as beside a Filter button, so a longer label grows to the right. */
export const ManyColumnsAtStart: Story = { render: () => <ManyColumnsAt justify="justify-start" /> }
