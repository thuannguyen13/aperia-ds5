import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Dialog page: a plain dialog open and alone, in its own framed story
// (dialog-anatomy.stories.tsx) because the dialog renders outside an inline drawing. The page is in the shared-rules
// form (converted-pages.json), so the drawing carries its own legend, numbered like its markers. The drawing shows the
// panel alone, so the overlay is not a part of it.

const PARTS = [
  <AnatomyPart name="Panel">
    The box in the middle of the screen that holds the other parts.
  </AnatomyPart>,
  <AnatomyPart name="Title">
    A short heading that names the change or the task, such as Review Import.
  </AnatomyPart>,
  <AnatomyPart name="Close button" optional>
    A × at the top right. It hides while the dialog's action runs.
  </AnatomyPart>,
  <AnatomyPart name="Description" optional>
    One or two lines under the title, such as 2 of 3 rows are ready to save.
  </AnatomyPart>,
  <AnatomyPart name="Content" optional>
    What the task needs, such as a table of rows or a few fields. It scrolls
    when it is long.
  </AnatomyPart>,
  <AnatomyPart name="Footer">
    The band at the bottom with the buttons, Cancel first and the action last.
  </AnatomyPart>,
]

const PANEL = "[data-slot=dialog-content]"

export const dialogAnatomy = (
  <Anatomy
    story="design-language-examples-anatomy-dialog--open"
    title="A review dialog, open"
    panel
    raised
    width={720}
    // The dialog's height and the 24px a dialog keeps above and below it.
    height={360}
    legend={PARTS}
    targets={{
      1: { selector: PANEL, side: "top" },
      2: { selector: "[data-slot=dialog-title]", side: "left" },
      3: { selector: "[data-slot=dialog-close]", side: "top" },
      4: { selector: "[data-slot=dialog-description]", side: "right" },
      5: { selector: `${PANEL} [data-slot=table-container]`, side: "right" },
      6: { selector: "[data-slot=dialog-footer]", side: "left" },
    }}
  />
)
