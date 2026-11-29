import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { DatePicker } from "aperia-ds5"

// A Due Date field open, drawn in its own frame for an Anatomy drawing (anatomy.tsx, `story`). The calendar renders in a
// portal, outside an inline drawing. The picked day is a Saturday, at the end of its row, so its marker sits clear of
// the other days. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Anatomy Date Picker",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

/** The field open on a picked day. */
export const Open: Story = {
  render: function Render() {
    const [day, setDay] = useState("2026-11-21")
    return (
      <div className="min-h-screen p-6">
        <DatePicker aria-label="Due Date" value={day} onChange={setDay} />
      </div>
    )
  },
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLElement>("[data-slot=date-picker]")?.click()
  },
}
