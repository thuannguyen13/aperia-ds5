# Global Search

Global search lets users open any record by typing part of its name, from any page.

## When to use

Use global search when all of these hold:
- Users know part of a record's name, and the page they are on does not hold it.
- Picking a result opens that record's page.
- The search covers the whole app, so its results come from more than one list.

It fits finding a prospect, a contact, or an opportunity from any page.

## When not to use

- For narrowing the rows of the list on the page, use the search in the [List Toolbar](list-toolbar.md). It changes the rows in place, and global search opens a record from another page.
- For choosing a record as the value of a field, use a [Combobox](../components/combobox.md). It keeps the pick in its field, and global search leaves nothing behind.

## Principles

- **Results come grouped by kind.** Each kind of record has its own heading, and only kinds with matches show, so users scan straight to the kind they want.
- **Opening a result gets out of the way.** Search closes as the record opens, and on a phone any panel over the page closes too, so nothing covers the record.
- **Each search starts fresh.** Closing search clears what was typed, so users never reopen it to a stale query.

## The app decides

- Which kinds of record the search covers, and in what order.
- Which picture and which detail line each kind shows.
- Whether the matching happens on a server or in the browser.
- The words of the field's placeholder.
- Whether the dialog has a key hint at its foot, and which shortcuts it lists.

## Rules

### Open search in one dialog, from anywhere

The Search entry and ⌘K open the same dialog on every page. Users lose their place when search is a page of its own. See [App Shell](../foundations/app-shell.md) for where the entry sits.

- **Do:** Open the one dialog from the entry and from the shortcut, such as from a record's page or a list.
- **Don't:** Give search a page of its own, or a second dialog for the same records.

### Show each result with its picture, its name, and a detail line

A result shows the record's picture, its name with the matching part in bold, and a line of detail. The detail line is what tells similar records apart.

- **Do:** Put what sets a record apart in the detail line, such as a prospect's stage and owner.
- **Don't:** Show a plain list of names, which leaves two records with the same name looking alike.

### Keep the last results on screen while new ones load

While new results load, keep the last results on screen, dimmed, until the new ones arrive. Show "No Results" only after typing pauses. See the settling rule on [Motion](../foundations/motion.md) for when the list shrinks.

- **Do:** Dim the results from the last key until the new ones arrive.
- **Don't:** Empty the list, or show "No Results", at every key.

## Composition

- Search opens as a dialog in the middle of the window, over every pane, with its field at the top and the results below.
- The Search entry is `SidebarSearch`, first in the sidebar's menu, in a [`SidebarMenuItem`](../components/sidebar.md). In an app with a top bar, `TopBarSearch` takes its place in the [`TopBar`](../components/top-bar.md). Use one, never both. Each opens the app's dialog on a click and on ⌘K.
- The dialog is a [`CommandDialog`](../components/command.md) holding a `Command`. See Command for the keyboard, the marked result, and where focus goes as the dialog opens and closes. Set the dialog's `title` and `description`, such as "Search".
- Set `shouldFilter={false}` on `Command` when the server has already matched. Filtering again in the browser hides valid results. See [Motion](../foundations/motion.md) for rendering a list that changes while users type.
- Each kind is a `CommandGroup`, and each result is a `CommandItem` with the record's [`Avatar`](../components/avatar.md) and the name marked with `matchRange`.
- When nothing matches, render `NoResults`. See [Empty States](../foundations/empty-states.md).
- When a result opens, close the dialog, and on a phone call `setOpenMobile(false)` from `useSidebar`. A field the app controls is cleared by the app as the dialog closes.
