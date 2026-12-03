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

/**
 * Every page's header, in one layout: `media` (a picture scaled to fit 48px), the title, which is also the pane header's last crumb, and
 * a one-line `subtitle` under it; `actions` (secondary buttons, then the primary) and `menu` (such as `RecordActions`)
 * at the end of the title's line; then `properties`, label over value. Filters, tiles, toolbars and tabs are content,
 * not header. The title's line is at least a button's height, so a page without actions lines up with one that has
 * them. On a phone the menu stays on the title's line and the buttons take a full-width row under it, primary first.
 */
export function PageHeader({
  title,
  parents,
  media,
  subtitle,
  actions,
  menu,
  properties,
  className,
}: {
  /** The page's name, on one line that ends in "…" when it is too long. */
  title: string
  /** @deprecated Works only inside the deprecated `AppHeader`; with `AppPaneHeader` the app's breadcrumb holds them. */
  parents?: AppCrumbs
  /** A picture before the title, such as an `Avatar` or a logo, scaled to fit a 48px box. */
  media?: React.ReactNode
  /** One line under the title. */
  subtitle?: React.ReactNode
  /** Buttons at the end of the title's line, the primary one last. */
  actions?: React.ReactNode
  /** A record's `RecordActions`, after the buttons. */
  menu?: React.ReactNode
  /** Label and value pairs; a false item is left out. */
  properties?: (readonly [string, React.ReactNode] | false)[]
  /** Merged into the header's own classes. */
  className?: string
}) {
  const shown = properties?.filter((pair) => pair !== false) ?? []
  return (
    <header
      data-slot="page-header"
      // Aperia: it wraps by its own width (a `page-header` container), not the screen's, so in a narrow pane its actions
      // leave the title's line as on a phone and the title is not cut short beside them.
      className={cn(
        "@container/page-header flex shrink-0 flex-col gap-4",
        className
      )}
    >
      <PageCrumb title={title} parents={parents} />
      {/* Buttons 8px apart, the actions' and the menu's alike; the media keeps 14px to the title. */}
      <div className="flex min-h-9 flex-wrap items-center gap-x-2 gap-y-4">
        {/* Aperia: the media sits in a fixed 48px box and scales to fit it (`*:size-full!`, an image or SVG kept whole
            by `object-contain`), so an avatar, a logo or a wide mark all start the title at the same place. */}
        {media && (
          <div
            data-slot="page-header-media"
            className="mr-1.5 flex size-12 shrink-0 items-center justify-center *:size-full! *:object-contain"
          >
            {media}
          </div>
        )}
        <div className="flex min-w-0 flex-1 basis-0 flex-col">
          {/* A 36px line, the row's own height: the title starts at the same place with a subtitle or without. */}
          {/* Aperia: one line that ends in "…", like every other title (the long-text rule on Screen Sizes); a record's details show its
              whole name. */}
          <h1 className="truncate text-2xl leading-9 font-semibold tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <div className="text-sm text-muted-foreground">{subtitle}</div>
          )}
        </div>
        {/* Aperia: in a row of their own the buttons share it evenly, a button in a ReasonTooltip too: its wrapper takes
            the share (over the wrapper's own hug, hence `!`) and the button fills the wrapper. */}
        {actions && (
          <div className="flex shrink-0 gap-2 @max-page-sm/page-header:order-last @max-page-sm/page-header:basis-full @max-page-sm/page-header:flex-row-reverse @max-page-sm/page-header:*:flex-1! @max-page-sm/page-header:*:data-[slot=tooltip-trigger]:*:data-[slot=button]:flex-1">
            {actions}
          </div>
        )}
        {menu && <div className="flex shrink-0">{menu}</div>}
      </div>
      {shown.length > 0 && (
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm @min-page-sm/page-header:flex @min-page-sm/page-header:flex-wrap @min-page-sm/page-header:gap-x-9">
          {shown.map(([label, value]) => (
            <PageProperty key={label} label={label}>
              {value}
            </PageProperty>
          ))}
        </dl>
      )}
    </header>
  )
}
