import { Button } from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { LiveOptions } from "../blocks"

// The Alert Dialog page's live parts: each size drawn as the dialog lays it out.

/**
 * A confirmation as its size lays it out, drawn small. The dialog itself renders in a portal, so this is its parts in a
 * box with the dialog's own width, and its footer reads the size from the group the way the dialog's does.
 */
function Dialog({ size }: { size: "default" | "sm" }) {
  return (
    <div
      data-size={size}
      style={{ zoom: 0.6 }}
      className="group/alert-dialog-content flex w-96 flex-col gap-4 rounded-xl bg-background p-4 text-sm text-foreground shadow-lg ring-[0.5px] ring-border data-[size=sm]:w-80"
    >
      <div className="flex flex-col gap-1.5 text-left">
        <p className="text-base font-medium">
          {size === "sm" ? "Change to Lost?" : "Confirm Delete Project"}
        </p>
        <p className="text-muted-foreground">
          {size === "sm"
            ? "Dana moves from Demo to Lost."
            : "This permanently deletes the project and its files."}
        </p>
      </div>
      <div className="-mx-4 -mb-4 flex gap-2 rounded-b-xl border-t bg-muted/50 p-4 group-data-[size=default]/alert-dialog-content:justify-end group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2">
        <Button variant="outline" tabIndex={-1}>
          Cancel
        </Button>
        <Button
          variant={size === "sm" ? "default" : "destructive"}
          tabIndex={-1}
        >
          {size === "sm" ? "Change to Lost" : "Delete"}
        </Button>
      </div>
    </div>
  )
}

export const alertDialogExamples = {
  Sizes: (
    <LiveOptions
      items={{
        default: <Dialog size="default" />,
        sm: <Dialog size="sm" />,
      }}
    />
  ),
}

// The Anatomy drawing: a delete confirmation open and alone, in its own framed story (confirmations-and-delete-anatomy
// .stories.tsx) because the dialog renders outside an inline drawing. The drawing shows the panel alone, so the dim is
// not a part of it.
const PARTS = [
  <AnatomyPart name="Panel">
    The box in the middle of the screen that holds the other parts.
  </AnatomyPart>,
  <AnatomyPart name="Title">
    The title that names the change, such as Confirm Delete Prospect
  </AnatomyPart>,
  <AnatomyPart name="Consequence">
    One line under the title that says what the change will do.
  </AnatomyPart>,
  <AnatomyPart name="Cancel">
    The button that closes the dialog and changes nothing.
  </AnatomyPart>,
  <AnatomyPart name="Action">
    The button that makes the change. Its label names the change, such as Delete
    Prospect.
  </AnatomyPart>,
]

const DIALOG = "[data-slot=alert-dialog-content]"

export const alertDialogAnatomy = (
  <Anatomy
    legend={PARTS}
    story="design-language-examples-anatomy-confirmations-and-delete--confirmation"
    title="A delete confirmation, open"
    panel
    raised
    width={640}
    // The dialog's height and the 24px a dialog keeps above and below it.
    height={216}
    targets={{
      1: { selector: DIALOG, side: "left" },
      2: { selector: "[data-slot=alert-dialog-title]", side: "right" },
      3: { selector: "[data-slot=alert-dialog-description]", side: "right" },
      4: { selector: "[data-slot=alert-dialog-cancel]", side: "bottom" },
      5: { selector: "[data-slot=alert-dialog-action]", side: "bottom" },
    }}
  />
)
