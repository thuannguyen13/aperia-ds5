import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Forms in Sheets page: the sheet that edits a contact, open and alone, in its own
// framed story (forms-in-sheets-anatomy.stories.tsx) because a sheet renders outside an inline drawing. The page is in
// the shared-rules form (converted-pages.json), so the part list lives here, not in forms-in-sheets.md.

const SHEET = "[data-slot=sheet-content]"
const FOOTER = `${SHEET} [data-slot=sheet-footer]`

/** The page's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Sheet">
    A panel that slides in from the right over the page, with the page dimmed
    behind it. It holds a header, the form, and a footer.
  </AnatomyPart>,
  <AnatomyPart name="Title">
    The text in the sheet's header that names the task, such as "Add Contact" or
    "Edit Item".
  </AnatomyPart>,
  <AnatomyPart name="Close button">
    An icon button (×) at the end of the header that closes the sheet, the same
    as Cancel.
  </AnatomyPart>,
  <AnatomyPart name="Section" optional>
    A titled group of fields in a long form, such as Details or Portfolio.
  </AnatomyPart>,
  <AnatomyPart name="Label">
    The text above a field's control that names what goes there, such as
    "Email". An optional field's label ends with "(Optional)".
  </AnatomyPart>,
  <AnatomyPart name="Control">
    The input where users enter or pick the value, such as a text field or a
    text area.
  </AnatomyPart>,
  <AnatomyPart name="Delete" optional>
    A destructive button at the start of the footer. A small record that has no
    page of its own shows it.
  </AnatomyPart>,
  <AnatomyPart name="Cancel">
    A button without a fill at the right of the footer that closes the sheet. A
    read-only sheet shows Close in its place.
  </AnatomyPart>,
  <AnatomyPart name="Save button">
    The primary button at the end of the footer. Its label is a verb and its
    object, such as "Save Changes" or "Add Contact".
  </AnatomyPart>,
]

export const formsInSheetsAnatomy = (
  <Anatomy
    readingOrder={false}
    readingOrderReason="A section is named before the fields inside it."
    legend={PARTS}
    story="design-language-examples-anatomy-forms-in-sheets--forms-in-sheets"
    title="The sheet that edits a contact, open"
    panel
    raised
    width={640}
    height={600}
    targets={{
      1: { selector: SHEET, side: "left", align: "start" },
      2: { selector: "[data-anatomy='2']", side: "top", align: "start" },
      3: { selector: `${SHEET} > [data-slot=sheet-close]`, side: "right" },
      4: {
        selector: `${SHEET} form > div > fieldset > [data-slot=field-group] > div:nth-child(2)`,
        side: "left",
        align: "start",
      },
      5: {
        selector: `${SHEET} [data-slot=field-label][for=anatomy-phone]`,
        side: "left",
      },
      6: { selector: `${SHEET} #anatomy-phone`, side: "left" },
      7: {
        selector: `${FOOTER} button[data-variant=destructive]`,
        side: "bottom",
      },
      8: { selector: `${FOOTER} button[data-variant=ghost]`, side: "bottom" },
      9: { selector: `${FOOTER} button[type=submit]`, side: "bottom" },
    }}
  />
)
