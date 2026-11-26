import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "./input-otp"
import { REGEXP_ONLY_DIGITS } from "input-otp"

const meta: Meta<typeof InputOTP> = {
  title: "Components/Text Inputs/Input OTP",
  component: InputOTP,
  tags: ["autodocs"],
  parameters: { docs: { subcomponents: { InputOTPSlot } } },
  // The `input-otp` library's props, which docgen cannot read: the ones apps set.
  argTypes: {
    maxLength: {
      control: false,
      table: { type: { summary: "number" } },
      description: "How many characters the code has, one slot each.",
    },
    pattern: {
      control: false,
      table: { type: { summary: "string" } },
      description:
        "A regular expression that each character must match. `REGEXP_ONLY_DIGITS` takes digits only.",
    },
    value: {
      control: false,
      table: { type: { summary: "string" } },
      description:
        "The code, for a field the app controls. Pass it with `onChange`.",
    },
    onChange: {
      control: false,
      table: { type: { summary: "(value: string) => void" } },
      description: "Called as people type.",
    },
    onComplete: {
      control: false,
      table: { type: { summary: "(value: string) => void" } },
      description: "Called when every slot is filled.",
    },
    disabled: {
      control: false,
      table: { type: { summary: "boolean" } },
      description: "Stops people from typing a code.",
    },
  },
}

export default meta
type Story = StoryObj<typeof InputOTP>

/** A six-digit code. */
export const Default: Story = {
  render: () => (
    <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
}

/** The slots in two groups. */
export const WithSeparator: Story = {
  render: () => (
    <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
}

/** A four-digit code. */
export const FourDigit: Story = {
  render: () => (
    <InputOTP maxLength={4} pattern={REGEXP_ONLY_DIGITS}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
    </InputOTP>
  ),
}

/** A code field that people cannot type in. */
export const Disabled: Story = {
  render: () => (
    <InputOTP maxLength={6} disabled>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  ),
}
