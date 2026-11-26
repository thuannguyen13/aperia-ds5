"use client"

import * as React from "react"
import { PanelLeftIcon, SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kbd } from "@/components/ui/kbd/kbd"
import {
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar/sidebar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip/tooltip"
import { renderIcon, type IconProp } from "@/lib/icon"

import { useSearchShortcut } from "./app-main"

// The sidebar's entries with behavior of their own, which an app's sidebar, built from the Sidebar parts, places: the
// toggle that collapses it, Search with its ⌘K shortcut, and Notifications with its unread count.

/**
 * The sidebar's toggle, named for what a click does next. On the rail (`rail`) it is a menu button like its
 * neighbours; `AppHeader` uses the plain trigger below md, where the rail is a sheet.
 */
export function SidebarToggle({
  className,
  rail = false,
}: {
  /** Classes for the button, such as its spacing in the header's row. */
  className?: string
  /** A menu button on the rail, in the sidebar's header; without it, the plain trigger the pane header shows. */
  rail?: boolean
}) {
  const { open, openMobile, isMobile, toggleSidebar } = useSidebar()
  const label = (isMobile ? openMobile : open)
    ? "Close sidebar"
    : "Open sidebar"
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        {rail ? (
          <SidebarMenuButton
            aria-label={label}
            onClick={toggleSidebar}
            className={cn("w-auto", className)}
          >
            <PanelLeftIcon />
          </SidebarMenuButton>
        ) : (
          <SidebarTrigger className={className} aria-label={label} />
        )}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/**
 * The sidebar's Search entry, first in the menu: opens the app's search dialog on a click and on ⌘K (Ctrl K off a
 * Mac). The dialog is the app's own, as it searches the app's records. A shell with a top bar shows Search there
 * instead, as `AppTopBarSearch`: an app has one or the other. It goes in a `SidebarMenuItem`, first in the menu.
 */
export function AppSidebarSearch({
  onOpen,
  label = "Search",
}: {
  /** Opens the app's search dialog, on a click and on ⌘K. */
  onOpen: () => void
  /** The entry's name. */
  label?: string
}) {
  const shortcut = useSearchShortcut(onOpen)
  return (
    <SidebarMenuButton tooltip={label} aria-label={label} onClick={onOpen}>
      <SearchIcon />
      <span>{label}</span>
      <Kbd className="ml-auto bg-transparent text-sidebar-foreground/60 max-md:hidden">
        {shortcut}
      </Kbd>
    </SidebarMenuButton>
  )
}

/**
 * The sidebar's Notifications entry: a menu entry like the pages, with the unread count where an entry's count goes.
 * It forwards its props to the button, so the app's `PopoverTrigger asChild` (or sheet trigger) wraps it directly. It
 * goes in a `SidebarMenuItem`.
 */
export function AppSidebarNotifications({
  unread = 0,
  label = "Notifications",
  icon,
  className,
  ...props
}: React.ComponentProps<typeof SidebarMenuButton> & {
  /** How many notifications are unread; none shows no count. */
  unread?: number
  /** The entry's name. */
  label?: string
  /** The entry's icon, such as `BellIcon`. */
  icon: IconProp
}) {
  const count = unread > 99 ? "99+" : unread
  return (
    <>
      <SidebarMenuButton
        tooltip={label}
        aria-label={unread > 0 ? `${label}, ${unread} unread` : label}
        className={cn(
          "data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground",
          className
        )}
        {...props}
      >
        {renderIcon(icon)}
        <span>{label}</span>
      </SidebarMenuButton>
      {unread > 0 && (
        <SidebarMenuBadge
          aria-hidden
          className="rounded-full bg-destructive text-white peer-hover/menu-button:text-white peer-data-active/menu-button:text-white"
        >
          {count}
        </SidebarMenuBadge>
      )}
      {/* Collapsed to icons, the sidebar hides an entry's count, so the same count sits on the icon's corner, beside
          the button rather than in it, whose edge would clip it. */}
      {unread > 0 && (
        <span
          aria-hidden
          className="pointer-events-none absolute top-0 left-4.5 hidden h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] leading-none font-semibold text-white tabular-nums group-data-[collapsible=icon]:flex"
        >
          {count}
        </span>
      )}
    </>
  )
}
