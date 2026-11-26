// url=https://www.figma.com/design/uXivJU4N3R0LWu0mbimHWt/Aperia-Shadcn-Library--Enhanced-?node-id=30513-3122
// source=https://github.com/thuannguyen13/aperia-ds5/blob/main/components/ui/sidebar/sidebar.tsx
// component=Sidebar

import figma from "figma"

// The app's sidebar, built from the Sidebar parts: an app writes it in its own components/layout/app-sidebar.tsx.

const instance = figma.selectedInstance

// Collapsed is no Sidebar prop: the rail is SidebarProvider's state, which `defaultOpen={false}` starts closed.
const collapsed = instance.getPropertyValue("Collapsed") === "True"

// The entries are SidebarMenuButton instances, named "Sidebar / SidebarMenuButton" when open and "nav/<Page>" on the
// rail. Search is the first row, a "SidebarMenuItem" frame whose button is named "SidebarMenuButton", so it is left
// out here: the snippet puts `SidebarSearch` first.
const entries = instance.findLayers(
  (node) =>
    node.type === "INSTANCE" &&
    (node.name === "Sidebar / SidebarMenuButton" ||
      node.name.startsWith("nav/"))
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
              <SidebarNotifications icon={BellIcon} unread={${unread}} />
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

// Open only: the product name beside the "A" mark. The rail has no product name, so the collapsed variant takes the
// fallback. The first text layer is the name; the account's texts come after it, at the foot.
const brandText = collapsed
  ? undefined
  : instance.findLayers((node) => node.type === "TEXT" && node.name !== "A")[0]
const brand =
  brandText && brandText.type === "TEXT"
    ? brandText.textContent
    : "Product Name"

// The footer's exposed "Account" instance (the Account set, 30602:1157) renders through its own template,
// app-account.figma.ts, which reads the name and the role.
const accountInstance = instance.findInstance("Account")
const account =
  accountInstance.type === "INSTANCE"
    ? accountInstance.executeTemplate().example
    : figma.code`<AppAccount user={{ name: "User Name" }} onSignOut={signOut} />`

export default {
  id: "Sidebar",
  imports: [
    'import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarFooter, SidebarRail, SidebarTrigger, SidebarSearch, SidebarNotifications, AppAccount, AppMain } from "aperia-ds5"',
    'import { BellIcon } from "lucide-react"',
  ],
  example: figma.code`<SidebarProvider${collapsed ? " defaultOpen={false}" : ""}>
  <Sidebar variant="inset" collapsible="icon">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton asChild>
            <Link href="/">
              {/* The app's 24px logo */}
              <span className="font-semibold">${brand}</span>
            </Link>
          </SidebarMenuButton>
          <SidebarTrigger />
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarSearch onOpen={openSearch} />
            </SidebarMenuItem>
            {/* Replace PageIcon with each page's Lucide icon, the hrefs with the app's routes, and mark the current page with isActive. */}
            ${items}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter>
      ${account}
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
  <AppMain>{/* The panes */}</AppMain>
</SidebarProvider>`,
}
