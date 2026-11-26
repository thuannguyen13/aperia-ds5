import { PlusIcon } from "lucide-react"
import { Button, CardFooter } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { TitledCard } from "../recipes"
import { TaskTable } from "./shared"

// The Anatomy drawing of the Card page: the titled card recipe with a count, an action, a table, and a footer. The
// page is in the shared-rules form (converted-pages.json), so the drawing carries its own legend, numbered like its
// markers.

const PARTS = [
  <AnatomyPart name="Header">
    The top row. It holds the title, and the count and the action when the card
    has them.
  </AnatomyPart>,
  <AnatomyPart name="Title">The card's name, such as Tasks.</AnatomyPart>,
  <AnatomyPart name="Count" optional>
    A small number beside the title, such as the 3 tasks.
  </AnatomyPart>,
  <AnatomyPart name="Action" optional>
    A button at the right end of the header, such as Add Task.
  </AnatomyPart>,
  <AnatomyPart name="Content">
    What the card holds under its header, such as a table, a list, fields, or a
    chart.
  </AnatomyPart>,
  <AnatomyPart name="Footer" optional>
    A line about the whole card, such as when it was last updated.
  </AnatomyPart>,
]

function TasksCard() {
  return (
    <div className="w-[40rem] max-w-full">
      <TitledCard
        title="Tasks"
        figure="3"
        action={
          <Button variant="outline">
            <PlusIcon />
            Add
          </Button>
        }
      >
        <TaskTable />
        <CardFooter className="text-muted-foreground">
          Updated Nov 24, 2026
        </CardFooter>
      </TitledCard>
    </div>
  )
}

export const cardAnatomy = (
  <Anatomy
    targets={{
      1: { selector: "[data-slot=card-header]", side: "left" },
      2: { selector: "[data-slot=card-title]", side: "top" },
      3: { selector: "[data-slot=card-header] p", side: "top" },
      4: { selector: "[data-slot=card-action]", side: "top" },
      5: { selector: "[data-slot=table-container]", side: "left" },
      6: { selector: "[data-slot=card-footer]", side: "left" },
    }}
    legend={PARTS}
  >
    <TasksCard />
  </Anatomy>
)
