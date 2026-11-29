# Sidebar

A sidebar lets people move between the pages of an app and reach Search, Notifications, and their account.

## When to use

- The navigation of an app whose shell has a sidebar, with its pages, Search, Notifications, and the account.

## When not to use

- For the pages of an app with a top bar alone, use a [Navigation Menu](navigation-menu.md) in the [Top Bar](top-bar.md).
- For views of one page, use [Tabs](tabs.md).
- For the trail to the current page, use the pane header's breadcrumb. See [Breadcrumb](breadcrumb.md).

## Principles

- The sidebar runs down the left edge of every screen, and people can collapse it to a rail of icons.
- The app's logo and name sit at the top of the sidebar, and selecting them opens the home page.
- Search, when the sidebar has it, is the first entry, and Notifications shows its unread count.
- Every entry shows an icon and a name, and the entry of the current page is highlighted.
- The account sits at the foot of the sidebar and shows the user's name over their email or role. Its menu ends with
  the theme and Log Out.
- On a phone and a narrow tablet, the sidebar is hidden, and a button at the start of the pane header opens it.

## The app decides

- Which pages the sidebar lists, with their names and icons.
- Whether the pages sit in one group, or in several groups with a label over each.
- Whether the app has Search and Notifications, and whether Search sits in the sidebar or in the top bar.
- Whether Notifications follows Search or a personal work list, such as To Do.
- The app's own items in the account menu, such as Notification Settings.
- Whether an entry opens a submenu of pages.

## Options

### Frames

The `variant` of `Sidebar`.

| Variant | Frame | For |
|---|---|---|
| `sidebar` | A panel flush with the screen's edge, with a border | A sidebar of a plain shell with no frame around the pane |
| `floating` | A rounded panel with a gap around it and a shadow | A sidebar that floats over the page |
| `inset` | A panel in a frame beside the pane, with the Aperia look | Every Aperia app's sidebar |

### Collapse modes

The `collapsible` of `Sidebar`.

| Collapse | What collapsing does | For |
|---|---|---|
| `offcanvas` | The sidebar slides off the screen | A sidebar people open only when they need it |
| `icon` | The sidebar shrinks to a rail of icons | A sidebar people use all day, so its entries stay one click away |
| `none` | The sidebar never collapses | A sidebar that stays open at every width |

### Entry variants

The `variant` of `SidebarMenuButton`.

| Variant | Look | For |
|---|---|---|
| `default` | Plain, with a fill on hover | Every entry that opens a page, Search, or Notifications |
| `outline` | A border and the page's fill | An entry that stands apart from the pages, such as a button that starts something |

### Entry sizes

The `size` of `SidebarMenuButton`.

| Size | Height | For |
|---|---|---|
| `sm` | 28 | An entry shorter than a page's. No Aperia entry uses it. |
| `default` | 32 | Every entry of a page, Search, or Notifications |
| `lg` | 48 | A row of two lines. The account sets it itself. |

## Choosing a frame

| Rule | Why |
|---|---|
| Use `inset` for every Aperia sidebar. | Only its parts take the Aperia look, with the bands, the full-width entries, and the two edges. |

## Choosing a collapse mode

| Rule | Why |
|---|---|
| Use `icon` for every Aperia sidebar. | The rail keeps each page one click away, and its tooltip names the entry. |

## Choosing an entry variant

| Rule | Why |
|---|---|
| Use `default` for every entry. | `outline` fills with the page's color, so its label disappears on the Light sidebar. |

## Choosing an entry size

| Rule | Why |
|---|---|
| Use `default` for every entry of a page, Search, and Notifications. | It lines up with the rows of the header and the footer. |

## Rules

### 1. Build the sidebar from the library's parts

A sidebar built any other way has no rail and no phone panel, and its parts sit where no other Aperia app has them.
See [Color](../foundations/color.md) for the sidebar's color.

- **Do:** Build a sidebar with submenus from the library's parts too.
- **Don't:** Build a sidebar from a plain panel and links, or give it a color of its own.

### 2. Give every entry a tooltip with its name

On the rail an entry shows only its icon, so its tooltip is the only name people see.

- **Do:** Give the Prospects entry `tooltip="Prospects"`.
- **Don't:** Leave an entry with no tooltip.

### 3. Leave the sidebar's parts as they come

A height, padding, or border set on a part moves the logo or the entries off the line they share with the pane header.

- **Do:** Build the header from `SidebarHeader` as it is.
- **Don't:** Set a taller height or a border on `SidebarHeader`.

## Composition

- Each app writes its own sidebar in `components/layout/app-sidebar.tsx`. It is a `Sidebar` inside
  `SidebarProvider`, beside [`AppMain`](app-shell.md). Its `inset` variant gives the parts the Aperia look, and
  `collapsible="icon"` collapses it to the rail.
- `SidebarHeader` holds one `SidebarMenuItem` with the logo and the product's name in a `SidebarMenuButton`, then
  `SidebarTrigger`. The parts lay out the row, and on the rail only the trigger shows.
- `SidebarContent` holds one or more `SidebarGroup`s of `SidebarMenuButton` entries. An entry takes `asChild` around the app's router link, and `isActive` when the route equals or sits under its path.
- `SidebarFooter` holds `AppAccount`, with the user's email or a role [`Badge`](badge.md) as its `detail`.
- `SidebarSearch` and `SidebarNotifications` are the Search and Notifications entries, each in a `SidebarMenuItem`.
  They open the app's own search dialog and notifications panel. `SidebarNotifications` goes inside the app's
  [`PopoverTrigger`](popover.md). See [Global Search](../patterns/global-search.md) and
  [Notifications](../patterns/notifications.md).

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:188140972d1b -->

Guidance: [App Shell](../foundations/app-shell.md)

## Usage

```tsx
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarContent,
  SidebarGroup,
  SidebarFooter,
  AppAccount,
  SidebarRail,
  AppMain,
} from "aperia-ds5"
```

```tsx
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
      <AppAccount
        user={{ name: "Dana Whitfield" }}
        detail="dana.whitfield@aperia.com"
        onSignOut={() => {}}
      />
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
  <AppMain>{children}</AppMain>
</SidebarProvider>
```

## Examples

The examples share this code.

```tsx
import * as React from "react"
import {
  CalendarCheckIcon,
  LayoutDashboardIcon,
  Building2Icon,
  SquareKanbanIcon,
} from "lucide-react"
import {
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarTrigger,
  SidebarContent,
  SidebarFooter,
  AppAccount,
  Badge,
  SidebarRail,
  AppMain,
  AppPane,
  AppHeader,
  AppContent,
} from "aperia-ds5"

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
          <AppAccount
            user={{ name: "Dana Whitfield" }}
            detail={<Badge variant="secondary">Sales Manager</Badge>}
            onSignOut={() => {}}
          />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <AppMain>
        <AppPane>
          <AppHeader fallback="Prospects">
            <AppContent>
              <p className="text-sm text-muted-foreground">
                The page's content.
              </p>
            </AppContent>
          </AppHeader>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  )
}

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
```

### Default

A sidebar built from its parts, with the current page filled and the account in the footer.

```tsx
import { SidebarGroup, SidebarGroupContent, SidebarMenu } from "aperia-ds5"

export function SidebarDemo() {
  return (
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
  )
}
```

### Collapsed

Collapsed to the rail: each entry shows its icon, and its name in a tooltip. The account shows its picture.

```tsx
import { SidebarGroup, SidebarGroupContent, SidebarMenu } from "aperia-ds5"

export function SidebarCollapsed() {
  return (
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
  )
}
```

### With Group Labels

Groups with labels, the second with an action at the label's end that ends on the entries' right-hand line.

```tsx
import { PlusIcon, UsersIcon, SettingsIcon } from "lucide-react"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarGroupAction,
} from "aperia-ds5"

export function SidebarWithGroupLabels() {
  return (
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
  )
}
```

### With Submenus

Entries that open a list of subpages, each in a `Collapsible`. The current subpage is filled.

```tsx
import { ChevronRightIcon, Building2Icon, BellIcon } from "lucide-react"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  Collapsible,
  SidebarMenuItem,
  CollapsibleTrigger,
  SidebarMenuButton,
  CollapsibleContent,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "aperia-ds5"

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

export function SidebarWithSubmenus() {
  return (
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
  )
}
```

### Loading

While the app loads its pages, each entry is a skeleton at the entry's own height.

```tsx
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSkeleton,
} from "aperia-ds5"

export function SidebarLoading() {
  return (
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
  )
}
```

## Props

### Sidebar

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `side` | `"left" \| "right"` | `"left"` | The screen edge it sits on. |
| `variant` | `"sidebar" \| "floating" \| "inset"` | `"sidebar"` | Its frame; "inset" is the Aperia sidebar, set in a frame beside the pane. |
| `collapsible` | `"offcanvas" \| "icon" \| "none"` | `"offcanvas"` | How it collapses; "icon" leaves a rail of icons. |

### SidebarProvider

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultOpen` | `boolean` | `true` | Whether the sidebar starts open, for a sidebar that keeps its own state. |
| `open` | `boolean` |  | Whether the sidebar is open, for an app that opens and closes it itself. |
| `onOpenChange` | `(open: boolean) => void` |  | Called when the sidebar opens or collapses. |

### SidebarMenuButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Renders its child, such as the app's link, with the entry's look. |
| `isActive` | `boolean` | `false` | Marks the entry of the current page. |
| `tooltip` | `string \| React.ComponentProps<typeof TooltipContent>` |  | The entry's name on the collapsed rail. |
| `variant` | `VariantProps<typeof sidebarMenuButtonVariants>["variant"]` | `"default"` | The entry's look; "outline" adds a border. |
| `size` | `VariantProps<typeof sidebarMenuButtonVariants>["size"]` | `"default"` | The entry's height; "lg" fits a picture with two lines, such as the account. |

### SidebarMenuSubButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Renders its child, such as the app's link, with the subentry's look. |
| `size` | `"sm" \| "md"` | `"md"` | The subentry's text size. |
| `isActive` | `boolean` | `false` | Marks the subentry of the current page. |

### SidebarMenuSkeleton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `showIcon` | `boolean` | `false` | Adds a square for the entry's icon. |

### SidebarSearch

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onOpen` (required) | `() => void` |  | Opens the app's search dialog, on a click and on ⌘K. |
| `label` | `string` | `"Search"` | The entry's name. |

### SidebarNotifications

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `unread` | `number` | `0` | How many notifications are unread; none shows no count. |
| `label` | `string` | `"Notifications"` | The entry's name. |
| `icon` (required) | `ComponentType<IconProps> \| ReactElement<IconProps>` |  | The entry's icon, such as `BellIcon`. |
