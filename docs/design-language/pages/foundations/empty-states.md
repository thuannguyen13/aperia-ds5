# Empty States

Empty states follow one pattern across the interface, so an empty place never reads as broken and users know what to do next.

## Principles

- **Empty is a state, not an error.** An empty place says plainly that nothing is there yet, so users never wonder whether the screen failed to load.
- **Missing is not zero.** A missing value shows a mark and a zero shows 0, so users can tell "no data" from "nothing happened".

## The app decides

- Which records the title names, such as No Tasks or No Contacts.
- Whether a line says whose or which records are missing.
- Which buttons add records, and where a dead end leads home.

## Choosing an empty state

Each case says what is empty and what shows in its place. See [Message Templates](copy-templates.md) for the words.

| Case | Title | Line | Button |
|---|---|---|---|
| No records yet | "No [Items]", such as No Tasks | Only when it says what the title cannot, such as whose ("No tasks assigned to you.") or which ("No lost opportunities in this range.") | Every button that adds records, when users can add one |
| Could not load | "Failed to Load", with no item name, because the card or list around it names the item | None, because Try Again says it | Try Again, or a way home when trying again cannot help |
| Dead end | Why the page cannot show, such as a record that is not found, a page users cannot reach, or an error | Only when it says what the title cannot | A way home |
| A search matches nothing | "No Results", with a search icon | "Modify your criteria and search again." | None |
| Filters match nothing | "No Results", with a search icon | "Modify your criteria and search again." | Clear Filters |
| A search and filters match nothing | "No Results", with a search icon | "Modify your criteria and search again." | Clear Filters |

The app-wide search dialog shows the same title and line for a search. See [Global Search](../patterns/global-search.md) for when it shows.

## Choosing a mark for a missing value

| Rule | Why |
|---|---|
| Show a muted em dash with no spaces around it for a value that is missing. Show 0 as 0. | The dash means missing, so a missing value never reads as zero. "-", "N/A", "None", "0", or a blank cell each read as something else. |
| Show "No [field]" in muted text for an optional field left empty, such as "No priority" or "No assignee". | Users tell a field left empty by choice from a value that is not there. |
| Show an amount users may not see as the rule on hiding an amount with its shape on [Money and Numbers](money-and-numbers.md) says. | The column keeps its width, and a screen reader says the amount is hidden. |

## Rules

### Use the empty state, never bare text

Use the empty state for a card, a list, and a page, so every empty place has the same layout and never reads as broken.

- **Do:** Show an empty state in the empty place, such as an icon and No Tasks inside a Tasks card.
- **Don't:** Write bare text in the empty place, such as "No data" or "No results".

### Keep the card in its place

Keep a card on the page while it is empty and show the empty state inside it. Nothing shifts when records arrive.

- **Do:** Show the empty state inside the card, such as No Contacts inside a new record's Contacts card.
- **Don't:** Hide the card until it has content, so the cards under it jump up, such as a Contacts card with no contact.

### Move Add into an empty card

While a card is empty, move its Add button from the card's header into the empty state, so the one way to fill the card sits where users look.

- **Do:** Show the Add button in the empty state, such as Add Task in an empty Tasks card.
- **Don't:** Leave Add in the header while the card is empty.

### Show an empty list as an empty state alone

This holds for a list the app builds; `DataTable` does it by itself. With no records, there is nothing to search, filter, or sort. Move every button that adds records into the empty state, in the toolbar's order, together with the app's own toolbar controls, such as a Board / Table switch.

- **Do:** Put every button that adds records in the empty state, left to right as the toolbar has them, such as Import and Add Prospect.
- **Don't:** Keep the toolbar above an empty list.

### Keep the toolbar when nothing matches

A search or filters that match nothing keep the list toolbar, so users can change them. "No Results" replaces the table, its column headings included. Leave out the footer with the count and the pages.

- **Do:** Show "No Results" under the toolbar, with "Modify your criteria and search again." and Clear Filters when filters are on.
- **Don't:** Show the empty state of a list with no records, such as "No Prospects", for a search that matches nothing.

### Never say who to ask

Say that nothing is there and stop. A hint at permissions sends users after access they cannot act on.

- **Do:** Show "No Tasks" to users whose role cannot see tasks, the same as to users who have none.
- **Don't:** Send users to someone else, such as "Ask your administrator for access to see tasks."

## Composition

- Build an empty card, list, or page from the [`Empty`](../components/empty.md) parts. They are `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, and `EmptyContent`. An empty list's empty state sits in its own `Card` and hugs its content. A dead end is `Empty` alone on the page. Neither takes a class.
- An empty list renders the empty state in place of both [`ListToolbar`](../patterns/list-toolbar.md) and the table, with the list's adding buttons in `EmptyContent`.
- [`DataTable`](../components/data-table.md) does this itself. With no rows at all it shows the empty state alone, titled "No [Items]" from its `noun`. Its `empty` prop adds the line and the buttons that add records.
- A table built from the `DataTable` parts leaves out the toolbar and the footer when `isDataTableEmpty(table)` is true.
- `NoResults` is the empty state of a list that matches nothing. Its `by` is `"search"`, `"filters"`, or `"both"`, and `onClear` adds Clear Filters.
- Build the empty value and the "No [field]" text in the app as muted spans.

```tsx
{/* An empty card: the icon, the title, no line, and the button that fills it. */}
<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><InboxIcon /></EmptyMedia>
    <EmptyTitle>No Tasks</EmptyTitle>
  </EmptyHeader>
  <EmptyContent>
    <Button variant="outline"><PlusIcon />Add Task</Button>
  </EmptyContent>
</Empty>

{/* A missing value: an em dash with no spaces around it. */}
<span className="text-muted-foreground">—</span>

{/* An optional field left empty, where its value would show. */}
<span className="text-muted-foreground">No priority</span>
```
