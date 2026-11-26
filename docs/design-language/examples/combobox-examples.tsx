import { Source } from "@storybook/addon-docs/blocks"
import { Example } from "../blocks"
import { AddFromThePicker, AddInASheet } from "./combobox"
import code from "./combobox.tsx?raw"

// The Combobox page's live examples. The Add rule shows the whole flow: a prospect picker whose Add row opens the
// prospect form in a sheet, then the same field in a sheet of its own. Their code is `combobox.tsx`, written as an app
// writes it, and the page prints it under the examples.

export const comboboxExamples = {
  "End the list with an Add row when people may add a record": (
    <>
      <Example
        className="min-h-48"
        caption="Type a name that is not listed, then pick its Add row. A save closes the sheet and picks the new prospect."
      >
        <AddFromThePicker />
      </Example>
      <Example
        className="min-h-32"
        caption="The same field in an Add Opportunity sheet, where Add Prospect opens a second sheet over the first."
      >
        <AddInASheet />
      </Example>
      <details className="my-4">
        <summary className="cursor-pointer text-sm font-medium">
          Show the code of both examples
        </summary>
        <Source code={code} language="tsx" />
      </details>
    </>
  ),
}
