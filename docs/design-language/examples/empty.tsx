import { InboxIcon, PlusIcon } from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  Button,
  Card,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { LiveOptions } from "../blocks"

const PARTS = [
  <AnatomyPart name="Container">
    The centered column that takes the place of the content.
  </AnatomyPart>,
  <AnatomyPart name="Media">
    An icon of what is missing, or a picture.
  </AnatomyPart>,
  <AnatomyPart name="Title">What is empty, such as No Tasks.</AnatomyPart>,
  <AnatomyPart name="Description" optional>
    A line that says what the title cannot, such as whose tasks.
  </AnatomyPart>,
  <AnatomyPart name="Actions" optional>
    The buttons that fill the empty place or lead out of it.
  </AnatomyPart>,
]

export const emptyExamples = {
  Media: (
    <LiveOptions
      items={{
        icon: (
          <EmptyMedia variant="icon">
            <InboxIcon />
          </EmptyMedia>
        ),
        default: (
          <EmptyMedia>
            <Avatar size="lg" label="Dana Whitfield">
              <AvatarFallback>DW</AvatarFallback>
            </Avatar>
          </EmptyMedia>
        ),
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      legend={PARTS}
      targets={{
        2: { selector: "[data-slot=empty-icon]", side: "left" },
        3: { selector: "[data-slot=empty-title]", side: "left" },
        4: { selector: "[data-slot=empty-description]", side: "right" },
        5: { selector: "[data-slot=empty-content] > button", side: "left" },
      }}
    >
      <Card className="w-[28rem] max-w-full">
        <Empty data-anatomy="1">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>No Tasks</EmptyTitle>
            <EmptyDescription>No tasks assigned to you.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="outline">
              <PlusIcon />
              Add Task
            </Button>
          </EmptyContent>
        </Empty>
      </Card>
    </Anatomy>
  ),
}
