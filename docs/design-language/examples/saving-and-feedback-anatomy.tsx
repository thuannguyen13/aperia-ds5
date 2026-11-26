import { Anatomy, AnatomyPart } from "../anatomy"

// The Anatomy drawing of the Saving and Feedback page: a toast at the corner of the window, in its own framed story
// (saving-and-feedback-anatomy.stories.tsx) because a toast renders in a portal outside an inline drawing. Each part
// is marked in the order of the legend below. The page is in the shared-rules form (converted-pages.json), so the drawing carries its legend.

const TOAST = "[data-sonner-toast]"

export const savingAndFeedbackAnatomy = (
  <Anatomy
    story="design-language-examples-anatomy-saving-and-feedback--saving-and-feedback"
    title="A toast at the top right of the window"
    legend={[
      <AnatomyPart name="Icon" optional>
        A small picture before the message that shows the kind of toast, such as
        success, warning, or error. A plain toast has none.
      </AnatomyPart>,
      <AnatomyPart name="Message">
        A line of text that states the result, such as "Task completed."
      </AnatomyPart>,
      <AnatomyPart name="Button" optional>
        A button at the end of the toast that runs a step on the change that was
        just made, such as Undo.
      </AnatomyPart>,
      <AnatomyPart name="Close button" optional>
        A round × button on the toast's top corner. A toast that stays until it
        is closed has one.
      </AnatomyPart>,
    ]}
    panel
    width={420}
    height={110}
    targets={{
      1: { selector: `${TOAST} [data-icon]`, side: "bottom" },
      2: { selector: `${TOAST} [data-title]`, side: "bottom" },
      3: { selector: `${TOAST} [data-button]`, side: "bottom" },
      4: { selector: `${TOAST} [data-close-button]`, side: ["top", "left"] },
    }}
  />
)
