"use client"

import * as React from "react"
import { SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { useSearchShortcut } from "@/hooks/use-search-shortcut"
import { renderIcon, type IconProp } from "@/lib/icon"
import { Kbd } from "@/components/ui/kbd/kbd"
import {
  SidebarMenuBadge,
  SidebarMenuButton,
} from "@/components/ui/sidebar/sidebar"

// Aperia: the sidebar's entries with behavior of their own, which an app's sidebar places in a `SidebarMenuItem`:
// Search with its ⌘K shortcut, and Notifications with its unread count. They live beside sidebar.tsx, which stays
// close to shadcn's file.

/**
 * The sidebar's Search entry, first in the menu: opens the app's search dialog on a click and on ⌘K (Ctrl K off a
 * Mac). The dialog is the app's own, as it searches the app's records. A shell with a top bar shows Search there
 * instead, as `TopBarSearch`: an app has one or the other. It goes in a `SidebarMenuItem`, first in the menu.
 */
export function SidebarSearch({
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
export function SidebarNotifications({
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
        // eslint-disable-next-line aperia/no-hand-built-control -- a 16px count on an icon's corner, a size Badge does not have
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
