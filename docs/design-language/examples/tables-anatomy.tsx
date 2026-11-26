import { ChevronDownIcon, MoreHorizontalIcon } from "lucide-react"
import {
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  opensOnClick,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { IconButton, TableGroupRow } from "../recipes"
import { forceState, useForcedStates } from "../states"

// The Anatomy drawing of the Tables pattern page: a table of records as it sits on a list page.
// The part list lives in the page's Markdown; each part is marked in the order of that list.

const ROWS = [
  { name: "Northwind Payments", stage: "Proposal", volume: "$4,200,000" },
  { name: "Blue Harbor Bank", stage: "Discovery", volume: "$1,800,000" },
  { name: "Cedar Credit Union", stage: "Negotiation", volume: "$650,000" },
]

/** Every row ends with its More actions button. The first row is drawn as it looks under the pointer. */
function TableDrawing() {
  useForcedStates()
  return (
    // On a phone the drawing drops Monthly Volume and the stage button and shrinks, so the marker of Row actions has room.
    <div className="w-[40rem] max-w-full overflow-clip max-sm:[zoom:0.8]">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Prospect</TableHead>
            <TableHead>Stage</TableHead>
            <TableHead className="text-right max-sm:hidden">
              Monthly Volume
            </TableHead>
            <TableHead className="w-0 pr-4" />
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableGroupRow colSpan={4} trailing="$6,650,000" className="pr-4">
            Texas
          </TableGroupRow>
          {ROWS.map((row, index) => (
            <TableRow
              key={row.name}
              {...opensOnClick(row.name, () => {})}
              {...(index === 0 ? forceState("hover") : {})}
            >
              <TableCell className="pl-4">{row.name}</TableCell>
              <TableCell>
                <span className="inline-flex items-center gap-1">
                  <Badge variant="outline">{row.stage}</Badge>
                  {index === 0 && (
                    <IconButton
                      label={`Change stage of ${row.name}`}
                      size="icon-xs"
                      className="max-sm:hidden"
                    >
                      <ChevronDownIcon />
                    </IconButton>
                  )}
                </span>
              </TableCell>
              <TableCell className="text-right tabular-nums max-sm:hidden">
                {row.volume}
              </TableCell>
              <TableCell className="w-0 pr-4">
                <IconButton label={`More actions for ${row.name}`}>
                  <MoreHorizontalIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export const tablesAnatomy = (
  <Anatomy
    legend={[
      <AnatomyPart name="Column headings">
        One row of titles, one for each column, above the rows.
      </AnatomyPart>,
      <AnatomyPart name="Group row" optional>
        A band that heads a group of rows, with the group's name and, at its
        end, a total or buttons.
      </AnatomyPart>,
      <AnatomyPart name="Row">
        One record, with one value for each column. Selecting it opens the
        record.
      </AnatomyPart>,
      <AnatomyPart name="Row actions" optional>
        The actions on one record, at the end of its row. A More actions button
        opens them as a menu.
      </AnatomyPart>,
    ]}
    targets={{
      1: { selector: "thead tr", side: "left" },
      2: { selector: "[data-slot=table-group-row]", side: "left" },
      3: {
        selector: "tbody tr:not([data-slot=table-group-row]):nth-child(3)",
        side: "left",
      },
      4: { selector: 'button[aria-label^="More actions"]', side: "right" },
    }}
  >
    <TableDrawing />
  </Anatomy>
)
