import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Slider } from "./slider"

const meta: Meta<typeof Slider> = {
  title: "Components/Selection/Slider",
  component: Slider,
  // Radix's props, which docgen cannot read: the ones apps set.
  argTypes: {
    value: {
      control: false,
      table: { type: { summary: "number[]" } },
      description:
        "The values, one thumb each, for a slider the app controls. Pass it with `onValueChange`.",
    },
    defaultValue: {
      control: false,
      table: { type: { summary: "number[]" } },
      description:
        "The values at the start, for a slider that keeps its own state. Two values make a range.",
    },
    onValueChange: {
      control: false,
      table: { type: { summary: "(value: number[]) => void" } },
      description: "Called while users drag a thumb.",
    },
    min: {
      control: "number",
      table: { type: { summary: "number" }, defaultValue: { summary: "0" } },
      description: "The lowest value.",
    },
    max: {
      control: "number",
      table: { type: { summary: "number" }, defaultValue: { summary: "100" } },
      description: "The highest value.",
    },
    step: {
      control: "number",
      table: { type: { summary: "number" }, defaultValue: { summary: "1" } },
      description: "The gap between values.",
    },
    disabled: {
      control: "boolean",
      table: { type: { summary: "boolean" } },
      description: "Stops users from moving the thumbs.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Slider>

/** One thumb on a track. */
export const Default: Story = {
  render: (args) => (
    <Slider
      aria-label="Volume"
      defaultValue={[50]}
      className="w-64"
      {...args}
    />
  ),
}

/** Two thumbs pick a range. */
export const Range: Story = {
  render: () => (
    <Slider aria-label="Price" defaultValue={[25, 75]} className="w-64" />
  ),
}

/** The thumb moves in steps. */
export const WithSteps: Story = {
  render: () => (
    <div className="w-64 space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-medium">Step 10</label>
        <Slider defaultValue={[40]} step={10} />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Step 25</label>
        <Slider defaultValue={[50]} step={25} />
      </div>
    </div>
  ),
}

/** A slider that users cannot move. */
export const Disabled: Story = {
  render: () => (
    <Slider aria-label="Volume" defaultValue={[60]} disabled className="w-64" />
  ),
}

/** The app holds the value and shows it. */
export const Controlled: Story = {
  render: () => {
    const [value, setValue] = React.useState([33])
    return (
      <div className="w-64 space-y-3">
        <Slider aria-label="Volume" value={value} onValueChange={setValue} />
        <p className="text-sm text-muted-foreground">
          Value: <span className="font-medium text-foreground">{value[0]}</span>
        </p>
      </div>
    )
  },
}
