// Server-safe paging helpers: a server page cuts its rows with these before rendering. Import from "aperia-ds5/list".

/** Rows on one page of a list of records, until users pick another size in Rows per Page. */
export const PAGE_SIZE = 25

/** The sizes Rows per Page offers, the first one the default. */
export const PAGE_SIZES = [25, 50, 75, 100] as const

/** How many pages `total` rows fill, at least one. */
export const pageCount = (total: number, size: number = PAGE_SIZE) =>
  Math.max(1, Math.ceil(total / size))

/** The rows on page `page` (counted from 1), after the search, filters and sort. A page past the end gives the last. */
export function pageRows<Row>(
  rows: readonly Row[],
  page: number,
  size: number = PAGE_SIZE
): Row[] {
  const last = pageCount(rows.length, size)
  const at = Math.min(Math.max(1, Math.floor(page) || 1), last)
  return rows.slice((at - 1) * size, at * size)
}

/** A page's address parameters, as a server page receives them (Next's `searchParams`) or as `URLSearchParams`. */
type AddressParams =
  | URLSearchParams
  | string
  | Record<string, string | string[] | undefined>

const paramOf = (params: AddressParams, name: string) => {
  if (typeof params === "string" || params instanceof URLSearchParams)
    return new URLSearchParams(params).get(name) ?? undefined
  const value = params[name]
  return Array.isArray(value) ? value[0] : value
}

/**
 * The page and the page size a list's address holds: `?page=4&size=50`. A missing or wrong page reads as 1, and a size
 * that is not one of `sizes` reads as the first of them (25).
 */
export function readPaging(
  params: AddressParams,
  sizes: readonly number[] = PAGE_SIZES
): { page: number; pageSize: number } {
  const page = Math.floor(Number(paramOf(params, "page")))
  const size = Number(paramOf(params, "size"))
  return {
    page: Number.isFinite(page) && page > 1 ? page : 1,
    pageSize: sizes.includes(size) ? size : (sizes[0] ?? PAGE_SIZE),
  }
}

/**
 * The address of a list's page, from the address it has now (its search and filters stay): `?page=4&size=50`. Page 1
 * and the default size (the first of `sizes`, 25) are left out, so the first page of a list at 25 rows has no paging
 * in its address. Returns "?" alone when nothing is left, so it still works as a link.
 */
export function pagingAddress(
  params: AddressParams,
  { page, pageSize }: { page: number; pageSize: number },
  sizes: readonly number[] = PAGE_SIZES
) {
  const next =
    typeof params === "string" || params instanceof URLSearchParams
      ? new URLSearchParams(params)
      : new URLSearchParams(
          Object.entries(params).flatMap(([name, value]) =>
            value === undefined
              ? []
              : (Array.isArray(value) ? value : [value]).map(
                  (each) => [name, each] as [string, string]
                )
          )
        )
  if (page > 1) next.set("page", String(page))
  else next.delete("page")
  if (pageSize !== (sizes[0] ?? PAGE_SIZE)) next.set("size", String(pageSize))
  else next.delete("size")
  return `?${next}`
}
