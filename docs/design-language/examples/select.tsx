import type { ReactNode } from "react"
import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable } from "../states"

const PARTS = [
  <AnatomyPart name="Trigger">
    The box with its edge and fill that opens the list.
  </AnatomyPart>,
  <AnatomyPart name="Value">
    The picked option, or the prompt while none is picked.
  </AnatomyPart>,
  <AnatomyPart name="Chevron">
    The arrow that shows the box opens a list.
  </AnatomyPart>,
]

const STAGES = ["Prospect", "Qualified", "Proposal", "Closed Won"]

function Stage({
  value,
  placeholder = "Pick a stage",
  className,
  size,
  disabled,
  invalid,
}: {
  value?: string
  placeholder?: string
  className?: string
  size?: "sm" | "default"
  disabled?: boolean
  invalid?: boolean
}) {
  return (
    <Select value={value} disabled={disabled}>
      <SelectTrigger
        aria-label="Stage"
        aria-invalid={invalid}
        size={size}
        className={className}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        {STAGES.map((stage) => (
          <SelectItem key={stage} value={stage}>
            {stage}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

const toolbar = (children: ReactNode) => (
  <div className="flex items-center gap-2">
    {children}
    <Button variant="outline">Export</Button>
  </div>
)

export const selectExamples = {
  "Trigger sizes": (
    <LiveOptions
      items={{
        default: <Stage className="w-40" />,
        sm: <Stage size="sm" className="w-40" />,
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      zoom={1.8}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=select-trigger]", side: "bottom" },
        2: {
          selector: "[data-slot=select-value]",
          side: "top",
          align: "start",
        },
        3: { selector: "[data-slot=select-trigger] > svg", side: "top" },
      }}
    >
      <Stage className="w-44" />
    </Anatomy>
  ),
  States: (
    <StateTable
      states={["Default", "Picked", "Invalid", "Disabled"]}
      rows={[
        {
          cells: [
            <Stage className="w-32" />,
            <Stage value="Proposal" className="w-32" />,
            <Stage invalid className="w-32" />,
            <Stage disabled className="w-32" />,
          ],
        },
      ]}
    />
  ),
  "Show a prompt until something is picked": (
    <DoDont
      good={<Stage className="w-44" />}
      goodNote="the prompt, until someone picks"
      bad={<Stage placeholder="" className="w-44" />}
      badNote="an empty trigger"
    />
  ),
  "Give a select in a toolbar a fixed width": (
    <DoDont
      stack
      good={
        <div className="flex flex-col gap-2">
          {toolbar(<Stage value="Prospect" className="w-40" />)}
          {toolbar(<Stage value="Closed Won" className="w-40" />)}
        </div>
      }
      goodNote="Export stays where it is as the pick changes"
      bad={
        <div className="flex flex-col gap-2">
          {toolbar(<Stage value="Prospect" />)}
          {toolbar(<Stage value="Closed Won" />)}
        </div>
      }
      badNote="Export moves with the width of the pick"
    />
  ),
}
