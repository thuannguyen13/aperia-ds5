import { Progress } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont } from "../blocks"

const PARTS = [
  <AnatomyPart name="Label">What the bar measures.</AnatomyPart>,
  <AnatomyPart name="Value" optional>
    The amount done, as text.
  </AnatomyPart>,
  <AnatomyPart name="Track">The full length of the task.</AnatomyPart>,
  <AnatomyPart name="Indicator">The part that is done.</AnatomyPart>,
]

const labelled = (
  <div className="flex w-64 flex-col gap-2 text-sm">
    <div className="flex justify-between">
      <span data-anatomy="1">Import progress</span>
      <span data-anatomy="2" className="text-muted-foreground tabular-nums">
        60%
      </span>
    </div>
    <Progress value={60} aria-label="Import progress" />
  </div>
)

export const progressExamples = {
  Anatomy: (
    <Anatomy
      zoom={1}
      legend={PARTS}
      targets={{
        3: { selector: "[data-slot=progress]", side: "bottom" },
        4: { selector: "[data-slot=progress-indicator]", side: "left" },
      }}
    >
      {labelled}
    </Anatomy>
  ),
  "Say what a bar measures": (
    <DoDont
      good={
        <div className="flex w-64 flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <span>Import progress</span>
            <span className="text-muted-foreground tabular-nums">60%</span>
          </div>
          <Progress value={60} aria-label="Import progress" />
        </div>
      }
      bad={
        <div className="w-64">
          <Progress value={60} />
        </div>
      }
      badNote="A bar with no words says nothing about what is filling."
    />
  ),
}
