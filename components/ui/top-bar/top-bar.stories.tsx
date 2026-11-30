import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { LogOutIcon } from "lucide-react"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../dropdown-menu/dropdown-menu"
import { initials } from "@/lib/format"
import { Badge } from "../badge/badge"

import { SidebarProvider } from "../sidebar/sidebar"
import {
  TopBar,
  TopBarContent,
  TopBarEnd,
  TopBarSearch,
  TopBarStart,
} from "./top-bar"

/** The account's menu, which both forms open: the name over its detail, the app's items, and Log Out. */
function AccountMenu({
  name,
  detail,
  items,
  side,
}: {
  name: string
  detail?: React.ReactNode
  items?: React.ReactNode
  side: "right" | "bottom"
}) {
  return (
    <DropdownMenuContent side={side} align="end" sideOffset={8} className="w-56">
      <DropdownMenuLabel className="flex flex-col items-start">
        <span>{name}</span>
        {typeof detail === "string" ? (
          <span className="text-xs font-normal text-muted-foreground">
            {detail}
          </span>
        ) : (
          detail
        )}
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      {items && (
        <>
          <DropdownMenuGroup>{items}</DropdownMenuGroup>
          <DropdownMenuSeparator />
        </>
      )}
      <DropdownMenuItem>
        <LogOutIcon />
        Log Out
      </DropdownMenuItem>
    </DropdownMenuContent>
  )
}

/** The account at the top bar's end, as an app builds it: the picture alone, whose menu drops below it. */
function TopBarAccount({
  name,
  detail,
  items,
}: {
  name: string
  detail?: React.ReactNode
  items?: React.ReactNode
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account, ${name}`}
        className="flex shrink-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
      >
        <Avatar>
          <AvatarFallback>{initials(name)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <AccountMenu name={name} detail={detail} items={items} side="bottom" />
    </DropdownMenu>
  )
}

const meta: Meta<typeof TopBar> = {
  title: "Components/Navigation/Top Bar",
  component: TopBar,
  parameters: {
    layout: "fullscreen",
    // Its props get a table each on the component's page.
    docs: { subcomponents: { TopBarSearch } },
  },
  // The shell's color, with the 8px around the bar that `AppMain` gives it.
  decorators: [
    (Story) => (
      <SidebarProvider className="min-h-0">
        <div className="w-full bg-sidebar p-2">
          <Story />
        </div>
      </SidebarProvider>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof TopBar>

/** A shell without a sidebar: the logo and product name, Search, and the account. */
export const Default: Story = {
  render: () => (
    <TopBar>
      <TopBarStart className="pr-4 text-sidebar-foreground">
        <span className="flex size-6 items-center justify-center rounded bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
          A
        </span>
        <span className="text-sm font-semibold">Aperia Sales Portal</span>
      </TopBarStart>
      <TopBarContent>
        <TopBarSearch onOpen={() => {}} />
      </TopBarContent>
      <TopBarEnd>
        <TopBarAccount
          name="Dana Whitfield"
          detail={<Badge variant="secondary">Sales Manager</Badge>}
        />
      </TopBarEnd>
    </TopBar>
  ),
}

/** Beside a sidebar, the bar holds only what applies to every page, such as Search. The account stays in the sidebar. */
export const BesideASidebar: Story = {
  name: "Beside a Sidebar",
  render: () => (
    <TopBar>
      <TopBarContent>
        <TopBarSearch onOpen={() => {}} />
      </TopBarContent>
    </TopBar>
  ),
}
