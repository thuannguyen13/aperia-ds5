import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  BellIcon,
  Building2Icon,
  CalendarCheckIcon,
  CheckIcon,
  ChevronsUpDownIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  SettingsIcon,
  SquareKanbanIcon,
} from "lucide-react"

import { SidebarNotifications, SidebarSearch } from "../sidebar/sidebar-entries"
import { AppPaneContent } from "./app-content"
import { AppMain, AppPane } from "./app-main"
import {
  AppPaneHeader,
  AppPaneHeaderContent,
  PageHeader,
  type AppCrumbs,
} from "./app-header"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbTrail,
} from "../breadcrumb/breadcrumb"
import { RecordActions } from "./record-actions"
import { RecordLink } from "../table/record-link"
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

const ACCOUNT_ITEMS = (
  <DropdownMenuItem>
    <BellIcon />
    Notification Settings
  </DropdownMenuItem>
)
const ROLE = "Sales Manager"

// The app's breadcrumb, built from the Breadcrumb parts as Page Layout's recipe (PaneBreadcrumb) builds it.
function PaneBreadcrumb({
  crumbs = [],
  title,
  link: Link,
}: {
  crumbs?: AppCrumbs
  title: string
  link: React.ElementType
}) {
  return (
    <Breadcrumb>
      <BreadcrumbTrail crumbs={crumbs} link={Link}>
        <BreadcrumbList>
          {crumbs.map((crumb, at) => (
            <React.Fragment key={at}>
              <BreadcrumbItem className="max-md:hidden">
                <BreadcrumbLink asChild>
                  <Link href={crumb.href}>{crumb.label}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="max-md:hidden" />
            </React.Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </BreadcrumbTrail>
    </Breadcrumb>
  )
}

function Shell({
  path,
  crumbs,
  title,
  topBar,
  sidebar = true,
  children,
}: {
  /** Search and Notifications in a top bar above the pane, in place of the sidebar's entries. */
  topBar?: boolean
  /** Without a sidebar, the top bar holds the logo, Search and the account. */
  sidebar?: boolean
  path: string
  crumbs?: AppCrumbs
  /** The page's own name, the breadcrumb's last crumb. */
  title: string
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
            // Notifications follows the user's To Do; with a top bar, it sits there instead.
            ...(topBar
              ? []
              : [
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
                ]),
            ...PAGES,
          ]}
          account={
            <SidebarAccount
              name="Dana Whitfield"
              detail={ROLE}
              items={ACCOUNT_ITEMS}
            />
          }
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
              <TopBarEnd>
                <TopBarAccount
                  name="Dana Whitfield"
                  detail={ROLE}
                  items={ACCOUNT_ITEMS}
                />
              </TopBarEnd>
            </TopBar>
          ) : (
            topBar && (
              // Search and Notifications sit in the top bar, and the sidebar holds the pages. On a phone the same bar
              // is the phone bar, with the sidebar's button first.
              <TopBar>
                <TopBarContent>
                  <TopBarSearch onOpen={() => setSearching(true)} />
                </TopBarContent>
                <TopBarEnd>
                  <TopBarNotifications unread={3} />
                </TopBarEnd>
              </TopBar>
            )
          )
        }
      >
        <AppPane>
          <AppPaneHeader>
            <AppPaneHeaderContent>
              <PaneBreadcrumb crumbs={crumbs} title={title} link={StoryLink} />
            </AppPaneHeaderContent>
          </AppPaneHeader>
          <AppPaneContent>{children}</AppPaneContent>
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
            <TableHead>Name</TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Stage</TableHead>
            <TableHead className="text-right">Monthly Volume</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {PROSPECTS.map((row) => (
            <TableRow key={row.id}>
              <TableCell>
                <RecordLink onClick={() => onOpen(row.name)}>
                  {row.name}
                </RecordLink>
              </TableCell>
              <TableCell>{row.owner}</TableCell>
              <TableCell>
                <Badge variant="outline">{row.stage}</Badge>
              </TableCell>
              <TableCell className="text-right tabular-nums">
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
    <Shell
      path="/prospects"
      crumbs={[]}
      title="Prospects"
      topBar={topBar}
      sidebar={sidebar}
    >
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
      title="Northwind Payments"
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

/** The account at the top bar's end, as an app builds it: the picture alone, whose menu drops below it. */
function TopBarAccount({
  name,
  detail,
  items,
}: {
  name: string
  detail?: string
  items?: React.ReactNode
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account, ${name}`}
        className="flex shrink-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
      >
        <Avatar>
          <AvatarFallback>{getInitials(name)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <AccountMenu name={name} detail={detail} items={items} side="bottom" />
    </DropdownMenu>
  )
}

/** Notifications in the top bar: an icon button in the sidebar's colors with the unread count, 40px on a touch screen. */
function TopBarNotifications({ unread }: { unread: number }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Notifications, ${unread} unread`}
          className="relative text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground pointer-coarse:size-10"
        >
          <BellIcon />
          <span
            aria-hidden
            className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-medium text-white tabular-nums"
          >
            {unread}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} className="text-sm">
        The app's notifications panel.
      </PopoverContent>
    </Popover>
  )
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
      subcomponents: { AppPaneHeader, PageHeader, RecordActions },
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
            <AppPaneHeader>
              <AppPaneHeaderContent>
                {/* The app's breadcrumb, from its routes. */}
                <Breadcrumb>
                  <BreadcrumbList>
                    <BreadcrumbItem>
                      <BreadcrumbLink href="/prospects">
                        Prospects
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>Northwind Payments</BreadcrumbPage>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </AppPaneHeaderContent>
            </AppPaneHeader>
            <AppPaneContent>
              <PageHeader title="Northwind Payments" />
            </AppPaneContent>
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
            <PageHeader title="Prospects" />
          </AppPaneContent>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  ),
}

/** Beside a sidebar, the top bar holds what applies to every page, such as Search and Notifications; the sidebar holds the pages. */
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
            <TopBarEnd>
              <TopBarNotifications unread={3} />
            </TopBarEnd>
          </TopBar>
        }
      >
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
            <PageHeader title="Prospects" />
          </AppPaneContent>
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
              <TopBarAccount name="Dana Whitfield" />
            </TopBarEnd>
          </TopBar>
        }
      >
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
            <PageHeader title="Prospects" />
          </AppPaneContent>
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

/**
 * The account alone, as at the end of a top bar, built from Avatar and DropdownMenu. Its menu holds the app's own
 * items and Log Out.
 */
export const Account: Story = {
  render: () => <TopBarAccount name="Dana Whitfield" items={ACCOUNT_ITEMS} />,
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

/** A sidebar with a top bar above the pane: Search and Notifications in the top bar, and the pages in the sidebar. */
export const WithTopBar: Story = {
  tags: ["!autodocs"],
  render: () => <ListPage topBar />,
}

/** The same shell on a phone: the top bar is the phone bar, with the sidebar's button first, then Search and Notifications. */
export const WithTopBarPhone: Story = {
  name: "With Top Bar (Phone)",
  tags: ["!autodocs"],
  render: () => <ListPage topBar />,
  globals: { viewport: { value: "mobile1", isRotated: false } },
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
