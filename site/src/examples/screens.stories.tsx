import { PaneBreadcrumb } from "../recipes/pane-breadcrumb"
import { useState, type ComponentProps, type ReactNode } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  BellIcon,
  Building2Icon,
  LayoutDashboardIcon,
  SettingsIcon,
} from "lucide-react"
import {
  AppPaneContent,
  AppPaneHeader,
  AppPaneHeaderContent,
  SidebarNotifications,
  SidebarSearch,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandInput,
  CommandList,
  AppMain,
  AppPane,
  SidebarProvider,
  type AppCrumbs,
} from "aperia-ds5"
import { AppSidebar, type AppPageGroup } from "../recipes/app-sidebar"
import { ProspectsPage } from "./list-page.example"
import { RecordPageContent } from "./record-page.example"
import { DashboardPage } from "./dashboard.example"
import { SettingsPageContent } from "./settings-page.example"
import { SidebarAccount } from "../recipes/account-menu"
import { PhoneBarContent } from "../recipes/phone-bar"

// The four standard screens in the real app shell, each the whole window, for the desktop and phone frames on their
// Examples pages (`Devices` in before-after.tsx). Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Screens",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

const GROUPS: AppPageGroup[] = [
  {
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboardIcon },
      { href: "/prospects", label: "Prospects", icon: Building2Icon },
      { href: "/settings", label: "Settings", icon: SettingsIcon },
    ],
  },
]

// Links in a frame go nowhere.
const FrameLink = ({ href, ...props }: ComponentProps<"a">) => (
  <a href={href} onClick={(event) => event.preventDefault()} {...props} />
)

function Shell({
  path,
  crumbs,
  title,
  children,
}: {
  path: string
  crumbs?: AppCrumbs
  /** The page's own name, the breadcrumb's last crumb. */
  title: string
  children: ReactNode
}) {
  const [searching, setSearching] = useState(false)
  return (
    <SidebarProvider className="h-svh min-h-0">
      <AppSidebar
        name="Aperia Sales Portal"
        groups={[
          {
            items: [
              <SidebarSearch onOpen={() => setSearching(true)} />,
              <SidebarNotifications icon={BellIcon} unread={3} />,
              ...GROUPS[0].items,
            ],
          },
        ]}
        currentPath={path}
        link={FrameLink}
        account={
          <SidebarAccount
            user={{ name: "Dana Whitfield" }}
            detail="Sales Manager"
            onSignOut={() => {}}
          />
        }
      />
      <CommandDialog open={searching} onOpenChange={setSearching}>
        {/* `CommandDialog` is the panel alone: the field and the list need `Command` around them. */}
        <Command>
          <CommandInput placeholder="Search prospects, contacts, and opportunities" />
          <CommandList>
            <CommandEmpty>No Results</CommandEmpty>
          </CommandList>
        </Command>
      </CommandDialog>
      <AppMain
        phoneBar={
          <PhoneBarContent
            name="Aperia Sales Portal"
            onSearch={() => setSearching(true)}
            user={{ name: "Dana Whitfield" }}
            detail="Sales Manager"
          />
        }
      >
        <AppPane>
          <AppPaneHeader>
            <AppPaneHeaderContent>
              <PaneBreadcrumb crumbs={crumbs} title={title} link={FrameLink} />
            </AppPaneHeaderContent>
          </AppPaneHeader>
          <AppPaneContent>{children}</AppPaneContent>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  )
}

export const ListPage: Story = {
  render: () => (
    <Shell path="/prospects" crumbs={[]} title="Prospects">
      <ProspectsPage />
    </Shell>
  ),
}

export const RecordPage: Story = {
  render: () => (
    <Shell
      path="/prospects/659"
      crumbs={[{ label: "Prospects", href: "/prospects" }]}
      title="Northwind Card Processing"
    >
      <RecordPageContent />
    </Shell>
  ),
}

export const Dashboard: Story = {
  render: () => (
    <Shell path="/dashboard" crumbs={[]} title="Dashboard">
      <DashboardPage />
    </Shell>
  ),
}

export const Settings: Story = {
  render: () => (
    <Shell path="/settings" crumbs={[]} title="Settings">
      <SettingsPageContent />
    </Shell>
  ),
}
