# Sidebar

A sidebar keeps an app's pages, Search, Notifications, and the account in reach while people work, so they can move between pages without leaving what they are doing.

## When to use

Use a sidebar when all of these hold:
- The app has several pages that people move between all day, so its navigation stays in view beside the work.
- The pages read as a column of short names, in one group or several.
- Search, Notifications, and the account belong with the navigation, rather than across the top.

It fits the shell of a product with many pages, such as Prospects, Pipeline, and To Do. A shell can also hold a top bar beside it, for controls that apply to every page.

## When not to use

- For the pages of an app whose shell has a top bar alone, put them in the [Top Bar](top-bar.md). A sidebar spends width and keeps every page in view, and a top bar spends height instead.
- For the views of one page, such as the tabs of a record, use [Tabs](tabs.md). A sidebar entry opens a page of its own.
- For the trail that shows where the current page sits, use the pane header's breadcrumb. See [Breadcrumb](breadcrumb.md).

## Principles

- The app's logo and name sit at the top of the sidebar, and selecting them opens the home page.
- Search, when the sidebar has it, is the first entry. Notifications comes next, or after a personal work list such as To Do.
- In the open sidebar, an entry shows an icon and a name.
- The account sits at the foot of the sidebar and shows the user's name over their email or role. Its menu ends with the theme and Log Out.
- On a phone and a narrow tablet, the button that opens the sidebar sits at the start of the pane header.

## Behavior

### Layout and sizing

- The sidebar runs down the left edge of the screen, beside the pane. Its header stays at the top and its footer at the foot, and only the entries between them scroll.
- The sidebar is 256 wide. Collapsed to the rail it is 64 wide. Each entry shows its icon alone, with its name in a tooltip, and the logo's name, the group labels, and an entry's count give way.
- Below 768 wide, the sidebar leaves the screen, and the button in the pane header opens it as a panel over the page.
- Entries in a group sit under its label. A sidebar with one group has no label.

### Interaction

- The button in the sidebar's header collapses and expands it, and keeps focus. Its name changes between "Close sidebar" and "Open sidebar". Ctrl B, or ⌘B on a Mac, does the same from anywhere on the page, and on a phone it opens and closes the panel.
- A click on the sidebar's right edge also collapses and expands it. The edge is out of the Tab order, so the header's button is the keyboard's way.
- The sidebar stores whether it is open for a week, and does not read the choice back. A page that reloads starts open unless the app reads it.
- Tab visits the logo, the header's button, each entry in order, and then the account. A rail has the same stops, and an entry shows its name in a tooltip on hover and on keyboard focus.
- An entry that opens a list of pages opens and closes on a click or Enter, and a screen reader hears whether it is open. Tab then moves into the list. A rail hides the list.
- Search opens the app's search on a click and on Ctrl K or ⌘K from anywhere, a field included. Notifications shows its unread count, up to "99+", and on the rail the same count moves to the icon's corner.
- On a phone, the panel opens from the left edge with focus on its "Close sidebar" button. A click outside it, or that button, closes it. Choosing an entry leaves it open.
- On a phone, the first Escape with focus on an entry closes that entry's tooltip, and the second closes the panel. Focus then lands at the start of the page, not on the button that opened it.
- A screen reader hears the panel as a dialog named "Sidebar". It gets no mark on the entry of the current page.

### States and feedback

| State | What people see | What people can do |
|---|---|---|
| Open | Each entry with its icon and name, the current page filled | Open a page, or collapse the sidebar |
| Rail | Icons alone, with each name in a tooltip | Open a page, hover or focus an entry to read its name, or expand the sidebar |
| Panel on a phone | The sidebar over the page, from the left edge | Open a page, or close the panel |
| Current page | The entry filled in the sidebar's primary colors | Open another page |
| Unread | A count at the entry's end, and on the icon's corner on the rail | Open the notifications |
| Loading | A bar at each entry's place, where the names will be | Wait |

## The app decides

- Which pages the sidebar lists, with their names and icons.
- Whether the pages sit in one group, or in several groups with a label over each.
- Whether the app has Search and Notifications, and whether Search sits in the sidebar or in the top bar.
- Whether Notifications follows Search or a personal work list, such as To Do.
- The app's own items in the account menu, such as Notification Settings.
- Whether an entry opens a list of pages.
- Whether the sidebar starts open or as people last left it.
- Whether choosing an entry closes the panel on a phone.

## Options

### Frames

The `variant` of `Sidebar`.

| Variant | Frame | For |
|---|---|---|
| `sidebar` | A panel flush with the screen's edge, with a border | A shell with no frame around the pane |
| `floating` | A rounded panel with a gap around it and a shadow | A sidebar that floats over the page |
| `inset` | A panel in a frame beside the pane, with the Aperia look | A sidebar in the Aperia shell |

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
| `default` | Plain, with a fill on hover | An entry that opens a page, Search, or Notifications |
| `outline` | An edge and no fill | An entry that stands apart from the pages, such as a button that starts something |

### Entry sizes

The `size` of `SidebarMenuButton`.

| Size | Height | For |
|---|---|---|
| `sm` | 28 | A compact entry, such as a subpage |
| `default` | 32 | An entry of a page, Search, or Notifications |
| `lg` | 48 | A row of two lines, such as the account |

## Choosing a frame

| Rule | Why |
|---|---|
| Use `inset` for an Aperia sidebar. | Only its parts take the Aperia look, with the bands, the full-width entries, and the two edges. |

## Choosing a collapse mode

| Rule | Why |
|---|---|
| Use `icon` for an Aperia sidebar. | The rail keeps each page one click away, and its tooltip names the entry. |

## Choosing an entry variant

| Rule | Why |
|---|---|
| Use `default` for the entries of a menu. | The entries of a menu are alike, and an edge around one reads as a button apart from the pages. |

## Choosing an entry size

| Rule | Why |
|---|---|
| Use `default` for the entries of a page, Search, and Notifications. | It lines up with the rows of the header and the footer. |

## Rules

### Name every entry on the rail

On the rail an entry shows only its icon, so its tooltip is the only name people see.

- **Do:** Give each entry a name that shows on the rail, such as Prospects.
- **Don't:** Leave an entry that shows an icon with no name on the rail.

### Leave the sidebar's bands as they come

A height, padding, border, or divider added to the header or the footer moves the logo or the entries off the line they share with the pane header. A sidebar with a top bar then has no common line.

- **Do:** Build the header and the footer from their parts as they are, such as a header with the logo and the button.
- **Don't:** Make the header taller, give it a border, or draw a divider under it.

## Composition

- Each app writes its own sidebar in `components/layout/app-sidebar.tsx`, from the library's parts. A sidebar built from a plain panel has no rail and no phone panel, and no other Aperia app has its parts in the same places.
- It is a `Sidebar` inside `SidebarProvider`, beside [`AppMain`](app-shell.md). Its `inset` variant gives the parts the Aperia look, and `collapsible="icon"` collapses it to the rail.
- A `nav` with `aria-label="Main"` wraps the sidebar's content, because `Sidebar` is a plain panel and a screen reader jumps to a landmark.
- `SidebarHeader` holds one `SidebarMenuItem` with the logo and the product's name in a `SidebarMenuButton`, then `SidebarTrigger`. The parts lay out the row, and on the rail only the trigger shows.
- `SidebarContent` holds one or more `SidebarGroup`s of `SidebarMenuButton` entries. An entry takes `asChild` around the app's router link, `isActive` when the route equals or sits under its path, and `tooltip` with its name for the rail.
- An entry that opens a list of pages is a `Collapsible` around a `SidebarMenuButton` and a `SidebarMenuSub` of `SidebarMenuSubButton`s.
- While the pages load, each entry is a `SidebarMenuSkeleton`.
- `SidebarFooter` holds `AppAccount`, with the user's email or a role [`Badge`](badge.md) as its `detail`.
- `SidebarSearch` and `SidebarNotifications` are the Search and Notifications entries, each in a `SidebarMenuItem`. They open the app's own search dialog and notifications panel. `SidebarNotifications` goes inside the app's [`PopoverTrigger`](popover.md). See [Global Search](../patterns/global-search.md) and [Notifications](../patterns/notifications.md).
- A phone's panel stays open after an entry is chosen. An app that wants it closed calls `setOpenMobile(false)` from `useSidebar`.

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
