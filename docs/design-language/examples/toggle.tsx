import { BoldIcon } from "lucide-react"
import { Toggle } from "aperia-ds5"
import { LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable, forceState } from "../states"

const PARTS = [
  <AnatomyPart name="Container">
    The shape that people press, with a fill when the option is on.
  </AnatomyPart>,
  <AnatomyPart name="Icon" optional>
    A symbol that names the option, such as a B for Bold.
  </AnatomyPart>,
  <AnatomyPart name="Label" optional>
    The text that names the option. An icon toggle has none.
  </AnatomyPart>,
]

export const toggleExamples = {
  Anatomy: (
    <Anatomy
      zoom={1.8}
      legend={PARTS}
      targets={{
        1: { selector: "[data-slot=toggle]", side: "bottom" },
        2: {
          selector: "[data-slot=toggle] > svg",
          side: "top",
          align: "start",
        },
        3: { selector: "[data-slot=toggle] > span", side: "top", align: "end" },
      }}
    >
      <Toggle variant="outline" defaultPressed>
        <BoldIcon />
        <span>Bold</span>
      </Toggle>
    </Anatomy>
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Off", "On", "Focused", "Disabled"]}
      rows={[
        {
          cells: [
            <Toggle variant="outline">
              <BoldIcon />
              Bold
            </Toggle>,
            <Toggle variant="outline" pressed>
              <BoldIcon />
              Bold
            </Toggle>,
            <Toggle variant="outline" {...forceState("focus")}>
              <BoldIcon />
              Bold
            </Toggle>,
            <Toggle variant="outline" pressed disabled>
              <BoldIcon />
              Bold
            </Toggle>,
          ],
        },
      ]}
    />
  ),
  Variants: (
    <LiveOptions
      items={{
        default: (
          <Toggle>
            <BoldIcon />
            Bold
          </Toggle>
        ),
        outline: (
          <Toggle variant="outline">
            <BoldIcon />
            Bold
          </Toggle>
        ),
      }}
    />
  ),
  // Drawn in Outline, so the heights compare.
  Sizes: (
    <LiveOptions
      items={{
        sm: (
          <Toggle variant="outline" size="sm">
            <BoldIcon />
            Bold
          </Toggle>
        ),
        default: (
          <Toggle variant="outline">
            <BoldIcon />
            Bold
          </Toggle>
        ),
        lg: (
          <Toggle variant="outline" size="lg">
            <BoldIcon />
            Bold
          </Toggle>
        ),
      }}
    />
  ),
}
