import { Button } from "aperia-ds5"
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
          {size === "sm" ? "Change to Lost?" : "Delete Project?"}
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
          {size === "sm" ? "Change to Lost" : "Delete Project"}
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
