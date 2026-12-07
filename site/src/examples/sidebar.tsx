import {
  BellIcon,
  Building2Icon,
  CalendarCheckIcon,
  LayoutDashboardIcon,
} from "lucide-react"
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarNotifications,
  SidebarProvider,
  SidebarTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "aperia-ds5"
import { cn } from "@/lib/utils"
import { Anatomy, AnatomyPart } from "../anatomy"
import { DoDont, Example, LiveOptions } from "../blocks"
import { StateCards, forceState } from "../states"

// The Sidebar page's live examples. The page is in the shared-rules form (converted-pages.json), so its Markdown has no
// Anatomy or States: both live here, for people only, and SkillDoc shows each under a heading of its own.

/** The sidebar's parts, numbered like the drawing's markers. */
const PARTS = [
  <AnatomyPart name="Header">
    The band at the top, with the app's logo and name and the button that
    collapses the sidebar.
  </AnatomyPart>,
  <AnatomyPart name="Content">
    The entries, in one group or several. It scrolls when the entries do not
    fit.
  </AnatomyPart>,
  <AnatomyPart name="Group label" optional>
    A small heading over a group of entries.
  </AnatomyPart>,
  <AnatomyPart name="Entry">
    An icon and a name, such as Search, Notifications, or one of the app's
    pages.
  </AnatomyPart>,
  <AnatomyPart name="Footer">
    The band at the foot, with the account.
  </AnatomyPart>,
]

const sidebarAnatomy = (
  <Anatomy
    story="design-language-examples-anatomy--app-sidebar-parts"
    title="A sidebar in an app shell"
    width={800}
    height={520}
    targets={{
      1: { selector: "[data-slot=sidebar-header]", side: "left" },
      2: {
        selector: "[data-slot=sidebar-content]",
        side: "left",
        align: "start",
      },
      3: { selector: "[data-slot=sidebar-group-label]", side: "left" },
      4: {
        selector: '[data-slot=sidebar-menu-item]:has(a[href="/settings"])',
        side: "left",
      },
      5: { selector: "[data-slot=sidebar-footer]", side: "left" },
    }}
    legend={PARTS}
  />
)

/** One menu entry on the sidebar color, in a given state. */
function Entry({
  state,
  current = false,
}: {
  state?: "hover" | "focus"
  current?: boolean
}) {
  return (
    <SidebarProvider className="min-h-0 w-56 rounded-lg bg-sidebar p-2 text-sidebar-foreground">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            isActive={current}
            {...(state ? forceState(state) : {})}
          >
            <Building2Icon />
            <span>Prospects</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarProvider>
  )
}

/** One entry of a given variant and size, on the sidebar's color. */
function Option({
  variant,
  size,
  label = "Prospects",
}: {
  variant?: "default" | "outline"
  size?: "default" | "sm" | "lg"
  label?: string
}) {
  return (
    <SidebarProvider className="min-h-0 w-48 rounded-lg bg-sidebar p-2 text-sidebar-foreground">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton variant={variant} size={size}>
            <Building2Icon />
            <span>{label}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarProvider>
  )
}

/**
 * The sidebar's header and entries drawn in place, open or as the rail, beside a pane with its header. The real
 * `Sidebar` is fixed to the screen's edge, so a drawing gives its parts the same `group` data the sidebar sets, and
 * the parts lay out as they do in the shell. `header` replaces the header, for the rule that leaves it as it comes.
 */
function Strip({
  rail = false,
  header,
  withPane = true,
}: {
  rail?: boolean
  header?: React.ReactNode
  withPane?: boolean
}) {
  return (
    <SidebarProvider
      defaultOpen={!rail}
      className="min-h-0 w-auto max-w-full min-w-0 rounded-xl bg-sidebar p-2 text-sidebar-foreground"
    >
      <div
        data-state={rail ? "collapsed" : "expanded"}
        data-collapsible={rail ? "icon" : ""}
        data-variant="inset"
        className={cn(
          "group flex min-w-0 gap-2",
          !rail && "[--sidebar-gutter:0px]"
        )}
      >
        <div className={cn("flex shrink-0 flex-col", rail ? "w-12" : "w-44")}>
          {header ?? (
            <SidebarHeader>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <span className="flex size-6 shrink-0 items-center justify-center rounded bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
                      A
                    </span>
                    <span className="font-semibold">Sales Portal</span>
                  </SidebarMenuButton>
                  <SidebarTrigger />
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarHeader>
          )}
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive>
                      <Building2Icon />
                      <span>Prospects</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <CalendarCheckIcon />
                      <span>To Do</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </div>
        {withPane && (
          <div className="flex w-32 min-w-0 shrink flex-col rounded-lg bg-background text-foreground">
            <div className="flex h-10 items-center px-3 text-sm">Prospects</div>
          </div>
        )}
      </div>
    </SidebarProvider>
  )
}

/** A header that is taller and has a border of its own: the logo sits off the pane header's line. */
const tallHeader = (
  <SidebarHeader className="h-14 justify-center border-b border-sidebar-border">
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton>
          <span className="flex size-6 shrink-0 items-center justify-center rounded bg-sidebar-primary text-xs font-bold text-sidebar-primary-foreground">
            A
          </span>
          <span className="font-semibold">Sales Portal</span>
        </SidebarMenuButton>
        <SidebarTrigger />
      </SidebarMenuItem>
    </SidebarMenu>
  </SidebarHeader>
)

/** The rail, with the first entry's name in its tooltip, held open: the tooltip the `tooltip` prop draws. */
function Rail({ named }: { named: boolean }) {
  const entry = (
    <SidebarMenuButton>
      <Building2Icon />
      <span>Prospects</span>
    </SidebarMenuButton>
  )
  return (
    <SidebarProvider
      defaultOpen={false}
      className="min-h-0 w-auto rounded-xl bg-sidebar p-2 text-sidebar-foreground"
    >
      <div
        data-state="collapsed"
        data-collapsible="icon"
        data-variant="inset"
        className="group flex w-8 flex-col"
      >
        <SidebarMenu>
          <SidebarMenuItem>
            {named ? (
              <Tooltip open>
                <TooltipTrigger asChild>{entry}</TooltipTrigger>
                <TooltipContent side="right">Prospects</TooltipContent>
              </Tooltip>
            ) : (
              entry
            )}
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <CalendarCheckIcon />
              <span>To Do</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <LayoutDashboardIcon />
              <span>Dashboard</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </div>
    </SidebarProvider>
  )
}

/** One entry with a count, and the pages loading, on the sidebar's color. */
function Unread() {
  return (
    <SidebarProvider className="min-h-0 w-56 rounded-lg bg-sidebar p-2 text-sidebar-foreground">
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarNotifications icon={BellIcon} unread={12} />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarProvider>
  )
}

function Loading() {
  return (
    <SidebarProvider className="min-h-0 w-56 rounded-lg bg-sidebar p-2 text-sidebar-foreground">
      <SidebarMenu>
        {[0, 1, 2].map((at) => (
          <SidebarMenuItem key={at}>
            <SidebarMenuSkeleton showIcon />
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarProvider>
  )
}

export const sidebarExamples = {
  "Entry variants": (
    <LiveOptions
      items={{
        default: <Option />,
        outline: <Option variant="outline" label="Prospects" />,
      }}
    />
  ),
  "Entry sizes": (
    <LiveOptions
      items={{
        sm: <Option size="sm" />,
        default: <Option />,
        lg: <Option size="lg" label="Dana Whitfield" />,
      }}
    />
  ),
  Anatomy: sidebarAnatomy,
  "Layout and sizing": (
    <Example caption="The sidebar open, beside a pane with its header, and collapsed to the rail. The logo's row lines up with the pane header's line.">
      <Strip />
      <Strip rail withPane={false} />
    </Example>
  ),
  "States and feedback": (
    <StateCards
      items={[
        { label: "An entry at rest", node: <Entry /> },
        { label: "Under the pointer", node: <Entry state="hover" /> },
        { label: "With keyboard focus", node: <Entry state="focus" /> },
        { label: "The current page", node: <Entry current /> },
        { label: "Notifications with unread items", node: <Unread /> },
        { label: "The pages loading", node: <Loading /> },
      ]}
    />
  ),
  "Name every entry on the rail": (
    <DoDont
      good={<Rail named />}
      goodNote="the tooltip names the entry on hover and focus"
      bad={<Rail named={false} />}
      badNote="an icon with no name"
    />
  ),
  "Leave the sidebar's bands as they come": (
    <DoDont
      stack
      good={<Strip />}
      goodNote="the logo sits on the pane header's line"
      bad={<Strip header={tallHeader} />}
      badNote="a taller header with a border, so the logo sits lower than the pane header's line"
    />
  ),
}
