"use client"

import * as React from "react"
import { ChevronsUpDownIcon, LogOutIcon, MoonIcon, SunIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar/avatar"
import { Badge } from "@/components/ui/badge/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useInSidebarFooter,
} from "@/components/ui/sidebar/sidebar"

/** Who is signed in, for the account menu. */
export type AppUser = {
  name: string
  /** Their role, under the name and in a badge. */
  role?: string
  /** Their picture; initials on a circle when absent. */
  avatar?: React.ReactNode
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("")

export type AppAccountProps = {
  user: AppUser
  /** `DropdownMenuItem`s between the user and the theme, such as Notification Settings. */
  items?: React.ReactNode
  onSignOut?: () => void
  /** Disables Log Out while signing out. */
  signingOut?: boolean
  /** The Dark Theme / Light Theme item, which toggles the `dark` class on `<html>` and stores it as `theme`. */
  themeToggle?: boolean
  className?: string
}

/**
 * The account: who is signed in, and the menu with the app's own items, the theme and Log Out. It sits in the user part
 * of either bar and takes its look from where it sits. In the sidebar's footer (`SidebarFooter`) it is a row with
 * the picture, the name and the role, and its menu opens to the right. Anywhere else, such
 * as the top bar's end (`TopBarEnd`), it is the picture alone, and its menu drops below it; that form needs no
 * `SidebarProvider`. The menu is the same in both. Put sheets opened from `items` outside the menu, which unmounts as
 * it closes.
 */
export function AppAccount({
  user,
  items,
  onSignOut,
  signingOut = false,
  themeToggle = true,
  className,
}: AppAccountProps) {
  const inSidebar = useInSidebarFooter()
  const picture = user.avatar ?? (
    <Avatar className="size-8">
      <AvatarFallback>{initials(user.name)}</AvatarFallback>
    </Avatar>
  )

  const menu = (
    <DropdownMenuContent
      // From the sidebar, the menu opens to its right; from the picture, it drops below it.
      side={inSidebar ? "right" : "bottom"}
      align="end"
      sideOffset={8}
      className="w-56"
    >
      <DropdownMenuLabel className="flex flex-col gap-1">
        <span>{user.name}</span>
        {user.role && (
          <span className="text-xs font-normal text-muted-foreground">
            {user.role}
          </span>
        )}
      </DropdownMenuLabel>
      {(items || themeToggle) && (
        <>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            {items}
            {themeToggle && (
              // The label is read from the html class by CSS, so it renders the same on the server.
              <DropdownMenuItem
                onSelect={(event) => {
                  event.preventDefault()
                  const dark = document.documentElement.classList.toggle("dark")
                  try {
                    localStorage.setItem("theme", dark ? "dark" : "light")
                  } catch {
                    // Storage blocked: the theme still changes for this visit.
                  }
                }}
              >
                <MoonIcon className="dark:hidden" />
                <SunIcon className="hidden dark:block" />
                <span className="dark:hidden">Dark Theme</span>
                <span className="hidden dark:inline">Light Theme</span>
              </DropdownMenuItem>
            )}
          </DropdownMenuGroup>
        </>
      )}
      {onSignOut && (
        <>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem
              disabled={signingOut}
              onSelect={(event) => {
                event.preventDefault()
                onSignOut()
              }}
            >
              <LogOutIcon />
              Log Out
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </>
      )}
    </DropdownMenuContent>
  )

  if (!inSidebar) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Account, ${user.name}`}
          // The picture alone, as tall as the bar's 32px row, with the focus halo controls have. On the navy top bar
          // the halo takes the sidebar's ring, which shows on that color.
          className={cn(
            "flex shrink-0 rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50 in-data-[slot=top-bar]:focus-visible:ring-2 in-data-[slot=top-bar]:focus-visible:ring-sidebar-ring",
            className
          )}
        >
          {picture}
        </DropdownMenuTrigger>
        {menu}
      </DropdownMenu>
    )
  }

  return (
    <SidebarMenu className={className}>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" className="h-auto" tooltip={user.name}>
              {picture}
              <span className="flex min-w-0 flex-col items-start gap-1">
                <span className="max-w-36 truncate font-medium">
                  {user.name}
                </span>
                {user.role && <Badge variant="secondary">{user.role}</Badge>}
              </span>
              <ChevronsUpDownIcon className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          {menu}
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
