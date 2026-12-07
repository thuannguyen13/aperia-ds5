"use client"

import * as React from "react"
import { BellIcon, SearchIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button/button"
import { TopBarContent, TopBarEnd } from "@/components/ui/top-bar/top-bar"
import { TopBarAccount, type AccountUser } from "./account-menu"

// The phone bar's content, as an app passes it to `AppMain`'s `phoneBar`: the logo and the product's name at the left,
// right after the sidebar's trigger (which the shell puts first), and Search, Notifications and the account at the
// right. Each control is 40 on a touch screen, as the shell's buttons are.

/** An icon button on the navy bar, in the sidebar's colors, 40 on a touch screen. */
function BarButton({
  label,
  className,
  ...props
}: React.ComponentProps<typeof Button> & { label: string }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      // eslint-disable-next-line aperia/no-size-override -- the shell's 40 touch size (decided 2026-11-30), which Button has no size for
      className={cn(
        "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground pointer-coarse:size-10",
        className
      )}
      {...props}
    />
  )
}

export function PhoneBarContent({
  name,
  onSearch,
  onNotifications,
  user,
  detail,
}: {
  /** The product's name beside its logo. */
  name: string
  /** Opens the app's search. */
  onSearch: () => void
  /** Opens the app's notifications. */
  onNotifications?: () => void
  /** Who is signed in, for the account. */
  user: AccountUser
  /** The line under the name in the account's menu. */
  detail?: string
}) {
  return (
    <>
      <TopBarContent className="gap-2 text-sidebar-foreground">
        <span className="flex size-6 shrink-0 items-center justify-center rounded bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
          {name[0]}
        </span>
        <span className="truncate text-sm font-semibold">{name}</span>
      </TopBarContent>
      <TopBarEnd className="gap-0">
        <BarButton label="Search" onClick={onSearch}>
          <SearchIcon />
        </BarButton>
        <BarButton label="Notifications" onClick={onNotifications}>
          <BellIcon />
        </BarButton>
        <TopBarAccount user={user} detail={detail} />
      </TopBarEnd>
    </>
  )
}
