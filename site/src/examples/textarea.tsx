import { Textarea } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { StateTable, forceState } from "../states"

const PARTS = [
  <AnatomyPart name="Container">
    The box with its border and fill that users type in.
  </AnatomyPart>,
  <AnatomyPart name="Text">
    What users typed, or the placeholder while the box is empty.
  </AnatomyPart>,
]

export const textareaExamples = {
  Anatomy: (
    <Anatomy zoom={1.6} legend={PARTS}>
      <div className="relative w-64">
        <Textarea
          data-anatomy="1"
          data-anatomy-side="bottom"
          aria-label="Note"
          rows={3}
        />
        <span
          data-anatomy="2"
          data-anatomy-side="top"
          className="pointer-events-none absolute top-2 left-2.5 text-sm"
        >
          Called back on Monday.
        </span>
      </div>
    </Anatomy>
  ),
  // The live states sit under Behavior's states table.
  "States and feedback": (
    <StateTable
      states={["Empty", "Focused", "Filled", "Invalid", "Disabled"]}
      rows={[
        {
          cells: [
            <Textarea aria-label="Note" placeholder="Note" className="w-28" />,
            <Textarea
              aria-label="Note"
              placeholder="Note"
              className="w-28"
              {...forceState("focus")}
            />,
            <Textarea
              aria-label="Note"
              defaultValue="Called back"
              className="w-28"
            />,
            <Textarea
              aria-label="Note"
              defaultValue="Called"
              aria-invalid
              className="w-28"
            />,
            <Textarea
              aria-label="Note"
              defaultValue="Called back"
              disabled
              className="w-28"
            />,
          ],
        },
      ]}
      caption="Focus is drawn by the textarea's own state styles."
    />
  ),
}
