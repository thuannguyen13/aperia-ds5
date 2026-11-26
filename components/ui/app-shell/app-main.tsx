import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * The part of the shell beside the sidebar, or under nothing when the shell has no sidebar: the Top Bar, when the app
 * has one, and under it Main Content, the area that holds the panes. Render it inside `SidebarProvider`, after
 * the app's sidebar (a `Sidebar`) when the shell has one. `topBar` takes a `TopBar`. The children are the panes (`AppPane`): one for
 * a page, or several side by side for a split view.
 *
 * It sits on the shell color with 8px around it and 8px between its parts, as the sidebar has, so the panes float on
 * the shell. The top bar and the pane header are the same 40px band as the sidebar's header (`SidebarHeader`), so the logo sits on the
 * line of the top bar's controls, and the sidebar's first entry on the line of the pane header's breadcrumb. Beside the
 * sidebar it gives up its left padding, which the sidebar already has. Below md the panes fill the screen edge to edge.
 */
function AppMain({
  topBar,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** A `TopBar`, above the panes. */
  topBar?: React.ReactNode
  /** The panes: one `AppPane` for a page, or several side by side. */
  children: React.ReactNode
}) {
  return (
    <div
      data-slot="app-main"
      className={cn(
        "flex min-h-0 min-w-0 flex-1 flex-col bg-sidebar md:gap-2 md:p-2 md:peer-data-[variant=inset]:pl-0",
        className
      )}
      {...props}
    >
      {topBar}
      <main
        data-slot="app-main-content"
        className="flex min-h-0 min-w-0 flex-1 md:gap-2"
      >
        {children}
      </main>
    </div>
  )
}

/**
 * A pane: one rounded panel in Main Content that holds one view and scrolls by itself. What is inside depends on the
 * view. A page puts `AppHeader` (the pane header, with the breadcrumb) around `AppContent`.
 */
function AppPane({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="app-pane"
      className={cn(
        "relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background md:rounded-xl md:shadow-sm",
        className
      )}
      {...props}
    />
  )
}

export { AppMain, AppPane }
