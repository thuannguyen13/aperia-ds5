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
import {
  AppSidebar,
  type AppPage,
} from "@/docs/design-language/recipes/app-sidebar"
import { AppAccount } from "./app-account"
import { AppContent } from "./app-content"
import { AppMain, AppPane } from "./app-main"
import { AppHeader, PageHeader, type AppCrumbs } from "./app-header"
import { RecordActions } from "./record-actions"
import { opensOnClick } from "./open-record"
import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card, CardHeader, CardTitle } from "../card/card"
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
import { SidebarProvider } from "../sidebar/sidebar"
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

// The app's sidebar is the docs example (docs/design-language/recipes/app-sidebar.tsx), as an app writes its own.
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

// Links in a story go nowhere.
const StoryLink = ({ href, ...props }: React.ComponentProps<"a">) => (
  <a href={href} onClick={(event) => event.preventDefault()} {...props} />
)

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
        <AppSidebar
          name="Aperia Sales Portal"
          currentPath={path}
          link={StoryLink}
          groups={[
            {
              items: [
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
              ],
            },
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
        subtitle="Card issuing and acquiring, Midwest region"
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
          ["Next Step", "Pricing review, Dec 2"],
        ]}
      />
      <ProspectsTable onOpen={() => {}} />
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

const meta: Meta = {
  title: "Components/Navigation/App Shell",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "The Aperia app shell, with a sidebar, a top bar, and panes that hold the pages.",
      },
    },
  },
}

export default meta
type Story = StoryObj

export const List: Story = { render: () => <ListPage /> }

export const Record: Story = { render: () => <RecordPage /> }

/** A sidebar with a top bar above the pane, and Search in the top bar. */
export const WithTopBar: Story = {
  render: () => <ListPage topBar />,
}

/** A top bar alone, holding the logo, Search, and the account. */
export const TopBarOnly: Story = {
  render: () => <ListPage sidebar={false} />,
}

export const RecordDark: Story = {
  name: "Record (Dark)",
  render: () => (
    <Dark>
      <RecordPage />
    </Dark>
  ),
}

export const Phone: Story = {
  render: () => <RecordPage />,
  globals: { viewport: { value: "mobile1", isRotated: false } },
}
