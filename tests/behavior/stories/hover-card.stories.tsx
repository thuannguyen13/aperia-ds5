import type { Meta, StoryObj } from "@storybook/react-vite"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card/hover-card"

// Test-only stories for tests/behavior/hover-card.spec.ts: states no story in components/ui/hover-card shows.
const meta: Meta = {
  title: "Tests/Hover Card",
  tags: ["!dev", "!autodocs", "behavior-test"],
  // The page's full width, so a link can sit at either edge of the screen.
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

const NOTES = Array.from({ length: 40 }, (_, index) => `Note ${index + 1}: called about the renewal.`)

/** A card whose summary, 40 notes, is taller than the screen. It opens at once. */
export const TallSummary: Story = {
  render: () => (
    <div className="p-4">
      <HoverCard openDelay={0}>
        <HoverCardTrigger asChild>
          <a href="#notes" className="text-sm font-medium text-link underline">
            40 notes
          </a>
        </HoverCardTrigger>
        <HoverCardContent>
          <ul className="flex flex-col gap-1 text-sm">
            {NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </HoverCardContent>
      </HoverCard>
    </div>
  ),
}

/** A link at the right edge of the screen, its card lined up with its start, and one at the left edge lined up with its end. They open at once. */
export const AtTheEdges: Story = {
  render: () => (
    <div className="flex justify-between p-1">
      {(["end", "start"] as const).map((align) => (
        <HoverCard key={align} openDelay={0}>
          <HoverCardTrigger asChild>
            <a href={`#${align}`} className="text-sm font-medium text-link underline">
              {align === "end" ? "Dana Whitfield" : "Luis Ortega"}
            </a>
          </HoverCardTrigger>
          <HoverCardContent align={align}>
            <p className="text-sm">Sales Rep at Harbor Coffee, in Chicago.</p>
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  ),
}
