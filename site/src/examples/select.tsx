import type { ReactNode } from "react"
import {
  Button,
  Field,
  FieldLabel,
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
    The box with its border and fill that opens the list.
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
  position,
}: {
  value?: string
  placeholder?: string
  className?: string
  size?: "sm" | "default"
  disabled?: boolean
  invalid?: boolean
  position?: "popper" | "item-aligned"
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
      <SelectContent position={position}>
        {STAGES.map((stage) => (
          <SelectItem key={stage} value={stage}>
            {stage}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

// A labeled field, as a form holds a select.
const field = (label: string, id: string, control: ReactNode) => (
  <Field className="w-56">
    <FieldLabel htmlFor={id}>{label}</FieldLabel>
    {control}
  </Field>
)

const RANGES = ["This Quarter", "Last 12 Months"]

function DateRange({
  value,
  className,
}: {
  value: string
  className?: string
}) {
  return (
    <Select defaultValue={value}>
      <SelectTrigger aria-label="Date Range" className={className}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {RANGES.map((range) => (
          <SelectItem key={range} value={range}>
            {range}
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

const TEAMS = ["Onboarding", "Risk Review", "Underwriting"]

function Team({ none, id }: { none?: boolean; id: string }) {
  return (
    <Select defaultValue={none ? "none" : "Onboarding"}>
      <SelectTrigger id={id} className="w-full">
        <SelectValue placeholder="No team" />
      </SelectTrigger>
      <SelectContent>
        {none && <SelectItem value="none">No Team</SelectItem>}
        {TEAMS.map((team) => (
          <SelectItem key={team} value={team}>
            {team}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export const selectExamples = {
  "Trigger sizes": (
    <LiveOptions
      items={{
        default: <Stage className="w-40" />,
        sm: <Stage size="sm" className="w-40" />,
      }}
    />
  ),
  Positions: (
    <LiveOptions
      items={{
        popper: <Stage value="Proposal" className="w-40" />,
        "item-aligned": (
          <Stage value="Proposal" position="item-aligned" className="w-40" />
        ),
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
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Empty", "Picked", "Invalid", "Disabled"]}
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
      good={field(
        "Role",
        "role-do",
        <Select>
          <SelectTrigger id="role-do" className="w-full">
            <SelectValue placeholder="Pick a role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="rep">Sales Rep</SelectItem>
          </SelectContent>
        </Select>
      )}
      bad={field(
        "Role",
        "role-dont",
        <Select>
          <SelectTrigger id="role-dont" className="w-full">
            <SelectValue placeholder="" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="admin">Admin</SelectItem>
            <SelectItem value="rep">Sales Rep</SelectItem>
          </SelectContent>
        </Select>
      )}
    />
  ),
  "Give an optional select an option for none": (
    <DoDont
      good={field("Responsible Team", "team-do", <Team none id="team-do" />)}
      bad={field("Responsible Team", "team-dont", <Team id="team-dont" />)}
    />
  ),
  "Give a select in a toolbar a fixed width": (
    <DoDont
      stack
      good={
        <div className="flex flex-col gap-2">
          {toolbar(<DateRange value="This Quarter" className="w-40" />)}
          {toolbar(<DateRange value="Last 12 Months" className="w-40" />)}
        </div>
      }
      goodNote="the controls after it stay in place as the pick changes"
      bad={
        <div className="flex flex-col gap-2">
          {toolbar(<DateRange value="This Quarter" />)}
          {toolbar(<DateRange value="Last 12 Months" />)}
        </div>
      }
      badNote="the controls after it move with each pick"
    />
  ),
}
