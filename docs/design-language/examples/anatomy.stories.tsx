import { useEffect, useRef, useState, type ComponentProps } from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import {
  BellIcon,
  Building2Icon,
  CalendarCheckIcon,
  LayoutDashboardIcon,
  SettingsIcon,
  SquareKanbanIcon,
} from "lucide-react"
import {
  AppAccount,
  AppContent,
  AppHeader,
  AppMain,
  AppPane,
  SidebarNotifications,
  SidebarSearch,
  TopBarSearch,
  Badge,
  CardContent,
  ListToolbar,
  PageHeader,
  SidebarProvider,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TopBar,
  TopBarContent,
  type SortState,
} from "aperia-ds5"
import { formatDate } from "aperia-ds5/format"
import { sortRows, type SortField } from "aperia-ds5/list"
import { TitledCard } from "../recipes"
import { AppSidebar, type AppPageGroup } from "../recipes/app-sidebar"

// Compositions that lay out by the window, drawn in their own frame for an Anatomy drawing (anatomy.tsx, `story`), so
// they show as on a desktop at every width of the docs page. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Anatomy",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

const GROUPS: AppPageGroup[] = [
  {
    items: [
      { href: "/todo", label: "To Do", icon: CalendarCheckIcon },
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboardIcon },
      { href: "/prospects", label: "Prospects", icon: Building2Icon },
      { href: "/pipeline", label: "Pipeline", icon: SquareKanbanIcon },
      { href: "/settings", label: "Settings", icon: SettingsIcon },
    ],
  },
]

// The Sidebar page's drawing shows a group with a label, so every part of a sidebar is marked.
const LABELED_GROUPS: AppPageGroup[] = [
  { items: GROUPS[0].items.filter((item) => item.href !== "/settings") },
  {
    label: "Workspace",
    items: GROUPS[0].items.filter((item) => item.href === "/settings"),
  },
]

// Links in the drawing go nowhere.
const Link = ({ href, ...props }: ComponentProps<"a">) => (
  <a href={href} onClick={(event) => event.preventDefault()} {...props} />
)

/** The app shell on a record's page: the sidebar, a top bar with Search, and one pane with a two-crumb trail. */
export const AppShell: Story = {
  render: () => (
    <SidebarProvider className="h-svh min-h-0">
      <AppSidebar
        name="Aperia Sales Portal"
        groups={[
          {
            items: [
              <SidebarNotifications icon={BellIcon} unread={3} />,
              ...GROUPS[0].items,
            ],
          },
        ]}
        currentPath="/prospects/101"
        link={Link}
        account={
          <AppAccount
            user={{ name: "Dana Whitfield" }}
            detail={<Badge variant="secondary">Sales Manager</Badge>}
          />
        }
      />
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
          <AppHeader
            crumbs={[{ label: "Prospects", href: "/prospects" }]}
            link={Link}
          >
            <AppContent>
              <PageHeader
                title="Northwind Payments"
                subtitle="Card issuing and acquiring, Midwest region"
                properties={[
                  ["Owner", "Dana Whitfield"],
                  ["Stage", <Badge variant="outline">Proposal</Badge>],
                ]}
              />
              <TitledCard title="Details">
                <CardContent className="pb-4 text-sm text-muted-foreground">
                  Monthly volume of $4,200,000 across three card programs.
                </CardContent>
              </TitledCard>
            </AppContent>
          </AppHeader>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  ),
}

/** The sidebar with every part, in a shell with no top bar, so Search is the sidebar's first entry. */
export const AppSidebarParts: Story = {
  render: () => (
    <SidebarProvider className="h-svh min-h-0">
      <AppSidebar
        name="Aperia Sales Portal"
        groups={[
          {
            items: [
              <SidebarSearch onOpen={() => {}} />,
              <SidebarNotifications icon={BellIcon} unread={3} />,
              ...LABELED_GROUPS[0].items,
            ],
          },
          LABELED_GROUPS[1],
        ]}
        currentPath="/prospects/101"
        link={Link}
        account={
          <AppAccount
            user={{ name: "Dana Whitfield" }}
            detail={<Badge variant="secondary">Sales Manager</Badge>}
          />
        }
      />
      <AppMain>
        <AppPane>
          <AppHeader
            crumbs={[{ label: "Prospects", href: "/prospects" }]}
            link={Link}
          >
            <AppContent>
              <PageHeader
                title="Northwind Payments"
                subtitle="Card issuing and acquiring, Midwest region"
                properties={[
                  ["Owner", "Dana Whitfield"],
                  ["Stage", <Badge variant="outline">Proposal</Badge>],
                ]}
              />
              <TitledCard title="Details">
                <CardContent className="pb-4 text-sm text-muted-foreground">
                  Monthly volume of $4,200,000 across three card programs.
                </CardContent>
              </TitledCard>
            </AppContent>
          </AppHeader>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  ),
}

type Queue = { id: number; name: string; open: number; alerted: string }

const QUEUES: Queue[] = [
  { id: 1, name: "Chargeback Review", open: 42, alerted: "2026-11-04" },
  { id: 2, name: "High-Risk Merchants", open: 7, alerted: "2026-11-19" },
  { id: 3, name: "Pricing Exceptions", open: 15, alerted: "2026-11-11" },
  { id: 4, name: "Refund Spikes", open: 3, alerted: "2026-11-21" },
]

const QUEUE_SORTS: SortField<Queue>[] = [
  { value: "name", label: "Name", read: (row) => row.name },
  {
    value: "open",
    label: "Open Alerts",
    read: (row) => row.open,
    starts: "desc",
  },
  {
    value: "alerted",
    label: "Last Alert",
    read: (row) => row.alerted,
    starts: "desc",
  },
]

function SortedList() {
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<SortState>({
    by: "alerted",
    direction: "desc",
  })
  // The drawing shows the panel, so it opens once on load. It is the real panel: a choice reorders the rows.
  const root = useRef<HTMLDivElement>(null)
  const opened = useRef(false)
  useEffect(() => {
    if (opened.current) return
    opened.current = true
    root.current
      ?.querySelector<HTMLButtonElement>('button[aria-label^="Sort"]')
      ?.click()
    // The open panel takes the keyboard focus into this frame. Hand it back to the docs page around the frame.
    const release = setTimeout(() => {
      if (document.activeElement instanceof HTMLElement)
        document.activeElement.blur()
      ;(window.frameElement as HTMLElement | null)?.blur()
    }, 100)
    return () => clearTimeout(release)
  }, [])
  const rows = sortRows(
    QUEUES.filter((row) =>
      row.name.toLowerCase().includes(query.toLowerCase())
    ),
    QUEUE_SORTS,
    sort
  )
  return (
    <div ref={root} className="flex flex-col gap-5 p-6">
      <ListToolbar
        search={{
          placeholder: "Search queues",
          value: query,
          onChange: setQuery,
        }}
        sort={{ fields: QUEUE_SORTS, value: sort, onChange: setSort }}
      />
      <div className="overflow-clip surface">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Name</TableHead>
              <TableHead className="text-right">Open Alerts</TableHead>
              <TableHead className="pr-4">Last Alert</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="pl-4">{row.name}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {row.open}
                </TableCell>
                <TableCell className="pr-4 tabular-nums">
                  {formatDate(row.alerted)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

/** Sort in a list's toolbar with its panel open, sorted by Last Alert, newest first. */
export const Sort: Story = {
  render: () => <SortedList />,
}
