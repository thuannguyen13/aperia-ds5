import { useEffect, useRef, useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ListToolbar, type FilterField, type FilterRule } from "aperia-ds5"

// Advanced filters with the Filter button's popover open, drawn in its own frame for an Anatomy drawing (anatomy.tsx,
// `story`). Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Anatomy Filters",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

const FIELDS: FilterField[] = [
  { id: "name", label: "Name", type: "text" },
  {
    id: "stage",
    label: "Stage",
    type: "enum",
    options: ["Discovery", "Proposal", "Negotiation"].map((stage) => ({
      value: stage,
      text: stage,
    })),
  },
  {
    id: "volume",
    label: "Monthly Volume",
    type: "money",
  },
]

function FilteredList() {
  const [rules, setRules] = useState<FilterRule[]>([
    { field: "stage", operator: "is", values: ["Proposal", "Negotiation"] },
    { field: "volume", operator: "gte", values: ["1000000"] },
  ])
  // The drawing shows the popover, so it opens once on load. It is the real popover.
  const root = useRef<HTMLDivElement>(null)
  const opened = useRef(false)
  useEffect(() => {
    if (opened.current) return
    opened.current = true
    root.current
      ?.querySelector<HTMLButtonElement>("button[aria-haspopup=dialog]")
      ?.click()
    // The open popover takes the keyboard focus into this frame. Hand it back to the docs page around the frame.
    const release = setTimeout(() => {
      if (document.activeElement instanceof HTMLElement)
        document.activeElement.blur()
      ;(window.frameElement as HTMLElement | null)?.blur()
    }, 100)
    return () => clearTimeout(release)
  }, [])
  return (
    <div ref={root} className="w-[42rem] p-6">
      <ListToolbar
        filters={{ fields: FIELDS, value: rules, onChange: setRules }}
      />
    </div>
  )
}

/** Advanced filters in a list's toolbar with the popover open: Stage is Proposal or Negotiation, Monthly Volume of $1,000,000 or more. */
export const Filters: Story = {
  render: () => <FilteredList />,
}
