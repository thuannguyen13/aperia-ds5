import { Building2Icon } from "lucide-react"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "aperia-ds5"
import { Anatomy, AnatomyPart } from "../anatomy"
import { LiveOptions } from "../blocks"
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
  States: (
    <StateCards
      items={[
        { label: "Default", node: <Entry /> },
        { label: "Hover", node: <Entry state="hover" /> },
        { label: "Keyboard focus", node: <Entry state="focus" /> },
        { label: "Current page", node: <Entry current /> },
      ]}
    />
  ),
}
