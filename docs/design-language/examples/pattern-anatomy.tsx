import { useState } from "react"
import {
  Card,
  CardFooter,
  ListPager,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawings of the pattern pages. Each part list lives in the page's Markdown; these are the live examples
// it is drawn on, with each part marked in the order of that list.

function PagerDrawing() {
  const [page, setPage] = useState(7)
  const [pageSize, setPageSize] = useState(25)
  // The pager in the footer of the list's card, under the last rows.
  return (
    <Card className="w-[56rem] max-w-full gap-0 py-0">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Merchant</TableHead>
            <TableHead>Stage</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Harbor Coffee</TableCell>
            <TableCell>Active</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Lumen Pharmacy</TableCell>
            <TableCell>Review</TableCell>
          </TableRow>
        </TableBody>
      </Table>
      <CardFooter className="bg-card py-2">
        <ListPager
          page={page}
          pageSize={pageSize}
          total={312}
          noun={["merchant", "merchants"]}
          onPageChange={setPage}
          onPageSizeChange={(size) => {
            setPageSize(size)
            setPage(1)
          }}
        />
      </CardFooter>
    </Card>
  )
}

export const pagingAnatomy = (
  <Anatomy
    legend={[
      <AnatomyPart name="Footer">
        The footer of the list&apos;s card, under a divider, which holds the
        pager.
      </AnatomyPart>,
      <AnatomyPart name="Count">
        The records on this page and the records in all, such as 26–50 of 312
        merchants.
      </AnatomyPart>,
      <AnatomyPart name="Previous" optional>
        A button that opens the page before the one shown.
      </AnatomyPart>,
      <AnatomyPart name="Page number" optional>
        A button that opens its page.
      </AnatomyPart>,
      <AnatomyPart name="Page shown" optional>
        The number of the page on screen, with an outline.
      </AnatomyPart>,
      <AnatomyPart name="Ellipsis" optional>
        A mark (…) for a run of pages left out. It shows only when the list has
        more than seven pages.
      </AnatomyPart>,
      <AnatomyPart name="Next" optional>
        A button that opens the page after the one shown.
      </AnatomyPart>,
      <AnatomyPart name="Rows per Page" optional>
        A menu of how many records a page holds, 25 to start. It shows from
        the tablet width up, on a list longer than one page.
      </AnatomyPart>,
    ]}
    targets={{
      1: { selector: "[data-slot=card-footer]", side: "left" },
      2: { selector: "[data-slot=list-pager] p", side: "top" },
      3: { selector: '[aria-label="Go to previous page"]', side: "bottom" },
      4: {
        selector:
          '[data-slot=pagination-link][aria-label^="Page "]:not([aria-current=page])',
        side: "bottom",
      },
      5: { selector: "[aria-current=page]", side: "bottom" },
      6: { selector: "[data-slot=pagination-ellipsis]", side: "bottom" },
      7: { selector: '[aria-label="Go to next page"]', side: "bottom" },
      8: { selector: "[data-slot=list-pager-size]", side: "top" },
    }}
  >
    <PagerDrawing />
  </Anatomy>
)

export const sortAnatomy = (
  <Anatomy
    legend={[
      <AnatomyPart name="Sort button">
        It reads Sort in the list's own order. Once a column is chosen, it names
        the column, such as Sort: Last Alert, with an arrow for the direction.
      </AnatomyPart>,
      <AnatomyPart name="Sort By">The panel's title.</AnatomyPart>,
      <AnatomyPart name="List of orders">
        Default order first, then one choice for each column the list sorts by.
        One is chosen at a time.
      </AnatomyPart>,
      <AnatomyPart name="Ascending and Descending" optional>
        Two buttons that set which way the column orders the list. They show
        once a column is chosen.
      </AnatomyPart>,
    ]}
    story="design-language-examples-anatomy--sort"
    title="Sort open in a list's toolbar"
    panel
    width={640}
    height={330}
    targets={{
      1: { selector: 'button[aria-label^="Sort"]', side: "top" },
      2: { selector: "[data-slot=popover-content] p", side: "right" },
      3: { selector: "[data-slot=radio-group]", side: "right" },
      4: { selector: "[data-slot=toggle-group]", side: "right" },
    }}
  />
)
