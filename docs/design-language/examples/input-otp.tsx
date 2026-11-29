import { REGEXP_ONLY_DIGITS } from "input-otp"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable } from "../states"

const PARTS = [
  <AnatomyPart name="Slot">
    The box that holds one character of the code.
  </AnatomyPart>,
  <AnatomyPart name="Group">The joined slots, drawn as one box.</AnatomyPart>,
  <AnatomyPart name="Divider" optional>
    A dash between two groups of a long code.
  </AnatomyPart>,
]

const noop = () => {}

const slots = (from: number, to: number) =>
  Array.from({ length: to - from }, (_, i) => (
    <InputOTPSlot key={from + i} index={from + i} />
  ))

export const inputOtpExamples = {
  Layouts: (
    <LiveOptions
      items={{
        "One group": (
          <InputOTP
            maxLength={4}
            pattern={REGEXP_ONLY_DIGITS}
            aria-label="PIN"
            value="48"
            onChange={noop}
          >
            <InputOTPGroup>{slots(0, 4)}</InputOTPGroup>
          </InputOTP>
        ),
        "Two groups with a divider": (
          <InputOTP
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            aria-label="Code"
            value="482"
            onChange={noop}
          >
            <InputOTPGroup>{slots(0, 3)}</InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>{slots(3, 6)}</InputOTPGroup>
          </InputOTP>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy zoom={1.6} legend={PARTS}>
      <InputOTP maxLength={6} aria-label="Code" value="482" onChange={noop}>
        <InputOTPGroup data-anatomy="2" data-anatomy-side="bottom">
          <InputOTPSlot index={0} data-anatomy="1" data-anatomy-side="top" />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <span data-anatomy="3" data-anatomy-side="top">
          <InputOTPSeparator />
        </span>
        <InputOTPGroup>{slots(3, 6)}</InputOTPGroup>
      </InputOTP>
    </Anatomy>
  ),
  States: (
    <StateTable
      states={["Default", "Filled", "Invalid", "Disabled"]}
      rows={[
        {
          cells: [
            <InputOTP maxLength={4} aria-label="PIN">
              <InputOTPGroup>{slots(0, 4)}</InputOTPGroup>
            </InputOTP>,
            <InputOTP
              maxLength={4}
              aria-label="PIN"
              value="4821"
              onChange={noop}
            >
              <InputOTPGroup>{slots(0, 4)}</InputOTPGroup>
            </InputOTP>,
            <InputOTP
              maxLength={4}
              aria-label="PIN"
              value="4821"
              onChange={noop}
              aria-invalid
            >
              <InputOTPGroup>{slots(0, 4)}</InputOTPGroup>
            </InputOTP>,
            <InputOTP
              maxLength={4}
              aria-label="PIN"
              value="4821"
              onChange={noop}
              disabled
            >
              <InputOTPGroup>{slots(0, 4)}</InputOTPGroup>
            </InputOTP>,
          ],
        },
      ]}
    />
  ),
  "Take only digits for a numeric code": (
    <DoDont
      good={
        <InputOTP
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS}
          aria-label="Code"
          value="482913"
          onChange={noop}
        >
          <InputOTPGroup>{slots(0, 3)}</InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>{slots(3, 6)}</InputOTPGroup>
        </InputOTP>
      }
      goodNote="digits only"
      bad={
        <InputOTP
          maxLength={6}
          aria-label="Code"
          value="48B9x3"
          onChange={noop}
        >
          <InputOTPGroup>{slots(0, 3)}</InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>{slots(3, 6)}</InputOTPGroup>
        </InputOTP>
      }
      badNote="letters accepted into a numeric code"
    />
  ),
}
