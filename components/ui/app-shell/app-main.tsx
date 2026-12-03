"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { TopBar } from "@/components/ui/top-bar/top-bar"
import { InAppMain } from "./in-app-main"

/**
 * The part of the shell beside the sidebar, or under nothing when the shell has no sidebar: the Top Bar, when the app
 * has one, and under it Main Content, the area that holds the panes. Render it inside `SidebarProvider`, after
 * the app's sidebar (a `Sidebar`) when the shell has one. `topBar` takes a `TopBar`. The children are the panes (`AppPane`): one for
 * a page, or several side by side for a split view.
 *
 * It sits on the shell color with 8px around it and 8px between its parts, as the sidebar has, so the panes float on
 * the shell. The top bar and the pane header are the same 48px band as the sidebar's header (`SidebarHeader`), so the logo sits on the
 * line of the top bar's controls, and the sidebar's first entry on the line of the pane header's breadcrumb. Beside the
 * sidebar it gives up its left padding, which the sidebar already has.
 *
 * Below md it shows the phone bar above the pane: a `TopBar` with the sidebar's trigger at its start (when the shell has
 * a sidebar), then `phoneBar`, such as the logo and the icon buttons. Without `phoneBar`, the phone bar is `topBar` (with
 * the trigger) or the trigger alone. The pane runs edge to edge under the bar, with rounded top corners, and only it
 * scrolls.
 */
function AppMain({
  topBar,
  phoneBar,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** A `TopBar`, above the panes. Below md it is the phone bar too, unless `phoneBar` is set. */
  topBar?: React.ReactNode
  /**
   * The phone bar's content below md: `TopBar` parts after the sidebar's trigger, such as a `TopBarContent` with the
   * logo and a `TopBarEnd` with Search, Notifications and the account. Left out, the phone bar is `topBar`, or the
   * trigger alone.
   */
  phoneBar?: React.ReactNode
  /** The panes: one `AppPane` for a page, or several side by side. */
  children: React.ReactNode
}) {
  // Aperia: one bar at a time. With `phoneBar`, `topBar` hides below md and the phone bar shows; without it, `topBar`
  // is the bar at every width (TopBar adds the trigger on a phone), or a bar with the trigger alone stands in.
  const desktopBar =
    phoneBar !== undefined &&
    React.isValidElement<{ className?: string }>(topBar)
      ? React.cloneElement(topBar, {
          className: cn(topBar.props.className, "max-md:hidden"),
        })
      : topBar
  const phone =
    phoneBar !== undefined ? (
      <TopBar data-phone-bar="" className="md:hidden">
        {phoneBar}
      </TopBar>
    ) : topBar ? null : (
      <TopBar data-phone-bar="" className="md:hidden" />
    )
  return (
    <InAppMain value={true}>
      <div
        data-slot="app-main"
        className={cn(
          // Aperia: below md, no padding: a phone screen is small, so the pane runs edge to edge under the phone bar.
          "flex min-h-0 min-w-0 flex-1 flex-col bg-sidebar md:gap-2 md:p-2 md:peer-data-[variant=inset]:pl-0",
          className
        )}
        {...props}
      >
        {phone}
        {desktopBar}
        <main
          data-slot="app-main-content"
          className="flex min-h-0 min-w-0 flex-1 md:gap-2"
        >
          {children}
        </main>
      </div>
    </InAppMain>
  )
}

/**
 * A pane: one rounded panel in Main Content that holds one view and scrolls by itself. What is inside depends on the
 * view, and it shows no header of its own: a page puts `AppPaneContent` in it, with an `AppPaneHeader` above only when
 * the app needs one, such as for a breadcrumb or a side pane's Close.
 */
function AppPane({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="app-pane"
      className={cn(
        // Aperia: a card from md up; on a phone it runs edge to edge under the phone bar, with rounded top corners only.
        "relative flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background max-md:rounded-t-xl md:rounded-xl md:shadow-sm",
        className
      )}
      {...props}
    />
  )
}

export { AppMain, AppPane }
