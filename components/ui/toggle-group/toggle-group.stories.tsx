import type { Meta, StoryObj } from "@storybook/react-vite"
import { ToggleGroup, ToggleGroupItem } from "./toggle-group"
import {
  AlignLeftIcon,
  AlignCenterIcon,
  AlignRightIcon,
  AlignJustifyIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "lucide-react"

const meta: Meta<typeof ToggleGroup> = {
  title: "Components/Actions/Toggle Group",
  component: ToggleGroup,
  // Docgen cannot read these props' types, which come from Radix and from the toggle's variants, so they are written here.
  argTypes: {
    type: {
      control: false,
      description:
        "`single` allows one option on at a time, and `multiple` allows several.",
      table: { type: { summary: '"single" | "multiple"' } },
    },
    value: {
      control: false,
      description:
        "The options that are on. A string for `single`, and an array for `multiple`.",
      table: { type: { summary: "string | string[]" } },
    },
    defaultValue: {
      control: false,
      description:
        "The options that start on, when the group holds its own state.",
      table: { type: { summary: "string | string[]" } },
    },
    onValueChange: {
      control: false,
      description: "Called with the new value when users press an item.",
      table: { type: { summary: "(value: string | string[]) => void" } },
    },
    variant: {
      control: false,
      options: ["default", "outline"],
      description: "The type of every toggle in the group.",
      table: {
        type: { summary: '"default" | "outline"' },
        defaultValue: { summary: '"default"' },
      },
    },
    size: {
      control: false,
      options: ["sm", "default", "lg"],
      description: "Sets the height of every toggle in the group.",
      table: {
        type: { summary: '"default" | "sm" | "lg"' },
        defaultValue: { summary: '"default"' },
      },
    },
    spacing: { control: false },
  },
}

export default meta
type Story = StoryObj<typeof ToggleGroup>

/** Four icon options, of which one is on. */
export const Default: Story = {
  render: () => (
    <ToggleGroup type="single" defaultValue="center">
      <ToggleGroupItem value="left" aria-label="Align left">
        <AlignLeftIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Align center">
        <AlignCenterIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Align right">
        <AlignRightIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="justify" aria-label="Align justify">
        <AlignJustifyIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

/** Several options can be on at once. */
export const Multiple: Story = {
  render: () => (
    <ToggleGroup type="multiple">
      <ToggleGroupItem value="bold" aria-label="Bold">
        <BoldIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="Italic">
        <ItalicIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="Underline">
        <UnderlineIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
}

/** The outline type. */
export const Outline: Story = {
  render: () => (
    <ToggleGroup type="single" variant="outline" defaultValue="week">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  ),
}

/** Spacing separates the toggles into buttons of their own. */
export const WithSpacing: Story = {
  render: () => (
    <ToggleGroup type="single" spacing={1} defaultValue="b">
      <ToggleGroupItem value="a">Option A</ToggleGroupItem>
      <ToggleGroupItem value="b">Option B</ToggleGroupItem>
      <ToggleGroupItem value="c">Option C</ToggleGroupItem>
    </ToggleGroup>
  ),
}

/** The three sizes. */
export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <ToggleGroup type="single" size="sm" defaultValue="a">
        <ToggleGroupItem value="a">Small A</ToggleGroupItem>
        <ToggleGroupItem value="b">Small B</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" size="default" defaultValue="a">
        <ToggleGroupItem value="a">Default A</ToggleGroupItem>
        <ToggleGroupItem value="b">Default B</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="single" size="lg" defaultValue="a">
        <ToggleGroupItem value="a">Large A</ToggleGroupItem>
        <ToggleGroupItem value="b">Large B</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
}
