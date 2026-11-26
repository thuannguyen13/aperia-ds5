# App Shell

An app shell gives every screen after sign-in the same zones in the same places, so people always know where to find
navigation, content, and actions. See [Page Layout](page-layout.md) for the inside of a pane that holds a page.

## Anatomy

An app shell has four zones. An app has a sidebar, a top bar, or both. The parts are those of a shell with a sidebar
and a top bar, on a record's page.

1. **Sidebar** (optional). It is the panel down the left edge, in the sidebar color. It holds the app's navigation.
   See [Sidebar](../components/sidebar.md) for its parts.
2. **Top bar** (optional). It is a bar across the top of the shell, in the sidebar color. It holds the app's
   navigation when the shell has no sidebar. Beside a sidebar, it holds controls that apply to every page, such as
   Search.
3. **Main content**. It is the area beside the sidebar and under the top bar. It holds one pane, or several panes side
   by side.
4. **Pane**. It is a rounded panel in main content, on the page background, that holds one view, such as a page.

## What is available

A shell comes in three setups:

| Setup | Where the navigation is | What the top bar holds |
|---|---|---|
| Sidebar | The sidebar | The shell has no top bar. |
| Top bar | The top bar | The app's logo, its pages, Search, Notifications, and the account |
| Sidebar and top bar | The sidebar | Controls that apply to every page, such as Search or a date range that every page reads |

## How it looks and behaves

Every screen places the zones the same way. The sidebar and the top bar stay in place, and each pane scrolls by itself.

### Sidebar

The sidebar runs down the left edge, `p-2` in from the window's edges. It is `--sidebar-width` wide, or a rail of icons
when people collapse it. It lines up with the pane in three ways:

- Its header is `h-10` tall, with `py-1` above and below the logo's row.
- The first menu entry starts `gap-3` under the header.
- Each menu entry runs the sidebar's width, so the current page's fill ends `gap-2` from the pane.

See [Sidebar](../components/sidebar.md) for its parts and for how it collapses.

### Top bar

The top bar runs across the top of the shell, above main content, in the sidebar color. It is `h-10` tall, with `py-1`
above and below a control, and the pane starts `gap-2` under it. It lines up with the sidebar in three ways:

- It is as tall as the sidebar's header and starts at the same top edge. A control in the top bar sits on the same
  line as the logo and the collapse button.
- The breadcrumb in the pane header under it sits on the same line as the sidebar's first menu entry.
- It has no padding at its sides, so its content starts on the pane's left edge and ends on the pane's right edge.

The sidebar keeps the same header in a shell with no top bar. The pane then starts at the sidebar's top edge. The pane
header is as tall as the sidebar's header, so the breadcrumb sits on the same line as the logo. The zones line
up in every setup.

The top bar has three parts, laid out left to right. They have the same jobs as the sidebar's three parts, which run
top to bottom:

| Top bar part | Sidebar part | What it holds |
|---|---|---|
| Start | Header | The app's logo and product name, in a shell without a sidebar |
| Content | Content | The app's pages, or Search |
| End | Footer | Notifications and the account |

The content takes the room that the start and the end leave. The end sits at the bar's right end.

The account sits in the last part of whichever bar holds the navigation. In the sidebar's footer, it is a row with the
user's picture, name, and role. In the top bar's end, it is the user's picture alone. Both open the same account menu.

Search sits at the start of the top bar, as a button that looks like a search field. It shows a search icon, "Search",
and the shortcut. Selecting it opens the search dialog, where the typing happens.

On a phone, the top bar stays across the top of the screen.

### Main content and panes

Main content fills the space beside the sidebar and under the top bar. It sits on the sidebar color, `p-2` in from the
window's edges and `gap-2` under the top bar.

A pane is a panel on the page background, with `rounded-xl` corners and a small shadow. Most apps show one pane, and
it fills main content. A split view shows two or more panes side by side, `gap-2` apart, and each pane scrolls by
itself. On a phone, a pane fills the screen from edge to edge, with square corners.

The shell ends at the pane. What sits inside a pane depends on the view that the pane holds, such as a page or a chat.
A pane that holds a page has a pane header and a page column. See [Page Layout](page-layout.md) for both.

### Sheets and what floats above

A sheet slides in from the right. It sits in from the window's edges by `right-4`, over a dimmed page. A sheet for rows
of amounts that add up, such as an opportunity's line items, is wider than other sheets. See
[Forms in Sheets](../patterns/forms-in-sheets.md) for that sheet.

A dialog, a menu, a popover, and a toast float above the shell, and none of them is a zone. A dialog asks for a
decision or a short input, such as "Delete Prospect?", and closes before people go on. A dialog opens over the page or
over the sheet that opened it. See [Dialog](../components/dialog.md) for where each kind of dialog sits.

Toasts sit at the top right of the screen.

### On a phone

On a phone, the shell changes in six ways:

- The sidebar is hidden below the width [Screen Sizes](screen-sizes.md) gives. The button at the start of the pane
  header opens it as a 288px panel from the left.
- The top bar stays across the top of the screen.
- A pane fills the screen from edge to edge, with square corners.
- A sheet fills the screen.
- A confirmation or a reason dialog stays in the middle, and its buttons stack with the action on top. A search or
  review dialog fills the screen.
- Toasts run across the top of the screen.

### Where each thing goes

Each kind of thing on a screen has one place. The table names that place and the page that holds the thing's rules.

| What | Where it goes | Rules |
|---|---|---|
| Moving between pages | The app's pages in the sidebar, or in the top bar of an app without a sidebar. The breadcrumb in the pane header links to the pages above this one. | [Sidebar](../components/sidebar.md) and [Page Layout](page-layout.md) |
| A control that changes every page | The top bar | Rule 4 on this page |
| Search across the app | Search in the sidebar, or in the top bar when the app has one. ⌘K opens it from any page. It opens a dialog. | [Global Search](../patterns/global-search.md) |
| Notifications | Notifications in the sidebar, after Search, which opens a panel beside the sidebar | [Notifications](../patterns/notifications.md) |
| The account and the theme | The account at the foot of the sidebar, or at the end of the top bar in a shell without a sidebar. Its menu holds Dark Theme or Light Theme, and Log Out. | [Sidebar](../components/sidebar.md) |
| The page's title and facts | The page header, the first section of the page column | [Page Header](../patterns/page-header.md) |
| The page's actions | The end of the page header's title line, with outline buttons first and the primary action last | [Page Header](../patterns/page-header.md) |
| A record's actions | The end of the record's page header, with Edit first and Delete last. Delete appears again only as the action of its confirmation. | [Page Header](../patterns/page-header.md) |
| A small record's actions, such as an option's or a note's | Its sheet's footer, with Delete at the start and the save button at the end | [Forms in Sheets](../patterns/forms-in-sheets.md) |
| A list's actions | The right end of the list toolbar, after Sort, with the primary action last | [List Toolbar](../patterns/list-toolbar.md) |
| A list's search, filters, and sort | The list toolbar, with the search and the filters at its left end and Sort at its right end | [List Toolbar](../patterns/list-toolbar.md) |
| A list's count and pages | The footer under the list | [Paging](../patterns/paging.md) |
| Adding or editing a record | A form in a sheet | [Forms in Sheets](../patterns/forms-in-sheets.md) |
| Confirming a delete | A dialog over the page, or over the sheet that opened it | [Confirmations and Delete](../patterns/confirmations-and-delete.md) |
| A success, such as "Note added." | A toast at the top right of the screen, which closes on its own | [Saving and Feedback](saving-and-feedback.md) |
| An error on a field | With the field it names, in the form | [Message Templates](copy-templates.md) |
| An error that no field shows | Above the buttons of the form or dialog, which stays open. An error with nothing left on screen is a toast that stays until it is closed. | [Message Templates](copy-templates.md) |
| An empty list | An empty state in the list's place, holding Add. The list toolbar is gone. | [Empty States](empty-states.md) |

## Rules

### 1. Build the shell once

The app sets up one shell in its layout. Every page after sign-in sits inside it, so the navigation and the panes stay
in the same places on every page.

- **Do:** Put each page's content in the page column.
- **Don't:** Build a sidebar, a top bar, or a pane inside a page.

### 4. Put a control for every page in the top bar

A control that changes every page sits in the top bar, so it stays in view and in one place as people move between
pages. In a page header, the same control looks like it belongs to that page alone.

- **Do:** Put a date range that every page reads in the top bar.
- **Don't:** Repeat an app-wide control in each page's header or in its list toolbar.

### 5. Put content in the page column or a sheet

Content lives in the page column and in a sheet, so people find it in the same two places on every screen. The sidebar
and the pane header stay the same on every page.

- **Do:** Put a record's status in its page header.
- **Don't:** Put content in the sidebar or the pane header, such as a record's status in the pane header or a summary
  under the sidebar's pages.

### 6. Give each thing one place

Each thing goes where the table places it, so people find it in the same place in every app and never wonder which of
two places to use.

- **Do:** Put Add Prospect at the right end of the list toolbar.
- **Don't:** Offer one thing in two places, such as Add in the page header and again in the toolbar. A confirmation that
  repeats its action, such as Delete, is the same action, not a second place.

## In code

- Wire it once in the app's layout, from `aperia-ds5`:

  ```tsx
  <TooltipProvider>
    <SidebarProvider>
      <AppSidebar /> {/* The app's own sidebar, components/layout/app-sidebar.tsx */}
      <AppMain topBar={<TopBar><TopBarContent>…</TopBarContent></TopBar>}>
        <AppPane>
          <AppHeader crumbs={crumbs} link={Link}>
            <AppContent>{children}</AppContent>
          </AppHeader>
        </AppPane>
      </AppMain>
    </SidebarProvider>
  </TooltipProvider>
  ```

- The app's sidebar is its own `components/layout/app-sidebar.tsx`, built from the library's sidebar parts, with
  `AppAccount` in its `SidebarFooter`. See [Sidebar](../components/sidebar.md).
- `AppMain` lays out the top bar and main content. Leave out the sidebar for a shell with a top bar alone, and leave
  out `topBar` for a shell with a sidebar alone. Its children are the panes: one `AppPane` for a page, or several for
  a split view.
- `TopBar` is the top bar, built from `TopBarStart`, `TopBarContent`, and `TopBarEnd`. Its `end` prop is a shorthand
  for a `TopBarEnd`, with the children as its content. It sets no text color, so a control in it keeps dark text on its
  own fill. Text and icons placed straight on the bar take `text-sidebar-foreground`. The library has no ready-made top
  navigation, so an app with a top bar alone builds its logo in `TopBarStart` and its pages in `TopBarContent` from
  `aperia-ds5` components.
- `AppAccount` (`user`, `detail`, `items`, `onSignOut`, `signingOut`, `themeToggle`) is the account. `detail` is the
  line under the name, such as the user's email or a role `Badge`. It goes in the sidebar's
  `SidebarFooter`, or in `TopBarEnd` in a shell without a sidebar. In a `SidebarFooter` it is a row. Anywhere else it is the
  user's picture, which needs no `SidebarProvider`.
- `TopBarSearch` (`onOpen`) is Search in the top bar. It opens the app's search dialog on a click and on ⌘K, as
  `SidebarSearch` does. Use one or the other, never both.
- `AppPane` is one pane. A page puts `AppHeader` around `AppContent` inside it. Another kind of view, such as a chat,
  renders its own content in the pane.
- `SidebarInset` in place of `AppMain` and `AppPane` still renders one pane beside the sidebar, as apps on 0.3.0 wire
  it.
- A page renders into `AppContent` only. It never adds a fixed bar, a panel of its own, or a second scroll. See
  [Page Layout](page-layout.md) for `AppHeader` and `AppContent`, and [Sidebar](../components/sidebar.md) for the
  sidebar's parts.
- The sheet is `FormSheet` with `SheetForm`, never a raw `Sheet`. Above the regions sit `AlertDialog`, the app's
  search `CommandDialog`, the notifications `Popover`, and toasts from `sonner` in the one `Toaster`.
- `<FullWidth />` in a page lets it fill the width beside the sidebar. A wider sheet is `FormSheet` with
  `className="data-[side=right]:sm:max-w-6xl"`.
- Below 768px, the sidebar renders as a `Sheet` from the left, opened by the `SidebarTrigger` that `AppHeader` shows
  there. Below 640px (`max-sm`), a right `SheetContent` fills the screen.
