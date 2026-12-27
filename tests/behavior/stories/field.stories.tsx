import { useState } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { CopyIcon } from "lucide-react"
import { Button } from "@/components/ui/button/button"
import { Checkbox } from "@/components/ui/checkbox/checkbox"
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox/combobox"
import { DatePicker } from "@/components/ui/date-picker/date-picker"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field/field"
import { Input } from "@/components/ui/input/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group/input-group"
import { MoneyField } from "@/components/ui/money-input/money-input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select/select"
import { Switch } from "@/components/ui/switch/switch"
import { Textarea } from "@/components/ui/textarea/textarea"

// Test-only stories for tests/behavior/field.spec.ts: a field around each control the library ships, with help text
// and an error, and the disabled and long-label states no story in components/ui/field shows.
const meta: Meta = {
  title: "Tests/Field",
  tags: ["!dev", "!autodocs", "behavior-test"],
}

export default meta
type Story = StoryObj

/** Help text and an error under the control, as every field below has them. */
const Under = ({ name }: { name: string }) => (
  <>
    <FieldDescription>{name} help.</FieldDescription>
    <FieldError>{name} error.</FieldError>
  </>
)

/**
 * A field around each control, with help text and an error that do not name an `aria-describedby`. One input keeps
 * the app's own `aria-describedby` (`#own`), and a Money Field wires its line itself (`#money`).
 */
export const Described: Story = {
  render: () => {
    const [day, setDay] = useState("2026-11-25")
    const [amount, setAmount] = useState("1200")
    return (
      <div className="grid w-[56rem] grid-cols-3 gap-6">
        <Field>
          <FieldLabel htmlFor="input">Input</FieldLabel>
          <Input id="input" />
          <Under name="Input" />
        </Field>
        <Field>
          <FieldLabel htmlFor="own">Own</FieldLabel>
          <Input id="own" aria-describedby="own-note" />
          <p id="own-note">Own note.</p>
          <Under name="Own" />
        </Field>
        <Field>
          <FieldLabel htmlFor="textarea">Textarea</FieldLabel>
          <Textarea id="textarea" />
          <Under name="Textarea" />
        </Field>
        <Field>
          <FieldLabel htmlFor="select">Select</FieldLabel>
          <Select defaultValue="a">
            <SelectTrigger id="select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a">Alpha</SelectItem>
              <SelectItem value="b">Beta</SelectItem>
            </SelectContent>
          </Select>
          <Under name="Select" />
        </Field>
        <Field>
          <FieldLabel htmlFor="combobox">Combobox</FieldLabel>
          <Combobox items={["Alaska", "Texas"]}>
            <ComboboxInput id="combobox" className="w-full" />
            <ComboboxContent>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <Under name="Combobox" />
        </Field>
        <Field>
          <FieldLabel htmlFor="date">Date</FieldLabel>
          <DatePicker id="date" value={day} onChange={setDay} />
          <Under name="Date" />
        </Field>
        <Field orientation="horizontal">
          <Checkbox id="checkbox" />
          <FieldContent>
            <FieldLabel htmlFor="checkbox">Checkbox</FieldLabel>
            <FieldDescription>Checkbox help.</FieldDescription>
          </FieldContent>
          <FieldError>Checkbox error.</FieldError>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="switch">Switch</FieldLabel>
            <FieldDescription>Switch help.</FieldDescription>
          </FieldContent>
          <Switch id="switch" />
          <FieldError>Switch error.</FieldError>
        </Field>
        <Field>
          <FieldLabel id="radios-label">Radios</FieldLabel>
          <RadioGroup id="radios" aria-labelledby="radios-label" defaultValue="email">
            <Field orientation="horizontal">
              <RadioGroupItem id="email" value="email" />
              <FieldContent>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <FieldDescription>Email help.</FieldDescription>
              </FieldContent>
            </Field>
            <Field orientation="horizontal">
              <RadioGroupItem id="phone" value="phone" />
              <FieldLabel htmlFor="phone">Phone</FieldLabel>
            </Field>
          </RadioGroup>
          <Under name="Radios" />
        </Field>
        <FieldSet id="fieldset">
          <FieldLegend variant="label">Contact Method</FieldLegend>
          <FieldDescription>Contact help.</FieldDescription>
          <RadioGroup id="set-radios" aria-label="Contact" defaultValue="email">
            <Field orientation="horizontal">
              <RadioGroupItem id="set-email" value="email" />
              <FieldLabel htmlFor="set-email">Email</FieldLabel>
            </Field>
          </RadioGroup>
        </FieldSet>
        <MoneyField
          id="money"
          label="Money"
          value={amount}
          onChange={setAmount}
          description="Money help."
          error="Money error."
        />
      </div>
    )
  },
}

/** A field whose error shows after Check, and goes after Clear. */
export const ErrorAppears: Story = {
  render: () => {
    const [error, setError] = useState("")
    return (
      <div className="flex w-80 flex-col gap-4">
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input id="name" />
          <FieldDescription>Name help.</FieldDescription>
          <FieldError>{error}</FieldError>
        </Field>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setError("Enter a name.")}>
            Check
          </Button>
          <Button variant="outline" onClick={() => setError("")}>
            Clear
          </Button>
        </div>
      </div>
    )
  },
}

/**
 * Fields marked disabled only through their control: an input (`#off`), a select (`#select-off`), a checkbox
 * (`#check-off`) and a date (`#date-off`); a field whose input can be used beside a disabled button (`#button-off`);
 * a field the app marks disabled itself (`#marked`); and one with nothing disabled (`#on`).
 */
export const Disabled: Story = {
  render: () => (
    <FieldGroup className="w-80">
      <Field>
        <FieldLabel htmlFor="off">Off</FieldLabel>
        <Input id="off" disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="select-off">Select Off</FieldLabel>
        <Select defaultValue="a" disabled>
          <SelectTrigger id="select-off">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">Alpha</SelectItem>
          </SelectContent>
        </Select>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="check-off" disabled />
        <FieldLabel htmlFor="check-off">Check Off</FieldLabel>
      </Field>
      <Field>
        <FieldLabel htmlFor="date-off">Date Off</FieldLabel>
        <DatePicker id="date-off" value="2026-11-25" onChange={() => {}} disabled />
      </Field>
      <Field>
        <FieldLabel htmlFor="button-off">Button Off</FieldLabel>
        <InputGroup>
          <InputGroupInput id="button-off" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Copy" disabled>
              <CopyIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field data-disabled="true">
        <FieldLabel htmlFor="marked">Marked</FieldLabel>
        <Input id="marked" />
      </Field>
      <Field>
        <FieldLabel htmlFor="on">On</FieldLabel>
        <Input id="on" />
      </Field>
    </FieldGroup>
  ),
}

const LONG = "Send me a summary of every opportunity that changes stage, with its owner and its expected close date"

/** A checkbox, a radio button and a switch beside a label that wraps onto several lines, and beside a short one. */
export const LongLabels: Story = {
  render: () => (
    <FieldGroup className="w-64">
      <Field orientation="horizontal">
        <Checkbox id="check-long" />
        <FieldLabel htmlFor="check-long">{LONG}</FieldLabel>
      </Field>
      <RadioGroup defaultValue="radio-long" aria-label="Radios">
        <Field orientation="horizontal">
          <RadioGroupItem id="radio-long" value="radio-long" />
          <FieldLabel htmlFor="radio-long">{LONG}</FieldLabel>
        </Field>
      </RadioGroup>
      <Field orientation="horizontal">
        <Switch id="switch-long" />
        <FieldLabel htmlFor="switch-long">{LONG}</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="check-short" />
        <FieldLabel htmlFor="check-short">Short</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Switch id="switch-short" />
        <FieldLabel htmlFor="switch-short">Short</FieldLabel>
      </Field>
      <Field orientation="horizontal">
        <Checkbox id="check-content" />
        <FieldContent>
          <FieldLabel htmlFor="check-content">{LONG}</FieldLabel>
          <FieldDescription>Help.</FieldDescription>
        </FieldContent>
      </Field>
      <Field orientation="horizontal">
        <FieldLabel htmlFor="text-beside">Beside</FieldLabel>
        <Input id="text-beside" />
      </Field>
    </FieldGroup>
  ),
}

/** A field in error (`#bad`, and a checkbox `#agree`) beside a plain one (`#ok`), each with help text. */
export const Invalid: Story = {
  render: () => (
    <div className="grid w-[40rem] grid-cols-2 gap-6">
      <Field>
        <FieldLabel htmlFor="ok">Plain</FieldLabel>
        <Input id="ok" />
        <FieldDescription>Plain help.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="bad">In Error</FieldLabel>
        <Input id="bad" aria-invalid />
        <FieldDescription>Bad help.</FieldDescription>
        <FieldError>Bad error.</FieldError>
      </Field>
      <Field orientation="horizontal" data-invalid>
        <Checkbox id="agree" aria-invalid />
        <FieldLabel htmlFor="agree">Agree</FieldLabel>
      </Field>
    </div>
  ),
}

/** Every field disabled and empty, so its placeholder and icon show, with a chips combobox that holds a pick. */
export const DisabledEmpty: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-4">
      <Input data-testid="off" aria-label="Input" placeholder="Name" disabled />
      <Textarea data-testid="off" aria-label="Textarea" placeholder="Notes" disabled />
      <Select disabled>
        <SelectTrigger data-testid="off" aria-label="Select">
          <SelectValue placeholder="Pick a stage" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">Alpha</SelectItem>
        </SelectContent>
      </Select>
      <DatePicker data-testid="off" aria-label="Date" value="" onChange={() => {}} disabled />
      <Combobox items={["Texas"]} disabled>
        <ComboboxInput data-testid="off" aria-label="Combobox" placeholder="Pick a state" />
      </Combobox>
      <Combobox multiple items={["Alaska", "Texas"]} defaultValue={["Alaska", "Texas"]} disabled>
        <ComboboxChips data-testid="off">
          <ComboboxChip>Alaska</ComboboxChip>
          <ComboboxChip showRemove={false}>Texas</ComboboxChip>
          <ComboboxChipsInput aria-label="Chips" />
        </ComboboxChips>
      </Combobox>
      <Select>
        <SelectTrigger data-testid="on" aria-label="Enabled">
          <SelectValue placeholder="Pick a stage" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="a">Alpha</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
}
