import type { Meta, StoryObj } from "@storybook/react-vite"
import { BubbleGroup, Bubble, BubbleContent, BubbleReactions } from "./bubble"

function BubbleUsage() {
  return (
    <Bubble variant="muted">
      <BubbleContent>Your card ending in 4821 was charged $42.10.</BubbleContent>
    </Bubble>
  )
}

const meta: Meta<typeof Bubble> = {
  title: "Components/Chat/Bubble",
  component: Bubble,
  parameters: {
    docs: { subcomponents: { BubbleContent, BubbleReactions }, usage: BubbleUsage },
  },
  args: {
    variant: "default",
    align: "start",
    children: <BubbleContent>Your card ending in 4821 was charged $42.10 at Blue Bottle Coffee.</BubbleContent>,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"],
      description: "The type of bubble.",
      table: {
        type: { summary: '"default" | "secondary" | "muted" | "tinted" | "outline" | "ghost" | "destructive"' },
        defaultValue: { summary: '"default"' },
      },
    },
    align: { control: "select", options: ["start", "end"] },
  },
}

export default meta
type Story = StoryObj<typeof Bubble>

/** A bubble holding one line of a chat. */
export const Default: Story = {}

/** The seven types, each holding the same text. */
export const Variants: Story = {
  render: ({ align }) => (
    <div className="flex flex-col gap-3">
      {(
        ["default", "secondary", "muted", "tinted", "outline", "ghost", "destructive"] as const
      ).map((variant) => (
        <Bubble key={variant} variant={variant} align={align}>
          <BubbleContent>Your card ending in 4821 was charged $42.10.</BubbleContent>
        </Bubble>
      ))}
    </div>
  ),
}

/** A bubble from the person using the app. */
export const AlignEnd: Story = {
  args: {
    align: "end",
    children: <BubbleContent>Why was I charged twice this month?</BubbleContent>,
  },
}

/** A reaction on the bubble. */
export const WithReactions: Story = {
  render: ({ variant, align }) => (
    <div className="flex flex-col py-4">
      <Bubble variant={variant} align={align}>
        <BubbleContent>Your dispute was filed. We will update you within 3 business days.</BubbleContent>
        <BubbleReactions>👍</BubbleReactions>
      </Bubble>
    </div>
  ),
}

/** A bubble that is a button, for a suggested reply. */
export const AsButton: Story = {
  args: { variant: "outline" },
  render: ({ variant, align }) => (
    <Bubble variant={variant} align={align}>
      <BubbleContent asChild>
        <button>Show my last 5 transactions</button>
      </BubbleContent>
    </Bubble>
  ),
}

/** Bubbles stacked from one sender. */
export const Group: Story = {
  render: ({ variant, align }) => (
    <BubbleGroup className="w-96">
      <Bubble variant={variant} align={align}>
        <BubbleContent>I found 2 charges from Netflix on May 3.</BubbleContent>
      </Bubble>
      <Bubble variant={variant} align={align}>
        <BubbleContent>Both are $15.49. Would you like to dispute one of them?</BubbleContent>
      </Bubble>
    </BubbleGroup>
  ),
}
