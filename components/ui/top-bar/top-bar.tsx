import * as React from "react"
import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useSearchShortcut } from "@/hooks/use-search-shortcut"
import { Button } from "@/components/ui/button/button"
import { Kbd } from "@/components/ui/kbd/kbd"
import {
  SidebarTrigger,
  useOptionalSidebar,
} from "@/components/ui/sidebar/sidebar"
import { InAppMain } from "@/components/ui/app-shell/in-app-main"

/**
 * The top bar: a bar across the top of the shell, in the shell color, above Main Content. It has three parts, laid out
 * left to right, with the jobs the sidebar's header, content and footer have top to bottom: `TopBarStart` (the logo and
 * product name), `TopBarContent` (the pages, or Search) and `TopBarEnd` (Notifications and the account). Without a
 * sidebar it holds the app's navigation. Beside a sidebar it holds controls that apply to every page, such as Search.
 * Pass it to `AppMain`'s `topBar`.
 *
 * The bar is the shell's 48px band, 4px above and below a 40px row, the band of the sidebar's header and the pane
 * header. It has no padding at its sides, so its content starts and ends on the pane's edges. Below md, where `AppMain`
 * has no padding, it takes 8px at each side so nothing touches the screen's edge.
 *
 * It sets no text color, because a control keeps the text color around it and would turn white on its own white fill.
 * Text and icons placed straight on the bar take `text-sidebar-foreground`.
 *
 * `end` is a shorthand for a `TopBarEnd`: with it, the children are the bar's content.
 */
function TopBar({
  end,
  className,
  children,
  ...props
}: React.ComponentProps<"header"> & {
  /** What sits at the right end of the bar, as a `TopBarEnd`. */
  end?: React.ReactNode
}) {
  // Aperia: in the shell, below md the bar is the phone bar, with the sidebar's trigger at its start when the shell has
  // a sidebar. From md up the trigger stays in the sidebar's header.
  const inShell = React.use(InAppMain)
  const sidebar = useOptionalSidebar()
  const trigger = inShell && sidebar?.hasSidebar && (
    <TopBarStart className="md:hidden">
      <SidebarTrigger className="text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" />
    </TopBarStart>
  )
  return (
    <header
      data-slot="top-bar"
      className={cn(
        // Aperia: from md, 48 at every input, 4 around a 40 row, the band of the sidebar's header and the pane header.
        // Below md it is the phone bar, 56 with 8 around the 40 row: a phone has no pane header beside it to line up
        // with, and 4 left the row pressed against the screen's top. The phone sidebar's header takes the same band.
        // Aperia: below md, 4 at its start and 8 at its end: the 40 trigger's 16 icon then starts 16 from the screen's
        // edge, on the line of the back link and the page's content.
        "flex min-h-12 shrink-0 items-center gap-2 py-1 max-md:min-h-14 max-md:py-2 max-md:pr-2 max-md:pl-1",
        className
      )}
      {...props}
    >
      {trigger}
      {end === undefined ? (
        children
      ) : (
        <>
          <TopBarContent>{children}</TopBarContent>
          <TopBarEnd>{end}</TopBarEnd>
        </>
      )}
    </header>
  )
}

/** The start of the bar: the app's logo and product name, in a shell without a sidebar. */
function TopBarStart({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="top-bar-start"
      className={cn("flex shrink-0 items-center gap-2", className)}
      {...props}
    />
  )
}

/** The middle of the bar, which takes the room the start and end leave: the app's pages, Search, or both. */
function TopBarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="top-bar-content"
      className={cn("flex min-w-0 flex-1 items-center gap-2", className)}
      {...props}
    />
  )
}

/** The end of the bar: Notifications and the app's account (the picture alone), ending on the pane's right edge. */
function TopBarEnd({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="top-bar-end"
      className={cn("ml-auto flex shrink-0 items-center gap-2", className)}
      {...props}
    />
  )
}

/**
 * Search in the top bar: a button that looks like a search field and opens the app's search dialog on a click and on
 * ⌘K (Ctrl K off a Mac). It is not a field: the typing happens in the dialog, which is the app's own. Use it in place
 * of `SidebarSearch`, never beside it.
 */
function TopBarSearch({
  onOpen,
  label = "Search",
  className,
}: {
  /** Opens the app's search dialog. It runs on a click and on ⌘K. */
  onOpen: () => void
  /** The button's text. */
  label?: string
  /** Merged into the button's own classes. */
  className?: string
}) {
  const shortcut = useSearchShortcut(onOpen)
  return (
    <Button
      variant="outline"
      onClick={onOpen}
      // eslint-disable-next-line aperia/no-size-override -- the shell's 40 touch size (decided 2026-11-30), which Button has no size for
      className={cn(
        // Aperia: 32 with a mouse, centered in the bar's 40 row like the header's trigger; a 40 touch target on touch.
        "w-full max-w-72 justify-start font-normal text-muted-foreground pointer-coarse:h-10",
        className
      )}
    >
      <SearchIcon data-icon="inline-start" />
      {label}
      <Kbd className="ml-auto max-md:hidden">{shortcut}</Kbd>
    </Button>
  )
}

export { TopBar, TopBarStart, TopBarContent, TopBarEnd, TopBarSearch }
