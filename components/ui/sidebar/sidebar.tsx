"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { useIsMobile } from "@/hooks/use-mobile"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { OwnBodyContext } from "@/components/ui/sheet/own-body"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { PanelLeftIcon } from "lucide-react"

const SIDEBAR_COOKIE_NAME = "sidebar_state"
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = "16rem"
const SIDEBAR_WIDTH_MOBILE = "18rem"
const SIDEBAR_WIDTH_ICON = "3rem"
const SIDEBAR_KEYBOARD_SHORTCUT = "b"

type SidebarContextProps = {
  state: "expanded" | "collapsed"
  open: boolean
  setOpen: (open: boolean) => void
  openMobile: boolean
  setOpenMobile: (open: boolean) => void
  isMobile: boolean
  toggleSidebar: () => void
  /** Aperia: whether a `Sidebar` is mounted, so the phone bar shows its trigger only in a shell that has one. */
  hasSidebar: boolean
  /** Aperia: called by `Sidebar` as it mounts; the function it returns unregisters it. */
  registerSidebar: () => () => void
}

const SidebarContext = React.createContext<SidebarContextProps | null>(null)

/** The sidebar's state, or null outside a `SidebarProvider`, for a shell part that also renders without a sidebar. */
function useOptionalSidebar() {
  return React.useContext(SidebarContext)
}

function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

function SidebarProvider({
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Whether the sidebar starts open, for a sidebar that keeps its own state. */
  defaultOpen?: boolean
  /** Whether the sidebar is open, for an app that opens and closes it itself. */
  open?: boolean
  /** Called when the sidebar opens or collapses. */
  onOpenChange?: (open: boolean) => void
}) {
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = React.useState(false)

  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(defaultOpen)
  const open = openProp ?? _open
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value
      if (setOpenProp) {
        setOpenProp(openState)
      } else {
        _setOpen(openState)
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    },
    [setOpenProp, open]
  )

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
  }, [isMobile, setOpen, setOpenMobile])

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleSidebar])

  // Aperia: how many `Sidebar`s are mounted, so the shell knows whether it has one.
  const [sidebars, setSidebars] = React.useState(0)
  const registerSidebar = React.useCallback(() => {
    setSidebars((count) => count + 1)
    return () => setSidebars((count) => count - 1)
  }, [])
  const hasSidebar = sidebars > 0

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed"

  const contextValue = React.useMemo<SidebarContextProps>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
      hasSidebar,
      registerSidebar,
    }),
    [
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
      hasSidebar,
      registerSidebar,
    ]
  )

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        data-slot="sidebar-wrapper"
        style={
          {
            "--sidebar-width": SIDEBAR_WIDTH,
            "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
            ...style,
          } as React.CSSProperties
        }
        className={cn(
          "group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </SidebarContext.Provider>
  )
}

/**
 * Aperia: in the `inset` variant the sidebar's parts carry the Aperia look, so an app builds its sidebar from them
 * (`variant="inset" collapsible="icon"`) and it matches every other Aperia app's.
 */
function Sidebar({
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  dir,
  ...props
}: React.ComponentProps<"div"> & {
  /** The screen edge it sits on. */
  side?: "left" | "right"
  /** Its frame; "inset" is the Aperia sidebar, set in a frame beside the pane. */
  variant?: "sidebar" | "floating" | "inset"
  /** How it collapses; "icon" leaves a rail of icons. */
  collapsible?: "offcanvas" | "icon" | "none"
}) {
  const { isMobile, state, openMobile, setOpenMobile, registerSidebar } =
    useSidebar()
  // Aperia: the shell's phone bar shows its trigger only while a sidebar is mounted.
  React.useEffect(() => registerSidebar(), [registerSidebar])

  if (collapsible === "none") {
    return (
      <div
        data-slot="sidebar"
        className={cn(
          "flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }

  if (isMobile) {
    return (
      <Sheet open={openMobile} onOpenChange={setOpenMobile} {...props}>
        {/* Aperia: the sidebar lays out its own full-height column, so the sheet adds no body around it, and it keeps its
            own width flush against the screen's edge instead of floating or filling a phone. */}
        <OwnBodyContext value="flush">
          <SheetContent
            dir={dir}
            data-sidebar="sidebar"
            data-slot="sidebar"
            data-mobile="true"
            // Aperia: the sheet's own `data-[side]:w-3/4` (FLUSH in sheet.tsx) outranks a plain width, which made the
            // phone sidebar 3/4 of the screen (292.5 at 390); the side variants hold it to 288.
            className="w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground data-[side=left]:w-(--sidebar-width) data-[side=right]:w-(--sidebar-width) [&>button]:hidden"
            style={
              {
                "--sidebar-width": SIDEBAR_WIDTH_MOBILE,
              } as React.CSSProperties
            }
            side={side}
          >
            <SheetHeader className="sr-only">
              <SheetTitle>Sidebar</SheetTitle>
              <SheetDescription>Displays the mobile sidebar.</SheetDescription>
            </SheetHeader>
            <div className="flex h-full w-full flex-col">{children}</div>
          </SheetContent>
        </OwnBodyContext>
      </Sheet>
    )
  }

  return (
    <div
      className="group peer hidden text-sidebar-foreground md:block"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      data-slot="sidebar"
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        data-slot="sidebar-gap"
        className={cn(
          "relative w-(--sidebar-width) bg-transparent transition-[width] duration-(--rail-duration) ease-(--rail-ease)",
          "group-data-[collapsible=offcanvas]:w-0",
          "group-data-[side=right]:rotate-180",
          variant === "floating" || variant === "inset"
            ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
            : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)"
        )}
      />
      <div
        data-slot="sidebar-container"
        data-side={side}
        className={cn(
          "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-(--rail-duration) ease-(--rail-ease) data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] md:flex",
          // Adjust the padding for floating and inset variants. The inset rail is the icon width plus the 8px at each
          // side and no more (Aperia): the 2px that floating adds for its ring would push the rail past the pane.
          variant === "floating"
            ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
            : variant === "inset"
              ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
              : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l",
          className
        )}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          data-slot="sidebar-inner"
          // Aperia: `--sidebar-gutter` is the side padding of the header, the groups and the footer: 0 in the open
          // inset sidebar, whose 8px frame already insets them, so entries run its width; 8px (the fallback) on the
          // rail, on a phone and in the other variants. A variable keeps those parts' own classes plain, so an app's
          // `className` still overrides them.
          className="flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-sidebar-border group-data-[variant=inset]:group-data-[state=expanded]:[--sidebar-gutter:0px]"
        >
          {children}
        </div>
      </div>
    </div>
  )
}

// Aperia: on a touch screen (`pointer: coarse`), the shell's controls are touch targets of 40, with 4 between entries
// (`SidebarMenu`); a mouse or trackpad keeps 32. The bands are 48, 4 around a 40 row, at every input. A tap focuses a button, and Radix opens a tooltip on focus, so the
// shell's tooltips stay hidden on touch, where the button's own name (`aria-label`) is what a screen reader reads.
const SHELL_TIP = "pointer-coarse:hidden"

function SidebarTrigger({
  className,
  onClick,
  variant = "ghost",
  // Aperia: 32px (`icon`, 40 on a touch screen), centered in the header's 40 row, where shadcn's is 28 (`icon-sm`).
  size = "icon",
  ...props
}: React.ComponentProps<typeof Button>) {
  const { open, openMobile, isMobile, toggleSidebar } = useSidebar()
  // Aperia: named for what a click does next, on a phone by the sheet's state, with the name in a tooltip too.
  const label = (isMobile ? openMobile : open)
    ? "Close Sidebar"
    : "Open Sidebar"
  // Aperia: in the sidebar's header it is an entry like its neighbours, which rides the rail's edge as the rail
  // narrows; anywhere else, such as the pane header, it is a ghost icon button.
  const inHeader = React.use(InSidebarHeader)
  const toggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    toggleSidebar()
  }

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          {inHeader ? (
            <SidebarMenuButton
              data-sidebar="trigger"
              data-slot="sidebar-trigger"
              aria-label={label}
              className={cn(
                // Aperia: 8 in from the panel's right edge, as far as the logo's mark sits from its left (the entry's 8 of
                // padding), so the header row is balanced. The rail centers the trigger, so it takes no margin there.
                "mr-2 w-auto shrink-0 group-data-[collapsible=icon]:mr-0 pointer-coarse:w-10 pointer-coarse:justify-center",
                className
              )}
              onClick={toggle}
              {...props}
            >
              <PanelLeftIcon />
            </SidebarMenuButton>
          ) : (
            <Button
              data-sidebar="trigger"
              data-slot="sidebar-trigger"
              variant={variant}
              size={size}
              aria-label={label}
              // Aperia: a 40 touch target on a touch screen.
              // eslint-disable-next-line aperia/no-size-override -- the shell's 40 touch size (decided 2026-11-30), which Button has no size for
              className={cn("pointer-coarse:size-10", className)}
              onClick={toggle}
              {...props}
            >
              <PanelLeftIcon />
            </Button>
          )}
        </TooltipTrigger>
        <TooltipContent className={SHELL_TIP}>{label}</TooltipContent>
      </Tooltip>
    </>
  )
}

function SidebarRail({ className, ...props }: React.ComponentProps<"button">) {
  const { toggleSidebar } = useSidebar()

  return (
    // eslint-disable-next-line aperia/no-hand-built-control -- shadcn's own rail: an invisible edge to drag or click, not a button users see
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      className={cn(
        "absolute inset-y-0 z-20 hidden w-4 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:start-1/2 after:w-[2px] hover:after:bg-sidebar-border sm:flex ltr:-translate-x-1/2 rtl:-translate-x-1/2",
        "in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize",
        "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
        "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-sidebar",
        "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2",
        "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2",
        className
      )}
      {...props}
    />
  )
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      data-slot="sidebar-inset"
      className={cn(
        "relative flex w-full flex-1 flex-col bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm",
        className
      )}
      {...props}
    />
  )
}

function SidebarInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      // eslint-disable-next-line aperia/no-size-override -- shadcn's own SidebarInput markup, kept so a refresh diffs cleanly
      className={cn("h-8 w-full bg-background shadow-none", className)}
      {...props}
    />
  )
}

/**
 * Aperia: the header is the shell's 48px band, 4px above and below a 40px row (the logo's row, so a larger logo fits),
 * the band of the top bar and the pane header, so its row lines up with them in every setup. On a phone it is the phone
 * bar's 56px band, 8px around the row, so the open panel's logo sits on the bar's line. In the open inset sidebar its content runs the sidebar's width
 * like the entries, so a button at its end ends 8px in, on the line where every entry's end sits. On the rail, on a
 * phone and in the other variants, which have no 8px frame around them, it keeps 8px at each side.
 */
// Aperia: whether a part renders inside a `SidebarHeader`, so `SidebarTrigger` there takes an entry's look.
const InSidebarHeader = React.createContext(false)

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <InSidebarHeader value={true}>
      <div
        data-slot="sidebar-header"
        data-sidebar="header"
        className={cn(
          // Aperia: the shell's band, 48 at every input, 4 around a 40 row; on a phone the phone bar's 56, 8 around it.
          "flex min-h-12 flex-col justify-center gap-2 px-[var(--sidebar-gutter,0.5rem)] py-1 max-md:min-h-14 max-md:py-2 transition-[padding] duration-(--rail-duration) ease-(--rail-ease)",
          className
        )}
        {...props}
      />
    </InSidebarHeader>
  )
}

/**
 * Aperia: in the open inset sidebar the footer runs the sidebar's width and reaches its foot, so a button in it lines up
 * with the entries on both sides and its fill ends on the pane's bottom edge. Elsewhere it keeps 8px around it.
 */
function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      className={cn(
        "flex flex-col gap-2 px-[var(--sidebar-gutter,0.5rem)] pt-2 pb-[var(--sidebar-gutter,0.5rem)] transition-[padding] duration-(--rail-duration) ease-(--rail-ease)",
        className
      )}
      {...props}
    />
  )
}

function SidebarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      // Separator sets its width under `data-horizontal:`, which a plain `w-auto` cannot override: the line then ran
      // its full width from the left inset and crossed the sidebar's right padding.
      className={cn("mx-2 bg-sidebar-border data-horizontal:w-auto", className)}
      {...props}
    />
  )
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      // Aperia: 4px here and the group's 8px put the first entry 12px under the header, so under a top bar it sits on
      // the line of the pane header's breadcrumb: half the 40px band less the 8px gap above the pane.
      className={cn(
        "no-scrollbar flex min-h-0 flex-1 flex-col gap-0 overflow-auto pt-1 group-data-[collapsible=icon]:overflow-hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      // Aperia: in the open inset sidebar, entries run the sidebar's width, so the current page's fill ends 8px from
      // the pane. On the rail, on a phone and in the other variants they keep 8px at each side.
      className={cn(
        "relative flex w-full min-w-0 flex-col px-[var(--sidebar-gutter,0.5rem)] py-2 transition-[padding] duration-(--rail-duration) ease-(--rail-ease)",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupLabel({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="sidebar-group-label"
      data-sidebar="group-label"
      className={cn(
        "flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 ring-sidebar-ring outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupAction({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="sidebar-group-action"
      data-sidebar="group-action"
      className={cn(
        "absolute top-3.5 right-[calc(var(--sidebar-gutter,0.5rem)+0.5rem)] flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
        className
      )}
      {...props}
    />
  )
}

function SidebarGroupContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      className={cn("w-full text-sm", className)}
      {...props}
    />
  )
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      // Aperia: entries touch with a mouse; on a touch screen 4 sits between the 40 entries, a 44 step, so a tap in the
      // gap presses nothing.
      className={cn(
        "flex w-full min-w-0 flex-col gap-0 pointer-coarse:gap-1",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuItem({
  className,
  children,
  ...props
}: React.ComponentProps<"li">) {
  // Aperia: an item that holds a `SidebarTrigger` (the header's row with the logo) lays the two out in a row, and
  // collapsed to the rail the trigger sits alone over the icons. Found by CSS (`:has`), so the server sends the row
  // laid out and the trigger may sit inside any element of the app's.
  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      className={cn(
        "group/menu-item relative",
        "has-[>[data-slot=sidebar-trigger]]:flex has-[>[data-slot=sidebar-trigger]]:items-center has-[>[data-slot=sidebar-trigger]]:gap-1 group-data-[collapsible=icon]:has-[>[data-slot=sidebar-trigger]]:gap-0",
        className
      )}
      {...props}
    >
      {children}
    </li>
  )
}

// Aperia: the current page inverts to the sidebar's primary colors. Both active states sit on data-active so they
// outrank the hover rule at the same specificity.
const sidebarMenuButtonVariants = cva(
  "peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm ring-sidebar-ring outline-hidden transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-open:hover:bg-sidebar-accent data-open:hover:text-sidebar-accent-foreground data-active:bg-sidebar-primary data-active:font-medium data-active:text-sidebar-primary-foreground data-active:hover:bg-sidebar-primary data-active:hover:text-sidebar-primary-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        // Aperia: no fill, like the other entries, so its label keeps the sidebar's text color in both modes (on
        // shadcn's background fill it was white on white in Light); the edge alone sets it apart.
        outline:
          "shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]",
      },
      size: {
        // Aperia: 40 on a touch screen, a touch target with 4 to the next (`SidebarMenu`'s gap); the collapsed rail keeps its 32
        // (`size-8!`).
        default: "h-8 text-sm pointer-coarse:h-10",
        sm: "h-7 text-xs",
        // Aperia: a picture with two lines: 52 with a text detail, as Figma's Big Icon hugs, and never under 48.
        // Aperia: on the collapsed rail it is the rail's 32 square like the entries (no `min-h-12`), with its picture
        // centered on it alone (its text and chevron leave the layout but stay the button's name for a screen reader);
        // a picture larger than 32, such as a 40 avatar, overflows it evenly rather than being cut.
        lg: "h-auto min-h-12 text-sm group-data-[collapsible=icon]:min-h-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:overflow-visible group-data-[collapsible=icon]:p-0! group-data-[collapsible=icon]:[&>:not(:first-child)]:sr-only",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function SidebarMenuButton({
  asChild = false,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: React.ComponentProps<"button"> & {
  /** Renders its child, such as the app's link, with the entry's look. */
  asChild?: boolean
  /** Marks the entry of the current page. */
  isActive?: boolean
  /** The entry's name on the collapsed rail. */
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
} & VariantProps<typeof sidebarMenuButtonVariants> & {
    /** The entry's look; "outline" adds a border. */
    variant?: VariantProps<typeof sidebarMenuButtonVariants>["variant"]
    /** The entry's height; "lg" fits a picture with two lines, such as the account. */
    size?: VariantProps<typeof sidebarMenuButtonVariants>["size"]
  }) {
  const Comp = asChild ? Slot.Root : "button"
  const { isMobile, state } = useSidebar()
  const inHeader = React.use(InSidebarHeader)

  const button = (
    <Comp
      data-slot="sidebar-menu-button"
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        sidebarMenuButtonVariants({ variant, size }),
        // Aperia: beside a `SidebarTrigger`, the entry (the logo and name) takes the space the trigger leaves, with 4px
        // after its logo; as the rail narrows its name is cut and fades, and collapsed it hides behind the trigger.
        // Found by CSS, not by reading the item's children, so the entry works at any depth (docs/guidelines/components.md).
        "[[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:min-w-0 [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:flex-1 [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:gap-1 [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:transition-[height,padding,opacity,visibility] [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:group-data-[collapsible=icon]:invisible [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:group-data-[collapsible=icon]:p-0! [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:group-data-[collapsible=icon]:opacity-0",
        // Aperia: the logo has no fill on hover, on press or as the current page, since some brands want nothing behind
        // their mark; it stays a link with a pointer, and keyboard focus keeps the ring.
        "[[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:cursor-pointer [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:hover:bg-transparent [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:hover:text-sidebar-foreground [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:active:bg-transparent [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:active:text-sidebar-foreground [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:data-open:hover:bg-transparent [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:data-open:hover:text-sidebar-foreground [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:data-active:bg-transparent [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:data-active:text-sidebar-foreground [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:data-active:hover:bg-transparent [[data-slot=sidebar-menu-item]:has(>[data-slot=sidebar-trigger])>&:not([data-slot=sidebar-trigger])]:data-active:hover:text-sidebar-foreground",
        // Aperia: in the header, the logo's entry is the 40 row at every input, so a larger logo fits; the trigger
        // beside it keeps its own 32 (40 on touch), and the rail keeps 32 (`size-8!`).
        inHeader &&
          size === "default" &&
          (props as { "data-sidebar"?: string })["data-sidebar"] !==
            "trigger" &&
          "h-10",
        className
      )}
      {...props}
    />
  )

  if (!tooltip) {
    return button
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    }
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent
        side="right"
        align="center"
        hidden={state !== "collapsed" || isMobile}
        {...tooltip}
        className={cn(SHELL_TIP, tooltip.className)}
      />
    </Tooltip>
  )
}

function SidebarMenuAction({
  className,
  asChild = false,
  showOnHover = false,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  showOnHover?: boolean
}) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="sidebar-menu-action"
      data-sidebar="menu-action"
      className={cn(
        // Aperia: centered on its entry at every height, as the badge is.
        "absolute top-1/2 right-2 flex aspect-square w-5 -translate-y-1/2 items-center justify-center rounded-md p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-primary-foreground peer-hover/menu-button:peer-data-[active=true]/menu-button:text-sidebar-primary-foreground after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
        showOnHover &&
          "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 aria-expanded:opacity-100 md:opacity-0",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuBadge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      className={cn(
        // Aperia: centered on its entry at every height (32, 40 on a touch screen, 48 or more for lg), where shadcn sets
        // a top for each size.
        "pointer-events-none absolute top-1/2 right-2 flex h-5 min-w-5 -translate-y-1/2 items-center justify-center rounded-md px-1 text-xs font-medium text-sidebar-foreground tabular-nums select-none group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-primary-foreground peer-hover/menu-button:peer-data-[active=true]/menu-button:text-sidebar-primary-foreground",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSkeleton({
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  /** Adds a square for the entry's icon. */
  showIcon?: boolean
}) {
  // Random width between 50 to 90%.
  const [width] = React.useState(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`
  })

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
      {...props}
    >
      {showIcon && (
        <Skeleton
          className="size-4 rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      )}
      <Skeleton
        className="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      className={cn(
        "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5 group-data-[collapsible=icon]:hidden",
        className
      )}
      {...props}
    />
  )
}

function SidebarMenuSubItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      className={cn("group/menu-sub-item relative", className)}
      {...props}
    />
  )
}

function SidebarMenuSubButton({
  asChild = false,
  size = "md",
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  /** Renders its child, such as the app's link, with the subentry's look. */
  asChild?: boolean
  /** The subentry's text size. */
  size?: "sm" | "md"
  /** Marks the subentry of the current page. */
  isActive?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <Comp
      data-slot="sidebar-menu-sub-button"
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      // Aperia: the current subpage inverts like the current page.
      className={cn(
        "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground ring-sidebar-ring outline-hidden group-data-[collapsible=icon]:hidden hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[size=md]:text-sm data-[size=sm]:text-xs data-active:bg-sidebar-primary data-active:text-sidebar-primary-foreground data-active:hover:bg-sidebar-primary data-active:hover:text-sidebar-primary-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
  useOptionalSidebar,
}
