import { InboxIcon, PlusIcon } from "lucide-react"
import { Button } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { EmptyMessage, TitledCard } from "../recipes"

// The Anatomy drawing of the Empty States page: an empty Tasks card with its empty state inside, Add moved into the
// empty state. The page is in the shared-rules form (converted-pages.json), so the part list is the drawing's legend.
// Each part is marked in the order of the list below.

function EmptyCard() {
  return (
    <div className="w-[34rem] max-w-full">
      <TitledCard title="Tasks">
        <EmptyMessage
          icon={InboxIcon}
          title="No Tasks"
          description="No tasks assigned to you."
          action={
            <Button variant="outline">
              <PlusIcon />
              Add Task
            </Button>
          }
        />
      </TitledCard>
    </div>
  )
}

export const emptyStatesAnatomy = (
  <Anatomy
    legend={[
      <AnatomyPart name="Icon">
        A small picture on a rounded square that shows what is missing, such as
        an inbox for no tasks.
      </AnatomyPart>,
      <AnatomyPart name="Title">
        A short line that says what is empty, such as No Tasks.
      </AnatomyPart>,
      <AnatomyPart name="Line" optional>
        A sentence of muted text under the title that says whose or which
        records are missing.
      </AnatomyPart>,
      <AnatomyPart name="Button" optional>
        A button that fills the empty place or gets people out of it, such as
        Add Task.
      </AnatomyPart>,
    ]}
    targets={{
      1: { selector: "[data-slot=empty-icon]", side: "right" },
      2: { selector: "[data-slot=empty-title]", side: "left" },
      3: { selector: "[data-slot=empty-description]", side: "right" },
      4: { selector: "[data-slot=empty-content] button", side: "left" },
    }}
  >
    <EmptyCard />
  </Anatomy>
)
