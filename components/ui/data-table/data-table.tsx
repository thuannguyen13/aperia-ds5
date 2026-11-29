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
import { opensOnClick } from "@/components/ui/app-shell/open-record"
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
import { Card } from "@/components/ui/card/card"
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
  /** The title. "No [Items]" from `noun` by default, such as "No Merchants", and "No Rows" without a `noun`. */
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
  /** What the list can sort by, each `value` a column's id: one Sort button at the right end (`SortControl`). */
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
 * the table, and `DataTablePagination` (the count and the pages) under it. The list sorts from Sort. Column headings
 * are plain text unless `headingSort` is set, which lets the headings `sort` names set the same sort. A list with no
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
  headingSort = false,
  empty,
  onRowOpen,
  rowLabel,
  children,
}: {
  columns: ColumnDef<DataTableFeatures, TData>[]
  data: TData[]
  /** What a row is, one and many, for the count under the table: ["merchant", "merchants"]. */
  noun?: readonly [string, string]
  /** The list's search: its placeholder, and the one column it looks in, if only one. */
  search?: DataTableSearch
  /** What the list filters by, each field's `id` a column's id, and the form the filters take. */
  filters?: DataTableFilters
  /** What the list can sort by, each `value` a column's id. */
  sort?: readonly SortOption[]
  /** The list's own buttons, such as Export or Add Merchant, at the toolbar's right end with the primary last. */
  actions?: React.ReactNode
  /** The Columns menu in the toolbar, which shows and hides columns. Off by default. */
  columnsMenu?: boolean
  /** Lets the column headings that `sort` names sort the table too, as one sort shared with the Sort button. Off by default. */
  headingSort?: boolean
  /**
   * What the list shows when it has no rows at all: `title`, `description`, `icon` and `actions`, each optional. The
   * title comes from `noun` ("No Merchants") when left out.
   */
  empty?: DataTableEmptyState
  /**
   * Opens a row's record: a click on the row, or Enter or Space on it, calls it with the row (`row.original` is the
   * record). A click on a control in the row, such as its checkbox, a link or its More actions menu, stays the control's.
   */
  onRowOpen?: (row: Row<DataTableFeatures, TData>) => void
  /** The name screen readers read for a row that opens, such as the record's name. Its cells' text when left out. */
  rowLabel?: (row: Row<DataTableFeatures, TData>) => string
  /** More controls for the toolbar's slot, before the Columns menu and Sort. */
  children?: React.ReactNode
}) {
  const table = useDataTable({ columns, data })
  // Aperia: a list with no rows has nothing to search, filter or sort, so its empty state stands alone.
  const isEmpty = isDataTableEmpty(table)

  return (
    <div data-slot="data-table" className="w-full">
      {!isEmpty && (
        <DataTableToolbar
          table={table}
          search={search}
          filters={filters}
          sort={sort}
          actions={actions}
          columnsMenu={columnsMenu}
          noun={noun}
        >
          {children}
        </DataTableToolbar>
      )}
      <DataTableContent
        table={table}
        sort={headingSort ? sort : undefined}
        noun={noun}
        empty={empty}
        onRowOpen={onRowOpen}
        rowLabel={rowLabel}
      />
      {!isEmpty && <DataTablePagination table={table} noun={noun} />}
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
 * A column heading that sorts: a ghost button with the heading's text and an arrow. It sets the table's one sort, the
 * same one Sort sets, so the Sort button names the column as soon as the heading is pressed. The first press sorts in
 * the field's own direction (`starts`), and the next press flips it. "Default order" stays in Sort's panel.
 */
function SortHeading<TData extends RowData>({
  table,
  field,
  children,
}: {
  table: DataTableInstance<TData>
  field: SortOption
  children: React.ReactNode
}) {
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
      className="-mx-2.5"
      onClick={() =>
        table.setSorting([
          {
            id: field.value,
            desc: direction
              ? direction === "asc"
              : (field.starts ?? "asc") === "desc",
          },
        ])
      }
    >
      {children}
      <Arrow
        data-icon="inline-end"
        className={cn(!direction && "text-muted-foreground")}
      />
    </Button>
  )
}

/**
 * The empty state of a list with no rows at all, in the box the table sits in: an icon, the title "No [Items]" from
 * `noun`, an optional line, and the buttons that add records. `DataTableContent` shows it in place of the table.
 */
function DataTableEmptyView({
  noun = ["row", "rows"],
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
 * The table on a surface: its heading row, its rows, and, when the search and filters leave no rows, `NoResults` with Clear Filters.
 * Headings are plain text. With `sort` (the list's sort fields), each heading whose column a field names sorts the
 * table when pressed, and every other heading stays plain. A table with no rows at all (`isDataTableEmpty`) shows its
 * empty state instead, with no headings: `noun` names its title and `empty` sets the title, line, icon and buttons.
 */
function DataTableContent<TData extends RowData>({
  table,
  sort,
  noun,
  empty,
  onRowOpen,
  rowLabel,
  className,
}: {
  table: DataTableInstance<TData>
  /** The sort fields whose headings sort the table. Leave out for plain headings. */
  sort?: readonly SortOption[]
  /** What a row is, one and many, for the empty state's title: ["merchant", "merchants"]. */
  noun?: readonly [string, string]
  /** The empty state of a table with no rows at all, as on `DataTable`. */
  empty?: DataTableEmptyState
  /** Opens a row's record, as on `DataTable`. */
  onRowOpen?: (row: Row<DataTableFeatures, TData>) => void
  /** The name screen readers read for a row that opens, as on `DataTable`. */
  rowLabel?: (row: Row<DataTableFeatures, TData>) => string
  className?: string
}) {
  if (isDataTableEmpty(table))
    return <DataTableEmptyView noun={noun} empty={empty} />

  const rows = table.getRowModel().rows
  const { filtering, searching } = narrowing(table)
  const narrowedBy =
    searching && filtering ? "both" : filtering ? "filters" : "search"
  const sorted = table.store.state.sorting[0]
  return (
    // Aperia: the table, and the empty state, sit in a headerless Card (white) while the toolbar and pager stay on the page.
    <Card>
      <Table className={className}>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const field = sort?.find(
                  (each) => each.value === header.column.id
                )
                const content = header.isPlaceholder ? null : (
                  <table.FlexRender header={header} />
                )
                return (
                  <TableHead
                    key={header.id}
                    className={cn(alignsRight(header.column) && "text-right")}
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
                      <SortHeading table={table} field={field}>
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
          {rows.length ? (
            rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                // Aperia: a row opens its record, as Table's rows do with `opensOnClick`: a click on it, or
                // Enter or Space with the row focused, and one Tab stop per row. A click on a control in it stays the
                // control's. With no `rowLabel`, the row is named by its cells.
                {...(onRowOpen && {
                  ...opensOnClick("", () => onRowOpen(row)),
                  "aria-label": rowLabel?.(row),
                })}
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
            ))
          ) : (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={table.getVisibleLeafColumns().length}>
                <NoResults
                  by={narrowedBy}
                  onClear={() => {
                    table.setGlobalFilter("")
                    table.setColumnFilters([])
                  }}
                />
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </Card>
  )
}

/** The table's footer: its count and pages, drawn by `ListPager` as under every list. */
function DataTablePagination<TData extends RowData>({
  table,
  noun = ["row", "rows"],
  className,
}: {
  table: DataTableInstance<TData>
  /** What a row is, one and many, for the count: ["merchant", "merchants"]. */
  noun?: readonly [string, string]
  className?: string
}) {
  const { pageIndex, pageSize } = table.store.state.pagination
  return (
    <ListPager
      page={pageIndex + 1}
      pageSize={pageSize}
      total={table.getRowCount()}
      noun={noun}
      onPageChange={(page) => table.setPageIndex(page - 1)}
      className={cn("py-4", className)}
    />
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
