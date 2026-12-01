import { useState } from "react"
import {
  moveItem,
  SortableList,
  SortableRow,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Card,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"

// Reordering's anatomy: a list's steps in a reorderable table, drawn inline since nothing opens a panel.

const STAGES = [
  { id: 1, name: "Step 1", items: 42 },
  { id: 2, name: "Step 2", items: 18 },
  { id: 3, name: "Step 3", items: 11 },
  { id: 4, name: "Step 4", items: 7 },
]

function Stages() {
  const [rows, setRows] = useState(STAGES)
  return (
    <Card className="w-[28rem] max-w-full">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-10" />
            <TableHead>Name</TableHead>
            <TableHead className="text-right">Items</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <SortableList
            ids={rows.map((row) => row.id)}
            name={(id) => rows.find((row) => row.id === id)?.name ?? "Row"}
            onMove={(from, to) => setRows((was) => moveItem(was, from, to))}
          >
            {rows.map((stage) => (
              <SortableRow key={stage.id} id={stage.id}>
                {(row, handle) => (
                  <TableRow {...row}>
                    <TableCell className="py-1">
                      {handle(`Reorder ${stage.name}`)}
                    </TableCell>
                    <TableCell>{stage.name}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {stage.items}
                    </TableCell>
                  </TableRow>
                )}
              </SortableRow>
            ))}
          </SortableList>
        </TableBody>
      </Table>
    </Card>
  )
}

export const reorderingAnatomy = (
  <Anatomy
    readingOrder={false}
    readingOrderReason="The row is named before the grip it holds, as users pick up the row by its grip."
    legend={[
      <AnatomyPart name="List">
        The group of rows that move among one another, such as a table body or a
        stack of form rows. A row never leaves its list.
      </AnatomyPart>,
      <AnatomyPart name="Row">
        One item of the list, such as a step, with its own content and its grip.
      </AnatomyPart>,
      <AnatomyPart name="Grip">
        An icon button at the start of a row. Users drag it with a pointer or
        pick it up with the keyboard.
      </AnatomyPart>,
    ]}
    targets={{
      1: { selector: "[data-slot=table-body]", side: "bottom" },
      2: {
        selector: "[data-slot=table-body] > [data-slot=table-row]:nth-child(3)",
        side: "right",
      },
      3: {
        selector:
          '[data-slot=table-body] > [data-slot=table-row]:nth-child(2) button[aria-label^="Reorder"]',
        side: "left",
      },
    }}
  >
    <Stages />
  </Anatomy>
)
