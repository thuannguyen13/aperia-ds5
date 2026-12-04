"use client"

import * as React from "react"
import { createPortal } from "react-dom"

import { cn } from "@/lib/utils"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbTrail,
} from "@/components/ui/breadcrumb/breadcrumb"
import { SidebarTrigger } from "@/components/ui/sidebar/sidebar"
import { InAppMain } from "./in-app-main"

/** The page links in the shell: the app's router link (Next.js `Link`), or a plain `<a>` by default. */
export type AppLinkComponent = React.ElementType

/** Crumbs before the page's own title. One without `href` names a level that has no page of its own. */
export type AppCrumbs = { label: string; href?: string }[]

const Crumb = React.createContext<HTMLElement | null>(null)
const SetTrail = React.createContext<(trail: AppCrumbs | null) => void>(
  () => {}
)

// Aperia: the shell's 48px band, 4px above and below a 40px row (48.5px with the divider), at every input, so the
// bar's content is centered on the line of the sidebar's logo row without a top bar.
const PANE_HEADER =
  "box-content flex min-h-10 shrink-0 items-center gap-2 border-b bg-background px-5 py-1 max-md:px-4"

/**
 * The pane header: the bar at the top of a pane, above `AppPaneContent`, in the shell's 48px band. It is a container
 * with three slots, as `TopBar` is: `AppPaneHeaderStart`, `AppPaneHeaderContent` (takes the room left, so a long
 * breadcrumb ends in "…") and `AppPaneHeaderEnd` (controls that belong to the whole pane, such as Close). What goes in
 * it is the app's: usually its breadcrumb, built from the `Breadcrumb` parts. A pane that holds another kind of view,
 * such as a chat, may leave the header out. A page's own title and actions go in its `PageHeader`, never here.
 */
export function AppPaneHeader({
  className,
  ...props
}: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="app-header"
      className={cn(PANE_HEADER, className)}
      {...props}
    />
  )
}

/** The start of the pane header, such as a back button. It keeps its own width. */
export function AppPaneHeaderStart({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="app-pane-header-start"
      className={cn("flex shrink-0 items-center gap-2", className)}
      {...props}
    />
  )
}

/** The middle of the pane header, which takes the room the start and end leave: usually the app's breadcrumb. */
export function AppPaneHeaderContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="app-pane-header-content"
      className={cn("flex min-w-0 flex-1 items-center gap-2", className)}
      {...props}
    />
  )
}

/** The end of the pane header: controls that belong to the whole pane, such as Close. It never shrinks. */
export function AppPaneHeaderEnd({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="app-header-end"
      className={cn("ml-auto flex shrink-0 items-center gap-2", className)}
      {...props}
    />
  )
}

/**
 * @deprecated Use `AppPaneHeader` with its slots and the app's own breadcrumb from the `Breadcrumb` parts, beside
 * `AppPaneContent` in `AppPane`. It still works: the breadcrumb from `crumbs`, `end`, and the page inside it, whose
 * `PageHeader` title fills the last crumb.
 */
export function AppHeader({
  crumbs,
  fallback,
  link: Link = "a",
  end,
  sidebar = true,
  className,
  children,
}: {
  /** The crumbs before the page's own title, from the route. None on a section's own page. */
  crumbs?: AppCrumbs
  /** What the bar shows when there are no `crumbs`, such as the product name. */
  fallback?: React.ReactNode
  /** The app's router link, such as Next.js `Link`. A plain `<a>` by default. */
  link?: AppLinkComponent
  /** Controls that belong to the whole pane, at the end of the bar. A page's own actions go in `PageHeader`. */
  end?: React.ReactNode
  /**
   * @deprecated The phone bar (`AppMain`) holds the sidebar's trigger and knows whether the shell has a sidebar. It still
   * hides the trigger that a shell without `AppMain` (0.3.0's `SidebarInset`) shows here below md.
   */
  sidebar?: boolean
  /** Merged into the bar's own classes. */
  className?: string
  /** The page: `AppPaneContent` with its sections. */
  children: React.ReactNode
}) {
  // Held in state rather than looked up by id, so a page mounting in the same commit as its crumb still finds it.
  const [crumb, setCrumb] = React.useState<HTMLElement | null>(null)
  // The crumbs before the last, set by a page that sits under another record rather than under its section.
  const [trail, setTrail] = React.useState<AppCrumbs | null>(null)
  const shown = trail ?? crumbs
  // Aperia: inside `AppMain` the phone bar holds the sidebar's trigger, so the pane header leaves it out.
  const inShell = React.use(InAppMain)

  return (
    <Crumb value={crumb}>
      <SetTrail value={setTrail}>
        <header data-slot="app-header" className={cn(PANE_HEADER, className)}>
          {/* A shell without AppMain (0.3.0's SidebarInset) keeps the toggle here below md. */}
          {sidebar && !inShell && (
            <SidebarTrigger className="-ml-1.5 md:hidden" />
          )}
          {shown ? (
            <Breadcrumb>
              {/* Aperia: on a phone, the way back (BreadcrumbTrail); the full trail from md up. */}
              <BreadcrumbTrail crumbs={shown} link={Link}>
                <BreadcrumbList>
                  {shown.map((item, at, all) => (
                    <React.Fragment key={at}>
                      {/* On a phone a long trail would cut every crumb short, so it keeps only the nearest. */}
                      <BreadcrumbItem
                        className={cn(at < all.length - 1 && "max-md:hidden")}
                      >
                        {item.href ? (
                          <BreadcrumbLink asChild>
                            <Link href={item.href}>{item.label}</Link>
                          </BreadcrumbLink>
                        ) : (
                          <span className="truncate">{item.label}</span>
                        )}
                      </BreadcrumbItem>
                      <BreadcrumbSeparator
                        className={cn(at < all.length - 1 && "max-md:hidden")}
                      />
                    </React.Fragment>
                  ))}
                  <BreadcrumbItem ref={setCrumb} />
                </BreadcrumbList>
              </BreadcrumbTrail>
            </Breadcrumb>
          ) : fallback ? (
            // Aperia: a bar with no crumbs shows `fallback` as the current page, in the Breadcrumb's own look.
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage>{fallback}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          ) : null}
          {end && (
            <div
              data-slot="app-header-end"
              className="ml-auto flex shrink-0 items-center gap-2"
            >
              {end}
            </div>
          )}
        </header>
        {children}
      </SetTrail>
    </Crumb>
  )
}

/**
 * @deprecated Works only inside the deprecated `AppHeader`. With `AppPaneHeader`, the app's breadcrumb names the page.
 *
 * The pane header's last crumb alone, for a page that names its record in its content rather than a `PageHeader`.
 * `parents` replace the route's crumbs, for a page that sits under another record wherever it is opened from.
 */
export function PageCrumb({
  title,
  parents,
}: {
  title: string
  parents?: AppCrumbs
}) {
  const crumb = React.use(Crumb)
  const setTrail = React.use(SetTrail)
  // Compared by value: a page passes a new array each render.
  const trail = parents && JSON.stringify(parents)
  React.useEffect(() => {
    if (!trail) return
    setTrail(JSON.parse(trail))
    return () => setTrail(null)
  }, [trail, setTrail])
  return crumb && createPortal(<BreadcrumbPage>{title}</BreadcrumbPage>, crumb)
}

/** A small label over its value, one of a `PageHeader`'s properties, or any row of facts in a `<dl>`. */
export function PageProperty({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="flex min-h-5 items-center">{children}</dd>
    </div>
  )
}

const InPageHeader = React.createContext(false)

function usePart(name: string) {
  if (!React.use(InPageHeader))
    throw new Error(`${name} must be inside a PageHeader.`)
}

// Aperia: the header is one grid, as shadcn's CardHeader is, so its parts need no wrapper and the header never reads
// its children. Columns: media, title (takes the room left), actions, menu. Rows: the title and subtitle sit between
// two flexible rows, so the media, actions and menu, which span all four, center on them; then the actions' own row
// below 640px, then the properties. A part that is absent leaves an empty track of no size; space between parts is
// each part's own margin, so an absent part leaves no gap either.
const PAGE_HEADER =
  "@container/page-header grid shrink-0 grid-cols-[auto_minmax(0,1fr)_auto_auto] grid-rows-[1fr_auto_auto_1fr_auto_auto]"
// The parts that sit beside the title span its four rows and center on it.
const BESIDE_TITLE = "row-start-1 row-end-5 self-center"

/** A picture before the title, such as an `Avatar` or a logo, scaled to fit a 48px box. */
export function PageHeaderMedia({
  className,
  ...props
}: React.ComponentProps<"div">) {
  usePart("PageHeaderMedia")
  return (
    <div
      data-slot="page-header-media"
      // Aperia: the media sits in a fixed 48px box and scales to fit it (`*:size-full!`, an image or SVG kept whole by
      // `object-contain`), so an avatar, a logo or a wide mark all start the title at the same place. 14px to the title.
      className={cn(
        BESIDE_TITLE,
        "col-start-1 mr-3.5 flex size-12 items-center justify-center *:size-full! *:object-contain",
        className
      )}
      {...props}
    />
  )
}

/**
 * The page's name, the page's heading, on one line that ends in "…" when it is too long (the long-text rule on Screen
 * Sizes); a record's details show its whole name. Its 36px line is a button's height, so a page without actions lines
 * up with one that has them.
 */
export function PageHeaderTitle({
  className,
  ...props
}: React.ComponentProps<"h1">) {
  usePart("PageHeaderTitle")
  return (
    <h1
      data-slot="page-header-title"
      className={cn(
        "col-start-2 row-start-2 truncate text-2xl leading-9 font-semibold tracking-tight",
        className
      )}
      {...props}
    />
  )
}

/** One line under the title. */
export function PageHeaderSubtitle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  usePart("PageHeaderSubtitle")
  return (
    <div
      data-slot="page-header-subtitle"
      className={cn(
        "col-start-2 row-start-3 text-sm text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

/**
 * Buttons at the end of the title's line, secondary first and the primary last. Below 640px wide (the header's own
 * width, so a narrow pane wraps as a phone does) they leave the title's line and share a row under it in equal
 * columns, in the same order, the primary last.
 */
export function PageHeaderActions({
  className,
  ...props
}: React.ComponentProps<"div">) {
  usePart("PageHeaderActions")
  return (
    <div
      data-slot="page-header-actions"
      // Aperia: in a row of their own the buttons take equal columns (a grid: flex would count each button's padding), in
      // the same order as on the title's line, the primary last, as a list toolbar's actions on a phone. A button in a
      // ReasonTooltip fills its wrapper's column.
      className={cn(
        BESIDE_TITLE,
        "col-start-3 ml-2 flex gap-2 @max-page-sm/page-header:col-start-1 @max-page-sm/page-header:col-end-[-1] @max-page-sm/page-header:row-start-5 @max-page-sm/page-header:row-end-6 @max-page-sm/page-header:mt-4 @max-page-sm/page-header:ml-0 @max-page-sm/page-header:grid @max-page-sm/page-header:auto-cols-fr @max-page-sm/page-header:grid-flow-col @max-page-sm/page-header:*:data-[slot=tooltip-trigger]:*:data-[slot=button]:flex-1",
        className
      )}
      {...props}
    />
  )
}

/** A record's `RecordActions`, after the buttons. It stays on the title's line at every width. */
export function PageHeaderMenu({
  className,
  ...props
}: React.ComponentProps<"div">) {
  usePart("PageHeaderMenu")
  return (
    <div
      data-slot="page-header-menu"
      className={cn(BESIDE_TITLE, "col-start-4 ml-2 flex", className)}
      {...props}
    />
  )
}

/** A record's key facts under the title: `PageProperty` items, label over value, in two columns below 640px. */
export function PageHeaderProperties({
  className,
  ...props
}: React.ComponentProps<"dl">) {
  usePart("PageHeaderProperties")
  return (
    <dl
      data-slot="page-header-properties"
      className={cn(
        "col-start-1 col-end-[-1] row-start-6 mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm @min-page-sm/page-header:flex @min-page-sm/page-header:flex-wrap @min-page-sm/page-header:gap-x-9",
        className
      )}
      {...props}
    />
  )
}

type Shortcuts = {
  title: string
  parents?: AppCrumbs
  media?: React.ReactNode
  subtitle?: React.ReactNode
  actions?: React.ReactNode
  menu?: React.ReactNode
  properties?: (readonly [string, React.ReactNode] | false)[]
  className?: string
  children?: never
}

type Parts = {
  [K in Exclude<keyof Shortcuts, "children" | "className">]?: never
} & {
  className?: string
  children: React.ReactNode
}

/**
 * Every page's header, in one layout: the media, the title and a subtitle under it, the page's actions and a record's
 * menu at the end of the title's line, then the record's properties. Filters, tiles, toolbars and tabs are content,
 * not header. Write it with its props, or with its parts as children for what the props do not cover, such as a
 * subtitle built in the app's own component: one or the other, never both.
 */
export function PageHeader(props: Shortcuts): React.ReactElement
export function PageHeader(props: Parts): React.ReactElement
export function PageHeader({
  title,
  parents,
  media,
  subtitle,
  actions,
  menu,
  properties,
  className,
  children,
}: {
  /** The page's name: `PageHeaderTitle`. Required unless the header is written with its parts. */
  title?: string
  /** @deprecated Works only inside the deprecated `AppHeader`; with `AppPaneHeader` the app's breadcrumb holds them. */
  parents?: AppCrumbs
  /** `PageHeaderMedia`: a picture before the title, such as an `Avatar` or a logo, scaled to fit a 48px box. */
  media?: React.ReactNode
  /** `PageHeaderSubtitle`: one line under the title. */
  subtitle?: React.ReactNode
  /** `PageHeaderActions`: buttons at the end of the title's line, the primary one last. */
  actions?: React.ReactNode
  /** `PageHeaderMenu`: a record's `RecordActions`, after the buttons. */
  menu?: React.ReactNode
  /** `PageHeaderProperties`: label and value pairs; a false item is left out. */
  properties?: (readonly [string, React.ReactNode] | false)[]
  /** Merged into the header's own classes. */
  className?: string
  /** The header's parts, in place of the props above. */
  children?: React.ReactNode
}) {
  const shortcut = [
    title,
    parents,
    media,
    subtitle,
    actions,
    menu,
    properties,
  ].some((value) => value !== undefined)
  if (shortcut && children != null)
    throw new Error(
      "PageHeader takes its props or its parts as children, not both. Move every prop into its part, such as `title` into PageHeaderTitle."
    )
  const shown = properties?.filter((pair) => pair !== false) ?? []
  return (
    <InPageHeader value={true}>
      <header data-slot="page-header" className={cn(PAGE_HEADER, className)}>
        {shortcut ? (
          <>
            {title !== undefined && (
              <PageCrumb title={title} parents={parents} />
            )}
            {media && <PageHeaderMedia>{media}</PageHeaderMedia>}
            <PageHeaderTitle>{title}</PageHeaderTitle>
            {subtitle && <PageHeaderSubtitle>{subtitle}</PageHeaderSubtitle>}
            {actions && <PageHeaderActions>{actions}</PageHeaderActions>}
            {menu && <PageHeaderMenu>{menu}</PageHeaderMenu>}
            {shown.length > 0 && (
              <PageHeaderProperties>
                {shown.map(([label, value]) => (
                  <PageProperty key={label} label={label}>
                    {value}
                  </PageProperty>
                ))}
              </PageHeaderProperties>
            )}
          </>
        ) : (
          children
        )}
      </header>
    </InPageHeader>
  )
}
