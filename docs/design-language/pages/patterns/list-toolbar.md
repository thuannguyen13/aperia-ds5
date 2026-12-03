# List Toolbar

A list toolbar gives users one place above a list to find records, narrow them, and change their order, with the list's own actions beside them.

## When to use

Use a list toolbar when both of these hold:

- The list is what the page is for, so users come to work through it, whether it is a table, a board, or a list of items.
- Users search it, narrow it, or put it in order, or add to it.

It fits a page of prospects or of opportunities by stage. [Data Table](../components/data-table.md) shows how the toolbar, Sort, and the pages come together in a table.

## When not to use

- For a search across every kind of record, rather than one list, use [Global Search](global-search.md).
- For a short list inside a card, which has no search or filters, use the [Sort](sort.md) button alone, in the card's header.
- For a table that users search, filter, sort, and page through, use a [Data Table](../components/data-table.md), which builds this toolbar, the pages under the list, and the empty states in.

## Principles

- **One place to work a list.** Search, filters, sort, and the list's actions sit together above the list, so users never look elsewhere.
- **The main action comes last.** The list's primary action sits at the end of its actions, where the row ends.
- **Search stays in its list.** The search names what it searches, such as "Search prospects", and finds rows in this list only, so users know its scope.

## Behavior

### Layout and sizing

- From the tablet width up, the toolbar is one row. The search and the filters sit at the left end. Sort and the list's actions sit at the right end, after any control the app adds.
- From the tablet width up, the search is up to 256px wide. It narrows, to no less than 160px, before a control drops to a second line, and a full row wraps onto further lines.
- On a phone, the toolbar is two rows. The first holds the app's control and the list's actions, when the list has any, with the actions at its end. The second holds the search, which fills the row, with Filter and Sort as icon buttons beside it.
- The toolbar shows only the parts the app gives it. A list with no filters has no Filter button, and a list with no Sort has no Sort button.

### Interaction

- Typing in the search narrows the list as users type, with no button to press. Escape leaves the typed text in place.
- Tab reaches the search, then Filter, then the app's own control, then Sort, then the actions, in the order they show. On a phone the app's control and the actions come first, as they sit first.
- A screen reader hears the search as a text box named by its placeholder. Filter's count and the filters themselves are on [Filters](filters.md).

## The app decides

- Which parts the toolbar has, from search, filters, Sort, and actions.
- The list's actions, such as Import and Add Prospect, and which one is primary.
- Whether the app adds a control of its own before Sort.
- What the search names, and which columns it looks in.
- Whether the list is a table or a board.

## Options

### Parts

Every part is optional, and a toolbar has at least one.

| Part       | Shows                                                      | For                                                           |
| ---------- | ---------------------------------------------------------- | ------------------------------------------------------------- |
| `search`   | A search field that names what it searches                 | A list whose rows users look up by a name or an ID           |
| `filters`  | One Filter button, or fixed controls with `form: "simple"` | A list whose columns users narrow. See [Filters](filters.md) |
| `sort`     | One Sort button                                            | A list whose order users change                              |
| `actions`  | The list's buttons at the right end, the primary last      | Add Prospect, Import, Export                                  |
| `children` | A slot before Sort                                         | An app's own control                                          |

## Rules

### Build a list's controls with the list toolbar

A toolbar built by hand has no phone layout and puts its controls where no other Aperia app has them.

- **Do:** Use the list toolbar for the search, filters, Sort, and actions of a table or a board.
- **Don't:** Build an app's own toolbar, or set the search beside the page title.

### Keep the toolbar to controls that change the list

Put the actions that add to the list or work on it in the toolbar, beside the list they change. A control that sets the page's scope belongs to the page.

- **Do:** Put the actions that add to the list or work on it in the toolbar, such as Add Prospect and Import.
- **Don't:** Put a control that sets the page's scope in the toolbar, such as a picker of saved views or a report's date.

### Keep a list's actions in its toolbar

When a list has a toolbar, its actions sit at the toolbar's end, Add included. A head above the list, such as the page header, a card's title row, or a tabs row, holds them only when the list has no toolbar. Users then find every control for the same rows in one row. While the list is empty, the toolbar hides and the empty state holds Add, so the action shows in one place.

- **Do:** Put Add at the end of the list's toolbar, after its search and filters.
- **Don't:** Put Add in a head above the list while the list has its own toolbar, such as a tabs row.

## Composition

- `ListToolbar` is a direct child of [`AppPaneContent`](../components/app-shell.md), after `PageHeader` and before the list.
- The search, the filters, Sort, and the actions are its props. A control only the app needs is its `children`, which sits before Sort and the actions.
- The toolbar renders its wide row and its phone rows both, and hides one. A control passed in, such as the `children`, renders in each, so it keeps its state with the list, not in itself.
- [`ListPager`](../components/list-pager.md) goes under the list. See [Paging](paging.md).
- The list toolbar is a section of its own, between the page header and the list. A list with no records at all shows its empty state in place of the toolbar, as [Empty States](../foundations/empty-states.md) sets.
