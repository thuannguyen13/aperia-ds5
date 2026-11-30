"use client"

import * as React from "react"
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
  type Column,
  type ColumnDef,
  type ColumnFiltersState,
  type ColumnVisibilityState,
  type FilterFn,
  type PaginationState,
  type ReactTable,
  type Row,
  type RowData,
  type SortingState,
} from "@tanstack/react-table"
import {
  ArrowDownWideNarrowIcon,
  ArrowUpDownIcon,
  ArrowUpNarrowWideIcon,
  Columns3Icon,
  InboxIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { formatDate, isDay, money } from "@/lib/format"
import { matches as searchMatches } from "@/lib/search"
import { ListPager } from "@/components/ui/list-pager/list-pager"
import { PAGE_SIZE } from "@/components/ui/list-pager/paging"
import {
  ListToolbar,
  NoResults,
  type ListFilters,
} from "@/components/ui/list-toolbar/list-toolbar"
import {
  isComplete,
  matches,
  type FilterField,
  type FilterRule,
  type FilterType,
  type FilterValue,
} from "@/components/ui/list-toolbar/filters"
import { UNSORTED, type SortOption } from "@/components/ui/sort-control/sort"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Card, CardFooter } from "@/components/ui/card/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty/empty"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const features = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
})

type DataTableFeatures = typeof features

type DataTableInstance<TData extends RowData> = ReactTable<
  DataTableFeatures,
  TData
>

/**
 * A column's filters from the toolbar, as they sit in TanStack's `columnFilters`: the field's type, which says how to
 * compare, and the rules on that column (`FilterRule`, the same model `ListToolbar` and `filterRows` use).
 */
type DataTableColumnRules = { type: FilterType; rules: FilterRule[] }

const isColumnRules = (value: unknown): value is DataTableColumnRules =>
  typeof value === "object" &&
  value !== null &&
  Array.isArray((value as DataTableColumnRules).rules)

/**
 * The texts a search finds a cell by: its value as stored, that value as the library writes it (a number as `money`
 * writes an amount, a YYYY-MM-DD day or a Date as `formatDate` writes it), and the column's own
 * `meta: { searchText: (record) => text }`, for a cell that shows text the table cannot work out from its value, such
 * as a label for a stored code.
 */
function searchTextsOf<TData extends RowData>(
  row: Row<DataTableFeatures, TData>,
  columnId: string
) {
  const value = row.getValue(columnId)
  const texts = value == null ? [] : [String(value)]
  if (typeof value === "number" && Number.isFinite(value))
    texts.push(money(value))
  if (isDay(value) || (value instanceof Date && !Number.isNaN(value.getTime())))
    texts.push(formatDate(value))
  const searchText = (
    row.table.getColumn(columnId)?.columnDef.meta as
      | { searchText?: (record: TData) => unknown }
      | undefined
  )?.searchText
  const own = searchText?.(row.original)
  if (own != null && own !== "") texts.push(String(own))
  return texts
}

/**
 * The search of a data table, for TanStack's `globalFilterFn`: a row matches when one of its cells holds what was
 * typed, by the value it stores or the text it shows (`searchTextsOf`), read as every list search reads it (case,
 * accents and punctuation aside), with the spaces around what was typed dropped. `useDataTable` sets it, and the one
 * column `search.column` names searches the same way.
 */
function dataTableSearch<TData extends RowData>(): FilterFn<
  DataTableFeatures,
  TData
> {
  const filter: FilterFn<DataTableFeatures, TData> = (row, columnId, value) => {
    const query = String(value ?? "").trim()
    if (!query) return true
    return searchTextsOf(row, columnId).some((text) => searchMatches(text, query))
  }
  filter.autoRemove = (value) => value === undefined || value === ""
  return filter
}

/**
 * The filter every column of a data table uses: the toolbar's rules (`DataTableColumnRules`), every complete one on the
 * column passing, or a search on that one column, as `dataTableSearch` searches. `useDataTable` sets it on every column.
 */
function filterFn_dataTable<TData extends RowData>(): FilterFn<
  DataTableFeatures,
  TData
> {
  const search = dataTableSearch<TData>()
  const filter: FilterFn<DataTableFeatures, TData> = (row, columnId, value) => {
    if (isColumnRules(value)) {
      const raw = row.getValue(columnId) as FilterValue
      return value.rules
        .filter(isComplete)
        .every((rule) => matches(value.type, rule, raw))
    }
    return search(row, columnId, value)
  }
  filter.autoRemove = (value) =>
    isColumnRules(value)
      ? value.rules.length === 0
      : value === undefined || value === ""
  return filter
}

// Aperia: TanStack's own default cell, as one function `DataTableContent` can recognize. A column with no `cell` of its
// own shows its value as text in the `TableCell`, which ends a long one in "…" (the long-text rule on Screen Sizes); TanStack would render
// it through a component the cell cannot see into.
const plainCell = ({ renderValue }: { renderValue: () => unknown }) =>
  (renderValue() as { toString?: () => string } | null)?.toString?.() ?? null

/**
 * The column defaults a data table needs, for a table built on TanStack's `useTable` that filters its own rows:
 * `defaultColumn: dataTableDefaultColumn<Row>()`, beside `globalFilterFn: dataTableSearch<Row>()` for its search.
 */
const dataTableDefaultColumn = <TData extends RowData>() => ({
  filterFn: filterFn_dataTable<TData>(),
  cell: plainCell,
})

/**
 * What a list shows when it has no rows at all. Every field has a default, so a list with none of them still shows a
 * sensible empty state.
 */
type DataTableEmptyState = {
  /** The icon of what is missing. An inbox by default. */
  icon?: React.ReactNode
  /** The title. "No [Items]" from `noun` by default, such as "No Merchants", and "No Items" without a `noun`. */
  title?: React.ReactNode
  /** A line under the title, only when it says what the title cannot, such as whose records are missing. */
  description?: React.ReactNode
  /** The buttons that add records, side by side in the toolbar's order, such as Import and Add Merchant. */
  actions?: React.ReactNode
}

// "open orders" -> "Open Orders": the case of an empty state's title.
const titleCase = (text: string) =>
  text.replace(
    /(^|\s)(\S)/g,
    (_, space: string, letter: string) => space + letter.toUpperCase()
  )

/** Whether the toolbar's filters (rules) or a search (the global filter, or a plain value on one column) are on. */
function narrowing<TData extends RowData>(table: DataTableInstance<TData>) {
  const state = table.store.state
  return {
    filtering: state.columnFilters.some(
      (filter) => isColumnRules(filter.value) && filter.value.rules.length > 0
    ),
    searching:
      Boolean(state.globalFilter) ||
      state.columnFilters.some((filter) => !isColumnRules(filter.value)),
  }
}

/**
 * Whether the table has no rows at all: none in its data, and no search or filter that could have left them out. Such a
 * list shows its empty state in place of the toolbar and the footer, which `DataTable` does. A table built from the
 * parts does the same: `{!isDataTableEmpty(table) && <DataTableToolbar … />}`.
 */
function isDataTableEmpty<TData extends RowData>(
  table: DataTableInstance<TData>
) {
  const { filtering, searching } = narrowing(table)
  return table.getCoreRowModel().rows.length === 0 && !filtering && !searching
}

/**
 * A data table's state and rows: the search, the filters, the sort, which columns show, which rows are picked, and the
 * page. Pass the table it returns to the parts.
 */
function useDataTable<TData extends RowData>({
  columns,
  data,
}: {
  columns: ColumnDef<DataTableFeatures, TData>[]
  data: TData[]
}) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const [globalFilter, setGlobalFilter] = React.useState("")
  const [columnVisibility, setColumnVisibility] =
    React.useState<ColumnVisibilityState>({})
  const [rowSelection, setRowSelection] = React.useState({})
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: PAGE_SIZE,
  })

  const [defaultColumn] = React.useState(() => dataTableDefaultColumn<TData>())
  // Aperia: search finds a row by the text its cells show as well as the values they store, and drops the spaces
  // around what was typed. TanStack's own search compares the stored value only, with the spaces.
  const [globalFilterFn] = React.useState(() => dataTableSearch<TData>())

  return useTable({
    features,
    data,
    columns,
    defaultColumn,
    globalFilterFn,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    onPaginationChange: setPagination,
    state: {
      pagination,
      sorting,
      columnFilters,
      globalFilter,
      columnVisibility,
      rowSelection,
    },
  })
}

type DataTableSearch = {
  /** "Search merchants". The field's accessible name too. */
  placeholder: string
  /**
   * The one column the search looks in. Left out, it looks in every column with a value (TanStack's global filter); a
   * column with `enableGlobalFilter: false` is left out of it.
   */
  column?: string
}

type DataTableFilters = {
  /**
   * What the table filters by. Each field's `id` is a column's id, and the filter compares that column's value; a
   * field's `read` is not used. The column may be hidden.
   */
  fields: readonly FilterField[]
  /** `advanced` (the default) or `simple`, as on `ListToolbar`. */
  form?: ListFilters["form"]
}

type DataTableToolbarProps<TData extends RowData> = {
  table: DataTableInstance<TData>
  /** The list's search, on the left. */
  search?: DataTableSearch
  /** The list's filters, after the search: one Filter button, or fixed controls (`form: "simple"`). */
  filters?: DataTableFilters
  /**
   * What the list can sort by, each `value` a column's id: one Sort button at the right end (`SortControl`). Pass
   * `dataTableSortFields(table)`, the same columns whose headings sort, so the two never differ.
   */
  sort?: readonly SortOption[]
  /** The list's own buttons, such as Export or Add Merchant, at the right end with the primary last. */
  actions?: React.ReactNode
  /**
   * The Columns menu, in the toolbar's slot before Sort. Off by default. It only shows and hides columns: it does not
   * save a view or reorder columns, which an app builds for itself when a list needs them.
   */
  columnsMenu?: boolean
  /** What a row is, one and many, for the count in the phone's filter sheet: ["merchant", "merchants"]. */
  noun?: readonly [string, string]
  /** More controls for the toolbar's slot, before the Columns menu and Sort, such as a Board and Table switch. */
  children?: React.ReactNode
  className?: string
}

/**
 * A data table's toolbar: `ListToolbar`, the same toolbar every list has, run by the table's state. The search and the
 * filters sit on the left; the slot (`children`), the Columns menu when `columnsMenu` is set, Sort and `actions` sit on
 * the right. On a phone it
 * folds as `ListToolbar` does. Sort sets the table's one sort; `DataTableContent` can let column headings set it too.
 */
function DataTableToolbar<TData extends RowData>({
  table,
  search,
  filters,
  sort,
  actions,
  columnsMenu = false,
  noun,
  children,
  className,
}: DataTableToolbarProps<TData>) {
  const state = table.store.state
  const fields = filters?.fields ?? []
  const fieldIds = new Set(fields.map((field) => field.id))
  const typeOf = (id: string) =>
    fields.find((field) => field.id === id)?.type ?? "text"

  // The toolbar's rules, in the order of the columns they are on.
  const rules = state.columnFilters.flatMap((filter) =>
    fieldIds.has(filter.id) && isColumnRules(filter.value)
      ? filter.value.rules
      : []
  )
  const setRules = (next: FilterRule[]) =>
    table.setColumnFilters((previous) => {
      const byColumn = new Map<string, FilterRule[]>()
      for (const rule of next) {
        byColumn.set(rule.field, [...(byColumn.get(rule.field) ?? []), rule])
      }
      return [
        ...previous.filter((filter) => !fieldIds.has(filter.id)),
        ...[...byColumn].map(([id, columnRules]) => ({
          id,
          value: { type: typeOf(id), rules: columnRules },
        })),
      ]
    })

  const searchColumn = search?.column
    ? table.getColumn(search.column)
    : undefined
  const searchValue = search?.column
    ? ((searchColumn?.getFilterValue() as string | undefined) ?? "")
    : ((state.globalFilter as string | undefined) ?? "")

  const sorted = state.sorting[0]
  const slot =
    children || columnsMenu ? (
      <>
        {children}
        {columnsMenu && <DataTableViewOptions table={table} />}
      </>
    ) : null

  if (!search && !filters && !sort && !actions && !slot) return null
  return (
    <div
      data-slot="data-table-toolbar"
      className={cn("flex flex-col gap-2 py-4", className)}
    >
      <ListToolbar
        search={
          search && {
            placeholder: search.placeholder,
            value: searchValue,
            onChange: (value) =>
              searchColumn
                ? searchColumn.setFilterValue(value)
                : table.setGlobalFilter(value),
          }
        }
        filters={
          filters && {
            fields,
            form: filters.form,
            value: rules,
            onChange: setRules,
          }
        }
        shown={table.getFilteredRowModel().rows.length}
        total={table.getCoreRowModel().rows.length}
        noun={noun}
        sort={
          sort && {
            fields: sort,
            value: sorted
              ? { by: sorted.id, direction: sorted.desc ? "desc" : "asc" }
              : UNSORTED,
            onChange: (value) =>
              table.setSorting(
                value.by
                  ? [{ id: value.by, desc: value.direction === "desc" }]
                  : []
              ),
          }
        }
        actions={actions}
      >
        {slot}
      </ListToolbar>
    </div>
  )
}

/**
 * A data table: `DataTableToolbar` (the list's toolbar: search, filters, Sort and the list's actions),
 * the table, and `DataTablePagination` (the count, the pages and Rows per Page) in the table's card footer. The column headings sort too
 * (`headingSort`, on by default): with `sort`, the headings it names share the Sort button's one sort; with no `sort`,
 * every column that can sort sorts from its heading and a third press returns the list's order. A list with no
 * rows at all shows its empty state alone, with no toolbar, headings or footer. Built only from the parts this module
 * exports, so a table built from them looks the same.
 */
function DataTable<TData extends RowData>({
  columns,
  data,
  noun,
  search,
  filters,
  sort,
  actions,
  columnsMenu = false,
  headingSort = true,
  rowsPerPage = true,
  empty,
  children,
}: {
  columns: ColumnDef<DataTableFeatures, TData>[]
  data: TData[]
  /**
   * What a row is, one and many, for the count in the table's footer and the empty state's title: ["merchant",
   * "merchants"]. Left out, the count says "items".
   */
  noun?: readonly [string, string]
  /** The list's search: its placeholder, and the one column it looks in, if only one. */
  search?: DataTableSearch
  /** What the list filters by, each field's `id` a column's id, and the form the filters take. */
  filters?: DataTableFilters
  /**
   * The Sort button, whose menu lists every column that can sort, the same columns whose headings sort. `true` names
   * each by its heading. A list of fields changes a column's label, first direction (`starts`) or place in the menu,
   * and never leaves a column out: the columns it does not name follow in column order, and a field for a column that
   * cannot sort is ignored. A column leaves both with `enableSorting: false`. Left out, the list has no Sort button.
   */
  sort?: true | readonly SortOption[]
  /** The list's own buttons, such as Export or Add Merchant, at the toolbar's right end with the primary last. */
  actions?: React.ReactNode
  /** The Columns menu in the toolbar, which shows and hides columns. Off by default. */
  columnsMenu?: boolean
  /**
   * Lets the column headings sort the table. On by default. With `sort`, the headings it names sort the same one sort
   * as the Sort button, and each shows the other's change. With no `sort` there is no Sort button, so every column
   * that can sort sorts from its heading: its own direction, then the other, then back to the list's own order.
   * `false` keeps the headings plain text.
   */
  headingSort?: boolean
  /**
   * Rows per Page at the footer's right end, which shows 25, 50, 75 or 100 rows and goes back to page 1. On by
   * default; `false` leaves it out, for a list whose page size never changes.
   */
  rowsPerPage?: boolean
  /**
   * What the list shows when it has no rows at all: `title`, `description`, `icon` and `actions`, each optional. The
   * title comes from `noun` ("No Merchants") when left out.
   */
  empty?: DataTableEmptyState
  /** More controls for the toolbar's slot, before the Columns menu and Sort. */
  children?: React.ReactNode
}) {
  const table = useDataTable({ columns, data })
  // Aperia: a list with no rows has nothing to search, filter or sort, so its empty state stands alone.
  const isEmpty = isDataTableEmpty(table)
  // Aperia: Sort and the headings are two places to set one sort, over the same columns.
  const sortFields = sort
    ? dataTableSortFields(table, sort === true ? [] : sort)
    : undefined

  return (
    <div data-slot="data-table" className="w-full">
      {!isEmpty && (
        <DataTableToolbar
          table={table}
          search={search}
          filters={filters}
          sort={sortFields}
          actions={actions}
          columnsMenu={columnsMenu}
          noun={noun}
        >
          {children}
        </DataTableToolbar>
      )}
      <DataTableContent
        table={table}
        // With Sort, the headings of its columns keep the two-direction cycle; with none, every sortable heading sorts
        // and a third press returns the list's order.
        sort={headingSort ? (sortFields ?? true) : undefined}
        noun={noun}
        empty={empty}
        footer={
          <DataTablePagination
            table={table}
            noun={noun}
            rowsPerPage={rowsPerPage}
          />
        }
      />
    </div>
  )
}

/**
 * Whether a column lines up at the right, as a column of numbers does: `meta: { align: "right" }` on its definition.
 * It moves the heading and the cells together, so a heading that sorts stays over its numbers.
 */
const alignsRight = (column: { columnDef: { meta?: unknown } }) =>
  (column.columnDef.meta as { align?: string } | undefined)?.align === "right"

/**
 * A column's own classes for its cells: `meta: { cellClassName: "*:max-w-120" }` on its definition, such as a wider
 * cap for its text (`*:max-w-none` shows the whole value).
 */
const cellClassOf = (column: { columnDef: { meta?: unknown } }) =>
  (column.columnDef.meta as { cellClassName?: string } | undefined)
    ?.cellClassName

/**
 * The Sort button's fields for a data table: every visible column that can sort, the same columns whose headings sort,
 * so Sort and the headings never list different columns. `overrides` changes a column's `label`, `starts` or place:
 * the columns it names come first in its order, the rest follow in column order, and a field for a column that cannot
 * sort is ignored. Pass the result to both `DataTableToolbar` and `DataTableContent` as `sort`.
 */
function dataTableSortFields<TData extends RowData>(
  table: DataTableInstance<TData>,
  overrides: readonly SortOption[] = []
): SortOption[] {
  const sortable = table
    .getVisibleLeafColumns()
    .filter((column) => column.getCanSort())
  const byId = new Map(sortable.map((column) => [column.id, column]))
  const named = overrides.filter((field) => byId.has(field.value))
  const namedIds = new Set(named.map((field) => field.value))
  return [
    ...named.map((field) => ({
      ...field,
      starts: field.starts ?? byId.get(field.value)!.getFirstSortDir(),
    })),
    ...sortable
      .filter((column) => !namedIds.has(column.id))
      .map((column) => ({
        value: column.id,
        label: columnName(column),
        starts: column.getFirstSortDir(),
      })),
  ]
}

/**
 * A column heading that sorts: a ghost button with the heading's text and an arrow. It sets the table's one sort, the
 * same one Sort sets, so the Sort button names the column as soon as the heading is pressed, and a sort picked in Sort
 * shows on its column's heading. The first press sorts in the field's own direction (`starts`), and the next press
 * flips it. With `unsorts` (a table with no Sort button), a third press returns the list to its own order; otherwise
 * "Default order" stays in Sort's panel.
 */
function SortHeading<TData extends RowData>({
  table,
  field,
  unsorts = false,
  children,
}: {
  table: DataTableInstance<TData>
  field: SortOption
  unsorts?: boolean
  children: React.ReactNode
}) {
  const starts = field.starts ?? "asc"
  const sorted = table.store.state.sorting[0]
  const direction =
    sorted?.id === field.value ? (sorted.desc ? "desc" : "asc") : undefined
  const Arrow = !direction
    ? ArrowUpDownIcon
    : direction === "asc"
      ? ArrowUpNarrowWideIcon
      : ArrowDownWideNarrowIcon
  return (
    <Button
      variant="ghost"
      // Pulled out by its own padding, so the heading's text stays on the column's line.
      className="group/sort -mx-2.5"
      onClick={() =>
        // Aperia: own direction, then the other, then (with no Sort button to return it) the list's own order.
        table.setSorting(
          unsorts && direction && direction !== starts
            ? []
            : [
                {
                  id: field.value,
                  desc: direction ? direction === "asc" : starts === "desc",
                },
              ]
        )
      }
    >
      {children}
      <Arrow
        data-icon="inline-end"
        data-sort-icon={direction ?? "none"}
        className={cn(
          !direction && "text-muted-foreground",
          // Aperia: with a Sort button, the ⇅ of an unsorted heading hides at rest. A pointer shows it on hover
          // (`group-hover` holds only where the device hovers, so never on touch) and the keyboard on focus. With no
          // Sort button the headings are the only way to sort, so ⇅ always shows. A sorted heading shows its arrow.
          !direction &&
            !unsorts &&
            "opacity-0 group-hover/heading:opacity-100 group-focus-visible/sort:opacity-100"
        )}
      />
    </Button>
  )
}

/**
 * The empty state of a list with no rows at all, in the box the table sits in: an icon, the title "No [Items]" from
 * `noun`, an optional line, and the buttons that add records. `DataTableContent` shows it in place of the table.
 */
function DataTableEmptyView({
  noun = ["item", "items"],
  empty,
}: {
  noun?: readonly [string, string]
  empty?: DataTableEmptyState
}) {
  return (
    <Card>
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">{empty?.icon ?? <InboxIcon />}</EmptyMedia>
          <EmptyTitle>{empty?.title ?? `No ${titleCase(noun[1])}`}</EmptyTitle>
          {empty?.description && (
            <EmptyDescription>{empty.description}</EmptyDescription>
          )}
        </EmptyHeader>
        {empty?.actions && <EmptyContent>{empty.actions}</EmptyContent>}
      </Empty>
    </Card>
  )
}

/**
 * The table on a surface: its heading row and its rows. When the search and filters leave no rows, the card holds
 * `NoResults` alone (with Clear Filters when filters are on), with no headings and no footer.
 * Headings are plain text unless `sort` makes them sort: the list's sort fields, so each heading a field names sorts
 * the table, or `true`, so every column that can sort does. A table with no rows at all (`isDataTableEmpty`) shows its
 * empty state instead, with no headings: `noun` names its title and `empty` sets the title, line, icon and buttons.
 */
function DataTableContent<TData extends RowData>({
  table,
  sort,
  noun,
  empty,
  footer,
  className,
}: {
  table: DataTableInstance<TData>
  /**
   * Which headings sort the table. The list's sort fields, beside a Sort button: each heading a field names sorts the
   * same one sort, first in the field's own direction and then in the other. `true`, for a table with no Sort button:
   * every column that can sort sorts from its heading (its first direction is TanStack's, ascending for text), and a
   * third press returns the list to its own order. Leave out for plain headings.
   */
  sort?: readonly SortOption[] | true
  /** What a row is, one and many, for the empty state's title: ["merchant", "merchants"]. */
  noun?: readonly [string, string]
  /** The empty state of a table with no rows at all, as on `DataTable`. */
  empty?: DataTableEmptyState
  /**
   * The card's footer, under the table: `<DataTablePagination table={table} />`, the list's count, pages and Rows per
   * Page. Left out of a table with no rows at all.
   */
  footer?: React.ReactNode
  className?: string
}) {
  if (isDataTableEmpty(table))
    return <DataTableEmptyView noun={noun} empty={empty} />

  const rows = table.getRowModel().rows
  const { filtering, searching } = narrowing(table)
  const narrowedBy =
    searching && filtering ? "both" : filtering ? "filters" : "search"
  const sorted = table.store.state.sorting[0]
  const clear = () => {
    table.setGlobalFilter("")
    table.setColumnFilters([])
  }
  // Aperia: when the search or filters match nothing, the card holds only No Results, with no headings over an empty
  // table and no footer. The toolbar above the card stays, so users can change what they asked for.
  if (rows.length === 0)
    return (
      <Card className={cn("gap-0 py-0", className)}>
        <NoResults by={narrowedBy} onClear={clear} />
      </Card>
    )
  return (
    // Aperia: the table, and the empty state, sit in a headerless Card (white) while the toolbar stays on the page. A list's
    // pager is the card's footer, under its divider.
    <Card className="gap-0 py-0">
      <Table className={className}>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const field: SortOption | undefined =
                  sort === true
                    ? header.column.getCanSort()
                      ? {
                          value: header.column.id,
                          label: columnName(header.column),
                          starts: header.column.getFirstSortDir(),
                        }
                      : undefined
                    : sort?.find((each) => each.value === header.column.id)
                const content = header.isPlaceholder ? null : (
                  <table.FlexRender header={header} />
                )
                return (
                  <TableHead
                    key={header.id}
                    className={cn(
                      "group/heading",
                      alignsRight(header.column) && "text-right"
                    )}
                    aria-sort={
                      field
                        ? sorted?.id !== field.value
                          ? "none"
                          : sorted.desc
                            ? "descending"
                            : "ascending"
                        : undefined
                    }
                  >
                    {field && content ? (
                      <SortHeading
                        table={table}
                        field={field}
                        unsorts={sort === true}
                      >
                        {content}
                      </SortHeading>
                    ) : (
                      content
                    )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.id}
              data-state={row.getIsSelected() && "selected"}
            >
              {row.getVisibleCells().map((cell) => (
                <TableCell
                  key={cell.id}
                  className={cn(
                    alignsRight(cell.column) && "text-right",
                    cellClassOf(cell.column)
                  )}
                >
                  {cell.column.columnDef.cell === plainCell ? (
                    plainCell(cell.getContext())
                  ) : (
                    <table.FlexRender cell={cell} />
                  )}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {footer}
    </Card>
  )
}

/**
 * The table's footer: its count, its pages and Rows per Page, drawn by `ListPager` as under every list, in a
 * `CardFooter` on the card's white, as tall as a row. Pass it to `DataTableContent` as `footer`, so it sits in the
 * table's card under a divider. A size picked
 * in Rows per Page sets the table's `pagination` and goes back to page 1, so a table whose app owns the paging gets it
 * through `onPaginationChange`. With no rows to count, it renders nothing.
 */
function DataTablePagination<TData extends RowData>({
  table,
  noun,
  pageSizes,
  rowsPerPage = true,
  className,
}: {
  table: DataTableInstance<TData>
  /** What a row is, one and many, for the count: ["merchant", "merchants"]. Left out, the count says "items". */
  noun?: readonly [string, string]
  /** The sizes Rows per Page offers, smallest first: 25, 50, 75 and 100 by default. */
  pageSizes?: readonly number[]
  /** Rows per Page at the footer's right end. On by default; `false` leaves it out. */
  rowsPerPage?: boolean
  className?: string
}) {
  const { pageIndex, pageSize } = table.store.state.pagination
  const total = table.getRowCount()
  if (total <= 0) return null
  return (
    // Aperia: the pager's footer keeps the card's white, not CardFooter's muted fill, and is as tall as a row (py-2
    // around its 32px controls, as a cell's p-2), so it reads as the end of the list rather than a gray band.
    <CardFooter className={cn("bg-card py-2", className)}>
      <ListPager
        page={pageIndex + 1}
        pageSize={pageSize}
        total={total}
        noun={noun}
        onPageChange={(page) => table.setPageIndex(page - 1)}
        onPageSizeChange={(size) =>
          table.setPagination({ pageIndex: 0, pageSize: size })
        }
        pageSizes={pageSizes}
        rowsPerPage={rowsPerPage}
      />
    </CardFooter>
  )
}

// A column's name in the Columns menu: its heading when that is text, its id otherwise.
const columnName = <TData extends RowData>(
  column: Column<DataTableFeatures, TData, unknown>
) =>
  typeof column.columnDef.header === "string"
    ? column.columnDef.header
    : column.id

/**
 * The Columns menu, which shows and hides columns, as an outline button for the toolbar's slot. A column with
 * `enableHiding: false` is not listed. `DataTableToolbar` puts it in its slot.
 */
function DataTableViewOptions<TData extends RowData>({
  table,
  className,
}: {
  table: DataTableInstance<TData>
  className?: string
}) {
  const hideable = table.getAllColumns().filter((column) => column.getCanHide())
  if (hideable.length === 0) return null
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className={cn("shrink-0", className)}>
          <Columns3Icon data-icon="inline-start" />
          Columns
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Show Columns</DropdownMenuLabel>
        {hideable.map((column) => (
          <DropdownMenuCheckboxItem
            key={column.id}
            checked={column.getIsVisible()}
            onCheckedChange={(value) => column.toggleVisibility(!!value)}
            // The menu stays open, so several columns change in one go.
            onSelect={(event) => event.preventDefault()}
          >
            {columnName(column)}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export {
  DataTable,
  DataTableContent,
  DataTablePagination,
  DataTableToolbar,
  DataTableViewOptions,
  dataTableDefaultColumn,
  dataTableSearch,
  dataTableSortFields,
  features as dataTableFeatures,
  isDataTableEmpty,
  useDataTable,
  type DataTableColumnRules,
  type DataTableEmptyState,
  type DataTableFeatures,
  type DataTableFilters,
  type DataTableInstance,
  type DataTableSearch,
}
