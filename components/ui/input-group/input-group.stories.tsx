import type { Meta, StoryObj } from "@storybook/react-vite"
import { Search, Mail } from "lucide-react"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
  InputGroupButton,
  InputGroupTextarea,
} from "./input-group"

const meta: Meta<typeof InputGroup> = {
  title: "Components/Text Inputs/Input Group",
  component: InputGroup,
  tags: ["autodocs"],
  parameters: { docs: { subcomponents: { InputGroupAddon } } },
}

export default meta
type Story = StoryObj<typeof InputGroup>

/** An icon before the text. */
export const WithLeadingIcon: Story = {
  render: () => (
    <InputGroup className="w-64">
      <InputGroupAddon align="inline-start">
        <InputGroupText>
          <Search />
        </InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Search" placeholder="Search..." />
    </InputGroup>
  ),
}

/** Fixed text before the input. */
export const WithLeadingText: Story = {
  render: () => (
    <InputGroup className="w-64">
      <InputGroupAddon align="inline-start">
        <InputGroupText>https://</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Website" placeholder="example.com" />
    </InputGroup>
  ),
}

/** A button after the input. */
export const WithTrailingButton: Story = {
  render: () => (
    <InputGroup className="w-64">
      <InputGroupInput aria-label="Email" placeholder="Enter email" type="email" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton aria-label="Send">
          <Mail />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
}

/** Text on both sides. */
export const WithBothAddons: Story = {
  render: () => (
    <InputGroup className="w-72">
      <InputGroupAddon align="inline-start">
        <InputGroupText>$</InputGroupText>
      </InputGroupAddon>
      <InputGroupInput aria-label="Amount" placeholder="0.00" type="number" />
      <InputGroupAddon align="inline-end">
        <InputGroupText>USD</InputGroupText>
      </InputGroupAddon>
    </InputGroup>
  ),
}

/** A title above several lines of text. */
export const WithTextarea: Story = {
  render: () => (
    <InputGroup className="w-72">
      <InputGroupAddon align="block-start">
        <InputGroupText>Note</InputGroupText>
      </InputGroupAddon>
      <InputGroupTextarea
        aria-label="Note"
        placeholder="Write something..."
        rows={3}
      />
    </InputGroup>
  ),
}
