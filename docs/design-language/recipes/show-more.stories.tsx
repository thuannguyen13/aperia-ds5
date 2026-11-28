import type { Meta, StoryObj } from "@storybook/react-vite"
import { ShowMore } from "./show-more"

const LONG =
  "Northwind wants one statement across both their gateways, and interchange-plus pricing before their board meets on the 14th. Their current processor contract ends in March, with a $495 early termination fee they would like us to cover. Dana is checking whether the fee can be split over the first two statements, and the risk team still has to clear their chargeback history before we quote."

const meta: Meta<typeof ShowMore> = {
  title: "Design Language/Recipes/ShowMore",
  component: ShowMore,
  tags: ["!dev"],
  parameters: {
    docs: {
      description: {
        component:
          "Long-form text cut at three lines, with Show More to read it in full in place.",
      },
    },
  },
  decorators: [
    // A note as an app shows one: a muted box, with the text and Show More inside its padding.
    (Story) => (
      <div className="w-[28rem] max-w-[calc(100vw-2rem)] rounded-lg bg-muted/60 px-3 py-2">
        <Story />
      </div>
    ),
  ],
  args: {
    className: "text-xs leading-5 text-foreground",
    children: LONG,
  },
  argTypes: {
    lines: { control: { type: "number", min: 1 } },
    children: { control: "text" },
  },
}

export default meta
type Story = StoryObj<typeof ShowMore>

/** A long note: three lines that end in "…", then Show More, which opens it in place and becomes Show Less. */
export const Default: Story = {}

/** A note that fits in three lines has no Show More. */
export const Short: Story = {
  args: {
    children:
      "Sent the revised rate sheet. Waiting on their processor contract end date.",
  },
}

/** `lines` sets another count, here five. */
export const FiveLines: Story = {
  args: { lines: 5 },
}

/** Line breaks people typed stay, and count toward the three lines. */
export const LineBreaks: Story = {
  args: {
    children:
      "Call notes:\n- Wants interchange-plus pricing.\n- Contract ends in March.\n- Asked us to cover the $495 early termination fee.\n\nFollow-up booked for Thursday.",
  },
}
