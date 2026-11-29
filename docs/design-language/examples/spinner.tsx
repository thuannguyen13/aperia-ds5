import { Button, Spinner } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"

const PARTS = [
  <AnatomyPart name="Spinner">
    A turning icon that shows work is running.
  </AnatomyPart>,
  <AnatomyPart name="Label">
    The button's own label, which stays beside the spinner.
  </AnatomyPart>,
]

export const spinnerExamples = {
  Anatomy: (
    <Anatomy
      zoom={2}
      legend={PARTS}
      targets={{ 2: { selector: "[data-slot=button] > span", side: "bottom" } }}
    >
      <Button disabled aria-busy>
        <Spinner data-anatomy="1" data-icon="inline-start" />
        <span>Save Changes</span>
      </Button>
    </Anatomy>
  ),
}
