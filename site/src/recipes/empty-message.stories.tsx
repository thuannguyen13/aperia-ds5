import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  CircleAlertIcon,
  InboxIcon,
  PlusIcon,
  SearchIcon,
  StoreIcon,
} from "lucide-react"
import { EmptyMessage } from "./empty-message"
import { Button } from "@/components/ui/button/button"
import { TitledCard } from "./titled-card"

const meta: Meta<typeof EmptyMessage> = {
  title: "Design Language/Recipes/EmptyMessage",
  tags: ["!dev"],
  component: EmptyMessage,
  parameters: {
    docs: {
      description: {
        component:
          "An empty state that says what is missing and offers the action that fills it.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[min(28rem,85vw)]">
        <Story />
      </div>
    ),
  ],
  args: {
    icon: InboxIcon,
    title: "No Tasks",
    description: "No tasks assigned to you.",
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    className: { control: "text" },
    actionClassName: { control: "text" },
    icon: { control: false },
    action: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof EmptyMessage>

/** Inside a card: the card's header carries the title, the empty state no Add. */
export const Default: Story = {
  render: (args) => (
    <TitledCard title="Tasks">
      <EmptyMessage {...args} />
    </TitledCard>
  ),
}

/** While the card is empty, Add goes in the center of the empty state, not the card header. */
export const WithAction: Story = {
  render: (args) => (
    <TitledCard title="Tasks">
      <EmptyMessage
        {...args}
        action={
          <Button variant="outline">
            <PlusIcon />
            Add Task
          </Button>
        }
      />
    </TitledCard>
  ),
}

/** Clear Filters only where there are filters to clear. */
export const NoResults: Story = {
  args: {
    icon: SearchIcon,
    title: "No Results",
    description: "Modify your criteria and search again.",
  },
  render: (args) => (
    <TitledCard title="Prospects">
      <EmptyMessage
        {...args}
        action={<Button variant="outline">Clear Filters</Button>}
      />
    </TitledCard>
  ),
}

/** Buttons side by side through `actionClassName`. */
export const TwoActions: Story = {
  args: {
    icon: StoreIcon,
    title: "No Merchants",
    description: "No merchants boarded for this prospect.",
    actionClassName: "flex-row justify-center",
  },
  render: (args) => (
    <TitledCard title="Merchants">
      <EmptyMessage
        {...args}
        action={
          <>
            <Button variant="outline">Import</Button>
            <Button>
              <PlusIcon />
              Add Merchant
            </Button>
          </>
        }
      />
    </TitledCard>
  ),
}

/** A dead end says why and offers a way on. */
export const LoadError: Story = {
  args: {
    icon: CircleAlertIcon,
    title: "Failed to Load",
  },
  render: (args) => (
    <TitledCard title="Tasks">
      <EmptyMessage
        {...args}
        action={<Button variant="outline">Try Again</Button>}
      />
    </TitledCard>
  ),
}

/** A page's own empty state is a surface that fills the space. */
export const OnPage: Story = {
  args: {
    icon: InboxIcon,
    title: "No Queues",
    description: undefined,
    className: "surface min-h-72 flex-1",
  },
  render: (args) => (
    // On a page the empty state fills the page column; the canvas has no column, so this stands in for one.
    <div className="flex w-[min(40rem,85vw)]">
      <EmptyMessage
        {...args}
        action={
          <Button>
            <PlusIcon />
            Add Queue
          </Button>
        }
      />
    </div>
  ),
}

/** In a picker, with the picker's tighter padding and no action. */
export const InPicker: Story = {
  args: {
    icon: SearchIcon,
    title: "No Results",
    description: "Modify your criteria and search again.",
    className: "p-4",
  },
  decorators: [
    (Story) => (
      <div className="w-72 rounded-lg bg-popover shadow-md ring-[0.5px] ring-border">
        <Story />
      </div>
    ),
  ],
}
