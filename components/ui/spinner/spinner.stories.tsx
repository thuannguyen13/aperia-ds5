import type { Meta, StoryObj } from "@storybook/react-vite"
import { Spinner } from "./spinner"
import { Button } from "../button/button"

const meta: Meta<typeof Spinner> = {
  title: "Components/Communication/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "[View in Figma](https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=18665-25956)",
      },
    },
  },
  argTypes: {
    className: {
      control: "text",
      table: { type: { summary: "string" } },
      description: "Sets the size with a `size-*` class, such as `size-6`.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Spinner>

/** A spinner that shows work is running. */
export const Default: Story = {}

/** Five sizes, from `size-3` to `size-8`. */
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Spinner className="size-3" />
      <Spinner />
      <Spinner className="size-5" />
      <Spinner className="size-6" />
      <Spinner className="size-8" />
    </div>
  ),
}

/** A spinner in a disabled button while an action runs. */
export const InButton: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button disabled size="sm">
        <Spinner data-icon="inline-start" />
        Saving
      </Button>
      <Button variant="outline" disabled size="sm">
        <Spinner data-icon="inline-start" />
        Loading
      </Button>
    </div>
  ),
}
