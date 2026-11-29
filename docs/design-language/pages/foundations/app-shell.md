# App Shell

An app shell keeps an app's navigation and its content in the same places on every screen, so people always know where they are.

## Principles

- A shell's zones sit in the same places on every screen. The sidebar and the top bar stay in place, and each pane scrolls by itself. See [Screen Sizes](screen-sizes.md) for the zones at each width.
- The shell ends at the pane. What sits inside a pane depends on the view it holds, such as a page or a chat. See [Page Layout](page-layout.md) for the inside of a pane that holds a page.
- A sheet, a dialog, and a toast belong to the window, not to a pane. A sheet opens from the window's right edge and a dialog in its middle, over every pane, and the window dims behind them. A menu or a popover opens beside its control.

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
| A control that changes every page | The top bar | The rule below |
| Search across the app | The sidebar or the top bar, as the app decides. ⌘K opens it from any page. | [Global Search](../patterns/global-search.md) |
| Notifications | The sidebar or the end of the top bar, as the app decides | [Notifications](../patterns/notifications.md) |
| The account and the theme | The foot of the sidebar, or the end of the top bar in a shell without a sidebar | [Sidebar](../components/sidebar.md) |
| The page's title and facts | The page header, the first section of the page column | [Page Header](../patterns/page-header.md) |
| The page's actions | The end of the page header's title line | [Button](../components/button.md) |
| A record's actions | The end of the record's page header | [Page Header](../patterns/page-header.md) |
| A small record's actions, such as an option's or a note's | Its sheet's footer | [Forms in Sheets](../patterns/forms-in-sheets.md) |
| A list's search, filters, sort, and actions | The list toolbar | [List Toolbar](../patterns/list-toolbar.md) |
| A list's count and pages | The footer under the list | [Paging](../patterns/paging.md) |
| Adding or editing a record | A form in a sheet | [Forms in Sheets](../patterns/forms-in-sheets.md) |
| Confirming a delete | A dialog over every pane, or over the sheet that opened it | [Confirmations and Delete](../patterns/confirmations-and-delete.md) |
| A success, such as "Note added." | A toast at the top right of the screen, which closes on its own | [Saving and Feedback](saving-and-feedback.md) |
| An error on a field | With the field it names, in the form | [Errors and Validation](errors-and-validation.md) |
| An error that no field shows | In the form or dialog, or in a toast when nothing is left on screen | [Errors and Validation](errors-and-validation.md) |
| An empty list | An empty state in the list's place | [Empty States](empty-states.md) |

## Rules

### Build the shell once

The app wires one shell in its layout, and every page renders inside it. A shell built inside a page moves when people move between pages.

- **Do:** Put each page's content in the page column.
- **Don't:** Build a sidebar, a top bar, or a pane inside a page.

### Put a control for every page in the top bar

When a control changes what every page shows, put it in the top bar. In a page header, the same control looks like it belongs to that page alone. In a shell without a sidebar, the top bar also holds the app's navigation.

- **Do:** Put a date range that every page reads in the top bar.
- **Don't:** Repeat an app-wide control in each page's header or in its list toolbar.

### Put content in the page column or a sheet

The sidebar holds navigation, Search, Notifications, and the account. See [Page Layout](page-layout.md) for what the pane header holds.

- **Do:** Put a record's status in its page header.
- **Don't:** Put a summary of open tasks under the sidebar's pages.

### In a view with several panes, show details in a pane

When a view has several panes, put a record's details or a preview in a pane beside the list, not in a sheet. A sheet opens from the window's right edge over every pane and dims the window, so it covers the pane people were reading beside.

A form that adds or edits a record still opens in a sheet. That is Aperia's convention, so people find a form in the same place in every app. See [Forms in Sheets](../patterns/forms-in-sheets.md).

- **Do:** Show a record's details in a pane beside its list, such as a prospect's details beside the prospects.
- **Don't:** Open a sheet for a record's details or a preview, such as a prospect's details over the pane beside the list.

### Give each action one place

Offer an action in one of the page header, the list toolbar, or a sheet's footer, never in two. People otherwise wonder which of two buttons to use. A confirmation that repeats its action, such as Delete, is the same action, not a second place.

- **Do:** Put Add Prospect at the right end of the list toolbar.
- **Don't:** Offer Add in the page header and again in the list toolbar.

## Composition

- The app wires its layout once. [`SidebarProvider`](../components/sidebar.md) holds the app's own sidebar, built from the sidebar's parts, then [`AppMain`](../components/app-shell.md).
- `AppMain`'s `topBar` takes a [`TopBar`](../components/top-bar.md). Leave out the sidebar for a shell with a top bar alone, and leave out `topBar` for a shell with a sidebar alone.
- `AppMain` holds one `AppPane`, or several for a split view. A page puts `AppHeader` around `AppContent` inside the pane. Another kind of view, such as a chat, renders its own content in the pane.
- `AppHeader` takes `crumbs` from the route, and `link`, which is the app's router link. In a shell with a top bar alone, set `sidebar={false}` on `AppHeader`, so the pane header shows no button for a sidebar that is not there. A page's own actions go in `PageHeader`, never in the pane header's `end`.
- Text and icons placed straight on the top bar take `text-sidebar-foreground`.
- A form in a sheet is `FormSheet` with `SheetForm`, never a raw `Sheet`. See [Forms in Sheets](../patterns/forms-in-sheets.md). Above the shell sit [`AlertDialog`](../components/alert-dialog.md), the app's search [`CommandDialog`](../components/command.md), the notifications [`Popover`](../components/popover.md), and the one [`Toaster`](../components/sonner.md).
