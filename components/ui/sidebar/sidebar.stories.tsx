import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  BellIcon,
  Building2Icon,
  ChevronsUpDownIcon,
  CalendarCheckIcon,
  ChevronRightIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  PlusIcon,
  SettingsIcon,
  SquareKanbanIcon,
  UsersIcon,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "./sidebar"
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
import { getInitials } from "@/lib/format"
import { AppPaneContent } from "../app-shell/app-content"
import { AppPaneHeader, AppPaneHeaderContent } from "../app-shell/app-header"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "../breadcrumb/breadcrumb"
import { AppMain, AppPane } from "../app-shell/app-main"
import { SidebarNotifications, SidebarSearch } from "./sidebar-entries"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../collapsible/collapsible"

// CSS transform trick: makes fixed-position children treat this div as their containing block instead of the
// viewport, so the sidebar stays within the frame.
const SidebarFrame = ({ children }: { children: React.ReactNode }) => (
  <div style={{ transform: "scale(1)", height: 600, overflow: "hidden" }}>
    {children}
  </div>
)

/** The account's menu, which both forms open: the name over its detail, the app's items, and Log Out. */
function AccountMenu({
  name,
  detail,
  items,
  side,
}: {
  name: string
  detail?: string
  items?: React.ReactNode
  side: "right" | "bottom"
}) {
  return (
    <DropdownMenuContent
      side={side}
      align="end"
      sideOffset={8}
      className="w-56"
    >
      <DropdownMenuLabel className="flex flex-col items-start">
        <span>{name}</span>
        {detail && (
          <span className="text-xs font-normal text-muted-foreground">
            {detail}
          </span>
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

/**
 * The account in the sidebar's footer, as an app builds it from the parts: the picture, the name over a detail (an
 * email or role, as text) and a chevron, whose menu opens to the right. The lg entry hugs it: 52px with a detail.
 */
function SidebarAccount({
  name,
  detail,
  items,
}: {
  name: string
  detail?: string
  items?: React.ReactNode
}) {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size="lg"
              tooltip={name}
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <Avatar>
                <AvatarFallback>{getInitials(name)}</AvatarFallback>
              </Avatar>
              <span className="grid flex-1 text-left text-sm">
                <span className="truncate font-medium">{name}</span>
                {detail && (
                  <span className="truncate text-xs text-sidebar-foreground/70">
                    {detail}
                  </span>
                )}
              </span>
              <ChevronsUpDownIcon className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <AccountMenu name={name} detail={detail} items={items} side="right" />
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

const meta: Meta<typeof Sidebar> = {
  title: "Components/Navigation/Sidebar",
  component: Sidebar,
  parameters: {
    layout: "fullscreen",
    docs: {
      story: { height: "600px" },
      // The page's Usage: the parts of a sidebar, in their places.
      usage: SidebarUsage,
      // Their props get a table each on the component's page.
      subcomponents: {
        SidebarProvider,
        SidebarMenuButton,
        SidebarMenuSubButton,
        SidebarMenuSkeleton,
        SidebarSearch,
        SidebarNotifications,
      },
    },
  },
  decorators: [
    (Story) => (
      <SidebarFrame>
        <Story />
      </SidebarFrame>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof Sidebar>

// Links in a story go nowhere.
const onClick = (event: React.MouseEvent) => event.preventDefault()

const PAGES = [
  { href: "/todo", label: "To Do", icon: CalendarCheckIcon },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboardIcon },
  {
    href: "/prospects",
    label: "Prospects",
    icon: Building2Icon,
    current: true,
  },
  { href: "/pipeline", label: "Pipeline", icon: SquareKanbanIcon, count: 12 },
]

/** A sidebar's parts in their places, inside the provider beside the app's panes: the page's Usage. */
function SidebarUsage({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar variant="inset" collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="/">
                  {/* The app's 24px logo */}
                  <span className="font-semibold">Aperia Sales Portal</span>
                </a>
              </SidebarMenuButton>
              <SidebarTrigger />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>{/* A SidebarMenu of the app's pages */}</SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarAccount
            name="Dana Whitfield"
            detail="dana.whitfield@aperia.com"
          />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <AppMain>{children}</AppMain>
    </SidebarProvider>
  )
}

/**
 * The setup the examples share: the provider, the sidebar's header with the logo and the rail's toggle, its footer
 * with the account, and the pane beside it. Each example fills the sidebar's content.
 */
function Shell({
  open = true,
  children,
}: {
  open?: boolean
  children: React.ReactNode
}) {
  return (
    <SidebarProvider defaultOpen={open} style={{ height: "100%" }}>
      <Sidebar variant="inset" collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild>
                <a href="/" onClick={onClick}>
                  <span className="flex size-6 shrink-0 items-center justify-center rounded bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
                    A
                  </span>
                  <span className="font-semibold">Aperia Sales Portal</span>
                </a>
              </SidebarMenuButton>
              <SidebarTrigger />
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>{children}</SidebarContent>
        <SidebarFooter>
          <SidebarAccount name="Dana Whitfield" detail="Sales Manager" />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <AppMain>
        <AppPane>
          <AppPaneHeader>
            <AppPaneHeaderContent>
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbPage>Prospects</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </AppPaneHeaderContent>
          </AppPaneHeader>
          <AppPaneContent>
            <p className="text-sm text-muted-foreground">The page's content.</p>
          </AppPaneContent>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  )
}

/** One page's entry: its icon and name, filled when it is the current page, with a count at its end when it has one. */
function Entry({ page }: { page: (typeof PAGES)[number] }) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={page.current} tooltip={page.label}>
        <a href={page.href} onClick={onClick}>
          <page.icon />
          <span>{page.label}</span>
        </a>
      </SidebarMenuButton>
      {page.count !== undefined && (
        <SidebarMenuBadge>{page.count}</SidebarMenuBadge>
      )}
    </SidebarMenuItem>
  )
}

/** A sidebar built from its parts, with the current page filled and the account in the footer. */
export const Default: Story = {
  render: () => (
    <Shell>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            {PAGES.map((page) => (
              <Entry key={page.href} page={page} />
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </Shell>
  ),
}

/** Collapsed to the rail: each entry shows its icon, and its name in a tooltip. The account shows its picture. */
export const Collapsed: Story = {
  render: () => (
    <Shell open={false}>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            {PAGES.map((page) => (
              <Entry key={page.href} page={page} />
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </Shell>
  ),
}

/** Groups with labels, the second with an action at the label's end that ends on the entries' right-hand line. */
export const WithGroupLabels: Story = {
  render: () => (
    <Shell>
      <SidebarGroup>
        <SidebarGroupLabel>Sales</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            {PAGES.map((page) => (
              <Entry key={page.href} page={page} />
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupLabel>Workspace</SidebarGroupLabel>
        <SidebarGroupAction title="Add Team">
          <PlusIcon />
          <span className="sr-only">Add Team</span>
        </SidebarGroupAction>
        <SidebarGroupContent>
          <SidebarMenu>
            <Entry page={{ href: "/teams", label: "Teams", icon: UsersIcon }} />
            <Entry
              page={{
                href: "/settings",
                label: "Settings",
                icon: SettingsIcon,
              }}
            />
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </Shell>
  ),
}

const SECTIONS = [
  {
    label: "Prospects",
    icon: Building2Icon,
    open: true,
    pages: ["All Prospects", "My Prospects", "Archived"],
  },
  {
    label: "Notifications",
    icon: BellIcon,
    open: false,
    pages: ["Unread", "All"],
  },
]

/** Entries that open a list of subpages, each in a `Collapsible`. The current subpage is filled. */
export const WithSubmenus: Story = {
  render: () => (
    <Shell>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            {SECTIONS.map((section) => (
              <Collapsible
                key={section.label}
                asChild
                defaultOpen={section.open}
                className="group/collapsible"
              >
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={section.label}>
                      <section.icon />
                      <span>{section.label}</span>
                      <ChevronRightIcon className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {section.pages.map((page, at) => (
                        <SidebarMenuSubItem key={page}>
                          <SidebarMenuSubButton
                            asChild
                            isActive={section.open && at === 0}
                          >
                            <a href="#" onClick={onClick}>
                              <span>{page}</span>
                            </a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </Shell>
  ),
}

/** While the app loads its pages, each entry is a skeleton at the entry's own height. */
export const Loading: Story = {
  render: () => (
    <Shell>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            {Array.from({ length: 5 }).map((_, at) => (
              <SidebarMenuItem key={at}>
                <SidebarMenuSkeleton showIcon />
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </Shell>
  ),
}
