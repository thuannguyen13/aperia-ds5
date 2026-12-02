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
import { NameLink } from "./shared"

// The Anatomy drawings of the pattern pages. Each part list lives in the page's Markdown; these are the live examples
// it is drawn on, with each part marked in the order of that list.

function PagerDrawing() {
  const [page, setPage] = useState(7)
  const [pageSize, setPageSize] = useState(25)
  // The pager in the footer of the list's card, under the last rows. The card is drawn at the width where the footer
  // holds one line (count, pages centered, Rows per Page), and scaled down to fit the page's column (and a phone)
  return (
    <div className="[zoom:0.85] max-sm:[zoom:0.42]">
      <Card className="w-[56rem] gap-0 py-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {["North Office", "South Office"].map((name) => (
              <TableRow key={name}>
                <TableCell>
                  <NameLink>{name}</NameLink>
                </TableCell>
                <TableCell>Active</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <CardFooter className="bg-card py-2">
          <ListPager
            page={page}
            pageSize={pageSize}
            total={312}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size)
              setPage(1)
            }}
          />
        </CardFooter>
      </Card>
    </div>
  )
}

export const pagingAnatomy = (
  <Anatomy
    readingOrder={false}
    readingOrderReason="The pager's parts are numbered as the footer reads, count first, then the pages left to right."
    legend={[
      <AnatomyPart name="Footer">
        The footer of the list&apos;s card, under a divider, which holds the
        pager.
      </AnatomyPart>,
      <AnatomyPart name="Count">
        The records on this page and the records in all, such as 151–175 of 312
        items.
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
        A menu of how many records a page holds, 25 to start. It shows from the
        tablet width up, on a list longer than one page.
      </AnatomyPart>,
    ]}
    targets={{
      1: { selector: "[data-slot=card-footer]", side: "left" },
      2: { selector: "[data-slot=list-pager] p", side: "top" },
      3: { selector: '[aria-label="Go to Previous Page"]', side: "bottom" },
      4: {
        selector:
          '[data-slot=pagination-link][aria-label^="Page "]:not([aria-current=page])',
        side: "bottom",
      },
      5: { selector: "[aria-current=page]", side: "bottom" },
      6: { selector: "[data-slot=pagination-ellipsis]", side: "bottom" },
      7: { selector: '[aria-label="Go to Next Page"]', side: "bottom" },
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
      <AnatomyPart name="Sort By">The menu's title.</AnatomyPart>,
      <AnatomyPart name="List of orders">
        Default Order first, then one choice for each column the list sorts by.
        One is checked at a time. A long list scrolls here.
      </AnatomyPart>,
      <AnatomyPart name="Ascending and Descending">
        Two choices that set which way the column orders the list. They stay in
        view at the menu's foot. In the list's own order they are disabled, with
        why.
      </AnatomyPart>,
    ]}
    story="design-language-examples-anatomy--sort"
    title="Sort open in a list's toolbar"
    panel
    width={640}
    height={330}
    targets={{
      1: { selector: 'button[aria-label^="Sort"]', side: "top" },
      2: { selector: "[data-slot=dropdown-menu-label]", side: "right" },
      3: { selector: '[role="group"][aria-label="Sort by"]', side: "right" },
      4: { selector: '[role="group"][aria-label="Direction"]', side: "right" },
    }}
  />
)
