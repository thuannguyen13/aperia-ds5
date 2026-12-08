import { Progress } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont } from "../blocks"

const PARTS = [
  <AnatomyPart name="Label">What the bar measures.</AnatomyPart>,
  <AnatomyPart name="Amount" optional>
    How much is done, as a count or a percent.
  </AnatomyPart>,
  <AnatomyPart name="Track">The whole task, or the whole limit.</AnatomyPart>,
  <AnatomyPart name="Indicator">The part that is done or used.</AnatomyPart>,
]

// A bar with its label at the start of the line above it and its amount at the end.
function Labelled({
  label,
  amount,
  value,
  max,
  anatomy,
}: {
  label: string
  amount: string
  value: number
  max?: number
  anatomy?: boolean
}) {
  return (
    <div className="flex w-64 flex-col gap-2 text-sm">
      <div className="flex justify-between gap-2">
        <span data-anatomy={anatomy ? "1" : undefined}>{label}</span>
        <span
          data-anatomy={anatomy ? "2" : undefined}
          className="text-muted-foreground tabular-nums"
        >
          {amount}
        </span>
      </div>
      <Progress value={value} max={max} aria-label={label} />
    </div>
  )
}

export const progressExamples = {
  Anatomy: (
    <Anatomy
      readingOrder={false}
      readingOrderReason="The indicator sits inside the track and grows with the value, so the parts are numbered as they nest."
      zoom={1}
      legend={PARTS}
      targets={{
        3: { selector: "[data-slot=progress]", side: "right" },
        // The indicator is moved left by what is not done, so its box starts off the track: mark its visible end.
        4: {
          selector: "[data-slot=progress-indicator]",
          side: "bottom",
          align: "end",
        },
      }}
    >
      <Labelled
        label="Importing Prospects"
        amount="40 of 120"
        value={40}
        max={120}
        anatomy
      />
    </Anatomy>
  ),
  "Say what a bar measures": (
    <DoDont
      good={<Labelled label="Tokens Used" amount="42%" value={42} />}
      bad={
        <div className="w-64">
          <Progress value={42} />
        </div>
      }
    />
  ),
}
