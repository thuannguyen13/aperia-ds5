import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Disabled With a Reason page: a task's page with a disabled field and its note, and a
// blocked Delete with its reason open as a tooltip, in its own framed story (disabled-with-a-reason-anatomy.stories.tsx)
// because the tooltip renders outside an inline drawing. The page is in the shared-rules form (converted-pages.json),
// so the part list is the drawing's legend, in the order of the markers.

export const disabledWithAReasonAnatomy = (
  <Anatomy
    story="design-language-examples-anatomy-disabled-with-a-reason--disabled-with-a-reason"
    title="A blocked Delete with its reason open, and a disabled field with its note"
    legend={[
      <AnatomyPart name="Disabled control">
        A button, switch, row, or chip that cannot be used right now.
      </AnatomyPart>,
      <AnatomyPart name="Reason tooltip" optional>
        A small box that opens over the control and gives the reason in one
        sentence.
      </AnatomyPart>,
      <AnatomyPart name="Disabled field">
        A text field, select, or combobox that cannot be used right now. It
        keeps its placeholder.
      </AnatomyPart>,
      <AnatomyPart name="Line under the field" optional>
        A line of text under the field that gives the reason, in place of the
        field's usual description.
      </AnatomyPart>,
    ]}
    panel
    width={560}
    height={260}
    targets={{
      1: { selector: "[tabindex='0'] button", side: "right" },
      2: { selector: "[data-slot=tooltip-content]", side: "right" },
      3: { selector: "#anatomy-contact", side: "left" },
      4: { selector: "[data-slot=field-description]", side: "right" },
    }}
  />
)
