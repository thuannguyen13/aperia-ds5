import type { Meta, StoryObj } from "@storybook/react-vite"
import { MailIcon, MoreHorizontalIcon, PencilIcon, PlusIcon, XIcon } from "lucide-react"
import { Button } from "@/components/ui/button/button"
import { Checkbox } from "@/components/ui/checkbox/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group/input-group"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group/radio-group"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table/table"
import { RecordLink } from "@/components/ui/table/record-link"

// Test-only stories for the touch target tests (button, input-group, table's RecordLink, radio-group and checkbox
// specs): every Button size in one place, the small buttons inside a field, a record's name in a table row, and the
// lists of options. The other controls are measured on their own stories.
const meta: Meta = {
  title: "Tests/Touch Targets",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

const TEXT_SIZES = ["xs", "sm", "default", "lg"] as const
const ICON_SIZES = ["icon-xs", "icon-sm", "icon", "icon-lg"] as const

/** One button of every size, text and icon, each marked with its size. */
export const Buttons: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-2">
        {TEXT_SIZES.map((size) => (
          <Button key={size} size={size} variant="outline" data-test={size}>
            <PlusIcon data-icon="inline-start" />
            Add
          </Button>
        ))}
      </div>
      <div className="flex items-center gap-2">
        {ICON_SIZES.map((size) => (
          <Button key={size} size={size} variant="outline" aria-label="More Actions" data-test={size}>
            <MoreHorizontalIcon />
          </Button>
        ))}
      </div>
    </div>
  ),
}

/** A field with a text button and an icon button inside it. */
export const FieldButtons: Story = {
  render: () => (
    <InputGroup className="w-72">
      <InputGroupInput aria-label="Email" placeholder="Enter email" />
      <InputGroupAddon align="inline-end">
        <InputGroupButton data-test="xs">Copy</InputGroupButton>
        <InputGroupButton size="icon-xs" aria-label="Clear" data-test="icon-xs">
          <XIcon />
        </InputGroupButton>
        <InputGroupButton size="icon-xs" aria-label="Send">
          <MailIcon />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  ),
}

/** A table row with two icon-sm actions side by side, 4 apart, beside a row of plain text. */
export const RowActions: Story = {
  render: () => (
    <Table>
      <TableBody>
        <TableRow>
          <TableCell>Blue Harbor Coffee</TableCell>
          <TableCell className="text-right">
            <div className="inline-flex gap-1">
              <Button variant="ghost" size="icon-sm" aria-label="Edit" data-test="edit">
                <PencilIcon />
              </Button>
              <Button variant="ghost" size="icon-sm" aria-label="More Actions" data-test="more">
                <MoreHorizontalIcon />
              </Button>
            </div>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Plain text</TableCell>
          <TableCell>Active</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

/** A pick made on a row: the radio button alone in its cell, named by its row. */
export const RowPick: Story = {
  render: () => (
    <RadioGroup defaultValue="dana" aria-label="Primary Contact">
      <Table>
        <TableBody>
          {["Dana Lee", "Sam Ortega"].map((name) => (
            <TableRow key={name}>
              <TableCell>
                <RadioGroupItem value={name} aria-label={`Primary: ${name}`} />
              </TableCell>
              <TableCell>{name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </RadioGroup>
  ),
}

/** A panel's × placed with `absolute` 12 from the frame's top right. */
export const PositionedButton: Story = {
  render: () => (
    <div data-test="frame" className="relative h-32 w-64 rounded-lg ring-[0.5px] ring-border">
      <Button variant="ghost" size="icon-sm" aria-label="Close" className="absolute top-3 right-3">
        <XIcon />
      </Button>
    </div>
  ),
}

/** A table row with a record's name and plain text. */
export const RecordName: Story = {
  render: () => (
    <Table>
      <TableBody>
        <TableRow>
          <TableCell>
            <RecordLink href="#merchant">Blue Harbor Coffee</RecordLink>
          </TableCell>
          <TableCell>Active</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Plain text</TableCell>
          <TableCell>Active</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
}

const OPTIONS = ["Email", "Phone", "Text message"]

/** A radio group and a list of checkboxes, each option in its Field row. */
export const OptionLists: Story = {
  render: () => (
    <div className="flex gap-16">
      <RadioGroup defaultValue="Email" aria-label="Contact Method" className="w-48">
        {OPTIONS.map((option) => (
          <Field key={option} orientation="horizontal">
            <RadioGroupItem value={option} id={`radio-${option}`} />
            <FieldLabel htmlFor={`radio-${option}`}>{option}</FieldLabel>
          </Field>
        ))}
      </RadioGroup>
      <FieldGroup data-slot="checkbox-group" className="w-48">
        {OPTIONS.map((option) => (
          <Field key={option} orientation="horizontal">
            <Checkbox id={`check-${option}`} />
            <FieldLabel htmlFor={`check-${option}`}>{option}</FieldLabel>
          </Field>
        ))}
      </FieldGroup>
    </div>
  ),
}
