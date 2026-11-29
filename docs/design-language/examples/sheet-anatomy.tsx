import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Sheet page: a sheet open and alone, in its own framed story (sheet-anatomy.stories.tsx)
// because the sheet renders outside an inline drawing. The drawing shows the panel alone, so the dim is not a part of it.

const SHEET = "[data-slot=sheet-content]"

const PARTS = [
  <AnatomyPart name="Sheet">
    The panel that slides in from an edge of the screen and holds the other
    parts.
  </AnatomyPart>,
  <AnatomyPart name="Title">
    A short heading in the header that names what the sheet shows, such as
    Documents.
  </AnatomyPart>,
  <AnatomyPart name="Description" optional>
    A line under the title that adds context, such as the record it belongs to.
  </AnatomyPart>,
  <AnatomyPart name="Close button">
    A × at the top right of the header that closes the sheet.
  </AnatomyPart>,
  <AnatomyPart name="Body">
    What sits between the header and the footer. It is the part that scrolls.
  </AnatomyPart>,
  <AnatomyPart name="Footer" optional>
    The band at the bottom with the sheet's buttons, such as Close.
  </AnatomyPart>,
]

export const sheetAnatomy = (
  <Anatomy
    story="design-language-examples-anatomy-sheet--open"
    title="A sheet of documents, open"
    panel
    raised
    width={640}
    height={460}
    legend={PARTS}
    targets={{
      1: { selector: SHEET, side: "left", align: "start" },
      2: { selector: `${SHEET} [data-slot=sheet-title]`, side: "top" },
      3: { selector: `${SHEET} [data-slot=sheet-description]`, side: "right" },
      4: { selector: `${SHEET} > [data-slot=sheet-close]`, side: "right" },
      5: { selector: `${SHEET} [data-slot=sheet-body]`, side: "left" },
      6: { selector: `${SHEET} [data-slot=sheet-footer]`, side: "bottom" },
    }}
  />
)
