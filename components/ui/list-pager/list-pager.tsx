"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { plural } from "@/lib/format"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../pagination/pagination"
import { ReasonTooltip } from "../reason-tooltip/reason-tooltip"
import { Label } from "../label/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../select/select"
import { PAGE_SIZE, PAGE_SIZES, pageCount } from "./paging"

/** The count's noun when the app names none: "3 items", "1–25 of 312 items". */
const ITEMS = ["item", "items"] as const

const n = (value: number) => value.toLocaleString("en-US")

/**
 * The pages to show as numbers, at most seven slots: the first, the last, the page shown with one either side, and an
 * ellipsis ("gap") for each run left out. Seven pages or fewer show every number.
 */
export function pageSlots(at: number, pages: number): (number | "gap")[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1)
  if (at <= 4) return [1, 2, 3, 4, 5, "gap", pages]
  if (at >= pages - 3)
    return [1, "gap", pages - 4, pages - 3, pages - 2, pages - 1, pages]
  return [1, "gap", at - 1, at, at + 1, "gap", pages]
}

/**
 * The footer under a list: how many rows it holds, its pages when they run past one, and Rows per Page. A list on one
 * page reads "6 merchants"; a longer one reads "26–50 of 312 merchants", with Previous, the page numbers, and Next, so
 * users can jump to any page. The count sits at the left, the pages in the middle, and Rows per Page at the right. With
 * no rows it renders nothing, since the list shows No Results instead.
 *
 * `total` counts the rows the search and filters leave, not the list before them. Keep `page` and `pageSize` in the
 * URL (`href` gives each page its address, so it opens in a new tab too; `readPaging` and `pagingAddress` from
 * `aperia-ds5/list` read and write it), and go back to page 1 when the search, a filter, the sort or the page size
 * changes. Cut the rows with `pageRows` from `aperia-ds5/list`, on the server or the client.
 */
export function ListPager({
  page,
  total,
  noun = ITEMS,
  pageSize = PAGE_SIZE,
  onPageChange,
  onPageSizeChange,
  pageSizes = PAGE_SIZES,
  rowsPerPage = true,
  href,
  className,
}: {
  /** The page shown, counted from 1. */
  page: number
  /** Rows the search and filters leave. */
  total: number
  /**
   * What a row is, one and many, such as ["merchant", "merchants"], so the count reads "26–50 of 312 merchants". Left
   * out, the count says "items".
   */
  noun?: readonly [string, string]
  /** Rows on a page: 25 by default, or the size users picked in Rows per Page. */
  pageSize?: number
  /** Gets the page a link moves to, to set `page`. */
  onPageChange: (page: number) => void
  /**
   * Gets the size users pick in Rows per Page, to set `pageSize` and show page 1 at that size. Rows per Page shows only
   * when this is set.
   */
  onPageSizeChange?: (pageSize: number) => void
  /** The sizes Rows per Page offers, smallest first: 25, 50, 75 and 100 by default. */
  pageSizes?: readonly number[]
  /**
   * Shows Rows per Page at the footer's right end (on by default, with `onPageSizeChange`). It hides on a phone, and on
   * a list that fits one page at the smallest size. `false` leaves it out, for a list whose page size never changes.
   */
  rowsPerPage?: boolean
  /**
   * Each page's address at the size shown, such as ?page=4&size=50, which `pagingAddress` writes. Left out, the links
   * only call `onPageChange`.
   */
  href?: (page: number, pageSize: number) => string
  className?: string
}) {
  const pickerId = React.useId()
  if (total <= 0) return null
  const pages = pageCount(total, pageSize)
  const at = Math.min(Math.max(1, page), pages)
  const first = (at - 1) * pageSize + 1
  const last = Math.min(at * pageSize, total)
  // A link that moves to `to`: a plain click stays in the app, and a modified click opens its address.
  const go = (to: number) => ({
    href: href?.(to, pageSize) ?? "#",
    onClick: (event: React.MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return
      event.preventDefault()
      onPageChange(to)
    },
  })
  // The first page has no Previous and the last no Next: each stays in place, disabled, and says why.
  const stuck = "pointer-events-none opacity-50"
  // A size the app set that the list does not offer still shows, in its place by size.
  const sizes = pageSizes.includes(pageSize)
    ? pageSizes
    : [...pageSizes, pageSize].sort((a, b) => a - b)
  const smallest = sizes[0] ?? PAGE_SIZE
  // Rows per Page hides on a list that fits one page at the smallest size, and stays once users picked a larger one,
  // so they can go back.
  const picker =
    rowsPerPage &&
    onPageSizeChange &&
    (total > smallest || pageSize !== smallest)
  return (
    // Aperia: the count at the left, the pages centered, and Rows per Page at the right. The two outer columns share
    // the space left, so the pages stay centered whatever the count and the picker hold. A narrow footer puts the
    // pages on their own centered line, under the count and the picker.
    // It fills its parent's width (a container query measures it), also as the only child of a flex `CardFooter`.
    <div
      data-slot="list-pager"
      className={cn("@container w-full shrink-0", className)}
    >
      <div className="grid grid-cols-[1fr_auto] items-center gap-2 @min-[52rem]:grid-cols-[1fr_auto_1fr]">
        <p
          className="col-start-1 row-start-1 text-sm whitespace-nowrap text-muted-foreground tabular-nums"
          aria-live="polite"
        >
          {pages === 1
            ? plural(total, ...noun)
            : `${n(first)}–${n(last)} of ${plural(total, ...noun)}`}
        </p>
        {pages > 1 && (
          <Pagination
            aria-label="Pages"
            className="col-span-2 row-start-2 mx-0 w-auto justify-self-center @min-[52rem]:col-span-1 @min-[52rem]:col-start-2 @min-[52rem]:row-start-1"
          >
            <PaginationContent>
              <PaginationItem>
                <ReasonTooltip
                  reason={at === 1 ? "This is the first page." : null}
                >
                  <PaginationPrevious
                    {...go(at - 1)}
                    aria-disabled={at === 1 || undefined}
                    className={cn(at === 1 && stuck)}
                  />
                </ReasonTooltip>
              </PaginationItem>
              {pageSlots(at, pages).map((slot, index) => (
                <PaginationItem key={slot === "gap" ? `gap-${index}` : slot}>
                  {slot === "gap" ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink
                      {...go(slot)}
                      isActive={slot === at}
                      aria-label={`Page ${slot}`}
                      className="tabular-nums"
                    >
                      {slot}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}
              <PaginationItem>
                <ReasonTooltip
                  reason={at === pages ? "This is the last page." : null}
                >
                  <PaginationNext
                    {...go(at + 1)}
                    aria-disabled={at === pages || undefined}
                    className={cn(at === pages && stuck)}
                  />
                </ReasonTooltip>
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )}
        {picker && (
          // Rows per Page starts at the tablet width: a phone keeps the default size.
          <div
            data-slot="list-pager-size"
            className="col-start-2 row-start-1 hidden items-center gap-2 justify-self-end sm:flex @min-[52rem]:col-start-3"
          >
            <Label
              htmlFor={pickerId}
              className="font-normal whitespace-nowrap text-muted-foreground"
            >
              Rows per Page
            </Label>
            <Select
              value={String(pageSize)}
              onValueChange={(value) => onPageSizeChange(Number(value))}
            >
              <SelectTrigger id={pickerId} size="sm" className="tabular-nums">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {sizes.map((size) => (
                  <SelectItem
                    key={size}
                    value={String(size)}
                    className="tabular-nums"
                  >
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
    </div>
  )
}
