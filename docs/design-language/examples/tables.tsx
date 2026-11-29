import {
  CheckIcon,
  MoreHorizontalIcon,
  PencilIcon,
  Trash2Icon,
  UserPlusIcon,
} from "lucide-react"
import { Separator } from "aperia-ds5"
import { DoDont } from "../blocks"
import { IconButton, TaskTable, TitledCard, Wide } from "./shared"

// The live Do and Don't pairs of the Tables pattern page, each keyed to its rule's heading.

const count = <span>3</span>

/** A card titled Tasks around the tasks table, the card's header and headings as the page builds them. */
function inCard(table: React.ReactNode) {
  return (
    <Wide>
      <TitledCard title="Tasks" figure={count}>
        {table}
      </TitledCard>
    </Wide>
  )
}

export const tablesExamples = {
  "Put the column headings right under the card header": (
    <DoDont
      stack
      good={inCard(<TaskTable />)}
      bad={inCard(
        <>
          <Separator />
          <TaskTable />
        </>
      )}
      badNote="a line between the title and the headings"
    />
  ),
  "Put a row's actions in its More Actions menu": (
    <DoDont
      stack
      good={inCard(
        <TaskTable
          extra={(t) => (
            <span className="inline-flex">
              <IconButton
                label="Mark Complete"
                aria-label={`Mark ${t.name} complete`}
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                label="More Actions"
                aria-label={`More actions for ${t.name}`}
              >
                <MoreHorizontalIcon />
              </IconButton>
            </span>
          )}
        />
      )}
      bad={inCard(
        <TaskTable
          extra={(t) => (
            <span className="inline-flex">
              <IconButton
                label="Mark Complete"
                aria-label={`Mark ${t.name} complete`}
              >
                <CheckIcon />
              </IconButton>
              <IconButton label="Edit Task" aria-label={`Edit ${t.name}`}>
                <PencilIcon />
              </IconButton>
              <IconButton
                label="Reassign Task"
                aria-label={`Reassign ${t.name}`}
              >
                <UserPlusIcon />
              </IconButton>
              <IconButton label="Delete Task" aria-label={`Delete ${t.name}`}>
                <Trash2Icon />
              </IconButton>
            </span>
          )}
        />
      )}
      badNote="an icon button for every action"
    />
  ),
}
