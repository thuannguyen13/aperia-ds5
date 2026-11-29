import { useEffect } from "react"
import {
  Avatar,
  AvatarFallback,
  Button,
  Toaster,
  toast,
  toastNotification,
} from "aperia-ds5"
import { Example, LiveOptions } from "../blocks"
import { Anatomy, AnatomyPart } from "../anatomy"

const PARTS = [
  <AnatomyPart name="Container">The box that holds one message.</AnatomyPart>,
  <AnatomyPart name="Icon" optional>
    A mark that shows the kind of message. A notification shows its picture
    here.
  </AnatomyPart>,
  <AnatomyPart name="Message">A sentence that says what happened.</AnatomyPart>,
  <AnatomyPart name="Action" optional>
    One button for the next step, such as Try Again or Undo.
  </AnatomyPart>,
  <AnatomyPart name="Close button" optional>
    The × at the right edge. A toast that stays until it is closed has one.
  </AnatomyPart>,
]

// A real toast in a Toaster of its own: the transform makes the stack's fixed position relative to this frame, so the
// drawing shows the component as it renders, and the id keeps it out of the page's other Toaster.
function ToastDrawing() {
  useEffect(() => {
    const id = toast.error("Report export failed.", {
      toasterId: "anatomy",
      action: { label: "Try Again", onClick: () => {} },
    })
    return () => {
      toast.dismiss(id)
    }
  }, [])
  return (
    <div className="pointer-events-none relative mx-auto h-24 w-[420px] max-w-full transform-gpu">
      <Toaster id="anatomy" />
    </div>
  )
}

// The Toast page's live parts: a button in each row that shows its kind in the page's own Toaster, mounted once with
// the first row.

function Show({
  onClick,
  children,
}: {
  onClick: () => void
  children?: React.ReactNode
}) {
  return (
    <Button variant="outline" size="sm" onClick={onClick}>
      Show
      {children}
    </Button>
  )
}

export const sonnerExamples = {
  Interaction: (
    <Example caption="A success toast closes on its own after about 4 seconds. An error toast stays, with its action and a × at the right edge, until it is closed.">
      <Toaster />
      <Show onClick={() => toast.success("Note added.")}> a success</Show>
      <Show
        onClick={() =>
          toast.error("Report export failed.", {
            action: { label: "Try Again", onClick: () => {} },
          })
        }
      >
        {" "}
        an error
      </Show>
    </Example>
  ),
  Anatomy: (
    <Anatomy
      legend={PARTS}
      targets={{
        1: { selector: "[data-sonner-toast]", side: "bottom", align: "start" },
        2: { selector: "[data-sonner-toast] [data-icon]", side: "top" },
        3: { selector: "[data-sonner-toast] [data-content]", side: "bottom" },
        4: { selector: "[data-sonner-toast] [data-button]", side: "top" },
        5: { selector: "[data-sonner-toast] [data-close-button]", side: "top" },
      }}
    >
      <ToastDrawing />
    </Anatomy>
  ),
  Kinds: (
    <LiveOptions
      items={{
        toast: (
          <>
            <Toaster />
            <Show onClick={() => toast("Your session ends in 5 minutes.")} />
          </>
        ),
        "toast.success": (
          <Show onClick={() => toast.success("Case created.")} />
        ),
        "toast.info": (
          <Show onClick={() => toast.info("Card status updated.")} />
        ),
        "toast.warning": (
          <Show
            onClick={() =>
              toast.warning(
                "Too many results to display. Narrow your criteria and search again."
              )
            }
          />
        ),
        "toast.error": (
          <Show
            onClick={() => toast.error("Failed to save changes. Try again.")}
          />
        ),
        toastNotification: (
          <Show
            onClick={() =>
              toastNotification({
                media: (
                  <Avatar>
                    <AvatarFallback>DW</AvatarFallback>
                  </Avatar>
                ),
                message: (
                  <>
                    <span className="font-medium text-foreground">
                      Dana Whitfield
                    </span>{" "}
                    assigned you Harbor Coffee.
                  </>
                ),
              })
            }
          />
        ),
      }}
    />
  ),
}
