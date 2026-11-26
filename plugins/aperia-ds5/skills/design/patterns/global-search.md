# Global Search

Global search finds a record of any kind from one dialog that opens with ⌘K. To narrow a single list, use the search in its [List Toolbar](list-toolbar.md).

## Principles

- Global search opens as a dialog over the page, so people stay where they are.
- The dialog has a search field at the top and the results below, grouped under a heading for each kind of record.
- Only the kinds with matches show, in an order the app sets.
- Opening a result closes the dialog, and on a phone it closes the sidebar too. Closing the dialog clears what was typed.
- On a phone, the dialog fills the screen.

## The app decides

- Which kinds of record the search covers, and in what order.
- Which detail line each kind shows.
- Whether Search sits in the sidebar or in the top bar.
- Whether the dialog has a key hint at its foot.

## Rules

### 1. Open global search from one place

Search in the sidebar or the top bar, and ⌘K, open one dialog from any page. People lose their place when search is a page of its own. See [App Shell](../foundations/app-shell.md) for where Search sits.

- **Don't:** Add a Search page, or a second dialog for the same search inside a list.

### 2. Show each result with its picture

A result shows the record's picture, its name with the match in bold, and a line of detail. People tell similar records apart.

- **Do:** Put the stage and owner in a prospect's detail line, such as "Proposal · Dana Whitfield".
- **Don't:** Show a plain list of names with no picture or detail.

### 3. Keep the results steady while typing

While new results load, keep the last results on screen at reduced opacity. The list grows at once and shrinks only after its height has held for 0.3 seconds. Show "No Results" only after typing has paused for 0.4 seconds.

- **Don't:** Empty the list, or show "No Results", at every key.

## Composition

- `SidebarSearch` goes first in the sidebar's menu, in a [`SidebarMenuItem`](../components/sidebar.md). In an app with a top bar, `TopBarSearch` takes its place in the [`TopBar`](../components/top-bar.md). Use one, never both. Each opens the app's dialog on a click and on ⌘K.
- Build the dialog from a [`CommandDialog`](../components/command.md) holding a `Command` with `shouldFilter={false}`, because the server has already matched. Filtering again in the browser hides valid results. See [Motion](../foundations/motion.md) for rendering a list that changes while people type.
- Each kind is a `CommandGroup`, and each result is a `CommandItem` with the record's [`Avatar`](../components/avatar.md) and the name marked with `matchRange`.
- When nothing matches, render `NoResults`. See [Empty States](../foundations/empty-states.md).
