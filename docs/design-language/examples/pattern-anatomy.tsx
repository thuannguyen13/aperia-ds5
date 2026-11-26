import { useState } from "react"
import { PlusIcon, UploadIcon } from "lucide-react"
import {
  Button,
  ListPager,
  ListToolbar,
  UNSORTED,
  type FilterField,
  type FilterRule,
  type SortOption,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawings of the pattern pages. Each part list lives in the page's Markdown; these are the live examples
// it is drawn on, with each part marked in the order of that list.

const FIELDS: FilterField[] = [
  {
    id: "stage",
    label: "Stage",
    type: "enum",
    options: ["Discovery", "Proposal", "Negotiation"].map((stage) => ({
      value: stage,
      text: stage,
    })),
  },
  { id: "volume", label: "Monthly Volume", type: "money" },
]

const SORTS: SortOption[] = [
  { value: "name", label: "Name" },
  { value: "volume", label: "Monthly Volume", starts: "desc" },
]

function ToolbarDrawing() {
  const [query, setQuery] = useState("")
  const [rules, setRules] = useState<FilterRule[]>([])
  const [sort, setSort] = useState(UNSORTED)
  return (
    <div className="w-[52rem] max-w-full">
      <ListToolbar
        search={{
          placeholder: "Search prospects",
          value: query,
          onChange: setQuery,
        }}
        filters={{ fields: FIELDS, value: rules, onChange: setRules }}
        sort={{ fields: SORTS, value: sort, onChange: setSort }}
        actions={
          <span data-anatomy="4" className="flex items-center gap-2">
            <Button variant="outline">
              <UploadIcon data-icon="inline-start" />
              Import
            </Button>
            <Button>
              <PlusIcon data-icon="inline-start" />
              Add Prospect
            </Button>
          </span>
        }
      />
    </div>
  )
}

export const listToolbarAnatomy = (
  <Anatomy
    legend={[
      <AnatomyPart name="Search" optional>
        A search box that names what it searches, such as Search prospects.
      </AnatomyPart>,
      <AnatomyPart name="Filters" optional>
        Either one Filter button that opens the filters in a popover, or fixed
        controls on the row.
      </AnatomyPart>,
      <AnatomyPart name="Sort" optional>
        A button that opens a panel for choosing the list's order.
      </AnatomyPart>,
      <AnatomyPart name="Actions" optional>
        Buttons for the list's own actions, such as Import and Add Prospect,
        with the primary action last.
      </AnatomyPart>,
    ]}
    targets={{
      1: { selector: "[data-slot=input-group]", side: "top" },
      // The Filter button on a desktop, and the Filter icon button on a phone.
      2: {
        selector: "button[aria-haspopup=dialog], button[aria-label^=Filter]",
        side: "bottom",
      },
      // The Sort button on a desktop, and the Sort icon button on a phone.
      3: { selector: "button[aria-label^=Sort]", side: "bottom" },
    }}
  >
    <ToolbarDrawing />
  </Anatomy>
)

function PagerDrawing() {
  const [page, setPage] = useState(7)
  return (
    <ListPager
      page={page}
      total={312}
      noun={["merchant", "merchants"]}
      onPageChange={setPage}
      className="w-[40rem] max-w-full"
    />
  )
}

export const pagingAnatomy = (
  <Anatomy
    legend={[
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
    ]}
    targets={{
      1: { selector: "[data-slot=list-pager] > p", side: "top" },
      2: { selector: '[aria-label="Go to previous page"]', side: "bottom" },
      3: {
        selector:
          '[data-slot=pagination-link][aria-label^="Page "]:not([aria-current=page])',
        side: "bottom",
      },
      4: { selector: "[aria-current=page]", side: "bottom" },
      5: { selector: "[data-slot=pagination-ellipsis]", side: "bottom" },
      6: { selector: '[aria-label="Go to next page"]', side: "bottom" },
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
