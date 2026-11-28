import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Confirmations and Delete page: a delete confirmation open and alone, in its own
// framed story (confirmations-and-delete-anatomy.stories.tsx) because the dialog renders outside an inline drawing.
// The page is in the shared-rules form (converted-pages.json), so the part list lives here, not in
// confirmations-and-delete.md.

const DIALOG = "[data-slot=alert-dialog-content]"

/** The page's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Dialog">
    A small alert dialog, centered on the screen, that holds focus until people
    choose.
  </AnatomyPart>,
  <AnatomyPart name="Title">
    The question that names the change, such as "Delete Prospect?".
  </AnatomyPart>,
  <AnatomyPart name="Consequence">
    One line under the title that says what will happen, such as "This
    permanently deletes Harbor Lane Bistro and its 3 contacts."
  </AnatomyPart>,
  <AnatomyPart name="Cancel">
    A button that closes the dialog and changes nothing.
  </AnatomyPart>,
  <AnatomyPart name="Action">
    The button that makes the change. Its label names the change, such as
    "Delete Prospect".
  </AnatomyPart>,
]

export const confirmationsAndDeleteAnatomy = (
  <Anatomy
    legend={PARTS}
    story="design-language-examples-anatomy-confirmations-and-delete--confirmation"
    title="A delete confirmation, open"
    panel
    raised
    width={640}
    // The dialog's height and the 24px a dialog keeps above and below it.
    height={216}
    targets={{
      1: { selector: DIALOG, side: "left" },
      2: { selector: "[data-slot=alert-dialog-title]", side: "right" },
      3: { selector: "[data-slot=alert-dialog-description]", side: "right" },
      4: { selector: "[data-slot=alert-dialog-cancel]", side: "bottom" },
      5: { selector: "[data-slot=alert-dialog-action]", side: "bottom" },
    }}
  />
)
