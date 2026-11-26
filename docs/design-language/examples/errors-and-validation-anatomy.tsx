import { Button, Field, FieldError, FieldLabel, Input } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Errors and Validation page: one field in error, the way a form shows it after Save. The
// page is in the shared-rules form (converted-pages.json), so the drawing carries its legend, in the order of the markers.

function FieldInErrorDrawing() {
  return (
    <div className="flex w-72 max-w-full flex-col gap-4">
      <Field data-invalid>
        <FieldLabel htmlFor="errors-anatomy-email">Email</FieldLabel>
        <Input
          id="errors-anatomy-email"
          defaultValue="dana@north"
          aria-invalid
        />
        <FieldError>Enter a valid email address.</FieldError>
      </Field>
      <div className="flex justify-end">
        <Button>Save Changes</Button>
      </div>
    </div>
  )
}

export const errorsAndValidationAnatomy = (
  <Anatomy
    legend={[
      <AnatomyPart name="Label">
        A line of text above the control that names the field, such as Email.
      </AnatomyPart>,
      <AnatomyPart name="Control">
        The input, select, or other control where people enter the value. In
        error, it has a red border.
      </AnatomyPart>,
      <AnatomyPart name="Error message" optional>
        A line of text under the control that says what to enter. It shows only
        while the field is in error.
      </AnatomyPart>,
    ]}
    targets={{
      1: { selector: "[data-slot=field-label]", side: "top" },
      2: { selector: "[data-slot=input]", side: "right" },
      3: { selector: "[data-slot=field-error]", side: "right" },
    }}
  >
    <FieldInErrorDrawing />
  </Anatomy>
)
