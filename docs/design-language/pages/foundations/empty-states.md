# Empty States

An empty state tells people that a place has nothing in it and what they can do about it, so an empty screen never reads as broken.

## Principles

- An empty state sits in the place of the content it replaces. A list's empty state sits in its card.
- An empty state has an icon of what is missing and a title that says what is empty. It may have a line of text and a button.
- A missing value shows as a muted mark where the value would be, in every table, detail row, and header.

## The app decides

- Which records the title names, such as No Tasks or No Contacts.
- Whether a line says whose or which records are missing.
- Which buttons add records, and where a dead end leads home.

## Choosing an empty state

Each case says what is empty and what shows in its place. See [Message Templates](copy-templates.md) for the words.

| Case | Title | Line | Button |
|---|---|---|---|
| No records yet | "No [Items]", such as No Tasks | Only when it says what the title cannot, such as whose ("No tasks assigned to you.") or which ("No lost opportunities in this range.") | Every button that adds records, when the person can add one |
| Could not load | "Failed to Load", with no item name, because the card or list around it names the item | None, because Try Again says it | Try Again, or a way home when trying again cannot help |
| Dead end | Why the page cannot show, such as a record that is not found, a page the person cannot reach, or an error | Only when it says what the title cannot | A way home |
| A search matches nothing | "No Results", with a search icon | "Adjust your search criteria." | None |
| Filters match nothing | "No Results", with a search icon | "Adjust your filter criteria." | Clear Filters |
| A search and filters match nothing | "No Results", with a search icon | "Adjust your search or filters." | Clear Filters |

The app-wide search dialog shows the same title and line for a search. See [Global Search](../patterns/global-search.md) for when it shows.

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

While a card is empty, move its Add button from the card's header into the empty state, so the one way to fill the card sits where people look.

- **Do:** Show the Add button in the empty state, such as Add Task in an empty Tasks card.
- **Don't:** Leave Add in the header while the card is empty.

### Show an empty list as an empty state alone

A list with no records at all shows an empty state in place of the list toolbar and the table, because there is nothing to search, filter, or sort. The empty state holds every button that adds records, in the toolbar's order.

- **Do:** Put every button that adds records in the empty state, left to right as the toolbar has them, such as Import and Add Prospect.
- **Don't:** Keep the toolbar above an empty list.

### Keep the toolbar when nothing matches

A search or filters that match nothing keep the list toolbar, so people can change them. "No Results" replaces the table. The footer with the count and the pages is gone.

- **Do:** Show "No Results" under the toolbar, with "Adjust your filter criteria." and Clear Filters when filters are on.
- **Don't:** Show the empty state of a list with no records, such as "No Prospects", for a search that matches nothing.

### Say only what helps

Add a line under the title only when it says something the title does not.

- **Do:** Show "No Tasks" alone when the title says it all.
- **Don't:** Repeat the title, such as "No tasks yet." under "No Tasks".

### Never say who to ask

Say that nothing is there and stop. A hint at permissions sends people after access they cannot act on.

- **Do:** Say that nothing is there, such as "No Tasks".
- **Don't:** Send people to someone else, such as "Ask your administrator for access to see tasks."

### Give every dead end a way out

A page that cannot show says why and offers a button home, so no one is stranded.

- **Do:** Say why the page cannot show, such as not found, no access, or an error, and add a button home.
- **Don't:** Leave a blank page, or a message with nowhere to go.

### Show every empty value the same way

Show a missing value as a muted em dash with no spaces around it, and an optional field left empty as "No [field]". Show 0 as 0, because the dash means missing. A hidden amount follows [Money and Numbers](money-and-numbers.md).

- **Do:** Show a muted dash for a missing value and "No [field]" for an optional field left empty, such as — for a missing website and "No priority".
- **Don't:** Use "-", "N/A", "None", "0", or a blank cell.

## Composition

- Build an empty card, list, or page from the [`Empty`](../components/empty.md) parts. They are `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, and `EmptyContent`. An empty list's empty state sits in its own `Card` and hugs its content. A dead end is `Empty` alone on the page. Neither takes a class.
- An empty list renders the empty state in place of both [`ListToolbar`](../patterns/list-toolbar.md) and the table, with the list's adding buttons in `EmptyContent`.
- [`DataTable`](../components/data-table.md) does this itself. With no rows at all it shows the empty state alone, titled "No [Items]" from its `noun`, and its `empty` prop adds the line and the buttons that add records.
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
