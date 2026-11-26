import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge } from "../badge/badge"

import { AppAccount } from "../app-shell/app-account"
import { SidebarProvider } from "../sidebar/sidebar"
import {
  TopBar,
  TopBarContent,
  TopBarEnd,
  TopBarSearch,
  TopBarStart,
} from "./top-bar"

const meta: Meta<typeof TopBar> = {
  title: "Components/Navigation/Top Bar",
  component: TopBar,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The bar across the top of the app shell, with a start, a content area, and an end.",
      },
    },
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
        <AppAccount
          user={{ name: "Dana Whitfield" }}
          detail={<Badge variant="secondary">Sales Manager</Badge>}
          onSignOut={() => {}}
        />
      </TopBarEnd>
    </TopBar>
  ),
}

/** Beside a sidebar, the bar holds only what applies to every page, such as Search; the account stays in the sidebar. */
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
