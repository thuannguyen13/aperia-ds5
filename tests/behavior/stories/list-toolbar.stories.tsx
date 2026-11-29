import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ListToolbar, NoResults } from "@/components/ui/list-toolbar/list-toolbar"
import { filterRows, type FilterField, type FilterRule } from "@/components/ui/list-toolbar/filters"

// Test-only stories for tests/behavior/list-toolbar.spec.ts: states no story in components/ui/list-toolbar shows.
const meta: Meta = {
  title: "Tests/List Toolbar",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "padded" },
}

export default meta
type Story = StoryObj

type Prospect = { name: string; stage: string }
const PROSPECTS: Prospect[] = [
  { name: "Harbor Coffee", stage: "lead" },
  { name: "Parkway Auto", stage: "proposal" },
]
const FIELDS: FilterField<Prospect>[] = [
  {
    id: "stage",
    label: "Stage",
    type: "enum",
    all: "All stages",
    options: [
      { value: "lead", text: "Lead" },
      { value: "proposal", text: "Proposal" },
      { value: "won", text: "Won" },
    ],
    read: (row) => row.stage,
  },
]

/**
 * A list with filters and no search, whose Stage filter is on Won, which no prospect is in, so it shows No Results with
 * Clear Filters.
 */
export const FiltersMatchNothing: Story = {
  render: function Render() {
    const [rules, setRules] = useState<FilterRule[]>([{ field: "stage", operator: "is", values: ["won"] }])
    const rows = filterRows(PROSPECTS, FIELDS, rules)
    return (
      <div className="flex flex-col gap-5">
        <ListToolbar filters={{ fields: FIELDS, form: "simple", value: rules, onChange: setRules }} />
        {rows.length === 0 ? (
          <NoResults className="surface" by="filters" onClear={() => setRules([])} />
        ) : (
          <ul>
            {rows.map((row) => (
              <li key={row.name}>{row.name}</li>
            ))}
          </ul>
        )}
      </div>
    )
  },
}
