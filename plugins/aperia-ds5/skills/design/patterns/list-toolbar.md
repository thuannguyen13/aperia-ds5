# List Toolbar

A list toolbar is the one row above a list with its search, filters, Sort, and actions. To find any record in the app,
use [Global Search](global-search.md). See [Empty States](../foundations/empty-states.md) for a list with no records or
no matches.

## Principles

- The list toolbar is a section of its own, between the page header and the list.
- The search and the filters sit at the left end of the toolbar. Sort and the list's actions sit at the right end, with
  the primary action last.
- The search names what it searches, such as "Search prospects", and finds rows in this list only.
- While rows are selected, a selection bar takes the place of the list's actions. See
  [Selecting Rows](selecting-rows.md).
- On a phone, the toolbar is at most three rows. The actions come first, then the search with Filter and Sort as icon
  buttons, then the filters that are on as chips.

## The app decides

- Which parts the toolbar has. It has at least one.
- The list's actions, such as Import and Add Prospect.
- Whether a control that only this app needs sits before Sort, such as a Board / Table switch.
- Whether the list is a table or a board, such as opportunities by stage.

## Choosing a toolbar

| List                                          | Toolbar                                            |
| --------------------------------------------- | -------------------------------------------------- |
| A table or a board that is the page's subject | A list toolbar above the list.                     |
| A short list inside a card                    | None. See [Sort](sort.md) for where its Sort sits. |

## Rules

### 1. Use the list toolbar above every table or board

A toolbar or a filter panel built by hand has no phone layout and puts its controls where no other Aperia app has them.
See [Filters](filters.md) for the filters it holds.

- **Do:** Use the list toolbar for a table and for a board.
- **Don't:** Build an app's own toolbar order, or set a search box against the page title.

### 2. Keep the toolbar to controls that change the list

Put the actions that add to the list or work on it in the toolbar, beside the list they change. A control that sets the
page's scope belongs to the page.

- **Do:** Put Add Prospect, Import, and Export in the toolbar.
- **Don't:** Put the list's actions in the page header, or a report's date or a picker of saved views in the toolbar.

## Composition

- `ListToolbar` is a direct child of [`AppContent`](../components/app-shell.md), after `PageHeader` and before the
  list.
- The search, the filters, Sort, and the actions are its props. A control only the app needs is its `children`.
- A board or a wide table renders `FullWidth`.
- [`ListPager`](../components/list-pager.md) goes under the list. See [Paging](paging.md).
