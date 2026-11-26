# App Shell

An app shell frames every screen after sign-in with a sidebar, a top bar, or both, and main content, which holds the panes. See [Page Layout](page-layout.md) for the inside of a pane that holds a page, and [Screen Sizes](screen-sizes.md) for the zones at each width.

## Principles

- Every screen after sign-in has the same zones in the same places. The sidebar and the top bar stay in place, and each pane scrolls by itself.
- Main content holds one pane, or several side by side for a split view. The shell's zones stop at the pane, and what sits inside depends on the view it holds, such as a page or a chat.
- A top bar alone holds the app's navigation. Beside a sidebar, it holds controls that apply to every page, such as Search.
- The top bar has three parts, left to right, with the jobs of the sidebar's header, content, and footer, top to bottom. They hold the logo, the app's pages or Search, and Notifications and the account. The account sits in the last part of whichever bar holds the navigation.
- The logo, the top bar's controls, and the pane header's breadcrumb line up across the zones in every setup.
- A sheet slides in from the right over a dimmed page. A dialog, a menu, a popover, and a toast float above the shell, and none of them is a zone.

## The app decides

- Whether the shell has a sidebar, a top bar, or both.
- Which pages the top bar lists, in a shell without a sidebar.
- Whether Search and Notifications sit in the sidebar or in the top bar. See [Sidebar](../components/sidebar.md).
- Whether a view is split into several panes.

## Choosing a place

Each kind of thing on a screen has one place.

| What | Where it goes | See |
|---|---|---|
| Moving between pages | The entries of the sidebar, or of the top bar in a shell without a sidebar | [Sidebar](../components/sidebar.md) |
| A control that changes every page | The top bar | Rule 4 |
| Search across the app | The sidebar or the top bar, as the app decides. ⌘K opens it from any page. | [Global Search](../patterns/global-search.md) |
| Notifications | The sidebar or the end of the top bar, as the app decides | [Notifications](../patterns/notifications.md) |
| The account and the theme | The foot of the sidebar, or the end of the top bar in a shell without a sidebar | [Sidebar](../components/sidebar.md) |
| The page's title and facts | The page header, the first section of the page column | [Page Header](../patterns/page-header.md) |
| The page's actions | The end of the page header's title line | [Buttons and Actions](../patterns/buttons-and-actions.md) |
| A record's actions | The end of the record's page header | [Page Header](../patterns/page-header.md) |
| A small record's actions, such as an option's or a note's | Its sheet's footer | [Forms in Sheets](../patterns/forms-in-sheets.md) |
| A list's search, filters, sort, and actions | The list toolbar | [List Toolbar](../patterns/list-toolbar.md) |
| A list's count and pages | The footer under the list | [Paging](../patterns/paging.md) |
| Adding or editing a record | A form in a sheet | [Forms in Sheets](../patterns/forms-in-sheets.md) |
| Confirming a delete | A dialog over the page, or over the sheet that opened it | [Confirmations and Delete](../patterns/confirmations-and-delete.md) |
| A success, such as "Note added." | A toast at the top right of the screen, which closes on its own | [Saving and Feedback](saving-and-feedback.md) |
| An error on a field | With the field it names, in the form | [Errors and Validation](errors-and-validation.md) |
| An error that no field shows | In the form or dialog, or in a toast when nothing is left on screen | [Errors and Validation](errors-and-validation.md) |
| An empty list | An empty state in the list's place | [Empty States](empty-states.md) |

## Rules

### 1. Build the shell once

The app wires one shell in its layout, and every page after sign-in renders inside it. A shell built inside a page moves when people move between pages.

- **Do:** Put each page's content in the page column.
- **Don't:** Build a sidebar, a top bar, or a pane inside a page.

### 4. Put a control for every page in the top bar

When a control changes what every page shows, put it in the top bar. In a page header, the same control looks like it belongs to that page alone.

- **Do:** Put a date range that every page reads in the top bar.
- **Don't:** Repeat an app-wide control in each page's header or in its list toolbar.

### 5. Put content in the page column or a sheet

The sidebar holds navigation, Search, Notifications, and the account. See [Page Layout](page-layout.md) 8 for the pane header.

- **Do:** Put a record's status in its page header.
- **Don't:** Put a summary of open tasks under the sidebar's pages.

### 6. Give each action one place

Offer an action in one of the page header, the list toolbar, or a sheet's footer, never in two. People otherwise wonder which of two buttons to use.

- **Do:** Put Add Prospect at the right end of the list toolbar.
- **Don't:** Offer Add in the page header and again in the list toolbar. A confirmation that repeats its action, such as Delete, is the same action, not a second place.

## Composition

- The app wires its layout once. [`SidebarProvider`](../components/sidebar.md) holds the app's own sidebar, built from the sidebar's parts, then [`AppMain`](../components/app-shell.md).
- `AppMain`'s `topBar` takes a [`TopBar`](../components/top-bar.md) built from `TopBarStart`, `TopBarContent`, and `TopBarEnd`. Leave out the sidebar for a shell with a top bar alone, and leave out `topBar` for a shell with a sidebar alone.
- The library has no ready-made top navigation. An app with a top bar alone builds its logo in `TopBarStart` and its pages in `TopBarContent` from the library's components.
- `AppMain` holds one `AppPane`, or several for a split view. A page puts `AppHeader` around `AppContent` inside the pane. Another kind of view, such as a chat, renders its own content in the pane.
- Text and icons placed straight on the top bar take `text-sidebar-foreground`.
- `TopBarSearch` is Search in the top bar, in place of `SidebarSearch`. Use one, never both.
- A form in a sheet is `FormSheet` with `SheetForm`, never a raw `Sheet`. See [Forms in Sheets](../patterns/forms-in-sheets.md). Above the shell sit [`AlertDialog`](../components/alert-dialog.md), the app's search [`CommandDialog`](../components/command.md), the notifications [`Popover`](../components/popover.md), and the one [`Toaster`](../components/sonner.md).
