import { Card, Skeleton } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"

const PARTS = [
  <AnatomyPart name="Block">
    A muted block with the size and place of the part it stands for.
  </AnatomyPart>,
]

export const skeletonExamples = {
  Anatomy: (
    <Anatomy zoom={1} legend={PARTS}>
      <Card className="w-80 max-w-full flex-row items-center gap-3 p-4">
        <Skeleton data-anatomy="1" className="size-10 rounded-full" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-4/5" />
          <Skeleton className="h-4 w-3/5" />
        </div>
      </Card>
    </Anatomy>
  ),
}
