import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu/dropdown-menu"

function Breadcrumb({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      aria-label="breadcrumb"
      data-slot="breadcrumb"
      // Aperia: min-w-0, so in a row such as the pane header the trail can narrow and its crumbs end in "…".
      className={cn("min-w-0", className)}
      {...props}
    />
  )
}

function BreadcrumbList({ className, ...props }: React.ComponentProps<"ol">) {
  return (
    <ol
      data-slot="breadcrumb-list"
      // Aperia: one line, never wrapped; a crumb too long for it ends in "…" (the long-text rule on Screen Sizes). A grid, not a flex row:
      // its columns grow evenly up to each crumb's width, so short crumbs stay whole and the long ones share what is
      // left, which leaves the current page the most room without cutting a short crumb away.
      className={cn(
        "grid grid-flow-col items-center justify-start gap-1.5 text-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-item"
      // Aperia: min-w-0, so a crumb can narrow and end in "…"; an ellipsis crumb keeps its size.
      className={cn(
        "inline-flex min-w-0 items-center gap-1 has-data-[slot=breadcrumb-ellipsis]:min-w-auto",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbLink({
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <Comp
      data-slot="breadcrumb-link"
      // Aperia: truncate, so a long crumb ends in "…".
      className={cn(
        "truncate transition-colors hover:text-foreground",
        className
      )}
      {...props}
    />
  )
}

function BreadcrumbPage({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      // Aperia: truncate, so a long page name ends in "…".
      className={cn("truncate font-normal text-foreground", className)}
      {...props}
    />
  )
}

function BreadcrumbSeparator({
  children,
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("[&>svg]:size-3.5", className)}
      {...props}
    >
      {children ?? <ChevronRightIcon />}
    </li>
  )
}

function BreadcrumbEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn(
        "flex size-5 items-center justify-center [&>svg]:size-4",
        className
      )}
      {...props}
    >
      <MoreHorizontalIcon />
      <span className="sr-only">More</span>
    </span>
  )
}

/**
 * Aperia: the way back on a phone, a link to the page above with a chevron before its name. Its name stays on one line
 * and ends in "…". It is 40px tall on a touch screen (32px with a pointer, so a narrow window keeps the 40px band), an
 * invisible target with no fill, in `BreadcrumbLink`'s look (muted, darkening on hover); it dims on press, and keyboard
 * focus shows the controls' ring. As the row's first target it is pulled out by its padding, so
 * the chevron sits on the content's edge. `asChild` takes the app's router link, as on `BreadcrumbLink`.
 */
function BreadcrumbBack({
  asChild,
  className,
  children,
  ...props
}: React.ComponentProps<"a"> & {
  /** Renders its child, such as the app's router link, as the back link. */
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "a"
  return (
    <Comp
      data-slot="breadcrumb-back"
      // A block, not a flex row, so the name, a text node inside the app's link, can end in "…".
      className={cn(
        "block h-8 min-w-0 truncate rounded-md px-2 text-sm leading-8 font-normal text-muted-foreground transition-[color,opacity] outline-none first:-ml-2 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-60 pointer-coarse:h-10 pointer-coarse:leading-10",
        className
      )}
      {...props}
    >
      <ChevronLeftIcon
        aria-hidden
        className="mr-1 inline-block size-4 shrink-0 align-[-3px]"
      />
      {asChild ? <Slot.Slottable>{children}</Slot.Slottable> : children}
    </Comp>
  )
}

/** One level above the page: its name, and its page when it has one. */
type BreadcrumbCrumb = { label: React.ReactNode; href?: string }

/**
 * Aperia: a breadcrumb's trail at every width. From md up it shows its children, the full `BreadcrumbList`. Below md it
 * shows the way back instead: `BreadcrumbBack` to the nearest crumb with a page and, when levels sit above that one, an
 * ellipsis button first whose menu lists them, top first. A trail with no crumb that has a page shows its children at
 * every width. Put it in `Breadcrumb` around the list.
 */
function BreadcrumbTrail({
  crumbs = [],
  link: Link = "a",
  children,
}: {
  /** The levels above the page, top first, as the list shows them. */
  crumbs?: readonly BreadcrumbCrumb[]
  /** The app's router link, such as Next.js `Link`. A plain `<a>` by default. */
  link?: React.ElementType
  /** The full trail, a `BreadcrumbList`, shown from md up. */
  children: React.ReactNode
}) {
  const at = crumbs.findLastIndex((crumb) => crumb.href)
  if (at < 0) return children
  const parent = crumbs[at]
  const above = crumbs.slice(0, at)
  return (
    <>
      <div
        data-slot="breadcrumb-back-row"
        className="flex min-w-0 items-center gap-1 md:hidden"
      >
        {above.length > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="More Pages"
              data-slot="breadcrumb-more"
              // The icon sits on the content's edge, as the back link's chevron does when it comes first.
              className="-ml-2 flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-[color,opacity] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-60 pointer-coarse:-ml-3 pointer-coarse:size-10 [&>svg]:size-4"
            >
              <MoreHorizontalIcon aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {above.map((crumb, index) =>
                crumb.href ? (
                  <DropdownMenuItem key={index} asChild>
                    <Link href={crumb.href}>{crumb.label}</Link>
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem key={index} disabled>
                    {crumb.label}
                  </DropdownMenuItem>
                )
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
        <BreadcrumbBack asChild>
          <Link href={parent.href}>{parent.label}</Link>
        </BreadcrumbBack>
      </div>
      <div className="contents max-md:hidden">{children}</div>
    </>
  )
}

export {
  BreadcrumbBack,
  BreadcrumbTrail,
  type BreadcrumbCrumb,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
}
