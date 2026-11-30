# Paging

Paging shows how many records a list holds and splits a long list into pages, in the footer of the card that holds the list.

## When to use

- Any list of records that can run past one page, such as a table or a list of items. [Data Table](../components/data-table.md) puts the pages in its table's footer.

## When not to use

- A timeline, such as a record's history, has no pages. It shows its latest 10, then View All. See the one-scroll rule on [Page Layout](../foundations/page-layout.md).
- A list that users read as a whole, such as the lines of an order, has no pages. It shows every record.

## Principles

- **Users always know how much is there.** The count sits in the list's footer and counts what the search and filters leave, so users see how many records match.
- **Every list starts at the same size.** A page holds 25 records, and users can show 50, 75, or 100 when they need to see more at once.
- **Paging appears only when it is needed.** A list that fits one page shows its count alone, so a short list stays simple.

## Rules

### Show the count under the list

A second count, in the toolbar or the page header, can disagree with the footer after a filter.

- **Do:** Write the count with the list's noun, such as "1–25 of 312 merchants".
- **Don't:** Show a second count in the toolbar or the page header.

### Start again at page 1

A new search, a filter, a new sort, or a new page size goes back to page 1. Users then see the top of what they asked
for, never a page that is empty or out of order.

- **Don't:** Keep users on page 4 of a new set of results.

### Keep the page in the address

Keep the page size there too, beside the page. A link or the browser's Back button then returns to the same page at the
same size. Leave the page out of the address for page 1, and the size for 25 records. [List Pager](../components/list-pager.md) shows how to read and write them.

- **Do:** Open page 4 at 50 records from a link that carries both, such as `?page=4&size=50`.
- **Don't:** Keep the page or the page size only in the app's memory.

## Composition

- [`ListPager`](../components/list-pager.md) is the pager. It goes in the `CardFooter` of the list's card, under the rows,
  and never in a table's own footer row, which is for a summary such as a total. Give it the rows the search and the filters leave as
  `total`, `onPageSizeChange` for Rows per Page, and `href` so each page has its address.
- Cut a page of rows with `pageRows` from `aperia-ds5/list`, after `filterRows` and `sortRows`.
- `DataTable` puts the same pager in its table's card.
- The card's footer sits under the rows, past a divider, on the card's white and as tall as a row. The count, such as "26–50 of 312 merchants", is at its left end,
  the pages are in the middle, and Rows per Page is at its right end. Rows per Page is hidden on a phone and on a list that fits one page.
