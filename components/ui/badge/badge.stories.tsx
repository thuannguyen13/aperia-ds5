import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge } from "./badge"

const meta: Meta<typeof Badge> = {
  title: "Components/Communication/Badge",
  component: Badge,
  tags: ["autodocs"],
  args: { children: "Badge" },
  argTypes: {
    // Docgen cannot read the type of a variant prop, so it is written here.
    variant: {
      control: "select",
      options: ["default", "secondary", "destructive", "outline", "ghost", "link"],
      description: "The type of badge. Apps color a badge with `className` when it shows a status.",
      table: {
        type: { summary: '"default" | "secondary" | "destructive" | "outline" | "ghost" | "link"' },
        defaultValue: { summary: '"default"' },
      },
    },
    asChild: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof Badge>

/** A short label beside other content. Use the controls to try the types. */
export const Default: Story = {}

/** The six types. */
export const AllVariants: Story = {
  name: "Variants",
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="ghost">Ghost</Badge>
      <Badge variant="link">Link</Badge>
    </div>
  ),
}
