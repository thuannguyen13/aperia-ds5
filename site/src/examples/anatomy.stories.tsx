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
  AppPaneContent,
  AppPaneHeader,
  AppPaneHeaderContent,
  AppMain,
  AppPane,
  SidebarNotifications,
  SidebarSearch,
  Badge,
  CardContent,
  ListToolbar,
  PageHeader,
  SidebarProvider,
  type SortState,
} from "aperia-ds5"
import { type SortField } from "aperia-ds5/list"
import { PaneBreadcrumb, TitledCard } from "../recipes"
import {
  AppSidebar,
  type AppPage,
  type AppPageGroup,
} from "../recipes/app-sidebar"
import { SidebarAccount } from "../recipes/account-menu"

// Compositions that lay out by the window, drawn in their own frame for an Anatomy drawing (anatomy.tsx, `story`), so
// they show as on a desktop at every width of the docs page. Hidden from the sidebar.

const meta: Meta = {
  title: "Design Language/Examples/Anatomy",
  tags: ["!dev", "!autodocs"],
  parameters: { layout: "fullscreen" },
}

export default meta
type Story = StoryObj

const PAGES: AppPage[] = [
  { href: "/todo", label: "To Do", icon: CalendarCheckIcon },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboardIcon },
  { href: "/items", label: "Items", icon: Building2Icon },
  { href: "/board", label: "Board", icon: SquareKanbanIcon },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
]

// The Sidebar page's drawing shows a group with a label, so every part of a sidebar is marked.
const LABELED_GROUPS: AppPageGroup[] = [
  { items: PAGES.filter((item) => item.href !== "/settings") },
  {
    label: "Workspace",
    items: PAGES.filter((item) => item.href === "/settings"),
  },
]

// Links in the drawing go nowhere.
const Link = ({ href, ...props }: ComponentProps<"a">) => (
  <a href={href} onClick={(event) => event.preventDefault()} {...props} />
)

/** The sidebar with every part, in a shell with no top bar, so Search is the sidebar's first entry. */
export const AppSidebarParts: Story = {
  render: () => (
    <SidebarProvider className="h-svh min-h-0">
      <AppSidebar
        name="Aperia App"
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
        currentPath="/items/101"
        link={Link}
        account={
          <SidebarAccount user={{ name: "Dana Whitfield" }} detail="Manager" />
        }
      />
      <AppMain>
        <AppPane>
          <AppPaneHeader>
            <AppPaneHeaderContent>
              <PaneBreadcrumb
                crumbs={[{ label: "Items", href: "/items" }]}
                title="North Office"
                link={Link}
              />
            </AppPaneHeaderContent>
          </AppPaneHeader>
          <AppPaneContent>
            <PageHeader
              title="North Office"
              subtitle="Item #101"
              properties={[
                ["Owner", "Dana Whitfield"],
                ["Status", <Badge variant="outline">Open</Badge>],
              ]}
            />
            <TitledCard title="Details">
              <CardContent className="pb-4 text-sm text-muted-foreground">
                An amount of $4,200,000 across three programs.
              </CardContent>
            </TitledCard>
          </AppPaneContent>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  ),
}

type Queue = { name: string; open: number; alerted: string }

const QUEUE_SORTS: SortField<Queue>[] = [
  { value: "name", label: "Name", read: (row) => row.name },
  {
    value: "open",
    label: "Open Alerts",
    read: (row) => row.open,
  },
  {
    value: "alerted",
    label: "Last Alert",
    read: (row) => row.alerted,
  },
]

function SortedList() {
  const [sort, setSort] = useState<SortState>({
    by: "alerted",
    direction: "desc",
  })
  // The drawing shows the menu, so it opens once on load. It is the real menu.
  const root = useRef<HTMLDivElement>(null)
  const opened = useRef(false)
  useEffect(() => {
    if (opened.current) return
    opened.current = true
    // The toolbar renders the button twice (a phone's icon and a desktop's), one of them hidden: open the one that shows.
    ;[
      ...(root.current?.querySelectorAll<HTMLButtonElement>(
        'button[aria-label^="Sort"]'
      ) ?? []),
    ]
      .find((button) => button.getBoundingClientRect().width > 0)
      // A menu button opens on the press itself, as a pointer's down does, not on a click.
      ?.dispatchEvent(
        new PointerEvent("pointerdown", { bubbles: true, button: 0 })
      )
    // A drawing, so the toolbar behind the open menu is inert: the menu hides the rest of the frame from a screen reader
    // while it is open, as every menu does, and nothing hidden may stay reachable.
    root.current?.setAttribute("inert", "")
    // The open menu takes the keyboard focus into this frame. Hand it back to the docs page around the frame.
    const release = setTimeout(() => {
      if (document.activeElement instanceof HTMLElement)
        document.activeElement.blur()
      ;(window.frameElement as HTMLElement | null)?.blur()
    }, 100)
    return () => clearTimeout(release)
  }, [])
  return (
    <div ref={root} className="w-[40rem] p-6">
      <ListToolbar
        sort={{ fields: QUEUE_SORTS, value: sort, onChange: setSort }}
      />
    </div>
  )
}

/** Sort in a list's toolbar with its menu open, sorted by Last Alert, newest first. */
export const Sort: Story = {
  render: () => <SortedList />,
}
