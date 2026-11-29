import { useState } from "react"
import { PlusIcon, UploadIcon } from "lucide-react"
import { Button, ListToolbar, UNSORTED } from "aperia-ds5"
import type { FilterField, FilterRule, SortOption } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the List Toolbar page: the toolbar with every part on. Each part is marked in the order of the
// legend.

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
        A search box that names what it searches.
      </AnatomyPart>,
      <AnatomyPart name="Filters" optional>
        Either one Filter button that opens the filters in a popover, or fixed
        controls on the row.
      </AnatomyPart>,
      <AnatomyPart name="Sort" optional>
        A button that opens a panel for choosing the list's order.
      </AnatomyPart>,
      <AnatomyPart name="Actions" optional>
        Buttons for the list's own actions, with the primary action last.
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
