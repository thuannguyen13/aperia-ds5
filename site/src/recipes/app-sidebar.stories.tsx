import type { ComponentProps } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  BellIcon,
  Building2Icon,
  CalendarCheckIcon,
  LayoutDashboardIcon,
  SettingsIcon,
  SquareKanbanIcon,
} from "lucide-react"
import { AppSidebar, type AppPage } from "./app-sidebar"
import { AppPaneContent } from "@/components/ui/app-shell/app-content"
import {
  AppPaneHeader,
  AppPaneHeaderContent,
} from "@/components/ui/app-shell/app-header"
import { PaneBreadcrumb } from "./pane-breadcrumb"
import { AppMain, AppPane } from "@/components/ui/app-shell/app-main"
import {
  SidebarNotifications,
  SidebarSearch,
} from "@/components/ui/sidebar/sidebar-entries"
import { SidebarProvider } from "@/components/ui/sidebar/sidebar"
import { SidebarAccount } from "./account-menu"

const meta: Meta<typeof AppSidebar> = {
  title: "Design Language/Recipes/AppSidebar",
  component: AppSidebar,
  tags: ["!dev"],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "An app's sidebar, as the app writes it in its own app-sidebar.tsx, built from the sidebar parts.",
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof AppSidebar>

// Links in a story go nowhere.
const Link = ({ href, ...props }: ComponentProps<"a">) => (
  <a href={href} onClick={(event) => event.preventDefault()} {...props} />
)

const PAGES: AppPage[] = [
  { href: "/todo", label: "To Do", icon: CalendarCheckIcon },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboardIcon },
  { href: "/prospects", label: "Prospects", icon: Building2Icon },
  { href: "/pipeline", label: "Pipeline", icon: SquareKanbanIcon },
]

/** Search, Notifications, the app's pages in two groups, and the account, beside one pane. */
export const Default: Story = {
  render: () => (
    <SidebarProvider className="h-svh min-h-0">
      <AppSidebar
        name="Aperia Sales Portal"
        currentPath="/prospects/101"
        link={Link}
        groups={[
          {
            items: [
              <SidebarSearch onOpen={() => {}} />,
              <SidebarNotifications icon={BellIcon} unread={3} />,
              ...PAGES,
            ],
          },
          {
            label: "Workspace",
            items: [
              { href: "/settings", label: "Settings", icon: SettingsIcon },
            ],
          },
        ]}
        account={
          <SidebarAccount
            user={{ name: "Dana Whitfield" }}
            detail="dana.whitfield@aperia.com"
            onSignOut={() => {}}
          />
        }
      />
      <AppMain>
        <AppPane>
          <AppPaneHeader>
            <AppPaneHeaderContent>
              <PaneBreadcrumb title="Prospects" link={Link} />
            </AppPaneHeaderContent>
          </AppPaneHeader>
          <AppPaneContent>
            <p className="text-sm text-muted-foreground">The page's content.</p>
          </AppPaneContent>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  ),
}
