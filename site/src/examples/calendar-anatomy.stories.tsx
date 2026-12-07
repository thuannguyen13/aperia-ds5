import type { Meta, StoryObj } from "@storybook/react-vite"
import { Calendar } from "aperia-ds5"

// A month with a picked day, drawn in its own frame for an Anatomy drawing (anatomy.tsx, `story`), with room around it
// for the markers. Today is fixed, so the picture reads the same on every day. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Anatomy Calendar",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

/** November 2026, with the 21st picked and the 14th as today. */
export const Month: Story = {
  render: () => (
    <div className="flex min-h-screen items-start justify-center p-10">
      <Calendar
        mode="single"
        defaultMonth={new Date(2026, 10)}
        today={new Date(2026, 10, 14)}
        selected={new Date(2026, 10, 21)}
        className="w-fit surface"
      />
    </div>
  ),
}
