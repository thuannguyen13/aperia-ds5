// The data table surface, published as the "aperia-ds5/data-table" subpath.
//
// TanStack Table is re-exported here and not from the root barrel because it exports
// a `Table` type that would collide with the DS5 `Table` component, the same reason
// the recharts primitives live under "aperia-ds5/chart".
export * from "@tanstack/react-table"

// The record's name, which opens its record, for a column's `cell`. Also in the root barrel beside Table's parts.
export { RecordLink, type RecordLinkProps } from "../table/record-link"

export {
  DataTable,
  DataTableContent,
  DataTablePagination,
  DataTableToolbar,
  DataTableViewOptions,
  dataTableDefaultColumn,
  dataTableFeatures,
  dataTableSearch,
  dataTableSortFields,
  isDataTableEmpty,
  useDataTable,
  type DataTableColumnRules,
  type DataTableEmptyState,
  type DataTableFeatures,
  type DataTableFilters,
  type DataTableInstance,
  type DataTableSearch,
} from "./data-table"
