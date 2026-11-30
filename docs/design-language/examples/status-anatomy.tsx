import {
  Badge,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StatusDot } from "../recipes"
import { NameLink } from "./shared"
import { AppStatusColors, STATES } from "./app-status"

// The Anatomy drawing of the Status pattern page: a table of prospects with a Stage column (plain badges), a Status
// column (colored badges in the app's status pairs, stood in for by app-status.tsx), and an Import column (a dot
// and a word), with its legend. Each part is marked in its last row, in the order of PARTS.

const ROWS = [
  {
    name: "Northwind Payments",
    stage: "Proposal",
    state: "active",
    failed: "2 failed",
  },
  {
    name: "Blue Harbor Bank",
    stage: "Discovery",
    state: "review",
    failed: "No failures",
  },
  {
    name: "Cedar Credit Union",
    stage: "Negotiation",
    state: "overdue",
    failed: "5 failed",
  },
] as const

// On a phone the drawing drops the Prospect column and shrinks, so the markers of all three parts show.
function StatusDrawing() {
  return (
    <div className="w-[44rem] max-w-full overflow-clip surface max-sm:[zoom:0.8]">
      <AppStatusColors />
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4 max-sm:hidden">Prospect</TableHead>
            <TableHead className="max-sm:pl-4">Stage</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="pr-4">Import</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ROWS.map((row) => (
            <TableRow key={row.name}>
              <TableCell className="pl-4 max-sm:hidden">
                <NameLink>{row.name}</NameLink>
              </TableCell>
              <TableCell className="max-sm:pl-4">
                <Badge variant="outline">{row.stage}</Badge>
              </TableCell>
              <TableCell>
                <Badge
                  variant={STATES[row.state].variant}
                  className={STATES[row.state].className}
                >
                  {STATES[row.state].label}
                </Badge>
              </TableCell>
              <TableCell className="pr-4">
                {row.failed === "No failures" ? (
                  row.failed
                ) : (
                  <StatusDot dot="bg-status-red-foreground">
                    {row.failed}
                  </StatusDot>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

/** The status's parts, numbered like the drawing's markers. A state shows as one of them. */
const PARTS = [
  <AnatomyPart name="Plain badge" optional>
    A pill with the state's word, for a state with no color of its own.
  </AnatomyPart>,
  <AnatomyPart name="Colored badge" optional>
    A pill with the state's word in one of the app's status pairs, for a state
    that users must notice.
  </AnatomyPart>,
  <AnatomyPart name="Dot and word" optional>
    A small dot in the state's color, then the word, for a condition inside a
    line of text or a dense cell.
  </AnatomyPart>,
]

export const statusAnatomy = (
  <Anatomy
    legend={PARTS}
    targets={{
      1: {
        selector: "tbody tr:last-child [data-variant=outline]",
        side: "bottom",
      },
      2: {
        selector: "tbody tr:last-child [data-variant=default]",
        side: "bottom",
      },
      3: {
        selector: "tbody tr:last-child td:nth-child(4) > span",
        side: "bottom",
      },
    }}
  >
    <StatusDrawing />
  </Anatomy>
)
