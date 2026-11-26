import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from "./button-group"

const meta: Meta<typeof ButtonGroup> = {
  title: "Components/Actions/Button Group",
  component: ButtonGroup,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: "[View in Figma](https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=18672-224279)",
      },
      subcomponents: { ButtonGroupSeparator, ButtonGroupText },
    },
  },
  argTypes: {
    // Docgen cannot read the type of a variant prop, so it is written here.
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "The direction the buttons run in.",
      table: { type: { summary: '"horizontal" | "vertical"' }, defaultValue: { summary: '"horizontal"' } },
    },
  },
}

export default meta
type Story = StoryObj<typeof ButtonGroup>

/** Three related buttons in one row. */
export const Default: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  ),
}

/** The buttons stacked in a column. */
export const Vertical: Story = {
  render: () => (
    <ButtonGroup orientation="vertical">
      <Button variant="outline">Archive</Button>
      <Button variant="outline">Report</Button>
      <Button variant="outline">Snooze</Button>
    </ButtonGroup>
  ),
}

/** A separator between buttons that share one fill. */
export const WithSeparator: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="secondary">Copy</Button>
      <ButtonGroupSeparator />
      <Button variant="secondary">Paste</Button>
    </ButtonGroup>
  ),
}

/** Text joined to an input, such as a URL prefix. */
export const WithText: Story = {
  render: () => (
    <ButtonGroup>
      <ButtonGroupText>https://</ButtonGroupText>
      <Input placeholder="aperia.com" />
    </ButtonGroup>
  ),
}

/** An input with its button. */
export const WithInput: Story = {
  render: () => (
    <ButtonGroup>
      <Input placeholder="Search accounts" />
      <Button variant="outline">Search</Button>
    </ButtonGroup>
  ),
}

/** Groups inside a group, with a gap between them. */
export const Nested: Story = {
  render: () => (
    <ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">1</Button>
        <Button variant="outline">2</Button>
        <Button variant="outline">3</Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline">Previous</Button>
        <Button variant="outline">Next</Button>
      </ButtonGroup>
    </ButtonGroup>
  ),
}
