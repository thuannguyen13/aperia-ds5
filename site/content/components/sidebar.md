# Sidebar

A sidebar keeps an app's pages, Search, Notifications, and the account in reach while users work, so they can move between pages without leaving what they are doing.

## When to use

Use a sidebar when all of these hold:
- The app has several pages that users move between all day, so its navigation stays in view beside the work.
- The pages read as a column of short names, in one group or several.
- Search, Notifications, and the account belong with the navigation, rather than across the top.

It fits the shell of a product with many pages, such as Prospects, Pipeline, and To Do. A shell can also hold a top bar beside it, for controls that apply to every page.

## When not to use

- For the pages of an app whose shell has a top bar alone, put them in the [Top Bar](top-bar.md). A sidebar spends width and keeps every page in view, and a top bar spends height instead.
- For the views of one page, such as the tabs of a record, use [Tabs](tabs.md). A sidebar entry opens a page of its own.
- For the trail that shows where the current page sits, use the pane header's breadcrumb. See [Breadcrumb](breadcrumb.md).

## Principles

- **The logo leads home.** The app's logo and name sit at the top, and selecting them opens the home page, so users always have a way back.
- **Tools come before pages.** Search leads the entries, then Notifications, so users find them in the same place in every app.

## Behavior

### Layout and sizing

- The sidebar runs down the left edge of the screen, beside the pane. Its header stays at the top and its footer at the foot, and only the entries between them scroll.
- From the medium width, the sidebar is 256px wide. Collapsed to the rail it is 64px wide. Each entry shows its icon alone, with its name in a tooltip, and the logo's name, the group labels, and an entry's count give way.
- Below the medium width, the sidebar leaves the screen, and the button at the start of the phone bar opens it as a panel over the page. On a phone, the panel is 288px wide.
- Entries in a group sit under its label. A sidebar with one group has no label.
- The header's button sits as far in from the right edge as the logo's mark does from the left.
- The logo in the header has no fill on hover or press, so a brand's mark sits on the sidebar's color alone. Keyboard focus still shows its ring.
- From the medium width, the header's band is 48px, 4px around a 40px row that holds the logo, and its button is centered in that row. The row's center is the pane header's, and the first entry sits 12px below the header.
- On a phone, the panel's header takes the phone bar's band, 56px, 8px around the 40px row, so its logo sits on the bar's line.
- On a touch screen, the header's button is 40px wide and tall, and each entry is 40px tall with 4px between entries. With a mouse or a trackpad, both are 32px. The rail keeps its 32px entries.

### Interaction

- The button in the sidebar's header collapses and expands it, and keeps focus. Its name changes between "Close Sidebar" and "Open Sidebar". Ctrl B, or ⌘B on a Mac, does the same from anywhere on the page, and on a phone it opens and closes the panel.
- A click on the sidebar's right edge also collapses and expands it. The edge is out of the Tab order, so the header's button is the keyboard's way.
- The sidebar stores whether it is open for a week, and does not read the choice back. A page that reloads starts open unless the app reads it.
- Tab visits the logo, the header's button, each entry in order, and then the account. A rail has the same stops, and an entry shows its name in a tooltip on hover and on keyboard focus.
- An entry that opens a list of pages opens and closes on a click or Enter, and a screen reader hears whether it is open. Tab then moves into the list. A rail hides the list.
- Search opens the app's search on a click and on Ctrl K or ⌘K from anywhere, a field included. Notifications shows its unread count, up to "99+", and on the rail the same count moves to the icon's corner.
- On a phone, the panel opens from the left edge with focus on its "Close Sidebar" button. A click outside it, or that button, closes it. Choosing an entry leaves it open.
- On a phone, the first Escape with focus on an entry closes that entry's tooltip, and the second closes the panel. Focus then returns to the button that opened it.
- On a touch screen, a tap on a header button shows no tooltip, and a screen reader still hears its name. With a mouse, its tooltip shows on hover.
- A screen reader hears the panel as a dialog named "Sidebar". It gets no mark on the entry of the current page.

### States and feedback

| State | What users see | What users can do |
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
- Whether the sidebar starts open or as users last left it.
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
| `offcanvas` | The sidebar slides off the screen | A sidebar users open only when they need it |
| `icon` | The sidebar shrinks to a rail of icons | A sidebar users use all day, so its entries stay one click away |
| `none` | The sidebar never collapses | A sidebar that stays open at every width |

### Entry variants

The `variant` of `SidebarMenuButton`.

| Variant | Look | For |
|---|---|---|
| `default` | Plain, with a fill on hover | An entry that opens a page, Search, or Notifications |
| `outline` | A border and no fill | An entry that stands apart from the pages, such as a button that starts something |

### Entry sizes

The `size` of `SidebarMenuButton`.

| Size | Height | For |
|---|---|---|
| `sm` | 28px | A compact entry, such as a subpage |
| `default` | 32px, 40px on a touch screen | An entry of a page, Search, or Notifications |
| `lg` | 48px | A row of two lines, such as the account |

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
| Use `default` for the entries of a menu. | The entries of a menu are alike, and a border around one reads as a button apart from the pages. |

## Choosing an entry size

| Rule | Why |
|---|---|
| Use `default` for the entries of a page, Search, and Notifications. | It lines up with the rows of the header and the footer. |

## Rules

### Name every entry on the rail

On the rail an entry shows only its icon, so its tooltip is the only name users see.

- **Do:** Give each entry a name that shows on the rail, such as Prospects.
- **Don't:** Leave an entry that shows an icon with no name on the rail.

### Leave the sidebar's bands as they come

A height, padding, border, or divider added to the header or the footer moves the logo or the entries off the line they share with the pane header. A sidebar with a top bar then has no common line.

- **Do:** Build the header and the footer from their parts as they are, such as a header with the logo and the button.
- **Don't:** Make the header taller, give it a border, or draw a divider under it.

## Composition

- When the app has an account, it sits at the foot of the sidebar and shows the user's name over their email or role. Its menu ends with the theme and Log Out. The app builds it from the parts, as the recipe below and the examples on this page do.
- Notifications can follow a personal work list, such as To Do.
- Each app writes its own sidebar in `components/layout/app-sidebar.tsx`, from the library's parts. A sidebar built from a plain panel has no rail and no phone panel, and no other Aperia app has its parts in the same places.
- It is a `Sidebar` inside `SidebarProvider`, beside [`AppMain`](app-shell.md). Its `inset` variant gives the parts the Aperia look, and `collapsible="icon"` collapses it to the rail.
- A `nav` with `aria-label="Main"` wraps the sidebar's content, because `Sidebar` is a plain panel and a screen reader jumps to a landmark.
- `SidebarHeader` holds one `SidebarMenuItem` with the logo and the product's name in a `SidebarMenuButton`, then `SidebarTrigger`. The parts lay out the row, and on the rail only the trigger shows.
- `SidebarContent` holds one or more `SidebarGroup`s of `SidebarMenuButton` entries. An entry takes `asChild` around the app's router link, `isActive` when the route equals or sits under its path, and `tooltip` with its name for the rail.
- An entry that opens a list of pages is a `Collapsible` around a `SidebarMenuButton` and a `SidebarMenuSub` of `SidebarMenuSubButton`s.
- While the pages load, each entry is a `SidebarMenuSkeleton`.
- `SidebarFooter` holds the account, a `SidebarMenu` with one `SidebarMenuItem`, whose `SidebarMenuButton` with `size="lg"` is the trigger of a [`DropdownMenu`](dropdown-menu.md). The lg entry hugs the row, 52px with its line of detail, so it takes no height class.
- The account's button holds an [`Avatar`](avatar.md), the name over one line of text, such as the user's email or role, and a `ChevronsUpDown` icon at its end. The button takes `tooltip` with the name for the rail.
- The account's `DropdownMenuContent` opens to the right. Its `DropdownMenuLabel` repeats the name over the detail, then come the app's own items, the theme, and Log Out.
- In a top bar, the account is the `Avatar` alone as the `DropdownMenuTrigger`, with an `aria-label` such as "Account, Dana Whitfield", and the same menu drops below it. See [Top Bar](top-bar.md).
- `SidebarSearch` and `SidebarNotifications` are the Search and Notifications entries, each in a `SidebarMenuItem`. They open the app's own search dialog and notifications panel. `SidebarNotifications` goes inside the app's [`PopoverTrigger`](popover.md). See [Global Search](../patterns/global-search.md) and [Notifications](../patterns/notifications.md).
- A phone's panel stays open after an entry is chosen. An app that wants it closed calls `setOpenMobile(false)` from `useSidebar`.

<!-- Generated by scripts/component-docs.mjs from the stories and prop types. Edit above this line only. hash:b04a9ce3eedc -->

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
      <SidebarAccount
        name="Dana Whitfield"
        detail="dana.whitfield@aperia.com"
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
  ChevronsUpDownIcon,
  LogOutIcon,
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
  SidebarRail,
  AppMain,
  AppPane,
  AppPaneHeader,
  AppPaneHeaderContent,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbPage,
  AppPaneContent,
  DropdownMenu,
  DropdownMenuTrigger,
  Avatar,
  AvatarFallback,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuItem,
} from "aperia-ds5"
import { getInitials } from "aperia-ds5/format"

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
          <SidebarAccount name="Dana Whitfield" detail="Sales Manager" />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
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
            <p className="text-sm text-muted-foreground">The page's content.</p>
          </AppPaneContent>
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
