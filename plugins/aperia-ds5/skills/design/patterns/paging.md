# Paging

Paging shows how many records a list holds and splits a long list into pages, in a footer under the list.

## Principles

- The footer sits under the list, with the count at its left end and the pages at its right end.
- A list that fits one page shows its count alone, such as "6 merchants".
- A page holds 25 records.
- The count is the records that the search and the filters leave, such as "26–50 of 312 merchants".

## Choosing a footer

| List                                                              | Footer                                                                                               |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| A table of records                                                | The footer, with its pages once the records run past one page.                                       |
| A timeline, such as a record's history                            | No pages. It shows its latest 10, then View All. See [Page Layout](../foundations/page-layout.md) 5. |
| A list that people read as a whole, such as the lines of an order | No pages. It shows every record.                                                                     |

## Rules

### 1. Show the count under the list

A second count, in the toolbar or the page header, can disagree with the footer after a filter.

- **Do:** Write the count with the list's noun, such as "1–25 of 312 merchants".
- **Don't:** Show a second count in the toolbar or the page header.

### 3. Start again at page 1

A new search, a filter, or a new sort goes back to page 1. People then see the top of what they asked for, never a page
that is empty or out of order.

- **Don't:** Keep people on page 4 of a new set of results.

### 4. Keep the page in the address

A link or the browser's Back button then returns to the same page. Leave the page out of the address for page 1.

- **Do:** Open page 4 from a link that carries it, such as `?page=4`.
- **Don't:** Keep the page only in the app's memory.

## Composition

- [`ListPager`](../components/list-pager.md) is the footer. Give it the rows the search and the filters leave as
  `total`, and `href` so each page has its address.
- Cut a page of rows with `pageRows` from `aperia-ds5/list`, after `filterRows` and `sortRows`.
- `DataTable` draws the same footer under its rows.
