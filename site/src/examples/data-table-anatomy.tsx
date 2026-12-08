import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Data Table page: the component alone, with every part turned on and enough rows to page,
// so its footer shows the count, the pages and Rows per Page. It is drawn in its own frame
// (data-table-anatomy.stories.tsx) at a desktop's width and scaled to fit. The part list is the legend below, in
// reading order.

// The parts in reading order: top to bottom, then left to right within a line.
const PARTS = [
  <AnatomyPart name="Toolbar">
    The row above the table that holds the list&apos;s tools.
  </AnatomyPart>,
  <AnatomyPart name="Search" optional>
    A field that finds rows in this list, and names what it searches.
  </AnatomyPart>,
  <AnatomyPart name="Filter" optional>
    The button that opens the filters, or fixed filter controls in their place.
  </AnatomyPart>,
  <AnatomyPart name="Sort" optional>
    The button that sets the list&apos;s order.
  </AnatomyPart>,
  <AnatomyPart name="Actions" optional>
    The list&apos;s own buttons, with the primary last.
  </AnatomyPart>,
  <AnatomyPart name="Table">
    The white card that holds the headings, the rows, and the footer under a
    divider.
  </AnatomyPart>,
  <AnatomyPart name="Column headings">
    The titles of the columns, in one row above the rows.
  </AnatomyPart>,
  <AnatomyPart name="Name">
    The record&apos;s name, a link in the Link color that opens the record.
  </AnatomyPart>,
  <AnatomyPart name="Row actions" optional>
    A row&apos;s More Actions menu at the row&apos;s end, pinned to the right
    edge when the table scrolls.
  </AnatomyPart>,
  <AnatomyPart name="Row">One record, shown as a line of values.</AnatomyPart>,
  <AnatomyPart name="Count">
    The footer&apos;s left end: the items on this page and in all, such as
    &quot;1–4 of 12 items&quot;.
  </AnatomyPart>,
  <AnatomyPart name="Pages">
    The pages, with Previous and Next, in the middle of the footer.
  </AnatomyPart>,
  <AnatomyPart name="Rows per Page">
    How many rows a page holds, at the footer&apos;s right end. It shows from
    the tablet width up.
  </AnatomyPart>,
]

const TOOLBAR = "[data-slot=data-table-toolbar]"
const PAGER = "[data-slot=list-pager]"

// The frame is a desktop's width, so the toolbar shows its wide row.
export const dataTableAnatomy = (
  <Anatomy
    legend={PARTS}
    story="design-language-examples-anatomy-data-table--data-table"
    title="A data table with its toolbar, rows and pages"
    width={1024}
    phoneWidth={848}
    phoneHeight={460}
    height={400}
    panel
    targets={{
      1: { selector: TOOLBAR, side: "left" },
      2: { selector: `${TOOLBAR} [data-slot=input-group]`, side: "top" },
      3: {
        selector: `${TOOLBAR} > div:first-child > button[data-slot=popover-trigger], ${TOOLBAR} button[aria-label=Filter]`,
        side: "top",
      },
      4: { selector: `${TOOLBAR} button[aria-label=Sort]`, side: "top" },
      5: {
        selector: `${TOOLBAR} > div:first-child > div:last-child > div, ${TOOLBAR} > div:last-child > div:first-child > div`,
        side: "top",
      },
      6: { selector: "[data-slot=card]", side: "left" },
      7: { selector: "thead tr", side: "left" },
      8: { selector: "tbody tr:first-child a", side: "left" },
      9: {
        selector: "tbody tr:first-child [data-pinned=end] button",
        side: "right",
      },
      10: { selector: "tbody tr:nth-child(3)", side: "right" },
      11: { selector: `${PAGER} p`, side: "left" },
      12: { selector: `${PAGER} [aria-label=Pages]`, side: "bottom" },
      13: { selector: "[data-slot=list-pager-size]", side: "right" },
    }}
  />
)
