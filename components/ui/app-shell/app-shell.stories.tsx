import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  BellIcon,
  Building2Icon,
  CalendarCheckIcon,
  CheckIcon,
  LayoutDashboardIcon,
  SettingsIcon,
  SquareKanbanIcon,
} from "lucide-react"

import { SidebarNotifications, SidebarSearch } from "../sidebar/sidebar-entries"
import { AppAccount } from "./app-account"
import { AppContent } from "./app-content"
import { AppMain, AppPane } from "./app-main"
import { AppHeader, PageHeader, type AppCrumbs } from "./app-header"
import { RecordActions } from "./record-actions"
import { opensOnClick } from "./open-record"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { TooltipProvider } from "../tooltip/tooltip"
import { Button } from "../button/button"
import { Card, CardContent, CardHeader, CardTitle } from "../card/card"
import { ListToolbar } from "../list-toolbar/list-toolbar"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../command/command"
import { DropdownMenuItem } from "../dropdown-menu/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "../sidebar/sidebar"
import {
  TopBar,
  TopBarContent,
  TopBarEnd,
  TopBarStart,
  TopBarSearch,
} from "../top-bar/top-bar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"

type AppPage = { href: string; label: string; icon: React.ComponentType }

const TODO: AppPage = { href: "/todo", label: "To Do", icon: CalendarCheckIcon }
const PAGES: AppPage[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboardIcon },
  { href: "/prospects", label: "Prospects", icon: Building2Icon },
  { href: "/pipeline", label: "Pipeline", icon: SquareKanbanIcon },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
]

const PROSPECTS = [
  {
    id: 101,
    name: "Northwind Payments",
    owner: "Dana Whitfield",
    stage: "Proposal",
    volume: "$4,200,000",
  },
  {
    id: 102,
    name: "Blue Harbor Bank",
    owner: "Sam Ortega",
    stage: "Discovery",
    volume: "$1,800,000",
  },
  {
    id: 103,
    name: "Cedar Credit Union",
    owner: "Dana Whitfield",
    stage: "Negotiation",
    volume: "$6,500,000",
  },
  {
    id: 104,
    name: "Lumen Card Services",
    owner: "Priya Nair",
    stage: "Discovery",
    volume: "$950,000",
  },
]

// Links in a story go nowhere. In an app this is its router's link.
const StoryLink = ({ href, ...props }: React.ComponentProps<"a">) => (
  <a href={href} onClick={(event) => event.preventDefault()} {...props} />
)

// The app's own sidebar, as it writes it in components/layout/app-sidebar.tsx from the sidebar's parts.
function DemoSidebar({
  name,
  entries,
  currentPath,
  account,
}: {
  name: string
  /** A page, or an element such as `SidebarSearch`. */
  entries: (AppPage | React.ReactElement)[]
  currentPath: string
  account: React.ReactNode
}) {
  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <StoryLink href="/">
                <span className="flex size-6 shrink-0 items-center justify-center rounded bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
                  {name[0]}
                </span>
                <span className="font-semibold">{name}</span>
              </StoryLink>
            </SidebarMenuButton>
            <SidebarTrigger />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {entries.map((entry, index) => (
              <SidebarMenuItem
                key={React.isValidElement(entry) ? index : entry.href}
              >
                {React.isValidElement(entry) ? (
                  entry
                ) : (
                  <SidebarMenuButton
                    asChild
                    isActive={currentPath.startsWith(entry.href)}
                    tooltip={entry.label}
                  >
                    <StoryLink href={entry.href}>
                      <entry.icon />
                      <span>{entry.label}</span>
                    </StoryLink>
                  </SidebarMenuButton>
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>{account}</SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

const ACCOUNT = (
  <AppAccount
    user={{ name: "Dana Whitfield" }}
    detail={<Badge variant="secondary">Sales Manager</Badge>}
    items={
      <DropdownMenuItem>
        <BellIcon />
        Notification Settings
      </DropdownMenuItem>
    }
    onSignOut={() => {}}
  />
)

function Shell({
  path,
  crumbs,
  topBar,
  sidebar = true,
  children,
}: {
  /** Search in a top bar above the pane, in place of the sidebar's Search entry. */
  topBar?: boolean
  /** Without a sidebar, the top bar holds the logo, Search and the account. */
  sidebar?: boolean
  path: string
  crumbs?: AppCrumbs
  children: React.ReactNode
}) {
  const [searching, setSearching] = React.useState(false)
  return (
    <SidebarProvider className="h-svh min-h-0">
      {sidebar && (
        <DemoSidebar
          name="Aperia Sales Portal"
          currentPath={path}
          entries={[
            // With a top bar, Search sits there instead.
            ...(topBar
              ? []
              : [<SidebarSearch onOpen={() => setSearching(true)} />]),
            TODO,
            // Notifications follows the user's To Do.
            <Popover>
              <PopoverTrigger asChild>
                <SidebarNotifications icon={BellIcon} unread={3} />
              </PopoverTrigger>
              <PopoverContent
                side="right"
                align="start"
                sideOffset={8}
                className="text-sm"
              >
                The app's notifications panel.
              </PopoverContent>
            </Popover>,
            ...PAGES,
          ]}
          account={ACCOUNT}
        />
      )}
      <CommandDialog open={searching} onOpenChange={setSearching}>
        {/* `CommandDialog` is the panel alone: the field and the list need `Command` around them. */}
        <Command>
          <CommandInput placeholder="Search" />
          <CommandList>
            <CommandEmpty>No Results</CommandEmpty>
            <CommandGroup heading="Prospects">
              {PROSPECTS.map((row) => (
                <CommandItem key={row.id}>{row.name}</CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
      <AppMain
        topBar={
          !sidebar ? (
            <TopBar>
              <TopBarStart className="pr-4 text-sidebar-foreground">
                <span className="flex size-6 items-center justify-center rounded bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
                  A
                </span>
                <span className="text-sm font-semibold">
                  Aperia Sales Portal
                </span>
              </TopBarStart>
              <TopBarContent>
                <TopBarSearch onOpen={() => setSearching(true)} />
              </TopBarContent>
              <TopBarEnd>{ACCOUNT}</TopBarEnd>
            </TopBar>
          ) : (
            topBar && (
              <TopBar>
                <TopBarContent>
                  <TopBarSearch onOpen={() => setSearching(true)} />
                </TopBarContent>
              </TopBar>
            )
          )
        }
      >
        <AppPane>
          <AppHeader crumbs={crumbs} link={StoryLink} sidebar={sidebar}>
            <AppContent>{children}</AppContent>
          </AppHeader>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  )
}

function ProspectsTable({ onOpen }: { onOpen: (name: string) => void }) {
  return (
    <Card className="gap-0 py-0">
      <CardHeader className="flex min-h-14 items-center py-3">
        <CardTitle role="heading" aria-level={2}>
          Prospects
        </CardTitle>
      </CardHeader>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Name</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Stage</TableHead>
            <TableHead className="pr-4 text-right">Monthly Volume</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PROSPECTS.map((row) => (
            // The whole row opens the record: no per-row button, and the name is plain text like every other cell.
            <TableRow
              key={row.id}
              {...opensOnClick(`Open ${row.name}`, () => onOpen(row.name))}
            >
              <TableCell className="pl-4 font-medium">{row.name}</TableCell>
              <TableCell>{row.owner}</TableCell>
              <TableCell>
                <Badge variant="outline">{row.stage}</Badge>
              </TableCell>
              <TableCell className="pr-4 text-right tabular-nums">
                {row.volume}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  )
}

function ListPage({
  topBar,
  sidebar,
}: {
  topBar?: boolean
  sidebar?: boolean
}) {
  const [opened, setOpened] = React.useState<string | null>(null)
  return (
    <Shell path="/prospects" crumbs={[]} topBar={topBar} sidebar={sidebar}>
      <PageHeader
        title="Prospects"
        subtitle={
          opened ? `Opened ${opened}` : "Companies you are working to sign."
        }
      />
      <ListToolbar actions={<Button>Add Prospect</Button>} />
      <ProspectsTable onOpen={setOpened} />
    </Shell>
  )
}

function RecordPage() {
  return (
    <Shell
      path="/prospects/101"
      crumbs={[{ label: "Prospects", href: "/prospects" }]}
    >
      <PageHeader
        title="Northwind Payments"
        subtitle="Prospect #1042"
        media={
          <Avatar size="xl" shape="square">
            <AvatarFallback>NP</AvatarFallback>
          </Avatar>
        }
        menu={
          <RecordActions
            onEdit={() => {}}
            onDelete={() => {}}
            deleteBlocked
            actions={[
              { label: "Mark as Won", icon: CheckIcon, onSelect: () => {} },
            ]}
          />
        }
        properties={[
          ["Owner", "Dana Whitfield"],
          ["Stage", <Badge variant="outline">Proposal</Badge>],
          ["Monthly Volume", "$4,200,000"],
          ["Next Step", "Pricing review, 12/02/2026"],
        ]}
      />
      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
          <span className="text-muted-foreground">Source</span>
          <span>Partner referral</span>
          <span className="text-muted-foreground">Region</span>
          <span>Midwest</span>
        </CardContent>
      </Card>
    </Shell>
  )
}

/** Puts the whole document in Dark, so portalled menus and tooltips are Dark too. */
function Dark({ children }: { children: React.ReactNode }) {
  React.useLayoutEffect(() => {
    const root = document.documentElement
    const had = root.classList.contains("dark")
    root.classList.add("dark")
    return () => {
      if (!had) root.classList.remove("dark")
    }
  }, [])
  return children
}

const meta: Meta<typeof AppMain> = {
  title: "Components/Navigation/App Shell",
  component: AppMain,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: {
      usage: ShellUsage,
      // Their props get a table each on the component's page.
      subcomponents: { AppHeader, PageHeader, AppAccount, RecordActions },
    },
  },
}

export default meta
type Story = StoryObj

/** A record's page: the pane header's breadcrumb, then a page column that holds one page. */
function ShellUsage() {
  return (
    <TooltipProvider>
      <SidebarProvider>
        {/* The app's own sidebar goes here, from its components/layout/app-sidebar.tsx. */}
        <AppMain>
          <AppPane>
            <AppHeader crumbs={[{ label: "Prospects", href: "/prospects" }]}>
              <AppContent>
                <PageHeader title="Northwind Payments" />
              </AppContent>
            </AppHeader>
          </AppPane>
        </AppMain>
      </SidebarProvider>
    </TooltipProvider>
  )
}

// A small sidebar of the app's own, so the examples below show only what they are about.
function AppSidebar() {
  return (
    <Sidebar variant="inset" collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive tooltip="Prospects">
                <Building2Icon />
                <span>Prospects</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <SettingsIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}

/** A sidebar and one pane that holds a page. */
export const SidebarAndPane: Story = {
  name: "Sidebar and Pane",
  render: () => (
    <SidebarProvider className="h-96 min-h-0">
      <AppSidebar />
      <AppMain>
        <AppPane>
          <AppHeader crumbs={[]}>
            <AppContent>
              <PageHeader title="Prospects" />
            </AppContent>
          </AppHeader>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  ),
}

/** Beside a sidebar, the top bar holds only what applies to every page, such as Search. */
export const TopBarBesideASidebar: Story = {
  name: "Top Bar Beside a Sidebar",
  render: () => (
    <SidebarProvider className="h-96 min-h-0">
      <AppSidebar />
      <AppMain
        topBar={
          <TopBar>
            <TopBarContent>
              <TopBarSearch onOpen={() => {}} />
            </TopBarContent>
          </TopBar>
        }
      >
        <AppPane>
          <AppHeader crumbs={[]}>
            <AppContent>
              <PageHeader title="Prospects" />
            </AppContent>
          </AppHeader>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  ),
}

/** Without a sidebar, the top bar holds the logo, Search, and the account, and the pane header has no sidebar button. */
export const TopBarAlone: Story = {
  render: () => (
    <SidebarProvider className="h-96 min-h-0">
      <AppMain
        topBar={
          <TopBar>
            <TopBarStart className="pr-4 text-sidebar-foreground">
              <span className="text-sm font-semibold">Aperia Sales Portal</span>
            </TopBarStart>
            <TopBarContent>
              <TopBarSearch onOpen={() => {}} />
            </TopBarContent>
            <TopBarEnd>
              <AppAccount
                user={{ name: "Dana Whitfield" }}
                onSignOut={() => {}}
              />
            </TopBarEnd>
          </TopBar>
        }
      >
        <AppPane>
          <AppHeader sidebar={false} crumbs={[]}>
            <AppContent>
              <PageHeader title="Prospects" />
            </AppContent>
          </AppHeader>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  ),
}

/** A page header with a picture, a subtitle, a button, the record's menu, and its properties. */
export const PageHeaderWithActions: Story = {
  name: "Page Header with Actions",
  render: () => (
    <div className="w-[48rem] max-w-full">
      <PageHeader
        title="Northwind Payments"
        subtitle="Card issuing and acquiring, Midwest region"
        media={
          <Avatar size="xl" shape="square">
            <AvatarFallback>NP</AvatarFallback>
          </Avatar>
        }
        actions={<Button>Mark as Won</Button>}
        menu={<RecordActions onEdit={() => {}} onDelete={() => {}} />}
        properties={[
          ["Owner", "Dana Whitfield"],
          ["Stage", <Badge variant="outline">Proposal</Badge>],
          ["Monthly Volume", "$4,200,000"],
        ]}
      />
    </div>
  ),
}

/** The account alone, as in the end of a top bar. Its menu holds the app's own items, the theme, and Log Out. */
export const Account: Story = {
  render: () => (
    <AppAccount
      user={{ name: "Dana Whitfield" }}
      items={
        <DropdownMenuItem>
          <BellIcon />
          Notification Settings
        </DropdownMenuItem>
      }
      onSignOut={() => {}}
    />
  ),
}

/** A record's actions: Edit, one more, and Delete, which shows disabled with its reason when the record is in use. */
export const RecordActionsMenu: Story = {
  name: "Record Actions",
  render: () => (
    <RecordActions
      onEdit={() => {}}
      onDelete={() => {}}
      deleteBlocked
      actions={[{ label: "Mark as Won", icon: CheckIcon, onSelect: () => {} }]}
    />
  ),
}

/** A sidebar with its Search entry, and one pane that holds a list page. */
export const List: Story = {
  tags: ["!autodocs"],
  render: () => <ListPage />,
}

/** A record's page, with its page header and the pane header's breadcrumb back to the list. */
export const Record: Story = {
  tags: ["!autodocs"],
  render: () => <RecordPage />,
}

/** A sidebar with a top bar above the pane, and Search in the top bar. */
export const WithTopBar: Story = {
  tags: ["!autodocs"],
  render: () => <ListPage topBar />,
}

/** A top bar alone, holding the logo, Search, and the account. */
export const TopBarOnly: Story = {
  tags: ["!autodocs"],
  render: () => <ListPage sidebar={false} />,
}

/** The same record's page in Dark. */
export const RecordDark: Story = {
  name: "Record (Dark)",
  tags: ["!autodocs"],
  // In its own frame on the docs page, so its Dark does not reach the other examples.
  parameters: { docs: { story: { inline: false, iframeHeight: 640 } } },
  render: () => (
    <Dark>
      <RecordPage />
    </Dark>
  ),
}

/** On a phone the sidebar is hidden, and the pane fills the screen. */
export const Phone: Story = {
  tags: ["!autodocs"],
  render: () => <RecordPage />,
  globals: { viewport: { value: "mobile1", isRotated: false } },
}
