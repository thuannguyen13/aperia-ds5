// url=https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=30513-3122
// source=https://github.com/thuannguyen13/aperia-ds5/blob/main/components/ui/sidebar/sidebar.tsx
// component=Sidebar

import figma from "figma"

// The app's sidebar, built from the Sidebar parts: an app writes it in its own components/layout/app-sidebar.tsx.

const instance = figma.selectedInstance

// Collapsed is no Sidebar prop: the rail is SidebarProvider's state, which `defaultOpen={false}` starts closed.
const collapsed = instance.getPropertyValue("Collapsed") === "True"

// The entries are SidebarMenuButton instances, named "Sidebar / SidebarMenuButton" when open and "nav/<Page>" on the
// rail. The Search entry's own button sits in its "nav/Search" frame as "SidebarMenuButton" and is left out: the
// snippet puts `AppSidebarSearch` first.
const entries = instance.findLayers(
  (node) =>
    node.type === "INSTANCE" &&
    (node.name === "Sidebar / SidebarMenuButton" ||
      (node.name.startsWith("nav/") && node.name !== "nav/Search"))
)
const labels = entries.map((node) =>
  node.type === "INSTANCE" ? node.getString("Text") : ""
)

const slug = (label: string) =>
  "/" +
  label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

// Only Notifications shows its badge in Figma; the count is a sample. A count such as "99+" is shown by the component
// from the number, so the snippet takes the number alone.
const notificationsEntry = entries[labels.indexOf("Notifications")]
const unread =
  (notificationsEntry && notificationsEntry.type === "INSTANCE"
    ? Number.parseInt(notificationsEntry.getString("Badge Text"), 10)
    : 0) || 0

// One menu item per entry, in Figma's order: Notifications where it sits, each page as a link.
const item = (label: string) =>
  label === "Notifications"
    ? `<SidebarMenuItem>
              <AppSidebarNotifications icon={BellIcon} unread={${unread}} />
            </SidebarMenuItem>`
    : `<SidebarMenuItem>
              <SidebarMenuButton asChild tooltip=${JSON.stringify(label)}>
                <Link href="${slug(label)}">
                  <PageIcon />
                  <span>${label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>`
const items = labels.map(item).join("\n            ")

// Open only: the product name beside the "A" mark, and the user's name and role at the foot.
// The rail has no product name, so the collapsed variant takes the fallback.
const brandText = collapsed
  ? undefined
  : instance.findLayers(
      (node) =>
        node.type === "TEXT" && node.name !== "A" && node.name !== "user name"
    )[0]
const brand =
  brandText && brandText.type === "TEXT"
    ? brandText.textContent
    : "Product Name"
const userText = instance.findText("user name")
const userName = userText.type === "TEXT" ? userText.textContent : "User Name"
const roleBadge = instance.findInstance("role badge")
const role =
  roleBadge.type === "INSTANCE" ? roleBadge.getString("Badge Text") : undefined

export default {
  id: "Sidebar",
  imports: [
    'import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarRail, SidebarToggle, AppSidebarSearch, AppSidebarNotifications, AppAccount, AppMain } from "aperia-ds5"',
    'import { BellIcon } from "lucide-react"',
  ],
  example: figma.code`<SidebarProvider${collapsed ? " defaultOpen={false}" : ""}>
  <Sidebar variant="inset" collapsible="icon">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem className="flex items-center gap-1">
          {/* The full header row, which hides the name on the rail, is in the Sidebar page's app sidebar example. */}
          <SidebarMenuButton size="lg" asChild>
            <Link href="/">
              {/* The app's 24px logo */}
              <span className="font-semibold">${brand}</span>
            </Link>
          </SidebarMenuButton>
          <SidebarToggle rail />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <AppSidebarSearch onOpen={openSearch} />
            </SidebarMenuItem>
            {/* Replace PageIcon with each page's Lucide icon, the hrefs with the app's routes, and mark the current page with isActive. */}
            ${items}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter>
      <AppAccount user={{ name: ${JSON.stringify(userName)}${role ? `, role: ${JSON.stringify(role)}` : ""} }} onSignOut={signOut} />
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
  <AppMain>{/* The panes */}</AppMain>
</SidebarProvider>`,
}
