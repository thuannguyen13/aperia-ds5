import type { Meta, StoryObj } from "@storybook/react-vite"
import { LockIcon } from "lucide-react"
import { Marker, MarkerIcon, MarkerContent } from "./marker"
import { Message, MessageContent } from "../message/message"
import { Bubble, BubbleContent } from "../bubble/bubble"

function MarkerUsage() {
  return (
    <Marker variant="separator">
      <MarkerContent>Today</MarkerContent>
    </Marker>
  )
}

const meta: Meta<typeof Marker> = {
  title: "Components/Chat/Marker",
  component: Marker,
  parameters: { docs: { usage: MarkerUsage } },
  args: {
    variant: "default",
    children: <MarkerContent>Conversation started</MarkerContent>,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "separator", "border"],
      description: "The type of marker. `separator` draws a line on each side, and `border` a line under.",
      table: { type: { summary: '"default" | "separator" | "border"' }, defaultValue: { summary: '"default"' } },
    },
  },
}

export default meta
type Story = StoryObj<typeof Marker>

/** A line of text, such as where a conversation began. */
export const Default: Story = {}

/** A label between two lines, such as a day. */
export const Separator: Story = {
  args: { variant: "separator", children: <MarkerContent>Today</MarkerContent> },
}

/** A label with a line under it. */
export const Border: Story = {
  args: { variant: "border", children: <MarkerContent>Earlier messages</MarkerContent> },
}

/** An icon before the text. */
export const WithIcon: Story = {
  render: ({ variant }) => (
    <Marker variant={variant}>
      <MarkerIcon>
        <LockIcon />
      </MarkerIcon>
      <MarkerContent>Messages in this chat are encrypted</MarkerContent>
    </Marker>
  ),
}

/** A link inside the text. */
export const WithLink: Story = {
  render: ({ variant }) => (
    <Marker variant={variant}>
      <MarkerContent>
        Card locked. <a href="#">Unlock card</a>
      </MarkerContent>
    </Marker>
  ),
}

/** The whole marker as a link. */
export const AsLink: Story = {
  render: ({ variant }) => (
    <Marker variant={variant} asChild>
      <a href="#">
        <MarkerContent>View 12 earlier messages</MarkerContent>
      </a>
    </Marker>
  ),
}

/** A day marker above the first message of that day. */
export const InConversation: Story = {
  args: { variant: "separator" },
  render: ({ variant }) => (
    <div className="flex w-96 flex-col gap-4">
      <Marker variant={variant}>
        <MarkerContent>Today</MarkerContent>
      </Marker>
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>Can you lock my card?</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageContent>
          <Bubble variant="muted">
            <BubbleContent>Your card ending in 4821 is now locked.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </div>
  ),
}
