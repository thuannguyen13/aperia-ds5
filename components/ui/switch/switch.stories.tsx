import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Switch } from "./switch"
import { Label } from "../label/label"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldTitle,
} from "../field/field"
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
  tags: ["autodocs"],
  // Radix's props, which docgen cannot read: the ones apps set.
  argTypes: {
    size: { control: "select", options: ["sm", "default"] },
    checked: {
      control: false,
      table: { type: { summary: "boolean" } },
      description:
        "Whether the switch is on, for a switch the app controls. Pass it with `onCheckedChange`.",
    },
    defaultChecked: {
      control: false,
      table: { type: { summary: "boolean" } },
      description: "Whether the switch starts on, for a switch that keeps its own state.",
    },
    onCheckedChange: {
      control: false,
      table: { type: { summary: "(checked: boolean) => void" } },
      description: "Called when people turn the switch on or off.",
    },
    disabled: {
      control: "boolean",
      table: { type: { summary: "boolean" } },
      description: "Stops people from changing the switch.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Switch>

/** A switch with its label, which people can click to toggle it. */
export const Default: Story = {
  render: (args) => (
    <Field orientation="horizontal" className="w-fit">
      <Switch id="mode" {...args} />
      <Label htmlFor="mode">Airplane Mode</Label>
    </Field>
  ),
}

/** A switch that starts on. */
export const Checked: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Switch id="sync" defaultChecked />
      <Label htmlFor="sync">Sync automatically</Label>
    </div>
  ),
}

/** A disabled switch, off and on. */
export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Switch id="off" disabled />
        <Label htmlFor="off">Off</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="on" disabled defaultChecked />
        <Label htmlFor="on">On</Label>
      </div>
    </div>
  ),
}

/** The two sizes. */
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2">
        <Switch id="small" size="sm" defaultChecked />
        <Label htmlFor="small">Small</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="default" size="default" defaultChecked />
        <Label htmlFor="default">Default</Label>
      </div>
    </div>
  ),
}

/** A title with a line of help text beside the switch. */
export const WithDescription: Story = {
  render: () => (
    <Field orientation="horizontal">
      <Switch id="notifications" />
      <FieldContent>
        <FieldTitle>Notifications</FieldTitle>
        <FieldDescription>Receive updates about your account.</FieldDescription>
      </FieldContent>
    </Field>
  ),
}

const EVENTS = [
  "Task due today",
  "Deal changed stage",
  "Prospect assigned to me",
]
const CHANNELS = ["In App", "Email"]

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

/** Each switch is named by its row and its column, so a screen reader hears more than "Email, switch". */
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
