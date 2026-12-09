# App Shell

Every screen shares one shell, so navigation and content stay in the same places and users always know where they are.

## Principles

- **Navigation never moves.** It stays in the same place on every screen while the content scrolls on its own, so users can always find their way.
- **The shell frames content but does not shape it.** What sits inside depends on the kind of view, such as a page or a chat, so each view keeps its own layout.
- **An action sits with what it changes.** Each action ends the row that heads what it changes, so users read its reach from where it sits.
- **Focused tasks open over everything.** A task that needs attention opens over the whole window, not inside one area, so it is clear what users are working on.

## The app decides

- Whether the shell has a sidebar, a top bar, or both.
- Which pages the top bar lists, in a shell without a sidebar.
- Whether Search and Notifications sit in the sidebar or in the top bar. See [Sidebar](../components/sidebar.md).
- Whether a wide screen splits a view into several panes. Split view is experimental, and only from the medium width.

## Choosing a place

Each kind of thing on a screen has one place.

| What | Where it goes | See |
|---|---|---|
| Moving between pages | The entries of the sidebar, or of the top bar in a shell without a sidebar | [Sidebar](../components/sidebar.md) |
| Where the page sits | The breadcrumb in the pane header, on a page under another, with a link to each page above it | [Page Layout](page-layout.md) |
| A control that changes every page | The top bar | The rule below |
| Search across the app | The sidebar or the top bar, as the app decides. ⌘K opens it from any page. | [Global Search](../patterns/global-search.md) |
| Notifications | The sidebar or the end of the top bar, as the app decides | [Notifications](../patterns/notifications.md) |
| The account and the theme | The foot of the sidebar, or the end of the top bar in a shell without a sidebar. Its menu holds the theme and Log Out. | [Sidebar](../components/sidebar.md) |
| The page's title and facts | The page header, the first section of the page column | [Page Header](../patterns/page-header.md) |
| A control that limits or lays out part of the page, such as a date range or a switch between layouts | At the end of the nearest row that heads everything it changes, before any buttons | The rule to give each control one place, below |
| The page's actions | The end of the page header's title line, with the primary action last | [Page Header](../patterns/page-header.md) |
| A record's actions | The end of the record's page header | [Page Header](../patterns/page-header.md) |
| A small record's actions, such as an option's or a note's | Its sheet's footer | [Forms in Sheets](../patterns/forms-in-sheets.md) |
| A list's search, filters, sort, and actions | The list toolbar, with the search and filters at its start, and Sort and the actions at its end, the primary action last | [List Toolbar](../patterns/list-toolbar.md) |
| A view's actions under tabs, when its list has no list toolbar | The end of the tabs row | [Tabs](../components/tabs.md) |
| A card's actions, or those of a list in a card with no list toolbar | The end of the card's title row | [Card](../components/card.md) |
| A section's actions, in a section with a heading and no card | The end of the heading's row | The rule on a row alone, below |
| A button that adds one more row, such as Add Filter | Under the last row, at its start | The rule on a row alone, below |
| A list's count and pages | The footer under the list | [Paging](../patterns/paging.md) |
| Adding or editing a record | A form in a sheet | [Forms in Sheets](../patterns/forms-in-sheets.md) |
| Confirming a delete | A dialog over every pane, or over the sheet that opened it | [Confirmations and Delete](../patterns/confirmations-and-delete.md) |
| A success, such as "Note added." | A toast at the top right of the screen, which closes on its own | [Saving and Feedback](saving-and-feedback.md) |
| An error on a field | With the field it names, in the form | [Errors and Validation](errors-and-validation.md) |
| An error that no field shows | Above the buttons of the form or dialog, which stays open. A toast that stays until it is closed, when nothing is left on screen. | [Errors and Validation](errors-and-validation.md) |
| An empty list | An empty state in place of the list toolbar and the list, holding the buttons that add records | [Empty States](empty-states.md) |

## Rules

### Build the shell once

The app wires one shell in its layout, and every page renders inside it. A shell built inside a page moves when users move between pages.

- **Do:** Put each page's content in the page column.
- **Don't:** Build a sidebar, a top bar, or a pane inside a page.

### Put a control for every page in the top bar

When a control changes what every page shows, put it in the top bar. In a page header, the same control looks like it belongs to that page alone. In a shell without a sidebar, the top bar also holds the app's navigation.

- **Do:** Put a date range that every page reads in the top bar.
- **Don't:** Repeat an app-wide control in each page's header or in its list toolbar.

### Keep the sidebar to navigation

The sidebar holds the app's entries, Search, Notifications, and the account. Put everything that belongs to one page in the page column, or in a sheet for a form. Content in the sidebar changes from page to page, and users lose the one place that stays the same. See [Page Layout](page-layout.md) for what the pane header holds.

- **Do:** Put a record's status in its page header.
- **Don't:** Put a summary of open tasks under the sidebar's entries.

### Give each record its own page

A record opens on its own page from a link, as on any website, and Back returns users to the list where they left it. Every record has an address of its own, so a link to it can be shared and bookmarked. On a phone one pane shows at a time, so a link always opens the record's page. A split view never replaces the record's page.

- **Do:** Link a prospect's name to the prospect's page.
- **Don't:** Make a pane beside the list the only way to open a record.

### Show split-view details in a pane

In a split view, which is experimental and only from the medium width, put a record's details or a preview in a pane, not in a sheet. A sheet opens from the window's right edge over every pane and dims the window, so it covers the pane users were reading.

A form that adds or edits a record still opens in a sheet. That is Aperia's convention, so users find a form in the same place in every app. See [Forms in Sheets](../patterns/forms-in-sheets.md).

- **Do:** Show a prospect's details in a pane beside the list of prospects.
- **Don't:** Open a sheet for a record's details or a preview over the pane beside the list.

### Give each control one place

Put an action, a control that limits what part of the page shows, such as a date range, or a switch between layouts, such as Chart and Grid, at the end of the nearest row that heads everything it changes. That is the page header for the whole page, a card's or a section's title for that card or section, the tabs row for one tab's view, shown only with that view, and the list toolbar for one list. A control that limits what a list shows stays out of its toolbar, as [List Toolbar](../patterns/list-toolbar.md) sets. An action that still makes sense with every list on the page gone changes the page, so it goes in the page header. Offer each in that one place, never in two, or users wonder which of two to use. A confirmation that repeats its action, such as Delete, is the same action, not a second place. On a phone, a control with no room beside its row's title or tabs takes a full-width row of its own under that row.

- **Do:** Put Add Prospect at the right end of the list toolbar.
- **Don't:** Offer Add in the page header and again in the list toolbar.

### Give no action a row alone

Place a list's actions at the end of its list toolbar when one exists. If the list has no search, filters, or Sort, place its actions at the end of the card's title or the section's heading instead of adding a list toolbar just for actions, which would push the list down and add unnecessary space.

A form's buttons follow its fields, so they are not a row alone. A button that adds one more row, such as Add Filter, sits under the last row, at its start, where the new row appears, instead of in a footer away from the rows it adds to.

- **Do:** Put Add at the end of the card's title row when its list has no search, filters, or Sort.
- **Don't:** Add a row above a list that holds only an Add button.
- **Do:** Put Add Filter under the last filter row, at its start.
- **Don't:** Put Add Filter at the end of the popover's footer, away from the rows it adds to.

## Composition

- The app wires its layout once. [`SidebarProvider`](../components/sidebar.md) holds the app's own sidebar, built from the sidebar's parts, then [`AppMain`](../components/app-shell.md).
- `AppMain`'s `topBar` takes a [`TopBar`](../components/top-bar.md). Leave out the sidebar for a shell with a top bar alone, and leave out `topBar` for a shell with a sidebar alone.
- `AppMain` holds one `AppPane`. An app opts in to a split view, which is experimental, by placing more `AppPane`s beside it, and renders only one below the medium width. A pane that holds a page has `AppPaneContent`, with an `AppPaneHeader` above it only when the app needs one. Another kind of view, such as a chat, renders its own content in the pane.
- `AppPaneHeader` has three slots, as `TopBar` does. `AppPaneHeaderStart` comes first, `AppPaneHeaderContent` holds the app's breadcrumb, and `AppPaneHeaderEnd` holds controls that belong to the whole pane. A page's own actions go in `PageHeader`, never in the pane header.
- Text and icons placed straight on the top bar take `text-sidebar-foreground`.
- Below the medium width, `AppMain` shows the phone bar, a `TopBar` with the sidebar's button at its start when the shell has a sidebar. `AppMain`'s `phoneBar` fills the bar after that button with `TopBar` parts, such as a `TopBarContent` with the logo and a `TopBarEnd` with Search, Notifications, and the account. Without `phoneBar`, the phone bar is the app's `topBar`, or the button alone.
- A form in a sheet is a `Sheet` holding `SheetForm`. See [Forms in Sheets](../patterns/forms-in-sheets.md). Above the shell sit [`AlertDialog`](../components/alert-dialog.md), the app's search [`CommandDialog`](../components/command.md), the notifications [`Popover`](../components/popover.md), and the one [`Toaster`](../components/sonner.md).
- The sidebar and the top bar stay in place, and each pane scrolls by itself. See [Screen Sizes](screen-sizes.md) for the zones at each width, and [Page Layout](page-layout.md) for the inside of a pane that holds a page.
- A sheet, a dialog, and a toast belong to the window, not to a pane. A sheet opens from the window's right edge and a dialog in its middle, over every pane. A menu or a popover opens beside its control.
