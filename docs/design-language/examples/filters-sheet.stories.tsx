import { useEffect, useRef, useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ListToolbar, type FilterField, type FilterRule } from "aperia-ds5"

// The phone's filter sheet, open, drawn in its own narrow frame for the Filters page (Canvas with `inline: false`), so the
// sheet covers the frame as it covers a phone's screen. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Filters Sheet",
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
    options: ["Proposal", "Negotiation", "Won"].map((stage) => ({
      value: stage,
      text: stage,
    })),
  },
]

function OpenSheet() {
  const [rules, setRules] = useState<FilterRule[]>([
    { field: "stage", operator: "is", values: ["Proposal", "Negotiation"] },
    { field: "name", operator: "contains", values: ["Bank"] },
  ])
  const root = useRef<HTMLDivElement>(null)
  const opened = useRef(false)
  useEffect(() => {
    if (opened.current) return
    opened.current = true
    // The wide row is in the markup, hidden, so the Filter button to press is the one on screen.
    const buttons = root.current?.querySelectorAll<HTMLButtonElement>(
      "button[aria-label^=Filter]"
    )
    ;[...(buttons ?? [])]
      .find((button) => button.getClientRects().length > 0)
      ?.click()
  }, [])
  return (
    <div ref={root} className="p-4">
      <ListToolbar
        filters={{ fields: FIELDS, value: rules, onChange: setRules }}
        shown={3}
        total={12}
        noun={["prospect", "prospects"]}
      />
    </div>
  )
}

/** The phone's filter sheet with two filters on and the app's counts. */
export const Open: Story = {
  render: () => <OpenSheet />,
  globals: { viewport: { value: "mobile1", isRotated: false } },
}
