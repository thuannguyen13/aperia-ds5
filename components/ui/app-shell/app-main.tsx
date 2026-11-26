import * as React from "react"

import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button/button"
import { Kbd } from "@/components/ui/kbd/kbd"

/**
 * Opens the app's search on ⌘K (Ctrl K off a Mac), from anywhere on the page, and returns the hint a search trigger
 * shows for that shortcut.
 */
export function useSearchShortcut(onOpen: () => void) {
  const [mac, setMac] = React.useState(true)
  const open = React.useRef(onOpen)
  open.current = onOpen
  React.useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform))
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        open.current()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])
  return mac ? "⌘K" : "Ctrl K"
}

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
  topBar?: React.ReactNode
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

/**
 * Search in the top bar: a button that looks like a search field and opens the app's search dialog on a click and on
 * ⌘K (Ctrl K off a Mac). It is not a field: the typing happens in the dialog, which is the app's own. Use it in place
 * of `AppSidebarSearch`, never beside it.
 */
function AppTopBarSearch({
  onOpen,
  label = "Search",
  className,
}: {
  onOpen: () => void
  label?: string
  className?: string
}) {
  const shortcut = useSearchShortcut(onOpen)
  return (
    <Button
      variant="outline"
      onClick={onOpen}
      className={cn(
        "w-full max-w-72 justify-start font-normal text-muted-foreground",
        className
      )}
    >
      <SearchIcon data-icon="inline-start" />
      {label}
      <Kbd className="ml-auto max-md:hidden">{shortcut}</Kbd>
    </Button>
  )
}

export { AppMain, AppTopBarSearch, AppPane }
