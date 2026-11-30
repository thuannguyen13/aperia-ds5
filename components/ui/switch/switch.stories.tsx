import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { Switch } from "./switch"
import { Label } from "../label/label"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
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
      description:
        "Whether the switch starts on, for a switch that keeps its own state.",
    },
    onCheckedChange: {
      control: false,
      table: { type: { summary: "(checked: boolean) => void" } },
      description: "Called when users turn the switch on or off.",
    },
    disabled: {
      control: "boolean",
      table: { type: { summary: "boolean" } },
      description: "Stops users from changing the switch.",
    },
  },
}

export default meta
type Story = StoryObj<typeof Switch>

/** A switch with its label, which users can click to toggle it. */
export const Default: Story = {
  render: (args) => (
    <Field orientation="horizontal" className="w-64">
      <FieldLabel htmlFor="mode">Airplane Mode</FieldLabel>
      <Switch id="mode" {...args} />
    </Field>
  ),
}

/** A switch that starts on. */
export const Checked: Story = {
  render: () => (
    <Field orientation="horizontal" className="w-64">
      <FieldLabel htmlFor="sync">Sync automatically</FieldLabel>
      <Switch id="sync" defaultChecked />
    </Field>
  ),
}

/** A disabled switch, off and on. */
export const Disabled: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-3">
      <Field orientation="horizontal" data-disabled="true">
        <FieldLabel htmlFor="off">Off</FieldLabel>
        <Switch id="off" disabled />
      </Field>
      <Field orientation="horizontal" data-disabled="true">
        <FieldLabel htmlFor="on">On</FieldLabel>
        <Switch id="on" disabled defaultChecked />
      </Field>
    </div>
  ),
}

/** The two sizes. */
export const Sizes: Story = {
  render: () => (
    <div className="flex w-64 flex-col gap-3">
      <Field orientation="horizontal">
        <FieldLabel htmlFor="small">Small</FieldLabel>
        <Switch id="small" size="sm" defaultChecked />
      </Field>
      <Field orientation="horizontal">
        <FieldLabel htmlFor="default">Default</FieldLabel>
        <Switch id="default" size="default" defaultChecked />
      </Field>
    </div>
  ),
}

/** A title with a line of help text, and the switch at the end. */
export const WithDescription: Story = {
  render: () => (
    <Field orientation="horizontal" className="w-80">
      <FieldContent>
        <FieldLabel htmlFor="notifications">Notifications</FieldLabel>
        <FieldDescription>Receive updates about your account.</FieldDescription>
      </FieldContent>
      <Switch id="notifications" />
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
