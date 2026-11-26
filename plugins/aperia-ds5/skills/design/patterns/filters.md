# Filters

Filters let people narrow a list to the rows that match the values they set on its columns. See
[List Toolbar](list-toolbar.md) for the toolbar they sit in.

## Principles

- Every change to a filter applies at once, in both forms and on a phone, so there is no button to apply or show
  results.
- Simple filters are controls on the toolbar, such as a select, a switch, or a date picker. Advanced filters are one
  Filter button that opens a popover of rows.
- A row of advanced filters is a column, a way to compare, and a value. The Filter button shows how many filters are
  on.
- Filters add up. A row must pass every filter that is on, including several filters on one column.
- On a phone, both forms move behind one Filter button beside the search, and the filters that are on show as chips on
  one line under it.
- The count under the list follows the filters, such as "4 merchants". See [Paging](paging.md).

## The app decides

- Which columns the list can be filtered by.
- Which choice of a simple filter narrows nothing, such as "All products".

## Choosing a form

A list uses one form.

| Situation | Form |
|---|---|
| Four filters or fewer, each a pick from a short list, a yes or no, or a span of dates | Simple filters |
| More than four filters | Advanced filters |
| A filter on text, a number, or an amount, which needs a way to compare such as contains or ≥ | Advanced filters |
| A filter that takes several values at once, such as Stage is Demo or Proposal | Advanced filters |
| A long list of choices that people search, such as every owner in a large team | Advanced filters |

## Rules

### 3. Use one filter form per list

When a list outgrows simple filters, move every filter into advanced filters. Two forms on one toolbar split the
filters between two places.

- **Do:** Move Stage and Owner into the Filter button when a list gets its fifth filter.
- **Don't:** Put a Filter button beside simple filters on one toolbar.

## Composition

- `ListToolbar` takes the filters as `filters`, with `form` set to `"simple"` for simple filters. A list that sends its
  filters to the server leaves out each field's `read`.
- A filter on a span of days is a field of the `day` type.
- Apply the filters with `filterRows` from `aperia-ds5/list`.
- A list with nothing left renders `NoResults`, with `by` and `onClear`. See
  [Empty States](../foundations/empty-states.md).
