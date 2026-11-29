import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/lib/utils"
import { DoDont } from "../blocks"

// The live pair of the App Shell rule "In a view with several panes, show details in a pane": a wireframe of a shell
// with a sidebar and two panes, drawn from tokens with no components and with generic labels, so it shows where
// things sit and says nothing about what an app puts in them. In the Don't, a sheet opens from the window's right edge
// over the second pane, and the dim covers the whole window, sidebar included. The dim is drawn stronger than the real
// one so it shows in a wireframe.

const outline = "ring-[1.5px] ring-foreground/25"

/** An empty outlined box, where content goes. */
function Box({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn("block h-5 shrink-0 rounded-md", outline, className)}
      {...props}
    />
  )
}

/** A line of generic text. */
function Label({ children = "Label" }: { children?: ReactNode }) {
  return <span className="text-xs text-muted-foreground">{children}</span>
}

/** A pane: a rounded panel on the page background, with a title and a stack of outlined boxes. */
function Pane({
  selected,
  className,
  children,
}: {
  selected?: number
  className?: string
  children?: ReactNode
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-2 rounded-lg bg-background p-3 shadow-sm",
        className
      )}
    >
      {children ?? (
        <>
          <Label />
          {[0, 1, 2, 3].map((row) => (
            <Box
              key={row}
              className={cn(selected === row && "bg-muted ring-foreground/50")}
            />
          ))}
        </>
      )}
    </div>
  )
}

/** The window: a sidebar and two panes on the shell color, with the dim and the sheet when `sheet` is set. */
function Window({ sheet, details }: { sheet?: boolean; details?: boolean }) {
  return (
    <div
      className={cn(
        "relative flex h-56 w-full max-w-xl gap-1.5 overflow-hidden rounded-xl bg-sidebar p-1.5"
      )}
    >
      <div className="flex w-16 shrink-0 flex-col gap-3 p-1.5 text-sidebar-foreground">
        {[0, 1, 2].map((entry) => (
          <span key={entry} className="text-xs">
            Label
          </span>
        ))}
      </div>
      <Pane selected={0} />
      {details ? (
        <Pane>
          <Label />
          <Box className="h-8" />
          <Box />
          <Box />
        </Pane>
      ) : (
        <Pane />
      )}
      {sheet && (
        <>
          <div className="absolute inset-0 bg-foreground/35" />
          <div className="absolute inset-y-3 right-3 flex w-[27%] flex-col gap-2 rounded-lg bg-background p-3 shadow-lg ring-[1.5px] ring-foreground/40">
            <Label />
            <Box className="h-8" />
            <Box />
            <Box />
          </div>
        </>
      )}
    </div>
  )
}

export const appShellSplitExamples = {
  "In a view with several panes, show details in a pane": (
    <DoDont
      stack
      good={<Window details />}
      bad={<Window sheet />}
      goodNote="The details sit in the second pane, beside the list."
      badNote="A sheet covers the second pane, and the dim covers the whole window."
    />
  ),
}
