import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "./popover"
import { Button } from "../button/button"
import { Field, FieldGroup, FieldLabel } from "../field/field"
import { Input } from "../input/input"

const meta: Meta<typeof Popover> = {
  title: "Components/Containment/Popover",
  component: Popover,
  tags: ["autodocs"],
  // Their props get a table each on the component's page.
  parameters: { docs: { subcomponents: { PopoverContent } } },
}

export default meta
type Story = StoryObj<typeof Popover>

/** A small group of fields in a panel under the button. */
export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Dimensions</PopoverTitle>
          <PopoverDescription>Set the panel dimensions.</PopoverDescription>
        </PopoverHeader>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="width">Width</FieldLabel>
            <Input id="width" defaultValue="100%" />
          </Field>
          <Field>
            <FieldLabel htmlFor="height">Height</FieldLabel>
            <Input id="height" defaultValue="auto" />
          </Field>
        </FieldGroup>
      </PopoverContent>
    </Popover>
  ),
}

/** A link to copy, in a panel that lines up with the start of the trigger. */
export const ShareLink: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Share</Button>
      </PopoverTrigger>
      <PopoverContent align="start">
        <PopoverHeader>
          <PopoverTitle>Share Report</PopoverTitle>
          <PopoverDescription>
            Anyone in your company can open it.
          </PopoverDescription>
        </PopoverHeader>
        <div className="flex gap-2">
          <Input
            readOnly
            aria-label="Link"
            defaultValue="https://app.example.com/reports/q4"
          />
          <Button size="sm">Copy</Button>
        </div>
      </PopoverContent>
    </Popover>
  ),
}

/** The four sides the panel opens on. */
export const Sides: Story = {
  render: () => (
    <div className="flex items-center justify-center gap-4 p-16">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              {side}
            </Button>
          </PopoverTrigger>
          <PopoverContent side={side} className="w-48">
            <p className="text-sm">Popover on the {side}.</p>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  ),
}
