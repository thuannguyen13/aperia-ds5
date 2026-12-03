import * as React from "react"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbTrail,
} from "@/components/ui/breadcrumb/breadcrumb"

/**
 * The app's breadcrumb for a page's pane header, built once from the `Breadcrumb` parts and put in
 * `AppPaneHeaderContent`. `crumbs` are the levels above the page, from the app's routes; `title` is the page's own name,
 * the same as its `PageHeader` title. On a phone, `BreadcrumbTrail` shows the way back to the nearest level instead.
 * The crumbs and the title are the app's: ds5 builds none of them.
 */
export function PaneBreadcrumb({
  crumbs = [],
  title,
  link: Link = "a",
}: {
  /** The levels above the page, top first. One without `href` names a level that has no page of its own. */
  crumbs?: { label: string; href?: string }[]
  /** The page's own name, the last crumb. */
  title: string
  /** The app's router link, such as Next.js `Link`. */
  link?: React.ElementType
}) {
  return (
    <Breadcrumb>
      <BreadcrumbTrail crumbs={crumbs} link={Link}>
        <BreadcrumbList>
          {crumbs.map((crumb, at) => (
            <React.Fragment key={at}>
              {/* On a phone with no way back, a long trail keeps only the page's own name. */}
              <BreadcrumbItem className="max-md:hidden">
                {crumb.href ? (
                  <BreadcrumbLink asChild>
                    <Link href={crumb.href}>{crumb.label}</Link>
                  </BreadcrumbLink>
                ) : (
                  <span className="truncate">{crumb.label}</span>
                )}
              </BreadcrumbItem>
              <BreadcrumbSeparator className="max-md:hidden" />
            </React.Fragment>
          ))}
          <BreadcrumbItem>
            <BreadcrumbPage>{title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </BreadcrumbTrail>
    </Breadcrumb>
  )
}
