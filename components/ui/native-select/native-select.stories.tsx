import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  NativeSelect,
  NativeSelectOptGroup,
  NativeSelectOption,
} from "./native-select"

const meta: Meta<typeof NativeSelect> = {
  title: "Components/Selection/Native Select",
  component: NativeSelect,
  tags: ["autodocs"],
  // The browser's `select` props, which docgen cannot read: the ones apps set.
  argTypes: {
    size: { control: "select", options: ["sm", "default"] },
    value: {
      control: false,
      table: { type: { summary: "string" } },
      description:
        "The picked option's value, for a select the app controls. Pass it with `onChange`.",
    },
    defaultValue: {
      control: false,
      table: { type: { summary: "string" } },
      description:
        "The option picked at the start, for a select that keeps its own state.",
    },
    onChange: {
      control: false,
      table: { type: { summary: "(event: ChangeEvent<HTMLSelectElement>) => void" } },
      description: "Called when people pick an option.",
    },
    disabled: {
      control: "boolean",
      table: { type: { summary: "boolean" } },
      description: "Stops people from using the select.",
    },
  },
}

export default meta
type Story = StoryObj<typeof NativeSelect>

/** The browser's own list of options. */
export const Default: Story = {
  render: (args) => (
    <NativeSelect aria-label="Status" className="w-48" {...args}>
      <NativeSelectOption value="">Select a status</NativeSelectOption>
      <NativeSelectOption value="open">Open</NativeSelectOption>
      <NativeSelectOption value="pending">Pending</NativeSelectOption>
      <NativeSelectOption value="closed">Closed</NativeSelectOption>
    </NativeSelect>
  ),
}

/** The two sizes. */
export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <NativeSelect aria-label="Small" size="sm" className="w-40">
        <NativeSelectOption value="sm">sm</NativeSelectOption>
      </NativeSelect>
      <NativeSelect aria-label="Default" size="default" className="w-40">
        <NativeSelectOption value="default">default</NativeSelectOption>
      </NativeSelect>
    </div>
  ),
}

/** Options under labels. */
export const WithGroups: Story = {
  render: () => (
    <NativeSelect aria-label="Timezone" className="w-48" defaultValue="est">
      <NativeSelectOptGroup label="Americas">
        <NativeSelectOption value="est">Eastern (EST)</NativeSelectOption>
        <NativeSelectOption value="cst">Central (CST)</NativeSelectOption>
        <NativeSelectOption value="pst">Pacific (PST)</NativeSelectOption>
      </NativeSelectOptGroup>
      <NativeSelectOptGroup label="Europe">
        <NativeSelectOption value="gmt">London (GMT)</NativeSelectOption>
        <NativeSelectOption value="cet">Berlin (CET)</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
}

/** A select that people cannot use. */
export const Disabled: Story = {
  render: () => (
    <NativeSelect aria-label="Status" className="w-48" disabled>
      <NativeSelectOption value="open">Open</NativeSelectOption>
    </NativeSelect>
  ),
}

/** A select with an error. */
export const Invalid: Story = {
  render: () => (
    <NativeSelect aria-label="Status" className="w-48" aria-invalid>
      <NativeSelectOption value="">Select a status</NativeSelectOption>
      <NativeSelectOption value="open">Open</NativeSelectOption>
    </NativeSelect>
  ),
}
