import type { Meta, StoryObj } from "@storybook/react-vite"
import { HomeIcon, InboxIcon } from "lucide-react"
import { Avatar, AvatarFallback } from "@/components/ui/avatar/avatar"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar/sidebar"

// Test-only stories for tests/behavior/sidebar.spec.ts: a sidebar that starts collapsed to the rail, with an account row
// (`SidebarMenuButton size="lg"`) whose picture is the default 32 or the larger 40, as an app may pick.
const meta: Meta = {
  title: "Tests/Sidebar Rail",
  tags: ["!dev", "!autodocs", "behavior-test"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj<{ avatar: "default" | "lg" }>

/** The rail with two entries and the account at its foot. `avatar` sets the picture's size. */
export const Account: Story = {
  args: { avatar: "lg" },
  render: ({ avatar }) => (
    <SidebarProvider defaultOpen={false} className="h-svh min-h-0">
      <Sidebar collapsible="icon" variant="inset">
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Home">
                  <HomeIcon />
                  <span>Home</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip="Inbox">
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" tooltip="Dana Ruiz">
                <Avatar size={avatar}>
                  <AvatarFallback>DR</AvatarFallback>
                </Avatar>
                <span className="grid flex-1 text-left text-sm">
                  <span className="truncate font-medium">Dana Ruiz</span>
                  <span className="truncate text-xs">Analyst</span>
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset />
    </SidebarProvider>
  ),
}
