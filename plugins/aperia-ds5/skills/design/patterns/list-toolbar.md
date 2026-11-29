# List Toolbar

A list toolbar is the one row above a list with its search, filters, Sort, and actions.

## When to use

- A table or a board that is the page's subject.

## When not to use

- A search across every kind of record takes [Global Search](global-search.md).
- A short list inside a card has no toolbar. See [Sort](sort.md) for where its Sort sits.
- A table that also has pages takes a [Data Table](../components/data-table.md), which has this toolbar built in.

## Principles

- The list toolbar is a section of its own, between the page header and the list. See [Empty States](../foundations/empty-states.md) for a list with no records or no matches.
- The search and the filters sit at the left end of the toolbar. Sort and the list's actions sit at the right end, with
  the primary action last.
- The search names what it searches, such as "Search prospects", and finds rows in this list only.
- While rows are selected, a selection bar takes the place of the list's actions. See
  [Selecting Rows](selecting-rows.md).
- On a phone, the toolbar is two rows. The actions come first, then the search with Filter and Sort as icon
  buttons. Filter's count badge says how many filters are on.

## The app decides

- The list's actions, such as Import and Add Prospect.
- Whether a control that only this app needs sits before Sort, such as a Board / Table switch.
- Whether the list is a table or a board, such as opportunities by stage.

## Options

### Parts

Every part is optional, and a toolbar has at least one.

| Part | Shows | For |
|---|---|---|
| `search` | A search field that names what it searches | A list whose rows people look up by a name or an ID |
| `filters` | One Filter button, or fixed controls with `form: "simple"` | A list whose columns people narrow. See [Filters](filters.md) |
| `sort` | One Sort button | A list whose order people change |
| `actions` | The list's buttons at the right end, the primary last | Add Prospect, Import, Export |
| `children` | A slot before Sort | A control only this app needs, such as a Board / Table switch |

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
