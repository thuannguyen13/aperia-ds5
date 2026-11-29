import type { ComponentProps } from "react"
import { NativeSelect, NativeSelectOption } from "aperia-ds5"
import { DoDont, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable } from "../states"

const PARTS = [
  <AnatomyPart name="Container">
    The box with its edge and fill that people press.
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
  prompt,
  ...props
}: { prompt?: boolean } & ComponentProps<typeof NativeSelect>) {
  return (
    <NativeSelect aria-label="Stage" {...props}>
      {prompt && <NativeSelectOption value="">Pick a stage</NativeSelectOption>}
      {STAGES.map((stage) => (
        <NativeSelectOption key={stage} value={stage}>
          {stage}
        </NativeSelectOption>
      ))}
    </NativeSelect>
  )
}

export const nativeSelectExamples = {
  Sizes: (
    <LiveOptions
      items={{
        default: <Stage prompt />,
        sm: <Stage prompt size="sm" />,
      }}
    />
  ),
  Anatomy: (
    <Anatomy
      zoom={1.8}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=native-select]", side: "bottom" },
        2: {
          selector: "[data-slot=native-select]",
          side: "top",
          align: "start",
        },
        3: { selector: "[data-slot=native-select-icon]", side: "top" },
      }}
    >
      <Stage prompt />
    </Anatomy>
  ),
  States: (
    <StateTable
      states={["Default", "Invalid", "Disabled"]}
      rows={[
        {
          cells: [
            <Stage prompt className="w-32" />,
            <Stage prompt aria-invalid className="w-32" />,
            <Stage prompt disabled className="w-32" />,
          ],
        },
      ]}
    />
  ),
  "Start an unanswered pick on a prompt": (
    <DoDont
      good={<Stage prompt />}
      goodNote="the prompt, until someone picks"
      bad={<Stage />}
      badNote="Prospect looks picked"
    />
  ),
}
