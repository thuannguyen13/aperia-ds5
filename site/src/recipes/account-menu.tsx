"use client"

import * as React from "react"
import { ChevronsUpDownIcon, LogOutIcon, MoonIcon, SunIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { getInitials } from "@/lib/format"
import { Avatar, AvatarFallback } from "@/components/ui/avatar/avatar"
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
} from "@/components/ui/sidebar/sidebar"

// The account: who is signed in, and the menu with the app's own items, the theme and Log Out. An app writes it in its
// own `components/layout/`, from the library's parts (import them from "aperia-ds5"), as it writes its sidebar
// (app-sidebar.tsx). Two forms share one menu: `SidebarAccount`, the row in the sidebar's `SidebarFooter`, and
// `TopBarAccount`, the picture alone in `TopBarEnd`.

/** Who is signed in: their name, and their picture, which is initials on a circle when absent. */
export type AccountUser = { name: string; avatar?: React.ReactNode }

type AccountProps = {
  /** Who is signed in. */
  user: AccountUser
  /** The line under the name, in the row and in the menu: one line of text, such as the user's email or role. */
  detail?: string
  /** `DropdownMenuItem`s between the user and the theme, such as Notification Settings. */
  items?: React.ReactNode
  /** Called when users choose Log Out. */
  onSignOut?: () => void
  className?: string
}

function Picture({ user }: { user: AccountUser }) {
  return (
    user.avatar ?? (
      // The default size, 32px, set by the prop rather than a class.
      <Avatar size="default">
        <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
      </Avatar>
    )
  )
}

/** The menu both forms open: the name over `detail`, the app's items, the theme, and Log Out. */
function AccountMenuContent({
  user,
  detail,
  items,
  onSignOut,
  side,
}: AccountProps & { side: "right" | "bottom" }) {
  return (
    <DropdownMenuContent
      side={side}
      align="end"
      sideOffset={8}
      className="w-56"
    >
      {/* The menu's header repeats the row's name and the detail under it, with no gap, as the row does. */}
      <DropdownMenuLabel className="flex flex-col items-start">
        <span>{user.name}</span>
        {detail && (
          <span className="text-xs font-normal text-muted-foreground">
            {detail}
          </span>
        )}
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        {items}
        {/* The label is read from the html class by CSS, so it renders the same on the server. */}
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
      </DropdownMenuGroup>
      {onSignOut && (
        <>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem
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
}

/**
 * The account in the sidebar's `SidebarFooter`: a row with the picture, the name over `detail`, and a chevron, whose
 * menu opens to the right. Collapsed to the rail, it shows the picture, with the name in a tooltip.
 */
export function SidebarAccount({ className, ...props }: AccountProps) {
  return (
    <SidebarMenu className={className}>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            {/* The row is shadcn's NavUser. The lg size hugs it: 52 with a text detail, 48 without. */}
            <SidebarMenuButton
              size="lg"
              tooltip={props.user.name}
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Picture user={props.user} />
              {/* Aperia: a span, not shadcn's div, since it sits in a button; and no `leading-tight`, so the 20px name
                  and the 16px line sit 8 from the row's top and bottom. */}
              <span className="grid flex-1 text-left text-sm">
                <span className="truncate font-medium">{props.user.name}</span>
                {props.detail && (
                  <span className="truncate text-xs text-sidebar-foreground/70">
                    {props.detail}
                  </span>
                )}
              </span>
              <ChevronsUpDownIcon className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <AccountMenuContent {...props} side="right" />
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

/** The account in the top bar's `TopBarEnd`: the picture alone, whose menu drops below it. */
export function TopBarAccount({ className, ...props }: AccountProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account, ${props.user.name}`}
        // The picture alone, as tall as the bar's 32px row, with the focus halo controls have. On the navy top bar the
        // halo takes the sidebar's ring, which shows on that color.
        className={cn(
          // Aperia: a 40 box on a touch screen, the picture centered in it, as the shell's buttons are.
          "flex shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50 in-data-[slot=top-bar]:focus-visible:ring-2 in-data-[slot=top-bar]:focus-visible:ring-sidebar-ring pointer-coarse:size-10",
          className
        )}
      >
        <Picture user={props.user} />
      </DropdownMenuTrigger>
      <AccountMenuContent {...props} side="bottom" />
    </DropdownMenu>
  )
}
