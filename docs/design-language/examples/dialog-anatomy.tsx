import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Dialog page: a plain dialog open over a list page, in its own framed story
// (dialog-anatomy.stories.tsx) because the dialog renders outside an inline drawing. The page is in the shared-rules
// form (converted-pages.json), so the drawing carries its own legend, numbered like its markers. Part 1 is the dimmed
// page behind the dialog, so it is marked on the page itself.

const PARTS = [
  <AnatomyPart name="Overlay">The dimmed page behind the dialog.</AnatomyPart>,
  <AnatomyPart name="Panel">
    The box in the middle of the screen that holds the other parts.
  </AnatomyPart>,
  <AnatomyPart name="Title">
    A short heading that names the change or the task, such as Review Import.
  </AnatomyPart>,
  <AnatomyPart name="Close button" optional>
    A × at the top right. An alert dialog has none.
  </AnatomyPart>,
  <AnatomyPart name="Description">
    A line under the title that says what will happen, such as 2 of 3 rows are
    ready to save.
  </AnatomyPart>,
  <AnatomyPart name="Content" optional>
    What the task needs, such as a table of rows to review or a field.
  </AnatomyPart>,
  <AnatomyPart name="Footer">
    The band at the bottom with the buttons, Cancel first and the action last.
  </AnatomyPart>,
]

const PANEL = "[data-slot=dialog-content]"

export const dialogAnatomy = (
  <Anatomy
    story="design-language-examples-anatomy-dialog--open"
    title="A review dialog open over a list page"
    width={760}
    height={480}
    legend={PARTS}
    targets={{
      1: { selector: '[data-anatomy="1"]', side: "left" },
      2: { selector: PANEL, side: "top" },
      3: { selector: "[data-slot=dialog-title]", side: "left" },
      4: { selector: "[data-slot=dialog-close]", side: "top" },
      5: { selector: "[data-slot=dialog-description]", side: "right" },
      6: { selector: `${PANEL} [data-slot=table-container]`, side: "right" },
      7: { selector: "[data-slot=dialog-footer]", side: "left" },
    }}
  />
)
