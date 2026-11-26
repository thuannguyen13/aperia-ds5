import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Switch } from "./switch"
import { Label } from "../label/label"
import { Field, FieldContent, FieldDescription, FieldTitle } from "../field/field"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"

const meta: Meta<typeof Switch> = {
  title: "Components/Selection/Switch",
  component: Switch,
  args: {
    size: "default",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "default"],
    },
    disabled: { control: "boolean" },
    checked: { control: "boolean" },
  },
}

export default meta
type Story = StoryObj<typeof Switch>

export const Default: Story = {}

export const Checked: Story = {
  args: { defaultChecked: true },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const DisabledChecked: Story = {
  args: { disabled: true, defaultChecked: true },
}

export const Small: Story = {
  args: { size: "sm" },
}

export const WithLabel: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Switch id="mode" defaultChecked />
      <Label htmlFor="mode">Dark mode</Label>
      <Field orientation="horizontal">
        <Switch size="default" />
<FieldContent>
  
<FieldTitle>Switch Text</FieldTitle>
<FieldDescription>This is a switch description.</FieldDescription>  
</FieldContent>

</Field>    
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <Switch size="sm" defaultChecked />
        <span className="text-sm">Small</span>
      </div>
      <div className="flex items-center gap-2">
        <Switch size="default" defaultChecked />
        <span className="text-sm">Default</span>
      </div>
    </div>
  ),
}

const EVENTS = ["Task due today", "Deal changed stage", "Prospect assigned to me"]
const CHANNELS = ["In App", "Email"]

// Each switch is named by its row and its column, so a screen reader hears more than "Email, switch".
export const InATable: Story = {
  name: "In a Table",
  render: () => (
    <Table className="max-w-md">
      <TableHeader>
        <TableRow>
          <TableHead>Event</TableHead>
          {CHANNELS.map((channel) => (
            <TableHead key={channel}>{channel}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {EVENTS.map((event, row) => (
          <TableRow key={event}>
            <TableCell>{event}</TableCell>
            {CHANNELS.map((channel, column) => (
              <TableCell key={channel}>
                <InTableSwitch
                  label={`${event}, ${channel}`}
                  defaultChecked={(row + column) % 2 === 0}
                />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}

function InTableSwitch({
  label,
  defaultChecked,
}: {
  label: string
  defaultChecked: boolean
}) {
  const [checked, setChecked] = useState(defaultChecked)
  return (
    <Label>
      <Switch
        size="sm"
        checked={checked}
        onCheckedChange={setChecked}
        aria-label={label}
      />
      {checked ? "Yes" : "No"}
    </Label>
  )
}
