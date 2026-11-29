import {
  Avatar,
  AvatarFallback,
  Button,
  Toaster,
  toast,
  toastNotification,
} from "aperia-ds5"
import { LiveOptions } from "../blocks"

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
